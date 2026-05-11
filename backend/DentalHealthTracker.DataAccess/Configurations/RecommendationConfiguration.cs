using DentalHealthTracker.Core.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DentalHealthTracker.DataAccess.Configurations;

public class RecommendationConfiguration : IEntityTypeConfiguration<Recommendation>
{
    public void Configure(EntityTypeBuilder<Recommendation> builder)
    {
        builder.ToTable("Recommendations");
        builder.HasKey(r => r.Id);

        builder.Property(r => r.Content).IsRequired().HasMaxLength(1000);
        builder.Property(r => r.IsActive).IsRequired().HasDefaultValue(true);
    }
}
