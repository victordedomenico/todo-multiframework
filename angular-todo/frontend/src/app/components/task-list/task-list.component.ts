import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  template: `
    <div class="container pb-5">

      @if (successMessage) {
        <div class="alert alert-success alert-dismissible fade show" role="alert">
          {{ successMessage }}
          <button type="button" class="btn-close" (click)="successMessage = ''"></button>
        </div>
      }

      <div class="d-flex justify-content-between align-items-center mb-4">
        <h1 class="h3 mb-0 fw-bold">Mes tâches</h1>
        <a routerLink="/tasks/new" class="btn text-white" style="background:#dd1b16;">
          <i class="bi bi-plus-lg me-1"></i>Nouvelle tâche
        </a>
      </div>

      @if (total > 0) {
        <div class="card mb-4 p-3">
          <div class="d-flex justify-content-between mb-1">
            <small class="text-muted">{{ done }} / {{ total }} tâches terminées</small>
            <small class="text-muted">{{ progress }}%</small>
          </div>
          <div class="progress" style="height:6px;">
            <div class="progress-bar bg-success" [style.width.%]="progress"></div>
          </div>
        </div>
      }

      @if (tasks.length === 0) {
        <div class="card p-5 text-center text-muted">
          <i class="bi bi-inbox fs-1 mb-3 d-block"></i>
          <p class="mb-0">Aucune tâche pour l'instant.
            <a routerLink="/tasks/new">Créez-en une !</a>
          </p>
        </div>
      } @else {
        <div class="card">
          <ul class="list-group list-group-flush">
            @for (task of tasks; track task.id) {
              <li class="list-group-item py-3 px-4"
                  [class.task-completed]="task.completed">
                <div class="d-flex align-items-start gap-3">
                  <button class="btn btn-sm p-0 border-0 bg-transparent mt-1"
                          [title]="task.completed ? 'Rouvrir' : 'Terminer'"
                          (click)="toggle(task)">
                    <i class="bi fs-5"
                       [class.bi-check-circle-fill]="task.completed"
                       [class.text-success]="task.completed"
                       [class.bi-circle]="!task.completed"
                       [class.text-secondary]="!task.completed"></i>
                  </button>
                  <div class="flex-grow-1">
                    <div class="fw-semibold">{{ task.title }}</div>
                    @if (task.description) {
                      <div class="text-muted small mt-1">{{ task.description }}</div>
                    }
                    <small class="text-muted">
                      Créée le {{ task.created_at | date:'dd/MM/yyyy à HH:mm' }}
                    </small>
                  </div>
                  <div class="d-flex gap-2 align-items-center">
                    <a [routerLink]="['/tasks', task.id, 'edit']"
                       class="btn btn-sm btn-outline-secondary">
                      <i class="bi bi-pencil"></i>
                    </a>
                    <button class="btn btn-sm btn-outline-danger"
                            (click)="delete(task)">
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              </li>
            }
          </ul>
        </div>
      }
    </div>
  `,
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  successMessage = '';

  get done(): number { return this.tasks.filter(t => t.completed).length; }
  get total(): number { return this.tasks.length; }
  get progress(): number {
    return this.total > 0 ? Math.round(this.done / this.total * 100) : 0;
  }

  constructor(private taskService: TaskService, private router: Router) {
    this.successMessage = (this.router.getCurrentNavigation()
      ?.extras?.state?.['message'] as string) ?? '';
  }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe(tasks => (this.tasks = tasks));
  }

  toggle(task: Task): void {
    this.taskService.toggleTask(task.id).subscribe(() => this.loadTasks());
  }

  delete(task: Task): void {
    if (!confirm('Supprimer cette tâche ?')) return;
    this.taskService.deleteTask(task.id).subscribe(() => {
      this.successMessage = 'Tâche supprimée.';
      this.loadTasks();
    });
  }
}
