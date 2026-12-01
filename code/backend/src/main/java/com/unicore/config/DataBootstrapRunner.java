package com.unicore.config;

import com.unicore.entity.*;
import com.unicore.repository.*;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Component
public class DataBootstrapRunner implements ApplicationRunner {

    private final CampusProtocolRepository protocols;
    private final GatePassRepository gatePasses;
    private final MessRebateRepository messRebates;
    private final AuditEventRepository audits;
    private final UniversityConfigRepository configs;

    public DataBootstrapRunner(
            CampusProtocolRepository protocols,
            GatePassRepository gatePasses,
            MessRebateRepository messRebates,
            AuditEventRepository audits,
            UniversityConfigRepository configs
    ) {
        this.protocols = protocols;
        this.gatePasses = gatePasses;
        this.messRebates = messRebates;
        this.audits = audits;
        this.configs = configs;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (configs.count() == 0) {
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
            cfg.setUpdatedBy("System Bootstrap");
            cfg.setUpdatedAt(Instant.now().toString());
            configs.save(cfg);
        }

        if (protocols.count() == 0) {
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

        if (gatePasses.count() == 0) {
            GatePass g1 = new GatePass();
            g1.setId("GP-2026-104");
            g1.setStudentNo("1024030440");
            g1.setStudentName("Abhinav Kumar Singh");
            g1.setDestination("Chandigarh (Home Visit)");
            g1.setReason("Weekend family visit");
            g1.setOutDate("2026-12-04 17:00");
            g1.setInDate("2026-12-06 20:00");
            g1.setStatus("Pending");
            g1.setCreatedAt(Instant.now().toString());

            GatePass g2 = new GatePass();
            g2.setId("GP-2026-105");
            g2.setStudentNo("1024030458");
            g2.setStudentName("Ankit Rath");
            g2.setDestination("IIT Delhi (Hackathon)");
            g2.setReason("National technical hackathon");
            g2.setOutDate("2026-12-05 07:00");
            g2.setInDate("2026-12-07 22:00");
            g2.setStatus("Pending");
            g2.setCreatedAt(Instant.now().toString());

            GatePass g3 = new GatePass();
            g3.setId("GP-2026-098");
            g3.setStudentNo("1024030467");
            g3.setStudentName("Manan Kapoor");
            g3.setDestination("Patiala City");
            g3.setReason("Medical checkup");
            g3.setOutDate("2026-11-28 14:00");
            g3.setInDate("2026-11-28 19:00");
            g3.setStatus("Approved");
            g3.setReviewedBy("Warden R. K. Verma");
            g3.setCreatedAt(Instant.now().toString());

            gatePasses.saveAll(List.of(g1, g2, g3));
        }

        if (messRebates.count() == 0) {
            MessRebate m1 = new MessRebate();
            m1.setId("MR-2026-312");
            m1.setStudentNo("1024030440");
            m1.setStudentName("Abhinav Kumar Singh");
            m1.setFromDate("2026-12-10");
            m1.setToDate("2026-12-15");
            m1.setDays(6);
            m1.setReason("Out-of-station internship interview");
            m1.setStatus("Pending");
            m1.setCreatedAt(Instant.now().toString());

            MessRebate m2 = new MessRebate();
            m2.setId("MR-2026-315");
            m2.setStudentNo("1024030458");
            m2.setStudentName("Ankit Rath");
            m2.setFromDate("2026-12-12");
            m2.setToDate("2026-12-18");
            m2.setDays(7);
            m2.setReason("Academic conference travel");
            m2.setStatus("Pending");
            m2.setCreatedAt(Instant.now().toString());

            messRebates.saveAll(List.of(m1, m2));
        }

        if (audits.count() == 0) {
            AuditEvent e1 = new AuditEvent();
            e1.setId(UUID.randomUUID().toString());
            e1.setTimestamp(Instant.now().toString());
            e1.setActorRole("System");
            e1.setActorName("UniCore Kernel");
            e1.setTargetRole("All Campus Roles");
            e1.setDomain("Governance");
            e1.setAction("DATABASE_INITIALIZED");
            e1.setDetails("Seeded UniversityConfig, CampusProtocols, GatePasses, and MessRebates");
            audits.save(e1);
        }
    }
}
