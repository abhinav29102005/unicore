package com.unicore.controller;

import com.unicore.entity.AuditEvent;
import com.unicore.entity.CampusProtocol;
import com.unicore.repository.AuditEventRepository;
import com.unicore.repository.CampusProtocolRepository;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.*;

@RestController
public class ProtocolController {

    private final CampusProtocolRepository protocols;
    private final AuditEventRepository audits;

    public ProtocolController(CampusProtocolRepository protocols, AuditEventRepository audits) {
        this.protocols = protocols;
        this.audits = audits;
    }

    @GetMapping("/api/protocols")
    @Transactional
    public List<CampusProtocol> listProtocols() {
        if (protocols.count() == 0) {
            seedDefaultProtocols();
        }
        return protocols.findAll();
    }

    @PostMapping("/api/admin/protocols")
    @Transactional
    public CampusProtocol upsertProtocol(@RequestBody Map<String, String> body, Authentication auth) {
        String code = Optional.ofNullable(body.get("code")).orElse("").trim().toUpperCase();
        if (code.isEmpty()) throw new IllegalArgumentException("Protocol code is required");

        CampusProtocol p = protocols.findByCode(code).orElseGet(() -> {
            CampusProtocol np = new CampusProtocol();
            np.setId(UUID.randomUUID().toString());
            np.setCode(code);
            return np;
        });
        p.setTitle(Optional.ofNullable(body.get("title")).orElse(code));
        p.setProtocolValue(Optional.ofNullable(body.get("value")).orElse(""));
        p.setUnit(Optional.ofNullable(body.get("unit")).orElse(""));
        p.setDomain(Optional.ofNullable(body.get("domain")).orElse("Governance"));
        p.setUpdatedBy(auth != null ? auth.getName() : "admin");
        p.setUpdatedAt(Instant.now().toString());
        CampusProtocol saved = protocols.save(p);

        AuditEvent ev = new AuditEvent();
        ev.setId(UUID.randomUUID().toString());
        ev.setTimestamp(Instant.now().toString());
        ev.setActorRole("Admin");
        ev.setActorName(p.getUpdatedBy());
        ev.setTargetRole("All Campus Roles");
        ev.setDomain("Governance");
        ev.setAction("PROTOCOL_UPDATED");
        ev.setDetails("Set " + saved.getCode() + " = " + saved.getProtocolValue() + " " + saved.getUnit());
        audits.save(ev);

        return saved;
    }

    @GetMapping("/api/audit/feed")
    public List<AuditEvent> auditFeed() {
        return audits.findTop30ByOrderByTimestampDesc();
    }

    private void seedDefaultProtocols() {
        List<String[]> defaults = List.of(
            new String[]{"MIN_ATTENDANCE_PCT", "Minimum Lecture Attendance Eligibility", "75", "%", "Academics"},
            new String[]{"MAX_LIBRARY_FINE", "Course Registration Hold Fine Threshold", "500", "INR", "Library"},
            new String[]{"HOSTEL_CURFEW", "Nightly Hostel Gate Curfew", "22:00", "IST", "Hostel"},
            new String[]{"MESS_REBATE_MIN_DAYS", "Minimum Consecutive Leave for Mess Rebate", "5", "Days", "Mess"},
            new String[]{"MAX_SEMESTER_CREDITS", "Maximum Allowed Credits Per Semester", "26", "Credits", "Academics"}
        );
        for (String[] d : defaults) {
            CampusProtocol p = new CampusProtocol();
            p.setId(UUID.randomUUID().toString());
            p.setCode(d[0]);
            p.setTitle(d[1]);
            p.setProtocolValue(d[2]);
            p.setUnit(d[3]);
            p.setDomain(d[4]);
            p.setUpdatedBy("System Policy");
            p.setUpdatedAt(Instant.now().toString());
            protocols.save(p);
        }
    }
}
