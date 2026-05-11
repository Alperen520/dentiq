"""
Selenium UI Test Automation - Dental Health Tracker
Selenium Grid Hub uzerinden Chrome browser ile calisir.
"""
import time
import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.options import Options


BASE_URL = "http://frontend:80"
SELENIUM_HUB = "http://selenium-hub:4444"

TEST_USER = {
    "email": "test@example.com",
    "password": "Test1234",
    "firstName": "Test",
    "lastName": "User"
}


@pytest.fixture(scope="module")
def driver():
    options = Options()
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--window-size=1920,1080")

    driver = webdriver.Remote(
        command_executor=SELENIUM_HUB,
        options=options
    )
    driver.implicitly_wait(10)
    yield driver
    driver.quit()


class TestLoginPage:
    """Giris sayfasi testleri"""

    def test_login_page_loads(self, driver):
        driver.get(f"{BASE_URL}/login")
        wait = WebDriverWait(driver, 10)
        email_input = wait.until(EC.presence_of_element_located((By.ID, "email")))
        assert email_input is not None

    def test_empty_fields_show_validation(self, driver):
        driver.get(f"{BASE_URL}/login")
        wait = WebDriverWait(driver, 10)
        submit_btn = wait.until(EC.element_to_be_clickable(
            (By.CSS_SELECTOR, "button[type='submit']")))
        submit_btn.click()
        time.sleep(1)
        errors = driver.find_elements(By.CSS_SELECTOR, ".p-error")
        assert len(errors) > 0

    def test_login_link_to_register(self, driver):
        driver.get(f"{BASE_URL}/login")
        wait = WebDriverWait(driver, 10)
        register_link = wait.until(EC.element_to_be_clickable(
            (By.LINK_TEXT, "Kayıt Ol")))
        register_link.click()
        time.sleep(1)
        assert "/register" in driver.current_url

    def test_login_link_to_forgot_password(self, driver):
        driver.get(f"{BASE_URL}/login")
        wait = WebDriverWait(driver, 10)
        forgot_link = wait.until(EC.element_to_be_clickable(
            (By.CSS_SELECTOR, "a[href='/forgot-password']")))
        forgot_link.click()
        time.sleep(1)
        assert "/forgot-password" in driver.current_url


class TestRegisterPage:
    """Kayit sayfasi testleri"""

    def test_register_page_loads(self, driver):
        driver.get(f"{BASE_URL}/register")
        wait = WebDriverWait(driver, 10)
        heading = wait.until(EC.presence_of_element_located(
            (By.XPATH, "//h2[contains(text(), 'Kayıt') or contains(text(), 'Register')]")))
        assert heading is not None

    def test_register_form_validation(self, driver):
        driver.get(f"{BASE_URL}/register")
        wait = WebDriverWait(driver, 10)
        submit_btn = wait.until(EC.element_to_be_clickable(
            (By.CSS_SELECTOR, "button[type='submit']")))
        submit_btn.click()
        time.sleep(1)
        errors = driver.find_elements(By.CSS_SELECTOR, ".p-error")
        assert len(errors) >= 4  # email, password, name, birthdate

    def test_password_mask(self, driver):
        driver.get(f"{BASE_URL}/register")
        wait = WebDriverWait(driver, 10)
        password_inputs = wait.until(EC.presence_of_all_elements_located(
            (By.CSS_SELECTOR, ".p-password input")))
        assert password_inputs[0].get_attribute("type") == "password"


class TestForgotPasswordPage:
    """Parola hatirlatma sayfasi testleri"""

    def test_forgot_password_page_loads(self, driver):
        driver.get(f"{BASE_URL}/forgot-password")
        wait = WebDriverWait(driver, 10)
        heading = wait.until(EC.presence_of_element_located(
            (By.XPATH, "//h2[contains(text(), 'Parola') or contains(text(), 'Forgot')]")))
        assert heading is not None

    def test_verify_button_exists(self, driver):
        driver.get(f"{BASE_URL}/forgot-password")
        wait = WebDriverWait(driver, 10)
        verify_btn = wait.until(EC.presence_of_element_located(
            (By.CSS_SELECTOR, "button[type='submit']")))
        assert verify_btn is not None


class TestNavigation:
    """Navigasyon testleri (giris sonrasi)"""

    def test_unauthenticated_redirect_to_login(self, driver):
        driver.delete_all_cookies()
        driver.execute_script("window.localStorage.clear();")
        driver.get(f"{BASE_URL}/")
        time.sleep(2)
        assert "/login" in driver.current_url

    def test_register_link_from_login(self, driver):
        driver.get(f"{BASE_URL}/login")
        time.sleep(1)
        links = driver.find_elements(By.CSS_SELECTOR, "a")
        link_texts = [l.text for l in links]
        assert any("Kayıt" in t or "Register" in t for t in link_texts)
