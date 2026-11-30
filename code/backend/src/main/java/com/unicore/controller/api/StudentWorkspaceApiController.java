package com.unicore.controller.api;

import com.unicore.entity.Course;
import com.unicore.repository.CourseRepository;
import com.unicore.entity.Enrollment;
import com.unicore.repository.EnrollmentRepository;
import com.unicore.entity.Attendance;
import com.unicore.repository.AttendanceRepository;
import com.unicore.entity.FinalResult;
import com.unicore.repository.FinalResultRepository;
import com.unicore.entity.GatePass;
import com.unicore.repository.GatePassRepository;
import com.unicore.entity.MessRebate;
import com.unicore.repository.MessRebateRepository;
import com.unicore.service.DomainCrudHelper;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/student/v1")
public class StudentWorkspaceApiController {

    private final DomainCrudHelper crud;
    private final CourseRepository courses;
    private final EnrollmentRepository enrollments;
    private final AttendanceRepository attendances;
    private final FinalResultRepository finalResults;
    private final GatePassRepository gatePasses;
    private final MessRebateRepository messRebates;

    public StudentWorkspaceApiController(
            DomainCrudHelper crud,
            CourseRepository courses,
            EnrollmentRepository enrollments,
            AttendanceRepository attendances,
            FinalResultRepository finalResults,
            GatePassRepository gatePasses,
            MessRebateRepository messRebates
    ) {
        this.crud = crud;
        this.courses = courses;
        this.enrollments = enrollments;
        this.attendances = attendances;
        this.finalResults = finalResults;
        this.gatePasses = gatePasses;
        this.messRebates = messRebates;
    }

    // --- StudentCourse (courses) ---
    @GetMapping("/courses")
    public List<Course> list_courses() { return crud.list(courses); }

    @GetMapping("/courses/count")
    public Map<String, Object> count_courses() { return crud.count(courses, "StudentCourse"); }

    @GetMapping("/courses/search")
    public List<Course> search_courses(@RequestParam(required = false) String q) { return crud.search(courses, q); }

    @GetMapping("/courses/{id}")
    public Course get_courses(@PathVariable String id) { return crud.getById(courses, id, "StudentCourse"); }

    @GetMapping("/courses/{id}/exists")
    public Map<String, Object> exists_courses(@PathVariable String id) { return crud.exists(courses, id, "StudentCourse"); }

    @PostMapping("/courses")
    @Transactional
    public Course create_courses(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(courses, Course.class, body, "StudentCourse", auth != null ? auth.getName() : "api"); }

    @PostMapping("/courses/bulk")
    @Transactional
    public List<Course> bulk_courses(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(courses, Course.class, body, "StudentCourse", auth != null ? auth.getName() : "api"); }

    @PutMapping("/courses/{id}")
    @Transactional
    public Course replace_courses(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(courses, Course.class, id, body, "StudentCourse", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/courses/{id}")
    @Transactional
    public Course patch_courses(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(courses, Course.class, id, body, "StudentCourse", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/courses/{id}")
    @Transactional
    public Map<String, Object> delete_courses(@PathVariable String id, Authentication auth) { return crud.delete(courses, id, "StudentCourse", auth != null ? auth.getName() : "api"); }


    // --- StudentEnrollment (enrollments) ---
    @GetMapping("/enrollments")
    public List<Enrollment> list_enrollments() { return crud.list(enrollments); }

    @GetMapping("/enrollments/count")
    public Map<String, Object> count_enrollments() { return crud.count(enrollments, "StudentEnrollment"); }

    @GetMapping("/enrollments/search")
    public List<Enrollment> search_enrollments(@RequestParam(required = false) String q) { return crud.search(enrollments, q); }

    @GetMapping("/enrollments/{id}")
    public Enrollment get_enrollments(@PathVariable String id) { return crud.getById(enrollments, id, "StudentEnrollment"); }

    @GetMapping("/enrollments/{id}/exists")
    public Map<String, Object> exists_enrollments(@PathVariable String id) { return crud.exists(enrollments, id, "StudentEnrollment"); }

    @PostMapping("/enrollments")
    @Transactional
    public Enrollment create_enrollments(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(enrollments, Enrollment.class, body, "StudentEnrollment", auth != null ? auth.getName() : "api"); }

    @PostMapping("/enrollments/bulk")
    @Transactional
    public List<Enrollment> bulk_enrollments(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(enrollments, Enrollment.class, body, "StudentEnrollment", auth != null ? auth.getName() : "api"); }

    @PutMapping("/enrollments/{id}")
    @Transactional
    public Enrollment replace_enrollments(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(enrollments, Enrollment.class, id, body, "StudentEnrollment", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/enrollments/{id}")
    @Transactional
    public Enrollment patch_enrollments(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(enrollments, Enrollment.class, id, body, "StudentEnrollment", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/enrollments/{id}")
    @Transactional
    public Map<String, Object> delete_enrollments(@PathVariable String id, Authentication auth) { return crud.delete(enrollments, id, "StudentEnrollment", auth != null ? auth.getName() : "api"); }


    // --- StudentAttendance (attendance) ---
    @GetMapping("/attendance")
    public List<Attendance> list_attendance() { return crud.list(attendances); }

    @GetMapping("/attendance/count")
    public Map<String, Object> count_attendance() { return crud.count(attendances, "StudentAttendance"); }

    @GetMapping("/attendance/search")
    public List<Attendance> search_attendance(@RequestParam(required = false) String q) { return crud.search(attendances, q); }

    @GetMapping("/attendance/{id}")
    public Attendance get_attendance(@PathVariable String id) { return crud.getById(attendances, id, "StudentAttendance"); }

    @GetMapping("/attendance/{id}/exists")
    public Map<String, Object> exists_attendance(@PathVariable String id) { return crud.exists(attendances, id, "StudentAttendance"); }

    @PostMapping("/attendance")
    @Transactional
    public Attendance create_attendance(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(attendances, Attendance.class, body, "StudentAttendance", auth != null ? auth.getName() : "api"); }

    @PostMapping("/attendance/bulk")
    @Transactional
    public List<Attendance> bulk_attendance(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(attendances, Attendance.class, body, "StudentAttendance", auth != null ? auth.getName() : "api"); }

    @PutMapping("/attendance/{id}")
    @Transactional
    public Attendance replace_attendance(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(attendances, Attendance.class, id, body, "StudentAttendance", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/attendance/{id}")
    @Transactional
    public Attendance patch_attendance(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(attendances, Attendance.class, id, body, "StudentAttendance", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/attendance/{id}")
    @Transactional
    public Map<String, Object> delete_attendance(@PathVariable String id, Authentication auth) { return crud.delete(attendances, id, "StudentAttendance", auth != null ? auth.getName() : "api"); }


    // --- StudentResult (results) ---
    @GetMapping("/results")
    public List<FinalResult> list_results() { return crud.list(finalResults); }

    @GetMapping("/results/count")
    public Map<String, Object> count_results() { return crud.count(finalResults, "StudentResult"); }

    @GetMapping("/results/search")
    public List<FinalResult> search_results(@RequestParam(required = false) String q) { return crud.search(finalResults, q); }

    @GetMapping("/results/{id}")
    public FinalResult get_results(@PathVariable String id) { return crud.getById(finalResults, id, "StudentResult"); }

    @GetMapping("/results/{id}/exists")
    public Map<String, Object> exists_results(@PathVariable String id) { return crud.exists(finalResults, id, "StudentResult"); }

    @PostMapping("/results")
    @Transactional
    public FinalResult create_results(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(finalResults, FinalResult.class, body, "StudentResult", auth != null ? auth.getName() : "api"); }

    @PostMapping("/results/bulk")
    @Transactional
    public List<FinalResult> bulk_results(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(finalResults, FinalResult.class, body, "StudentResult", auth != null ? auth.getName() : "api"); }

    @PutMapping("/results/{id}")
    @Transactional
    public FinalResult replace_results(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(finalResults, FinalResult.class, id, body, "StudentResult", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/results/{id}")
    @Transactional
    public FinalResult patch_results(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(finalResults, FinalResult.class, id, body, "StudentResult", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/results/{id}")
    @Transactional
    public Map<String, Object> delete_results(@PathVariable String id, Authentication auth) { return crud.delete(finalResults, id, "StudentResult", auth != null ? auth.getName() : "api"); }


    // --- StudentGatePass (gate-passes) ---
    @GetMapping("/gate-passes")
    public List<GatePass> list_gate_passes() { return crud.list(gatePasses); }

    @GetMapping("/gate-passes/count")
    public Map<String, Object> count_gate_passes() { return crud.count(gatePasses, "StudentGatePass"); }

    @GetMapping("/gate-passes/search")
    public List<GatePass> search_gate_passes(@RequestParam(required = false) String q) { return crud.search(gatePasses, q); }

    @GetMapping("/gate-passes/{id}")
    public GatePass get_gate_passes(@PathVariable String id) { return crud.getById(gatePasses, id, "StudentGatePass"); }

    @GetMapping("/gate-passes/{id}/exists")
    public Map<String, Object> exists_gate_passes(@PathVariable String id) { return crud.exists(gatePasses, id, "StudentGatePass"); }

    @PostMapping("/gate-passes")
    @Transactional
    public GatePass create_gate_passes(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(gatePasses, GatePass.class, body, "StudentGatePass", auth != null ? auth.getName() : "api"); }

    @PostMapping("/gate-passes/bulk")
    @Transactional
    public List<GatePass> bulk_gate_passes(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(gatePasses, GatePass.class, body, "StudentGatePass", auth != null ? auth.getName() : "api"); }

    @PutMapping("/gate-passes/{id}")
    @Transactional
    public GatePass replace_gate_passes(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(gatePasses, GatePass.class, id, body, "StudentGatePass", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/gate-passes/{id}")
    @Transactional
    public GatePass patch_gate_passes(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(gatePasses, GatePass.class, id, body, "StudentGatePass", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/gate-passes/{id}")
    @Transactional
    public Map<String, Object> delete_gate_passes(@PathVariable String id, Authentication auth) { return crud.delete(gatePasses, id, "StudentGatePass", auth != null ? auth.getName() : "api"); }


    // --- StudentMessRebate (mess-rebates) ---
    @GetMapping("/mess-rebates")
    public List<MessRebate> list_mess_rebates() { return crud.list(messRebates); }

    @GetMapping("/mess-rebates/count")
    public Map<String, Object> count_mess_rebates() { return crud.count(messRebates, "StudentMessRebate"); }

    @GetMapping("/mess-rebates/search")
    public List<MessRebate> search_mess_rebates(@RequestParam(required = false) String q) { return crud.search(messRebates, q); }

    @GetMapping("/mess-rebates/{id}")
    public MessRebate get_mess_rebates(@PathVariable String id) { return crud.getById(messRebates, id, "StudentMessRebate"); }

    @GetMapping("/mess-rebates/{id}/exists")
    public Map<String, Object> exists_mess_rebates(@PathVariable String id) { return crud.exists(messRebates, id, "StudentMessRebate"); }

    @PostMapping("/mess-rebates")
    @Transactional
    public MessRebate create_mess_rebates(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(messRebates, MessRebate.class, body, "StudentMessRebate", auth != null ? auth.getName() : "api"); }

    @PostMapping("/mess-rebates/bulk")
    @Transactional
    public List<MessRebate> bulk_mess_rebates(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(messRebates, MessRebate.class, body, "StudentMessRebate", auth != null ? auth.getName() : "api"); }

    @PutMapping("/mess-rebates/{id}")
    @Transactional
    public MessRebate replace_mess_rebates(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(messRebates, MessRebate.class, id, body, "StudentMessRebate", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/mess-rebates/{id}")
    @Transactional
    public MessRebate patch_mess_rebates(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(messRebates, MessRebate.class, id, body, "StudentMessRebate", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/mess-rebates/{id}")
    @Transactional
    public Map<String, Object> delete_mess_rebates(@PathVariable String id, Authentication auth) { return crud.delete(messRebates, id, "StudentMessRebate", auth != null ? auth.getName() : "api"); }

}
