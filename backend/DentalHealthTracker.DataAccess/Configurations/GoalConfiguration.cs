using DentalHealthTracker.Core.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DentalHealthTracker.DataAccess.Configurations;

public class GoalConfiguration : IEntityTypeConfiguration<Goal>
{
    public void Configure(EntityTypeBuilder<Goal> builder)
    {
        builder.ToTable("Goals");
        builder.HasKey(g => g.Id);

        builder.Property(g => g.Title).IsRequired().HasMaxLength(200);
        builder.Property(g => g.Description).HasMaxLength(1000);
        builder.Property(g => g.PeriodType).IsRequired();
        builder.Property(g => g.PeriodValue).IsRequired();
        builder.Property(g => g.Importance).IsRequired();

        builder.HasOne(g => g.User)
            .WithMany(u => u.Goals)
            .HasForeignKey(g => g.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(g => g.GoalEntries)
            .WithOne(e => e.Goal)
            .HasForeignKey(e => e.GoalId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
