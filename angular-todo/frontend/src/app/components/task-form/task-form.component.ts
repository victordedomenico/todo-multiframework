import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container pb-5">
      <div class="row justify-content-center">
        <div class="col-md-8 col-lg-6">

          <div class="d-flex align-items-center mb-4">
            <a routerLink="/tasks" class="btn btn-outline-secondary btn-sm me-3">
              <i class="bi bi-arrow-left"></i>
            </a>
            <h1 class="h4 mb-0 fw-bold">
              {{ isEdit ? 'Modifier la tâche' : 'Nouvelle tâche' }}
            </h1>
          </div>

          <div class="card p-4">
            <form [formGroup]="form" (ngSubmit)="submit()" novalidate>

              <div class="mb-3">
                <label for="title" class="form-label fw-semibold">Titre</label>
                <input id="title" type="text"
                       class="form-control"
                       [class.is-invalid]="titleInvalid"
                       formControlName="title"
                       placeholder="Titre de la tâche">
                @if (titleInvalid) {
                  <div class="invalid-feedback">Le titre ne peut pas être vide.</div>
                }
              </div>

              <div class="mb-3">
                <label for="description" class="form-label fw-semibold">Description</label>
                <textarea id="description" class="form-control" rows="4"
                          formControlName="description"
                          placeholder="Description (optionnelle)"></textarea>
              </div>

              <div class="mb-4 form-check">
                <input id="completed" type="checkbox"
                       class="form-check-input"
                       formControlName="completed">
                <label for="completed" class="form-check-label">Terminée</label>
              </div>

              <div class="d-flex gap-2">
                <button type="submit"
                        class="btn text-white"
                        style="background:#dd1b16;"
                        [disabled]="form.invalid && form.touched">
                  <i class="bi me-1"
                     [class.bi-plus-lg]="!isEdit"
                     [class.bi-save]="isEdit"></i>
                  {{ isEdit ? 'Enregistrer' : 'Créer la tâche' }}
                </button>
                <a routerLink="/tasks" class="btn btn-outline-secondary">Annuler</a>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class TaskFormComponent implements OnInit {
  form: FormGroup;
  isEdit = false;
  private taskId?: number;

  get titleInvalid(): boolean {
    const ctrl = this.form.get('title');
    return !!(ctrl?.invalid && ctrl?.touched);
  }

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(255)]],
      description: [''],
      completed: [false],
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.taskId = +id;
      this.taskService.getTask(this.taskId).subscribe(task => {
        this.form.patchValue({
          title: task.title,
          description: task.description ?? '',
          completed: task.completed,
        });
      });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const data = this.form.value;
    if (this.isEdit && this.taskId) {
      this.taskService.updateTask(this.taskId, data).subscribe(() => {
        this.router.navigate(['/tasks'], {
          state: { message: 'Tâche mise à jour avec succès !' },
        });
      });
    } else {
      this.taskService.createTask(data).subscribe(() => {
        this.router.navigate(['/tasks'], {
          state: { message: 'Tâche créée avec succès !' },
        });
      });
    }
  }
}
