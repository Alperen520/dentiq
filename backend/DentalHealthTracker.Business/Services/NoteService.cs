using DentalHealthTracker.Core.DTOs.Common;
using DentalHealthTracker.Core.DTOs.Note;
using DentalHealthTracker.Core.Entities;
using DentalHealthTracker.Core.Interfaces.Repositories;
using DentalHealthTracker.Core.Interfaces.Services;
using Microsoft.AspNetCore.Http;

namespace DentalHealthTracker.Business.Services;

public class NoteService : INoteService
{
    private readonly INoteRepository _noteRepository;

    public NoteService(INoteRepository noteRepository)
    {
        _noteRepository = noteRepository;
    }

    public async Task<ApiResponse<List<NoteDto>>> GetUserNotesAsync(Guid userId)
    {
        var notes = await _noteRepository.GetByUserIdAsync(userId);
        var dtos = notes.Select(n => new NoteDto
        {
            Id = n.Id,
            Description = n.Description,
            ImageUrl = n.ImagePath is not null ? $"/uploads/{n.ImagePath}" : null,
            CreatedAt = n.CreatedAt
        }).ToList();

        return ApiResponse<List<NoteDto>>.Ok(dtos);
    }

    public async Task<ApiResponse<bool>> DeleteNoteAsync(Guid userId, Guid noteId)
    {
        var note = await _noteRepository.GetByIdAsync(noteId);
        if (note is null || note.UserId != userId)
            return ApiResponse<bool>.Fail("Not bulunamadı.");

        if (note.ImagePath is not null)
        {
            var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", note.ImagePath);
            if (File.Exists(filePath))
                File.Delete(filePath);
        }

        await _noteRepository.DeleteAsync(note);
        return ApiResponse<bool>.Ok(true, "Not silindi.");
    }

    public async Task<ApiResponse<NoteDto>> CreateNoteAsync(Guid userId, CreateNoteDto dto, IFormFile? image)
    {
        string? imagePath = null;

        if (image is not null)
        {
            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif", ".bmp", ".webp" };
            var ext = Path.GetExtension(image.FileName).ToLowerInvariant();

            if (!allowedExtensions.Contains(ext))
                return ApiResponse<NoteDto>.Fail("Geçersiz dosya formatı. Sadece resim dosyaları yüklenebilir.");

            if (image.Length > 5 * 1024 * 1024)
                return ApiResponse<NoteDto>.Fail("Dosya boyutu 5MB'ı geçemez.");

            var fileName = $"{Guid.NewGuid()}{ext}";
            var uploadsDir = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads");
            Directory.CreateDirectory(uploadsDir);

            var filePath = Path.Combine(uploadsDir, fileName);
            using var stream = new FileStream(filePath, FileMode.Create);
            await image.CopyToAsync(stream);

            imagePath = fileName;
        }

        var note = new Note
        {
            UserId = userId,
            Description = dto.Description,
            ImagePath = imagePath
        };

        await _noteRepository.AddAsync(note);

        return ApiResponse<NoteDto>.Ok(new NoteDto
        {
            Id = note.Id,
            Description = note.Description,
            ImageUrl = imagePath is not null ? $"/uploads/{imagePath}" : null,
            CreatedAt = note.CreatedAt
        }, "Not başarıyla oluşturuldu.");
    }
}
