import pytest


def pytest_configure(config):
    config.addinivalue_line(
        "markers", "smoke: smoke tests"
    )
    config.addinivalue_line(
        "markers", "regression: regression tests"
    )
