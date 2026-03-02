package com.toDo.service;

import com.toDo.model.Task;
import com.toDo.model.TaskStats;
import com.toDo.repository.IRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ToDoService {
    @Autowired
    private IRepository todoRepository;

    // Create new task
    public Long createTask(Task task) {
       List<Task> tasks= todoRepository.findAll();
        boolean taskExists = tasks.stream()
                .anyMatch(existingTask -> existingTask.getName().equals(task.getName()));
       if(!taskExists)
       {
           return todoRepository.save(task).getId();
       }
        else
        {
            return 0L;
       }

    }

    // Delete task
    public Long deleteTask(Long id) {
        Task foundEntity = todoRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Entity not found with id: " + id));
        todoRepository.delete(foundEntity);
        return foundEntity.getId();
    }

    // Select task List
    public List<Task> selectTasks() {
        return todoRepository.findAll().stream().toList().reversed(); //reverse the items got from DB to display LIFO order.
    }

    public boolean updateStatus(Long id) {
        if (todoRepository.existsById(id)) {
            Task task = todoRepository.findById(id).orElseThrow(() -> new RuntimeException("Task not found"));
//            if(task.status==true){
//                task.status=false;
//            }
//            else{
//                task.status=true;
//            }
            task.status = (task.status) ? false : true;

            todoRepository.save(task);
            return true; // Task was updated successfully
        } else {
            return false; // Task does not exist
        }
    }

    public Task editTask(Task task)
    {
        Task oldTask= todoRepository.findById(task.id)
                .orElseThrow(() -> new RuntimeException("Task not found with ID: " + task.id));

        oldTask.setName(task.getName());
        return todoRepository.save(task);
    }

    public TaskStats getTaskStats() {
        long total = todoRepository.findAll().stream().count();
        long pending = todoRepository.findAll().stream().filter(task -> task.isStatus() == false).count();

        long completed = todoRepository.findAll().stream().filter(task -> task.isStatus() == true).count();

        TaskStats stats= new TaskStats(total, pending,completed);
        return stats;
    }

}
