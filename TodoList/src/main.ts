import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './TodoList/app.config';
import { TodoListComponent } from './TodoList/TodoList.component';
import { HttpClientModule } from '@angular/common/http';

bootstrapApplication(TodoListComponent, appConfig,)
  .catch((err) => console.error(err));
