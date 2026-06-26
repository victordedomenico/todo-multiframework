using Microsoft.EntityFrameworkCore;
using TodoApp.Models;

namespace TodoApp.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<TodoTask> Tasks { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TodoTask>().ToTable("tasks");
        modelBuilder.Entity<TodoTask>().Property(t => t.Title).IsRequired().HasMaxLength(255);
        modelBuilder.Entity<TodoTask>().Property(t => t.CreatedAt).HasDefaultValueSql("NOW()");
    }
}
