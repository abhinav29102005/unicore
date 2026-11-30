package com.unicore.controller.api;

import com.unicore.entity.User;
import com.unicore.repository.UserRepository;
import com.unicore.entity.Role;
import com.unicore.repository.RoleRepository;
import com.unicore.entity.Department;
import com.unicore.repository.DepartmentRepository;
import com.unicore.entity.Program;
import com.unicore.repository.ProgramRepository;
import com.unicore.entity.Semester;
import com.unicore.repository.SemesterRepository;
import com.unicore.entity.CampusProtocol;
import com.unicore.repository.CampusProtocolRepository;
import com.unicore.entity.AuditEvent;
import com.unicore.repository.AuditEventRepository;
import com.unicore.service.DomainCrudHelper;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/admin/v1")
public class AdminWorkspaceApiController {

    private final DomainCrudHelper crud;
    private final UserRepository users;
    private final RoleRepository roles;
    private final DepartmentRepository departments;
    private final ProgramRepository programs;
    private final SemesterRepository semesters;
    private final CampusProtocolRepository protocols;
    private final AuditEventRepository auditEvents;

    public AdminWorkspaceApiController(
            DomainCrudHelper crud,
            UserRepository users,
            RoleRepository roles,
            DepartmentRepository departments,
            ProgramRepository programs,
            SemesterRepository semesters,
            CampusProtocolRepository protocols,
            AuditEventRepository auditEvents
    ) {
        this.crud = crud;
        this.users = users;
        this.roles = roles;
        this.departments = departments;
        this.programs = programs;
        this.semesters = semesters;
        this.protocols = protocols;
        this.auditEvents = auditEvents;
    }

    // --- AdminUser (users) ---
    @GetMapping("/users")
    public List<User> list_users() { return crud.list(users); }

    @GetMapping("/users/count")
    public Map<String, Object> count_users() { return crud.count(users, "AdminUser"); }

    @GetMapping("/users/search")
    public List<User> search_users(@RequestParam(required = false) String q) { return crud.search(users, q); }

    @GetMapping("/users/{id}")
    public User get_users(@PathVariable String id) { return crud.getById(users, id, "AdminUser"); }

    @GetMapping("/users/{id}/exists")
    public Map<String, Object> exists_users(@PathVariable String id) { return crud.exists(users, id, "AdminUser"); }

    @PostMapping("/users")
    @Transactional
    public User create_users(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(users, User.class, body, "AdminUser", auth != null ? auth.getName() : "api"); }

    @PostMapping("/users/bulk")
    @Transactional
    public List<User> bulk_users(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(users, User.class, body, "AdminUser", auth != null ? auth.getName() : "api"); }

    @PutMapping("/users/{id}")
    @Transactional
    public User replace_users(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(users, User.class, id, body, "AdminUser", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/users/{id}")
    @Transactional
    public User patch_users(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(users, User.class, id, body, "AdminUser", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/users/{id}")
    @Transactional
    public Map<String, Object> delete_users(@PathVariable String id, Authentication auth) { return crud.delete(users, id, "AdminUser", auth != null ? auth.getName() : "api"); }


    // --- AdminRole (roles) ---
    @GetMapping("/roles")
    public List<Role> list_roles() { return crud.list(roles); }

    @GetMapping("/roles/count")
    public Map<String, Object> count_roles() { return crud.count(roles, "AdminRole"); }

    @GetMapping("/roles/search")
    public List<Role> search_roles(@RequestParam(required = false) String q) { return crud.search(roles, q); }

    @GetMapping("/roles/{id}")
    public Role get_roles(@PathVariable String id) { return crud.getById(roles, id, "AdminRole"); }

    @GetMapping("/roles/{id}/exists")
    public Map<String, Object> exists_roles(@PathVariable String id) { return crud.exists(roles, id, "AdminRole"); }

    @PostMapping("/roles")
    @Transactional
    public Role create_roles(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(roles, Role.class, body, "AdminRole", auth != null ? auth.getName() : "api"); }

    @PostMapping("/roles/bulk")
    @Transactional
    public List<Role> bulk_roles(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(roles, Role.class, body, "AdminRole", auth != null ? auth.getName() : "api"); }

    @PutMapping("/roles/{id}")
    @Transactional
    public Role replace_roles(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(roles, Role.class, id, body, "AdminRole", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/roles/{id}")
    @Transactional
    public Role patch_roles(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(roles, Role.class, id, body, "AdminRole", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/roles/{id}")
    @Transactional
    public Map<String, Object> delete_roles(@PathVariable String id, Authentication auth) { return crud.delete(roles, id, "AdminRole", auth != null ? auth.getName() : "api"); }


    // --- AdminDepartment (departments) ---
    @GetMapping("/departments")
    public List<Department> list_departments() { return crud.list(departments); }

    @GetMapping("/departments/count")
    public Map<String, Object> count_departments() { return crud.count(departments, "AdminDepartment"); }

    @GetMapping("/departments/search")
    public List<Department> search_departments(@RequestParam(required = false) String q) { return crud.search(departments, q); }

    @GetMapping("/departments/{id}")
    public Department get_departments(@PathVariable String id) { return crud.getById(departments, id, "AdminDepartment"); }

    @GetMapping("/departments/{id}/exists")
    public Map<String, Object> exists_departments(@PathVariable String id) { return crud.exists(departments, id, "AdminDepartment"); }

    @PostMapping("/departments")
    @Transactional
    public Department create_departments(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(departments, Department.class, body, "AdminDepartment", auth != null ? auth.getName() : "api"); }

    @PostMapping("/departments/bulk")
    @Transactional
    public List<Department> bulk_departments(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(departments, Department.class, body, "AdminDepartment", auth != null ? auth.getName() : "api"); }

    @PutMapping("/departments/{id}")
    @Transactional
    public Department replace_departments(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(departments, Department.class, id, body, "AdminDepartment", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/departments/{id}")
    @Transactional
    public Department patch_departments(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(departments, Department.class, id, body, "AdminDepartment", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/departments/{id}")
    @Transactional
    public Map<String, Object> delete_departments(@PathVariable String id, Authentication auth) { return crud.delete(departments, id, "AdminDepartment", auth != null ? auth.getName() : "api"); }


    // --- AdminProgram (programs) ---
    @GetMapping("/programs")
    public List<Program> list_programs() { return crud.list(programs); }

    @GetMapping("/programs/count")
    public Map<String, Object> count_programs() { return crud.count(programs, "AdminProgram"); }

    @GetMapping("/programs/search")
    public List<Program> search_programs(@RequestParam(required = false) String q) { return crud.search(programs, q); }

    @GetMapping("/programs/{id}")
    public Program get_programs(@PathVariable String id) { return crud.getById(programs, id, "AdminProgram"); }

    @GetMapping("/programs/{id}/exists")
    public Map<String, Object> exists_programs(@PathVariable String id) { return crud.exists(programs, id, "AdminProgram"); }

    @PostMapping("/programs")
    @Transactional
    public Program create_programs(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(programs, Program.class, body, "AdminProgram", auth != null ? auth.getName() : "api"); }

    @PostMapping("/programs/bulk")
    @Transactional
    public List<Program> bulk_programs(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(programs, Program.class, body, "AdminProgram", auth != null ? auth.getName() : "api"); }

    @PutMapping("/programs/{id}")
    @Transactional
    public Program replace_programs(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(programs, Program.class, id, body, "AdminProgram", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/programs/{id}")
    @Transactional
    public Program patch_programs(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(programs, Program.class, id, body, "AdminProgram", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/programs/{id}")
    @Transactional
    public Map<String, Object> delete_programs(@PathVariable String id, Authentication auth) { return crud.delete(programs, id, "AdminProgram", auth != null ? auth.getName() : "api"); }


    // --- AdminSemester (semesters) ---
    @GetMapping("/semesters")
    public List<Semester> list_semesters() { return crud.list(semesters); }

    @GetMapping("/semesters/count")
    public Map<String, Object> count_semesters() { return crud.count(semesters, "AdminSemester"); }

    @GetMapping("/semesters/search")
    public List<Semester> search_semesters(@RequestParam(required = false) String q) { return crud.search(semesters, q); }

    @GetMapping("/semesters/{id}")
    public Semester get_semesters(@PathVariable String id) { return crud.getById(semesters, id, "AdminSemester"); }

    @GetMapping("/semesters/{id}/exists")
    public Map<String, Object> exists_semesters(@PathVariable String id) { return crud.exists(semesters, id, "AdminSemester"); }

    @PostMapping("/semesters")
    @Transactional
    public Semester create_semesters(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(semesters, Semester.class, body, "AdminSemester", auth != null ? auth.getName() : "api"); }

    @PostMapping("/semesters/bulk")
    @Transactional
    public List<Semester> bulk_semesters(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(semesters, Semester.class, body, "AdminSemester", auth != null ? auth.getName() : "api"); }

    @PutMapping("/semesters/{id}")
    @Transactional
    public Semester replace_semesters(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(semesters, Semester.class, id, body, "AdminSemester", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/semesters/{id}")
    @Transactional
    public Semester patch_semesters(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(semesters, Semester.class, id, body, "AdminSemester", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/semesters/{id}")
    @Transactional
    public Map<String, Object> delete_semesters(@PathVariable String id, Authentication auth) { return crud.delete(semesters, id, "AdminSemester", auth != null ? auth.getName() : "api"); }


    // --- AdminProtocol (protocols) ---
    @GetMapping("/protocols")
    public List<CampusProtocol> list_protocols() { return crud.list(protocols); }

    @GetMapping("/protocols/count")
    public Map<String, Object> count_protocols() { return crud.count(protocols, "AdminProtocol"); }

    @GetMapping("/protocols/search")
    public List<CampusProtocol> search_protocols(@RequestParam(required = false) String q) { return crud.search(protocols, q); }

    @GetMapping("/protocols/{id}")
    public CampusProtocol get_protocols(@PathVariable String id) { return crud.getById(protocols, id, "AdminProtocol"); }

    @GetMapping("/protocols/{id}/exists")
    public Map<String, Object> exists_protocols(@PathVariable String id) { return crud.exists(protocols, id, "AdminProtocol"); }

    @PostMapping("/protocols")
    @Transactional
    public CampusProtocol create_protocols(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(protocols, CampusProtocol.class, body, "AdminProtocol", auth != null ? auth.getName() : "api"); }

    @PostMapping("/protocols/bulk")
    @Transactional
    public List<CampusProtocol> bulk_protocols(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(protocols, CampusProtocol.class, body, "AdminProtocol", auth != null ? auth.getName() : "api"); }

    @PutMapping("/protocols/{id}")
    @Transactional
    public CampusProtocol replace_protocols(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(protocols, CampusProtocol.class, id, body, "AdminProtocol", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/protocols/{id}")
    @Transactional
    public CampusProtocol patch_protocols(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(protocols, CampusProtocol.class, id, body, "AdminProtocol", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/protocols/{id}")
    @Transactional
    public Map<String, Object> delete_protocols(@PathVariable String id, Authentication auth) { return crud.delete(protocols, id, "AdminProtocol", auth != null ? auth.getName() : "api"); }


    // --- AdminAuditEvent (audit-events) ---
    @GetMapping("/audit-events")
    public List<AuditEvent> list_audit_events() { return crud.list(auditEvents); }

    @GetMapping("/audit-events/count")
    public Map<String, Object> count_audit_events() { return crud.count(auditEvents, "AdminAuditEvent"); }

    @GetMapping("/audit-events/search")
    public List<AuditEvent> search_audit_events(@RequestParam(required = false) String q) { return crud.search(auditEvents, q); }

    @GetMapping("/audit-events/{id}")
    public AuditEvent get_audit_events(@PathVariable String id) { return crud.getById(auditEvents, id, "AdminAuditEvent"); }

    @GetMapping("/audit-events/{id}/exists")
    public Map<String, Object> exists_audit_events(@PathVariable String id) { return crud.exists(auditEvents, id, "AdminAuditEvent"); }

    @PostMapping("/audit-events")
    @Transactional
    public AuditEvent create_audit_events(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(auditEvents, AuditEvent.class, body, "AdminAuditEvent", auth != null ? auth.getName() : "api"); }

    @PostMapping("/audit-events/bulk")
    @Transactional
    public List<AuditEvent> bulk_audit_events(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(auditEvents, AuditEvent.class, body, "AdminAuditEvent", auth != null ? auth.getName() : "api"); }

    @PutMapping("/audit-events/{id}")
    @Transactional
    public AuditEvent replace_audit_events(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(auditEvents, AuditEvent.class, id, body, "AdminAuditEvent", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/audit-events/{id}")
    @Transactional
    public AuditEvent patch_audit_events(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(auditEvents, AuditEvent.class, id, body, "AdminAuditEvent", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/audit-events/{id}")
    @Transactional
    public Map<String, Object> delete_audit_events(@PathVariable String id, Authentication auth) { return crud.delete(auditEvents, id, "AdminAuditEvent", auth != null ? auth.getName() : "api"); }

}
