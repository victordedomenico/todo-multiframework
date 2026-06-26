using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TodoApp.Data;
using TodoApp.Models;

namespace TodoApp.Controllers;

[Route("tasks")]
public class TaskController : Controller
{
    private readonly AppDbContext _db;

    public TaskController(AppDbContext db)
    {
        _db = db;
    }

    [Route("")]
    [Route("~/")]
    public async Task<IActionResult> Index()
    {
        var tasks = await _db.Tasks.OrderByDescending(t => t.CreatedAt).ToListAsync();
        var done = tasks.Count(t => t.Completed);
        var total = tasks.Count;
        ViewBag.Done = done;
        ViewBag.Total = total;
        ViewBag.Progress = total > 0 ? (int)Math.Round((double)done / total * 100) : 0;
        return View(tasks);
    }

    [Route("new")]
    public IActionResult New()
    {
        return View(new TodoTask());
    }

    [HttpPost]
    [Route("new")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> New(TodoTask task)
    {
        if (!ModelState.IsValid)
            return View(task);

        task.CreatedAt = DateTime.UtcNow;
        _db.Tasks.Add(task);
        await _db.SaveChangesAsync();
        TempData["Success"] = "Tâche créée avec succès !";
        return RedirectToAction(nameof(Index));
    }

    [Route("{id:int}/edit")]
    public async Task<IActionResult> Edit(int id)
    {
        var task = await _db.Tasks.FindAsync(id);
        if (task is null) return NotFound();
        return View(task);
    }

    [HttpPost]
    [Route("{id:int}/edit")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit(int id, TodoTask form)
    {
        if (!ModelState.IsValid)
            return View(form);

        var task = await _db.Tasks.FindAsync(id);
        if (task is null) return NotFound();

        task.Title = form.Title;
        task.Description = form.Description;
        task.Completed = form.Completed;
        task.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        TempData["Success"] = "Tâche mise à jour avec succès !";
        return RedirectToAction(nameof(Index));
    }

    [HttpPost]
    [Route("{id:int}/toggle")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Toggle(int id)
    {
        var task = await _db.Tasks.FindAsync(id);
        if (task is null) return NotFound();

        task.Completed = !task.Completed;
        task.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        return RedirectToAction(nameof(Index));
    }

    [HttpPost]
    [Route("{id:int}/delete")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Delete(int id)
    {
        var task = await _db.Tasks.FindAsync(id);
        if (task is null) return NotFound();

        _db.Tasks.Remove(task);
        await _db.SaveChangesAsync();
        TempData["Success"] = "Tâche supprimée.";
        return RedirectToAction(nameof(Index));
    }
}
