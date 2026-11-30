package com.unicore.controller;

import com.unicore.entity.AuditEvent;
import com.unicore.entity.GatePass;
import com.unicore.entity.MessRebate;
import com.unicore.repository.AuditEventRepository;
import com.unicore.repository.GatePassRepository;
import com.unicore.repository.MessRebateRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.*;

@RestController
@RequestMapping("/api/student")
public class StudentOperationsController {

    private final GatePassRepository gatePasses;
    private final MessRebateRepository messRebates;
    private final AuditEventRepository audits;

    public StudentOperationsController(
        GatePassRepository gatePasses,
        MessRebateRepository messRebates,
        AuditEventRepository audits
    ) {
        this.gatePasses = gatePasses;
        this.messRebates = messRebates;
        this.audits = audits;
    }

    @GetMapping("/{studentNo}/requests")
    @PreAuthorize("@scope.student(authentication,#studentNo)")
    public Map<String, Object> listRequests(@PathVariable String studentNo) {
        return Map.of(
            "gatePasses", gatePasses.findByStudentNoOrderByCreatedAtDesc(studentNo),
            "messRebates", messRebates.findByStudentNoOrderByCreatedAtDesc(studentNo)
        );
    }

    @PostMapping("/{studentNo}/gate-pass")
    @PreAuthorize("@scope.student(authentication,#studentNo)")
    @Transactional
    public GatePass submitGatePass(@PathVariable String studentNo, @RequestBody Map<String, String> body, Authentication auth) {
        GatePass gp = new GatePass();
        gp.setId("GP-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        gp.setStudentNo(studentNo);
        gp.setStudentName(Optional.ofNullable(body.get("studentName")).orElse(auth != null ? auth.getName() : studentNo));
        gp.setDestination(Optional.ofNullable(body.get("destination")).orElse("Out-station"));
        gp.setReason(Optional.ofNullable(body.get("reason")).orElse("Personal"));
        gp.setOutDate(Optional.ofNullable(body.get("outDate")).orElse(""));
        gp.setInDate(Optional.ofNullable(body.get("inDate")).orElse(""));
        gp.setStatus("Pending");
        gp.setCreatedAt(Instant.now().toString());
        GatePass saved = gatePasses.save(gp);

        logAudit("Student", studentNo, "Staff (Warden)", "GatePass",
                "GATE_PASS_SUBMITTED",
                "Submitted " + saved.getId() + " to " + saved.getDestination());
        return saved;
    }

    @PostMapping("/{studentNo}/mess-rebate")
    @PreAuthorize("@scope.student(authentication,#studentNo)")
    @Transactional
    public MessRebate submitMessRebate(@PathVariable String studentNo, @RequestBody Map<String, Object> body, Authentication auth) {
        MessRebate mr = new MessRebate();
        mr.setId("MR-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        mr.setStudentNo(studentNo);
        mr.setStudentName(Optional.ofNullable((String) body.get("studentName")).orElse(auth != null ? auth.getName() : studentNo));
        mr.setFromDate(Optional.ofNullable((String) body.get("fromDate")).orElse(""));
        mr.setToDate(Optional.ofNullable((String) body.get("toDate")).orElse(""));
        Object d = body.get("days");
        mr.setDays(d instanceof Number ? ((Number) d).intValue() : 5);
        mr.setReason(Optional.ofNullable((String) body.get("reason")).orElse("Approved Leave"));
        mr.setStatus("Pending");
        mr.setCreatedAt(Instant.now().toString());
        MessRebate saved = messRebates.save(mr);

        logAudit("Student", studentNo, "Staff (Mess)", "Mess",
                "MESS_REBATE_REQUESTED",
                "Requested " + saved.getDays() + "-day mess rebate (" + saved.getId() + ")");
        return saved;
    }

    private void logAudit(String actorRole, String actorName, String targetRole, String domain, String action, String details) {
        AuditEvent ev = new AuditEvent();
        ev.setId(UUID.randomUUID().toString());
        ev.setTimestamp(Instant.now().toString());
        ev.setActorRole(actorRole);
        ev.setActorName(actorName);
        ev.setTargetRole(targetRole);
        ev.setDomain(domain);
        ev.setAction(action);
        ev.setDetails(details);
        audits.save(ev);
    }
}
