package com.unicore.repository;

import com.unicore.entity.MessRebate;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MessRebateRepository extends JpaRepository<MessRebate, String> {
    List<MessRebate> findByStudentNoOrderByCreatedAtDesc(String studentNo);
    List<MessRebate> findAllByOrderByCreatedAtDesc();
}
