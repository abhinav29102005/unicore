package com.unicore.controller;

import com.unicore.entity.AuditEvent;
import com.unicore.repository.AuditEventRepository;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.*;

@RestController
@RequestMapping("/api/faculty")
public class FacultyOperationsController {

    private final AuditEventRepository audits;

    public FacultyOperationsController(AuditEventRepository audits) {
        this.audits = audits;
    }

    @PostMapping("/{id}/attendance")
    @Transactional
    public Map<String, Object> submitAttendance(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) {
        String courseCode = Optional.ofNullable((String) body.get("courseCode")).orElse("UCS503");
        String date = Optional.ofNullable((String) body.get("date")).orElse(Instant.now().toString().substring(0, 10));
        String actor = auth != null ? auth.getName() : id;

        AuditEvent ev = new AuditEvent();
        ev.setId(UUID.randomUUID().toString());
        ev.setTimestamp(Instant.now().toString());
        ev.setActorRole("Faculty");
        ev.setActorName(actor);
        ev.setTargetRole("Student");
        ev.setDomain("Academics");
        ev.setAction("LECTURE_ATTENDANCE_COMMITTED");
        ev.setDetails("Committed lecture attendance for " + courseCode + " on " + date);
        audits.save(ev);

        return Map.of("ok", true, "courseCode", courseCode, "date", date, "loggedBy", actor);
    }

    @PostMapping("/{id}/grades")
    @Transactional
    public Map<String, Object> submitGrades(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) {
        String courseCode = Optional.ofNullable((String) body.get("courseCode")).orElse("UCS503");
        String actor = auth != null ? auth.getName() : id;

        AuditEvent ev = new AuditEvent();
        ev.setId(UUID.randomUUID().toString());
        ev.setTimestamp(Instant.now().toString());
        ev.setActorRole("Faculty");
        ev.setActorName(actor);
        ev.setTargetRole("Student");
        ev.setDomain("Academics");
        ev.setAction("GRADES_PUBLISHED");
        ev.setDetails("Submitted/updated grades for " + courseCode);
        audits.save(ev);

        return Map.of("ok", true, "courseCode", courseCode, "submittedBy", actor);
    }
}
