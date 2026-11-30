package com.unicore.repository;

import com.unicore.entity.CampusProtocol;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CampusProtocolRepository extends JpaRepository<CampusProtocol, String> {
    Optional<CampusProtocol> findByCode(String code);
}
