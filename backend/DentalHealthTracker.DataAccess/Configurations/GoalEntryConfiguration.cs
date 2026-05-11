using DentalHealthTracker.Core.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DentalHealthTracker.DataAccess.Configurations;

public class GoalEntryConfiguration : IEntityTypeConfiguration<GoalEntry>
{
    public void Configure(EntityTypeBuilder<GoalEntry> builder)
    {
        builder.ToTable("GoalEntries");
        builder.HasKey(e => e.Id);

        builder.Property(e => e.EntryDate).IsRequired();
        builder.Property(e => e.EntryTime).IsRequired();
        builder.Property(e => e.DurationMinutes).IsRequired();
        builder.Property(e => e.IsApplied).IsRequired().HasDefaultValue(false);

        builder.HasIndex(e => new { e.UserId, e.EntryDate });
    }
}
