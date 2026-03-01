package com.taskmanager.service;

import com.taskmanager.model.dto.TaskRequestDTO;
import com.taskmanager.model.dto.TaskResponseDTO;
import org.springframework.data.domain.Page;

public interface TaskService {

    TaskResponseDTO createTask(TaskRequestDTO dto);

    Page<TaskResponseDTO> getAllTasks(
            int page,
            int size,
            String sortBy,
            String direction
    );

    TaskResponseDTO getTaskById(Long id);

    TaskResponseDTO updateTask(Long id, TaskRequestDTO dto);

    void deleteTask(Long id);
}