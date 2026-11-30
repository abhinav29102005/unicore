package com.unicore.controller;

import com.unicore.entity.AuditEvent;
import com.unicore.entity.UniversityConfig;
import com.unicore.repository.AuditEventRepository;
import com.unicore.repository.UniversityConfigRepository;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
public class UniversityConfigController {

    private final UniversityConfigRepository configs;
    private final AuditEventRepository audits;

    public UniversityConfigController(UniversityConfigRepository configs, AuditEventRepository audits) {
        this.configs = configs;
        this.audits = audits;
    }

    @GetMapping("/api/university/config")
    @Transactional
    public UniversityConfig getConfig() {
        return configs.findById("default").orElseGet(() -> {
            UniversityConfig cfg = new UniversityConfig();
            cfg.setId("default");
            cfg.setUniversityName("Thapar Institute of Engineering & Technology");
            cfg.setShortName("TIET Patiala");
            cfg.setCurrentSemester("Odd Semester (Aug – Dec 2026)");
            cfg.setAcademicYear("2026–27");
            cfg.setCgpaScale("10.00");
            cfg.setAttendanceThreshold("75");
            cfg.setCurrencyCode("INR");
            cfg.setSupportEmail("registrar@unicore.edu");
            cfg.setUpdatedBy("System Default");
            cfg.setUpdatedAt(Instant.now().toString());
            return configs.save(cfg);
        });
    }

    @PostMapping("/api/admin/university/config")
    @Transactional
    public UniversityConfig updateConfig(@RequestBody Map<String, String> body, Authentication auth) {
        UniversityConfig cfg = getConfig();
        Optional.ofNullable(body.get("universityName")).filter(s -> !s.isBlank()).ifPresent(cfg::setUniversityName);
        Optional.ofNullable(body.get("shortName")).filter(s -> !s.isBlank()).ifPresent(cfg::setShortName);
        Optional.ofNullable(body.get("currentSemester")).filter(s -> !s.isBlank()).ifPresent(cfg::setCurrentSemester);
        Optional.ofNullable(body.get("academicYear")).filter(s -> !s.isBlank()).ifPresent(cfg::setAcademicYear);
        Optional.ofNullable(body.get("cgpaScale")).filter(s -> !s.isBlank()).ifPresent(cfg::setCgpaScale);
        Optional.ofNullable(body.get("attendanceThreshold")).filter(s -> !s.isBlank()).ifPresent(cfg::setAttendanceThreshold);
        Optional.ofNullable(body.get("currencyCode")).filter(s -> !s.isBlank()).ifPresent(cfg::setCurrencyCode);
        Optional.ofNullable(body.get("supportEmail")).filter(s -> !s.isBlank()).ifPresent(cfg::setSupportEmail);
        cfg.setUpdatedBy(auth != null ? auth.getName() : "admin");
        cfg.setUpdatedAt(Instant.now().toString());
        UniversityConfig saved = configs.save(cfg);

        AuditEvent ev = new AuditEvent();
        ev.setId(UUID.randomUUID().toString());
        ev.setTimestamp(Instant.now().toString());
        ev.setActorRole("Admin");
        ev.setActorName(cfg.getUpdatedBy());
        ev.setTargetRole("All Campus Roles");
        ev.setDomain("Governance");
        ev.setAction("UNIVERSITY_CONFIG_UPDATED");
        ev.setDetails("Updated institution config: " + saved.getShortName() + " (" + saved.getCurrentSemester() + ", CGPA /" + saved.getCgpaScale() + ")");
        audits.save(ev);

        return saved;
    }
}
