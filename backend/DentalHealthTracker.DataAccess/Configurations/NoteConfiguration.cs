using DentalHealthTracker.Core.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DentalHealthTracker.DataAccess.Configurations;

public class NoteConfiguration : IEntityTypeConfiguration<Note>
{
    public void Configure(EntityTypeBuilder<Note> builder)
    {
        builder.ToTable("Notes");
        builder.HasKey(n => n.Id);

        builder.Property(n => n.Description).IsRequired();
        builder.Property(n => n.ImagePath).HasMaxLength(500);

        builder.HasIndex(n => n.UserId);
    }
}
