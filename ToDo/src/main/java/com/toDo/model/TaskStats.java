package com.toDo.model;
import lombok.Getter;
import lombok.Setter;
@Getter
@Setter
public class TaskStats {

    private long total;
    private long pending;
    private long completed;

    public TaskStats(long total, long pending, long completed) {
        this.total = total;
        this.pending = pending;
        this.completed = completed;
    }
}
