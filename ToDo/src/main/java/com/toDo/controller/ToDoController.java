package com.toDo.controller;

import java.util.List;

import com.toDo.model.TaskStats;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.toDo.service.ToDoService;
import com.toDo.model.Task;

@RestController
@RequestMapping("/task")
public class ToDoController {

    @Autowired
    private ToDoService todoService;

    @PostMapping("/create")
    public Long createTask(@RequestBody Task task) {
        return todoService.createTask(task);
    }

    @DeleteMapping("/delete")
    public Long deleteTask(@RequestParam Long id) {
        return todoService.deleteTask(id);
    }

    @GetMapping("selecttasks")
    public List<Task> selectTasksTasks() {
        return todoService.selectTasks();
    }

    @GetMapping("/updateStatus")
    public boolean updateStatus(Long id)
    {
        return todoService.updateStatus(id);
    }



    @PutMapping("/editTask")
    public Task editTask(@RequestBody Task task)
    {
       return todoService.editTask(task);
    }


    @GetMapping("/stats")
    public TaskStats getTaskStats() {
        return todoService.getTaskStats();
    }




}
