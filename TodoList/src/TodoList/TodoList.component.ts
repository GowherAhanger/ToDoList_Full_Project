import { AfterViewInit, Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Task } from './ToDoList.model';
import { FormsModule } from '@angular/forms';
import { subscribe } from 'node:diagnostics_channel';
import bootstrap from '../main.server';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './TodoList.component.html',
  styleUrl: './TodoList.component.css'
})
export class TodoListComponent implements OnInit {
  title = 'TodoList';
  task: Task = new Task(0, '', false);
  tasks: any[] = [];
  private apiUrl = 'http://localhost:8080/task/selecttasks';
  stats: { pending: number; total: number; completed: number };

  constructor(private http: HttpClient) { 
    this.stats = {
      pending: 0,
      total: 0,
      completed: 0
    };
  }

  ngOnInit(): void {
    this.tasksCount();
    this.loadTasks();
  }

  addTask = () => {

    if (this.task.name != "") {
      this.http.post("http://localhost:8080/task/create", this.task).subscribe((res: any) => {
        if (res) {
          console.log("Task Added successfully");
        }
        this.task = new Task(0, '', false)
        this.loadTasks();
      });
    }
  }

  loadTasks() {
    this.http.get<any[]>(this.apiUrl).subscribe(
      data => this.tasks = data,
      error => console.error('Error fetching tasks:', error)
    );
    this.tasksCount();
  }

  openDeleteModel(task: any) {
    this.task = { ...task };
    // Use jQuery to show the modal
    (window as any).$('#deleteModal').modal('show');
  }

  closeDeleteModal() {
    this.task = new Task(0, '', false);
    // Use jQuery to hide the modal
    (window as any).$('#deleteModal').modal('hide');
  }

  private deleteUrl = 'http://localhost:8080/task/delete';
  delete(task: any) {
    //if(confirm("Are your sure to delete the task"))
    this.http.delete<void>(`${this.deleteUrl}?id=${task.id}`).subscribe(
      () => {
        //alert('Task delition sucessfull:');
        //refresh the list after deletion
        this.closeDeleteModal();
        this.loadTasks();
      },
      error => {
        console.error('Error deleting task:', error);
      }
    );
  }

  private statusUrl = 'http://localhost:8080/task/updateStatus';
  updateStatus(id: number) {
    this.http.get(`${this.statusUrl}?id=${id}`).subscribe(
      () => {
        console.log('status changed:');
        this.loadTasks();
      },
      error => {
        console.error('Error changing status:', error);
      }
    );
  }


  openEditModal(task: any) {
    this.task = { ...task };
    // Use jQuery to show the modal
    (window as any).$('#editModal').modal('show');
  }

  closeEditModal() {
    this.task = new Task(0, '', false);
    // Use jQuery to hide the modal
    (window as any).$('#editModal').modal('hide');
  }

  private editUrl = 'http://localhost:8080/task/editTask';
  editTask() {
    this.http.put(this.editUrl, this.task).subscribe(
      () => {
        console.log('Task editited Sucessfully:');
        this.closeEditModal();
        this.loadTasks();
      },
      error => {
        console.error('Error editing  Task:', error);
      }
    );
  }

  //Get taskStatistics
  private taskStats = 'http://localhost:8080/task/stats';
  tasksCount() {
    this.http.get(this.taskStats).subscribe((data: any) => {
      this.stats = data;
    });
  }
}
