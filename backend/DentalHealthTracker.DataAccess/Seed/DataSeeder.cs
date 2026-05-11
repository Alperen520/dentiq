using DentalHealthTracker.Core.Entities;
using DentalHealthTracker.DataAccess.Context;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace DentalHealthTracker.DataAccess.Seed;

public static class DataSeeder
{
    public static async Task SeedAsync(IServiceProvider serviceProvider)
    {
        using var scope = serviceProvider.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();

        await context.Database.MigrateAsync();

        if (!await context.Recommendations.AnyAsync())
        {
            var recommendations = new List<Recommendation>
            {
                new() { Content = "Dişlerinizi günde en az 2 kez, sabah ve akşam fırçalayın." },
                new() { Content = "Diş ipi kullanarak diş aralarındaki plağı temizleyin." },
                new() { Content = "Ağız gargarası kullanarak bakterileri azaltın." },
                new() { Content = "Şekerli yiyecek ve içecek tüketimini sınırlandırın." },
                new() { Content = "Yılda en az 2 kez diş hekimine kontrol için gidin." },
                new() { Content = "Diş fırçanızı 3 ayda bir değiştirin." },
                new() { Content = "Fluoridli diş macunu kullanın." },
                new() { Content = "Sert kıllı fırça yerine yumuşak kıllı fırça tercih edin." },
                new() { Content = "Yemeklerden sonra ağzınızı su ile çalkalayın." },
                new() { Content = "Dişlerinizi fırçalarken dilinizi de temizleyin." },
                new() { Content = "Asitli içeceklerden sonra en az 30 dakika bekleyip fırçalayın." },
                new() { Content = "Gece yatmadan önce diş ipi kullanmayı unutmayın." },
                new() { Content = "Diş eti kanaması fark ederseniz diş hekiminize başvurun." },
                new() { Content = "Bol su için, ağız kuruluğu diş çürüklerine neden olabilir." },
                new() { Content = "Dişlerinizi fırçalarken dairesel hareketler yapın." },
                new() { Content = "Kalsiyum ve D vitamini açısından zengin beslenin." },
                new() { Content = "Sigara ve tütün ürünlerinden uzak durun." },
                new() { Content = "Stres diş sıkma (bruksizm) sorununa yol açabilir, dikkatli olun." },
                new() { Content = "Çocukların diş fırçalama alışkanlığını erken yaşta kazandırın." },
                new() { Content = "Arayüz fırçası kullanarak köprü ve implant çevresini temizleyin." }
            };

            await context.Recommendations.AddRangeAsync(recommendations);
            await context.SaveChangesAsync();
        }
    }
}
