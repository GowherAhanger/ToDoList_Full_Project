package com.toDo.repository;

import com.toDo.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IRepository extends JpaRepository<Task, Long> {

    //long countByCompleted(boolean status);
}
