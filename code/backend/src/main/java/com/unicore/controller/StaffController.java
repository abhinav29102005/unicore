package com.unicore.controller;

import com.unicore.entity.AuditEvent;
import com.unicore.entity.GatePass;
import com.unicore.entity.HostelBed;
import com.unicore.entity.LibraryFine;
import com.unicore.entity.MessRebate;
import com.unicore.repository.AuditEventRepository;
import com.unicore.repository.GatePassRepository;
import com.unicore.repository.HostelBedRepository;
import com.unicore.repository.LibraryFineRepository;
import com.unicore.repository.MessRebateRepository;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/staff")
public class StaffController {

    private final GatePassRepository gatePasses;
    private final MessRebateRepository messRebates;
    private final HostelBedRepository hostelBeds;
    private final LibraryFineRepository libraryFines;
    private final AuditEventRepository audits;

    public StaffController(
        GatePassRepository gatePasses,
        MessRebateRepository messRebates,
        HostelBedRepository hostelBeds,
        LibraryFineRepository libraryFines,
        AuditEventRepository audits
    ) {
        this.gatePasses = gatePasses;
        this.messRebates = messRebates;
        this.hostelBeds = hostelBeds;
        this.libraryFines = libraryFines;
        this.audits = audits;
    }

    @GetMapping("/gate-passes")
    public List<GatePass> listGatePasses() {
        return gatePasses.findAllByOrderByCreatedAtDesc();
    }

    @PostMapping("/gate-passes/{id}/review")
    @Transactional
    public GatePass reviewGatePass(@PathVariable String id, @RequestBody Map<String, String> body, Authentication auth) {
        GatePass gp = gatePasses.findById(id).orElseThrow();
        String status = Optional.ofNullable(body.get("status")).orElse("Approved");
        gp.setStatus(status);
        gp.setReviewedBy(auth != null ? auth.getName() : "Staff Warden");
        GatePass saved = gatePasses.save(gp);

        logAudit("Staff", gp.getReviewedBy(), "Student", "GatePass",
                "GATE_PASS_" + status.toUpperCase(),
                status + " gate pass " + saved.getId() + " for " + saved.getStudentNo());
        return saved;
    }

    @GetMapping("/mess-rebates")
    public List<MessRebate> listMessRebates() {
        return messRebates.findAllByOrderByCreatedAtDesc();
    }

    @PostMapping("/mess-rebates/{id}/review")
    @Transactional
    public MessRebate reviewMessRebate(@PathVariable String id, @RequestBody Map<String, String> body, Authentication auth) {
        MessRebate mr = messRebates.findById(id).orElseThrow();
        String status = Optional.ofNullable(body.get("status")).orElse("Approved");
        mr.setStatus(status);
        mr.setReviewedBy(auth != null ? auth.getName() : "Mess Officer");
        MessRebate saved = messRebates.save(mr);

        logAudit("Staff", mr.getReviewedBy(), "Student", "Mess",
                "MESS_REBATE_" + status.toUpperCase(),
                status + " mess rebate " + saved.getId() + " for " + saved.getStudentNo());
        return saved;
    }

    @GetMapping("/hostel/beds")
    public List<HostelBed> listHostelBeds() {
        return hostelBeds.findAll();
    }

    @PostMapping("/hostel/beds/{bedId}/toggle")
    @Transactional
    public HostelBed toggleHostelBed(@PathVariable String bedId, Authentication auth) {
        HostelBed bed = hostelBeds.findById(bedId).orElseThrow();
        String next = "occupied".equalsIgnoreCase(bed.getStatus()) ? "available" : "occupied";
        bed.setStatus(next);
        HostelBed saved = hostelBeds.save(bed);
        logAudit("Staff", auth != null ? auth.getName() : "Hostel Staff", "Student", "Hostel",
                "HOSTEL_BED_" + next.toUpperCase(),
                "Marked bed " + saved.getBedNo() + " (Room " + saved.getRoomId() + ") as " + next);
        return saved;
    }

    @GetMapping("/library/fines")
    public List<LibraryFine> listLibraryFines() {
        return libraryFines.findAll();
    }

    @PostMapping("/library/fines/{fineId}/clear")
    @Transactional
    public LibraryFine clearLibraryFine(@PathVariable String fineId, Authentication auth) {
        LibraryFine fine = libraryFines.findById(fineId).orElseThrow();
        fine.setSettledAt(LocalDateTime.now());
        LibraryFine saved = libraryFines.save(fine);
        logAudit("Staff", auth != null ? auth.getName() : "Library Staff", "Student", "Library",
                "LIBRARY_FINE_CLEARED",
                "Cleared library fine " + saved.getId() + " (Rs. " + saved.getAmount() + ")");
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
