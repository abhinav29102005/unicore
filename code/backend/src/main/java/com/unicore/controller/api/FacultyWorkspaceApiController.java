package com.unicore.controller.api;

import com.unicore.entity.CourseOffering;
import com.unicore.repository.CourseOfferingRepository;
import com.unicore.entity.Enrollment;
import com.unicore.repository.EnrollmentRepository;
import com.unicore.entity.Attendance;
import com.unicore.repository.AttendanceRepository;
import com.unicore.entity.FinalResult;
import com.unicore.repository.FinalResultRepository;
import com.unicore.service.DomainCrudHelper;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/faculty/v1")
public class FacultyWorkspaceApiController {

    private final DomainCrudHelper crud;
    private final CourseOfferingRepository offerings;
    private final EnrollmentRepository enrollments;
    private final AttendanceRepository attendances;
    private final FinalResultRepository finalResults;

    public FacultyWorkspaceApiController(
            DomainCrudHelper crud,
            CourseOfferingRepository offerings,
            EnrollmentRepository enrollments,
            AttendanceRepository attendances,
            FinalResultRepository finalResults
    ) {
        this.crud = crud;
        this.offerings = offerings;
        this.enrollments = enrollments;
        this.attendances = attendances;
        this.finalResults = finalResults;
    }

    // --- FacultyOffering (offerings) ---
    @GetMapping("/offerings")
    public List<CourseOffering> list_offerings() { return crud.list(offerings); }

    @GetMapping("/offerings/count")
    public Map<String, Object> count_offerings() { return crud.count(offerings, "FacultyOffering"); }

    @GetMapping("/offerings/search")
    public List<CourseOffering> search_offerings(@RequestParam(required = false) String q) { return crud.search(offerings, q); }

    @GetMapping("/offerings/{id}")
    public CourseOffering get_offerings(@PathVariable String id) { return crud.getById(offerings, id, "FacultyOffering"); }

    @GetMapping("/offerings/{id}/exists")
    public Map<String, Object> exists_offerings(@PathVariable String id) { return crud.exists(offerings, id, "FacultyOffering"); }

    @PostMapping("/offerings")
    @Transactional
    public CourseOffering create_offerings(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(offerings, CourseOffering.class, body, "FacultyOffering", auth != null ? auth.getName() : "api"); }

    @PostMapping("/offerings/bulk")
    @Transactional
    public List<CourseOffering> bulk_offerings(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(offerings, CourseOffering.class, body, "FacultyOffering", auth != null ? auth.getName() : "api"); }

    @PutMapping("/offerings/{id}")
    @Transactional
    public CourseOffering replace_offerings(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(offerings, CourseOffering.class, id, body, "FacultyOffering", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/offerings/{id}")
    @Transactional
    public CourseOffering patch_offerings(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(offerings, CourseOffering.class, id, body, "FacultyOffering", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/offerings/{id}")
    @Transactional
    public Map<String, Object> delete_offerings(@PathVariable String id, Authentication auth) { return crud.delete(offerings, id, "FacultyOffering", auth != null ? auth.getName() : "api"); }


    // --- FacultyEnrollment (enrollments) ---
    @GetMapping("/enrollments")
    public List<Enrollment> list_enrollments() { return crud.list(enrollments); }

    @GetMapping("/enrollments/count")
    public Map<String, Object> count_enrollments() { return crud.count(enrollments, "FacultyEnrollment"); }

    @GetMapping("/enrollments/search")
    public List<Enrollment> search_enrollments(@RequestParam(required = false) String q) { return crud.search(enrollments, q); }

    @GetMapping("/enrollments/{id}")
    public Enrollment get_enrollments(@PathVariable String id) { return crud.getById(enrollments, id, "FacultyEnrollment"); }

    @GetMapping("/enrollments/{id}/exists")
    public Map<String, Object> exists_enrollments(@PathVariable String id) { return crud.exists(enrollments, id, "FacultyEnrollment"); }

    @PostMapping("/enrollments")
    @Transactional
    public Enrollment create_enrollments(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(enrollments, Enrollment.class, body, "FacultyEnrollment", auth != null ? auth.getName() : "api"); }

    @PostMapping("/enrollments/bulk")
    @Transactional
    public List<Enrollment> bulk_enrollments(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(enrollments, Enrollment.class, body, "FacultyEnrollment", auth != null ? auth.getName() : "api"); }

    @PutMapping("/enrollments/{id}")
    @Transactional
    public Enrollment replace_enrollments(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(enrollments, Enrollment.class, id, body, "FacultyEnrollment", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/enrollments/{id}")
    @Transactional
    public Enrollment patch_enrollments(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(enrollments, Enrollment.class, id, body, "FacultyEnrollment", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/enrollments/{id}")
    @Transactional
    public Map<String, Object> delete_enrollments(@PathVariable String id, Authentication auth) { return crud.delete(enrollments, id, "FacultyEnrollment", auth != null ? auth.getName() : "api"); }


    // --- FacultyAttendance (attendance) ---
    @GetMapping("/attendance")
    public List<Attendance> list_attendance() { return crud.list(attendances); }

    @GetMapping("/attendance/count")
    public Map<String, Object> count_attendance() { return crud.count(attendances, "FacultyAttendance"); }

    @GetMapping("/attendance/search")
    public List<Attendance> search_attendance(@RequestParam(required = false) String q) { return crud.search(attendances, q); }

    @GetMapping("/attendance/{id}")
    public Attendance get_attendance(@PathVariable String id) { return crud.getById(attendances, id, "FacultyAttendance"); }

    @GetMapping("/attendance/{id}/exists")
    public Map<String, Object> exists_attendance(@PathVariable String id) { return crud.exists(attendances, id, "FacultyAttendance"); }

    @PostMapping("/attendance")
    @Transactional
    public Attendance create_attendance(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(attendances, Attendance.class, body, "FacultyAttendance", auth != null ? auth.getName() : "api"); }

    @PostMapping("/attendance/bulk")
    @Transactional
    public List<Attendance> bulk_attendance(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(attendances, Attendance.class, body, "FacultyAttendance", auth != null ? auth.getName() : "api"); }

    @PutMapping("/attendance/{id}")
    @Transactional
    public Attendance replace_attendance(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(attendances, Attendance.class, id, body, "FacultyAttendance", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/attendance/{id}")
    @Transactional
    public Attendance patch_attendance(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(attendances, Attendance.class, id, body, "FacultyAttendance", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/attendance/{id}")
    @Transactional
    public Map<String, Object> delete_attendance(@PathVariable String id, Authentication auth) { return crud.delete(attendances, id, "FacultyAttendance", auth != null ? auth.getName() : "api"); }


    // --- FacultyResult (results) ---
    @GetMapping("/results")
    public List<FinalResult> list_results() { return crud.list(finalResults); }

    @GetMapping("/results/count")
    public Map<String, Object> count_results() { return crud.count(finalResults, "FacultyResult"); }

    @GetMapping("/results/search")
    public List<FinalResult> search_results(@RequestParam(required = false) String q) { return crud.search(finalResults, q); }

    @GetMapping("/results/{id}")
    public FinalResult get_results(@PathVariable String id) { return crud.getById(finalResults, id, "FacultyResult"); }

    @GetMapping("/results/{id}/exists")
    public Map<String, Object> exists_results(@PathVariable String id) { return crud.exists(finalResults, id, "FacultyResult"); }

    @PostMapping("/results")
    @Transactional
    public FinalResult create_results(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(finalResults, FinalResult.class, body, "FacultyResult", auth != null ? auth.getName() : "api"); }

    @PostMapping("/results/bulk")
    @Transactional
    public List<FinalResult> bulk_results(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(finalResults, FinalResult.class, body, "FacultyResult", auth != null ? auth.getName() : "api"); }

    @PutMapping("/results/{id}")
    @Transactional
    public FinalResult replace_results(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(finalResults, FinalResult.class, id, body, "FacultyResult", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/results/{id}")
    @Transactional
    public FinalResult patch_results(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(finalResults, FinalResult.class, id, body, "FacultyResult", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/results/{id}")
    @Transactional
    public Map<String, Object> delete_results(@PathVariable String id, Authentication auth) { return crud.delete(finalResults, id, "FacultyResult", auth != null ? auth.getName() : "api"); }

}
