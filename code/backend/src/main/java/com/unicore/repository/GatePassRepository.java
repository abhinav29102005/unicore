package com.unicore.repository;

import com.unicore.entity.GatePass;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GatePassRepository extends JpaRepository<GatePass, String> {
    List<GatePass> findByStudentNoOrderByCreatedAtDesc(String studentNo);
    List<GatePass> findAllByOrderByCreatedAtDesc();
}
