from django.shortcuts import render, get_object_or_404, redirect
from django.contrib import messages
from django.views.decorators.http import require_POST
from .models import Task
from .forms import TaskForm


def task_list(request):
    tasks = Task.objects.all()
    total = tasks.count()
    done = tasks.filter(completed=True).count()
    progress = round((done / total) * 100) if total > 0 else 0
    return render(request, 'tasks/index.html', {
        'tasks': tasks,
        'total': total,
        'done': done,
        'progress': progress,
    })


def task_create(request):
    if request.method == 'POST':
        form = TaskForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, 'Tâche créée avec succès !')
            return redirect('task_list')
    else:
        form = TaskForm()
    return render(request, 'tasks/form.html', {
        'form': form,
        'page_title': 'Nouvelle tâche',
        'submit_label': 'Créer la tâche',
        'is_edit': False,
    })


def task_edit(request, pk):
    task = get_object_or_404(Task, pk=pk)
    if request.method == 'POST':
        form = TaskForm(request.POST, instance=task)
        if form.is_valid():
            form.save()
            messages.success(request, 'Tâche mise à jour avec succès !')
            return redirect('task_list')
    else:
        form = TaskForm(instance=task)
    return render(request, 'tasks/form.html', {
        'form': form,
        'task': task,
        'page_title': 'Modifier la tâche',
        'submit_label': 'Enregistrer',
        'is_edit': True,
    })


@require_POST
def task_toggle(request, pk):
    task = get_object_or_404(Task, pk=pk)
    task.completed = not task.completed
    task.save()
    return redirect('task_list')


@require_POST
def task_delete(request, pk):
    task = get_object_or_404(Task, pk=pk)
    task.delete()
    messages.success(request, 'Tâche supprimée.')
    return redirect('task_list')
