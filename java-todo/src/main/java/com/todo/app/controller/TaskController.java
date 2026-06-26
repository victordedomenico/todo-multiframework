package com.todo.app.controller;

import com.todo.app.entity.Task;
import com.todo.app.repository.TaskRepository;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.List;

@Controller
@RequestMapping("/tasks")
public class TaskController {

    private final TaskRepository taskRepository;

    public TaskController(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @GetMapping
    public String index(Model model) {
        List<Task> tasks = taskRepository.findAllByOrderByCreatedAtDesc();
        long done = tasks.stream().filter(Task::isCompleted).count();
        long total = tasks.size();
        int progress = total > 0 ? (int) Math.round((double) done / total * 100) : 0;

        model.addAttribute("tasks", tasks);
        model.addAttribute("done", done);
        model.addAttribute("total", total);
        model.addAttribute("progress", progress);
        return "tasks/index";
    }

    @GetMapping("/new")
    public String newForm(Model model) {
        model.addAttribute("task", new Task());
        return "tasks/form";
    }

    @PostMapping("/new")
    public String create(@Valid @ModelAttribute Task task, BindingResult result,
                         RedirectAttributes redirectAttributes) {
        if (result.hasErrors()) {
            return "tasks/form";
        }
        taskRepository.save(task);
        redirectAttributes.addFlashAttribute("successMessage", "Tâche créée avec succès !");
        return "redirect:/tasks";
    }

    @GetMapping("/{id}/edit")
    public String editForm(@PathVariable Long id, Model model) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Tâche introuvable : " + id));
        model.addAttribute("task", task);
        return "tasks/form";
    }

    @PostMapping("/{id}/edit")
    public String update(@PathVariable Long id, @Valid @ModelAttribute Task task,
                         BindingResult result, RedirectAttributes redirectAttributes) {
        if (result.hasErrors()) {
            task.setId(id);
            return "tasks/form";
        }
        Task existing = taskRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Tâche introuvable : " + id));
        existing.setTitle(task.getTitle());
        existing.setDescription(task.getDescription());
        existing.setCompleted(task.isCompleted());
        taskRepository.save(existing);
        redirectAttributes.addFlashAttribute("successMessage", "Tâche mise à jour avec succès !");
        return "redirect:/tasks";
    }

    @PostMapping("/{id}/toggle")
    public String toggle(@PathVariable Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Tâche introuvable : " + id));
        task.setCompleted(!task.isCompleted());
        taskRepository.save(task);
        return "redirect:/tasks";
    }

    @PostMapping("/{id}/delete")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        taskRepository.deleteById(id);
        redirectAttributes.addFlashAttribute("successMessage", "Tâche supprimée.");
        return "redirect:/tasks";
    }
}
