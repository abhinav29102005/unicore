package com.unicore.controller.api;

import com.unicore.entity.LibraryBook;
import com.unicore.repository.LibraryBookRepository;
import com.unicore.entity.LibraryBookCopy;
import com.unicore.repository.LibraryBookCopyRepository;
import com.unicore.entity.LibraryIssue;
import com.unicore.repository.LibraryIssueRepository;
import com.unicore.entity.LibraryFine;
import com.unicore.repository.LibraryFineRepository;
import com.unicore.entity.CampusProtocol;
import com.unicore.repository.CampusProtocolRepository;
import com.unicore.entity.AuditEvent;
import com.unicore.repository.AuditEventRepository;
import com.unicore.entity.User;
import com.unicore.repository.UserRepository;
import com.unicore.entity.Role;
import com.unicore.repository.RoleRepository;
import com.unicore.entity.Student;
import com.unicore.repository.StudentRepository;
import com.unicore.entity.Faculty;
import com.unicore.repository.FacultyRepository;
import com.unicore.service.DomainCrudHelper;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/v1/resources")
public class LibraryGovernanceApiController {

    private final DomainCrudHelper crud;
    private final LibraryBookRepository books;
    private final LibraryBookCopyRepository copies;
    private final LibraryIssueRepository issues;
    private final LibraryFineRepository fines;
    private final CampusProtocolRepository protocols;
    private final AuditEventRepository auditEvents;
    private final UserRepository users;
    private final RoleRepository roles;
    private final StudentRepository students;
    private final FacultyRepository facultyRepo;

    public LibraryGovernanceApiController(
            DomainCrudHelper crud,
            LibraryBookRepository books,
            LibraryBookCopyRepository copies,
            LibraryIssueRepository issues,
            LibraryFineRepository fines,
            CampusProtocolRepository protocols,
            AuditEventRepository auditEvents,
            UserRepository users,
            RoleRepository roles,
            StudentRepository students,
            FacultyRepository facultyRepo
    ) {
        this.crud = crud;
        this.books = books;
        this.copies = copies;
        this.issues = issues;
        this.fines = fines;
        this.protocols = protocols;
        this.auditEvents = auditEvents;
        this.users = users;
        this.roles = roles;
        this.students = students;
        this.facultyRepo = facultyRepo;
    }

    // --- LibraryBook (books) ---
    @GetMapping("/books")
    public List<LibraryBook> list_books() { return crud.list(books); }

    @GetMapping("/books/count")
    public Map<String, Object> count_books() { return crud.count(books, "LibraryBook"); }

    @GetMapping("/books/search")
    public List<LibraryBook> search_books(@RequestParam(required = false) String q) { return crud.search(books, q); }

    @GetMapping("/books/{id}")
    public LibraryBook get_books(@PathVariable String id) { return crud.getById(books, id, "LibraryBook"); }

    @GetMapping("/books/{id}/exists")
    public Map<String, Object> exists_books(@PathVariable String id) { return crud.exists(books, id, "LibraryBook"); }

    @PostMapping("/books")
    @Transactional
    public LibraryBook create_books(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(books, LibraryBook.class, body, "LibraryBook", auth != null ? auth.getName() : "api"); }

    @PostMapping("/books/bulk")
    @Transactional
    public List<LibraryBook> bulk_books(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(books, LibraryBook.class, body, "LibraryBook", auth != null ? auth.getName() : "api"); }

    @PutMapping("/books/{id}")
    @Transactional
    public LibraryBook replace_books(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(books, LibraryBook.class, id, body, "LibraryBook", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/books/{id}")
    @Transactional
    public LibraryBook patch_books(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(books, LibraryBook.class, id, body, "LibraryBook", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/books/{id}")
    @Transactional
    public Map<String, Object> delete_books(@PathVariable String id, Authentication auth) { return crud.delete(books, id, "LibraryBook", auth != null ? auth.getName() : "api"); }


    // --- LibraryBookCopy (book-copies) ---
    @GetMapping("/book-copies")
    public List<LibraryBookCopy> list_book_copies() { return crud.list(copies); }

    @GetMapping("/book-copies/count")
    public Map<String, Object> count_book_copies() { return crud.count(copies, "LibraryBookCopy"); }

    @GetMapping("/book-copies/search")
    public List<LibraryBookCopy> search_book_copies(@RequestParam(required = false) String q) { return crud.search(copies, q); }

    @GetMapping("/book-copies/{id}")
    public LibraryBookCopy get_book_copies(@PathVariable String id) { return crud.getById(copies, id, "LibraryBookCopy"); }

    @GetMapping("/book-copies/{id}/exists")
    public Map<String, Object> exists_book_copies(@PathVariable String id) { return crud.exists(copies, id, "LibraryBookCopy"); }

    @PostMapping("/book-copies")
    @Transactional
    public LibraryBookCopy create_book_copies(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(copies, LibraryBookCopy.class, body, "LibraryBookCopy", auth != null ? auth.getName() : "api"); }

    @PostMapping("/book-copies/bulk")
    @Transactional
    public List<LibraryBookCopy> bulk_book_copies(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(copies, LibraryBookCopy.class, body, "LibraryBookCopy", auth != null ? auth.getName() : "api"); }

    @PutMapping("/book-copies/{id}")
    @Transactional
    public LibraryBookCopy replace_book_copies(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(copies, LibraryBookCopy.class, id, body, "LibraryBookCopy", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/book-copies/{id}")
    @Transactional
    public LibraryBookCopy patch_book_copies(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(copies, LibraryBookCopy.class, id, body, "LibraryBookCopy", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/book-copies/{id}")
    @Transactional
    public Map<String, Object> delete_book_copies(@PathVariable String id, Authentication auth) { return crud.delete(copies, id, "LibraryBookCopy", auth != null ? auth.getName() : "api"); }


    // --- LibraryIssue (book-issues) ---
    @GetMapping("/book-issues")
    public List<LibraryIssue> list_book_issues() { return crud.list(issues); }

    @GetMapping("/book-issues/count")
    public Map<String, Object> count_book_issues() { return crud.count(issues, "LibraryIssue"); }

    @GetMapping("/book-issues/search")
    public List<LibraryIssue> search_book_issues(@RequestParam(required = false) String q) { return crud.search(issues, q); }

    @GetMapping("/book-issues/{id}")
    public LibraryIssue get_book_issues(@PathVariable String id) { return crud.getById(issues, id, "LibraryIssue"); }

    @GetMapping("/book-issues/{id}/exists")
    public Map<String, Object> exists_book_issues(@PathVariable String id) { return crud.exists(issues, id, "LibraryIssue"); }

    @PostMapping("/book-issues")
    @Transactional
    public LibraryIssue create_book_issues(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(issues, LibraryIssue.class, body, "LibraryIssue", auth != null ? auth.getName() : "api"); }

    @PostMapping("/book-issues/bulk")
    @Transactional
    public List<LibraryIssue> bulk_book_issues(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(issues, LibraryIssue.class, body, "LibraryIssue", auth != null ? auth.getName() : "api"); }

    @PutMapping("/book-issues/{id}")
    @Transactional
    public LibraryIssue replace_book_issues(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(issues, LibraryIssue.class, id, body, "LibraryIssue", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/book-issues/{id}")
    @Transactional
    public LibraryIssue patch_book_issues(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(issues, LibraryIssue.class, id, body, "LibraryIssue", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/book-issues/{id}")
    @Transactional
    public Map<String, Object> delete_book_issues(@PathVariable String id, Authentication auth) { return crud.delete(issues, id, "LibraryIssue", auth != null ? auth.getName() : "api"); }


    // --- LibraryFine (library-fines) ---
    @GetMapping("/library-fines")
    public List<LibraryFine> list_library_fines() { return crud.list(fines); }

    @GetMapping("/library-fines/count")
    public Map<String, Object> count_library_fines() { return crud.count(fines, "LibraryFine"); }

    @GetMapping("/library-fines/search")
    public List<LibraryFine> search_library_fines(@RequestParam(required = false) String q) { return crud.search(fines, q); }

    @GetMapping("/library-fines/{id}")
    public LibraryFine get_library_fines(@PathVariable String id) { return crud.getById(fines, id, "LibraryFine"); }

    @GetMapping("/library-fines/{id}/exists")
    public Map<String, Object> exists_library_fines(@PathVariable String id) { return crud.exists(fines, id, "LibraryFine"); }

    @PostMapping("/library-fines")
    @Transactional
    public LibraryFine create_library_fines(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(fines, LibraryFine.class, body, "LibraryFine", auth != null ? auth.getName() : "api"); }

    @PostMapping("/library-fines/bulk")
    @Transactional
    public List<LibraryFine> bulk_library_fines(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(fines, LibraryFine.class, body, "LibraryFine", auth != null ? auth.getName() : "api"); }

    @PutMapping("/library-fines/{id}")
    @Transactional
    public LibraryFine replace_library_fines(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(fines, LibraryFine.class, id, body, "LibraryFine", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/library-fines/{id}")
    @Transactional
    public LibraryFine patch_library_fines(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(fines, LibraryFine.class, id, body, "LibraryFine", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/library-fines/{id}")
    @Transactional
    public Map<String, Object> delete_library_fines(@PathVariable String id, Authentication auth) { return crud.delete(fines, id, "LibraryFine", auth != null ? auth.getName() : "api"); }


    // --- CampusProtocol (protocols) ---
    @GetMapping("/protocols")
    public List<CampusProtocol> list_protocols() { return crud.list(protocols); }

    @GetMapping("/protocols/count")
    public Map<String, Object> count_protocols() { return crud.count(protocols, "CampusProtocol"); }

    @GetMapping("/protocols/search")
    public List<CampusProtocol> search_protocols(@RequestParam(required = false) String q) { return crud.search(protocols, q); }

    @GetMapping("/protocols/{id}")
    public CampusProtocol get_protocols(@PathVariable String id) { return crud.getById(protocols, id, "CampusProtocol"); }

    @GetMapping("/protocols/{id}/exists")
    public Map<String, Object> exists_protocols(@PathVariable String id) { return crud.exists(protocols, id, "CampusProtocol"); }

    @PostMapping("/protocols")
    @Transactional
    public CampusProtocol create_protocols(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(protocols, CampusProtocol.class, body, "CampusProtocol", auth != null ? auth.getName() : "api"); }

    @PostMapping("/protocols/bulk")
    @Transactional
    public List<CampusProtocol> bulk_protocols(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(protocols, CampusProtocol.class, body, "CampusProtocol", auth != null ? auth.getName() : "api"); }

    @PutMapping("/protocols/{id}")
    @Transactional
    public CampusProtocol replace_protocols(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(protocols, CampusProtocol.class, id, body, "CampusProtocol", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/protocols/{id}")
    @Transactional
    public CampusProtocol patch_protocols(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(protocols, CampusProtocol.class, id, body, "CampusProtocol", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/protocols/{id}")
    @Transactional
    public Map<String, Object> delete_protocols(@PathVariable String id, Authentication auth) { return crud.delete(protocols, id, "CampusProtocol", auth != null ? auth.getName() : "api"); }


    // --- AuditEvent (audit-events) ---
    @GetMapping("/audit-events")
    public List<AuditEvent> list_audit_events() { return crud.list(auditEvents); }

    @GetMapping("/audit-events/count")
    public Map<String, Object> count_audit_events() { return crud.count(auditEvents, "AuditEvent"); }

    @GetMapping("/audit-events/search")
    public List<AuditEvent> search_audit_events(@RequestParam(required = false) String q) { return crud.search(auditEvents, q); }

    @GetMapping("/audit-events/{id}")
    public AuditEvent get_audit_events(@PathVariable String id) { return crud.getById(auditEvents, id, "AuditEvent"); }

    @GetMapping("/audit-events/{id}/exists")
    public Map<String, Object> exists_audit_events(@PathVariable String id) { return crud.exists(auditEvents, id, "AuditEvent"); }

    @PostMapping("/audit-events")
    @Transactional
    public AuditEvent create_audit_events(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(auditEvents, AuditEvent.class, body, "AuditEvent", auth != null ? auth.getName() : "api"); }

    @PostMapping("/audit-events/bulk")
    @Transactional
    public List<AuditEvent> bulk_audit_events(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(auditEvents, AuditEvent.class, body, "AuditEvent", auth != null ? auth.getName() : "api"); }

    @PutMapping("/audit-events/{id}")
    @Transactional
    public AuditEvent replace_audit_events(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(auditEvents, AuditEvent.class, id, body, "AuditEvent", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/audit-events/{id}")
    @Transactional
    public AuditEvent patch_audit_events(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(auditEvents, AuditEvent.class, id, body, "AuditEvent", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/audit-events/{id}")
    @Transactional
    public Map<String, Object> delete_audit_events(@PathVariable String id, Authentication auth) { return crud.delete(auditEvents, id, "AuditEvent", auth != null ? auth.getName() : "api"); }


    // --- User (users) ---
    @GetMapping("/users")
    public List<User> list_users() { return crud.list(users); }

    @GetMapping("/users/count")
    public Map<String, Object> count_users() { return crud.count(users, "User"); }

    @GetMapping("/users/search")
    public List<User> search_users(@RequestParam(required = false) String q) { return crud.search(users, q); }

    @GetMapping("/users/{id}")
    public User get_users(@PathVariable String id) { return crud.getById(users, id, "User"); }

    @GetMapping("/users/{id}/exists")
    public Map<String, Object> exists_users(@PathVariable String id) { return crud.exists(users, id, "User"); }

    @PostMapping("/users")
    @Transactional
    public User create_users(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(users, User.class, body, "User", auth != null ? auth.getName() : "api"); }

    @PostMapping("/users/bulk")
    @Transactional
    public List<User> bulk_users(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(users, User.class, body, "User", auth != null ? auth.getName() : "api"); }

    @PutMapping("/users/{id}")
    @Transactional
    public User replace_users(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(users, User.class, id, body, "User", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/users/{id}")
    @Transactional
    public User patch_users(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(users, User.class, id, body, "User", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/users/{id}")
    @Transactional
    public Map<String, Object> delete_users(@PathVariable String id, Authentication auth) { return crud.delete(users, id, "User", auth != null ? auth.getName() : "api"); }


    // --- Role (roles) ---
    @GetMapping("/roles")
    public List<Role> list_roles() { return crud.list(roles); }

    @GetMapping("/roles/count")
    public Map<String, Object> count_roles() { return crud.count(roles, "Role"); }

    @GetMapping("/roles/search")
    public List<Role> search_roles(@RequestParam(required = false) String q) { return crud.search(roles, q); }

    @GetMapping("/roles/{id}")
    public Role get_roles(@PathVariable String id) { return crud.getById(roles, id, "Role"); }

    @GetMapping("/roles/{id}/exists")
    public Map<String, Object> exists_roles(@PathVariable String id) { return crud.exists(roles, id, "Role"); }

    @PostMapping("/roles")
    @Transactional
    public Role create_roles(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(roles, Role.class, body, "Role", auth != null ? auth.getName() : "api"); }

    @PostMapping("/roles/bulk")
    @Transactional
    public List<Role> bulk_roles(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(roles, Role.class, body, "Role", auth != null ? auth.getName() : "api"); }

    @PutMapping("/roles/{id}")
    @Transactional
    public Role replace_roles(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(roles, Role.class, id, body, "Role", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/roles/{id}")
    @Transactional
    public Role patch_roles(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(roles, Role.class, id, body, "Role", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/roles/{id}")
    @Transactional
    public Map<String, Object> delete_roles(@PathVariable String id, Authentication auth) { return crud.delete(roles, id, "Role", auth != null ? auth.getName() : "api"); }


    // --- Student (students) ---
    @GetMapping("/students")
    public List<Student> list_students() { return crud.list(students); }

    @GetMapping("/students/count")
    public Map<String, Object> count_students() { return crud.count(students, "Student"); }

    @GetMapping("/students/search")
    public List<Student> search_students(@RequestParam(required = false) String q) { return crud.search(students, q); }

    @GetMapping("/students/{id}")
    public Student get_students(@PathVariable String id) { return crud.getById(students, id, "Student"); }

    @GetMapping("/students/{id}/exists")
    public Map<String, Object> exists_students(@PathVariable String id) { return crud.exists(students, id, "Student"); }

    @PostMapping("/students")
    @Transactional
    public Student create_students(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(students, Student.class, body, "Student", auth != null ? auth.getName() : "api"); }

    @PostMapping("/students/bulk")
    @Transactional
    public List<Student> bulk_students(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(students, Student.class, body, "Student", auth != null ? auth.getName() : "api"); }

    @PutMapping("/students/{id}")
    @Transactional
    public Student replace_students(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(students, Student.class, id, body, "Student", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/students/{id}")
    @Transactional
    public Student patch_students(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(students, Student.class, id, body, "Student", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/students/{id}")
    @Transactional
    public Map<String, Object> delete_students(@PathVariable String id, Authentication auth) { return crud.delete(students, id, "Student", auth != null ? auth.getName() : "api"); }


    // --- Faculty (faculty) ---
    @GetMapping("/faculty")
    public List<Faculty> list_faculty() { return crud.list(facultyRepo); }

    @GetMapping("/faculty/count")
    public Map<String, Object> count_faculty() { return crud.count(facultyRepo, "Faculty"); }

    @GetMapping("/faculty/search")
    public List<Faculty> search_faculty(@RequestParam(required = false) String q) { return crud.search(facultyRepo, q); }

    @GetMapping("/faculty/{id}")
    public Faculty get_faculty(@PathVariable String id) { return crud.getById(facultyRepo, id, "Faculty"); }

    @GetMapping("/faculty/{id}/exists")
    public Map<String, Object> exists_faculty(@PathVariable String id) { return crud.exists(facultyRepo, id, "Faculty"); }

    @PostMapping("/faculty")
    @Transactional
    public Faculty create_faculty(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(facultyRepo, Faculty.class, body, "Faculty", auth != null ? auth.getName() : "api"); }

    @PostMapping("/faculty/bulk")
    @Transactional
    public List<Faculty> bulk_faculty(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(facultyRepo, Faculty.class, body, "Faculty", auth != null ? auth.getName() : "api"); }

    @PutMapping("/faculty/{id}")
    @Transactional
    public Faculty replace_faculty(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(facultyRepo, Faculty.class, id, body, "Faculty", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/faculty/{id}")
    @Transactional
    public Faculty patch_faculty(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(facultyRepo, Faculty.class, id, body, "Faculty", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/faculty/{id}")
    @Transactional
    public Map<String, Object> delete_faculty(@PathVariable String id, Authentication auth) { return crud.delete(facultyRepo, id, "Faculty", auth != null ? auth.getName() : "api"); }

}
