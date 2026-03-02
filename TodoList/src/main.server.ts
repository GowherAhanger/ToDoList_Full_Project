import { bootstrapApplication } from '@angular/platform-browser';
import { TodoListComponent } from './TodoList/TodoList.component';
import { config } from './TodoList/app.config.server'

const bootstrap = () => bootstrapApplication(TodoListComponent, config);

export default bootstrap;
