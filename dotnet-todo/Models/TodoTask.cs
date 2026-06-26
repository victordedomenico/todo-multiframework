using System.ComponentModel.DataAnnotations;

namespace TodoApp.Models;

public class TodoTask
{
    public int Id { get; set; }

    [Required(ErrorMessage = "Le titre ne peut pas être vide.")]
    [StringLength(255)]
    public string Title { get; set; } = string.Empty;

    public string? Description { get; set; }

    public bool Completed { get; set; } = false;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime? UpdatedAt { get; set; }
}
