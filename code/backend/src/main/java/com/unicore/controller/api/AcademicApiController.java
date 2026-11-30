package com.unicore.controller.api;

import com.unicore.entity.Department;
import com.unicore.repository.DepartmentRepository;
import com.unicore.entity.Program;
import com.unicore.repository.ProgramRepository;
import com.unicore.entity.Semester;
import com.unicore.repository.SemesterRepository;
import com.unicore.entity.Course;
import com.unicore.repository.CourseRepository;
import com.unicore.entity.CourseOffering;
import com.unicore.repository.CourseOfferingRepository;
import com.unicore.entity.Enrollment;
import com.unicore.repository.EnrollmentRepository;
import com.unicore.entity.Attendance;
import com.unicore.repository.AttendanceRepository;
import com.unicore.entity.GradeScale;
import com.unicore.repository.GradeScaleRepository;
import com.unicore.entity.FinalResult;
import com.unicore.repository.FinalResultRepository;
import com.unicore.service.DomainCrudHelper;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/v1/academics")
public class AcademicApiController {

    private final DomainCrudHelper crud;
    private final DepartmentRepository departments;
    private final ProgramRepository programs;
    private final SemesterRepository semesters;
    private final CourseRepository courses;
    private final CourseOfferingRepository offerings;
    private final EnrollmentRepository enrollments;
    private final AttendanceRepository attendances;
    private final GradeScaleRepository gradeScales;
    private final FinalResultRepository finalResults;

    public AcademicApiController(
            DomainCrudHelper crud,
            DepartmentRepository departments,
            ProgramRepository programs,
            SemesterRepository semesters,
            CourseRepository courses,
            CourseOfferingRepository offerings,
            EnrollmentRepository enrollments,
            AttendanceRepository attendances,
            GradeScaleRepository gradeScales,
            FinalResultRepository finalResults
    ) {
        this.crud = crud;
        this.departments = departments;
        this.programs = programs;
        this.semesters = semesters;
        this.courses = courses;
        this.offerings = offerings;
        this.enrollments = enrollments;
        this.attendances = attendances;
        this.gradeScales = gradeScales;
        this.finalResults = finalResults;
    }

    // --- Department (departments) ---
    @GetMapping("/departments")
    public List<Department> list_departments() { return crud.list(departments); }

    @GetMapping("/departments/count")
    public Map<String, Object> count_departments() { return crud.count(departments, "Department"); }

    @GetMapping("/departments/search")
    public List<Department> search_departments(@RequestParam(required = false) String q) { return crud.search(departments, q); }

    @GetMapping("/departments/{id}")
    public Department get_departments(@PathVariable String id) { return crud.getById(departments, id, "Department"); }

    @GetMapping("/departments/{id}/exists")
    public Map<String, Object> exists_departments(@PathVariable String id) { return crud.exists(departments, id, "Department"); }

    @PostMapping("/departments")
    @Transactional
    public Department create_departments(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(departments, Department.class, body, "Department", auth != null ? auth.getName() : "api"); }

    @PostMapping("/departments/bulk")
    @Transactional
    public List<Department> bulk_departments(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(departments, Department.class, body, "Department", auth != null ? auth.getName() : "api"); }

    @PutMapping("/departments/{id}")
    @Transactional
    public Department replace_departments(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(departments, Department.class, id, body, "Department", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/departments/{id}")
    @Transactional
    public Department patch_departments(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(departments, Department.class, id, body, "Department", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/departments/{id}")
    @Transactional
    public Map<String, Object> delete_departments(@PathVariable String id, Authentication auth) { return crud.delete(departments, id, "Department", auth != null ? auth.getName() : "api"); }


    // --- Program (programs) ---
    @GetMapping("/programs")
    public List<Program> list_programs() { return crud.list(programs); }

    @GetMapping("/programs/count")
    public Map<String, Object> count_programs() { return crud.count(programs, "Program"); }

    @GetMapping("/programs/search")
    public List<Program> search_programs(@RequestParam(required = false) String q) { return crud.search(programs, q); }

    @GetMapping("/programs/{id}")
    public Program get_programs(@PathVariable String id) { return crud.getById(programs, id, "Program"); }

    @GetMapping("/programs/{id}/exists")
    public Map<String, Object> exists_programs(@PathVariable String id) { return crud.exists(programs, id, "Program"); }

    @PostMapping("/programs")
    @Transactional
    public Program create_programs(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(programs, Program.class, body, "Program", auth != null ? auth.getName() : "api"); }

    @PostMapping("/programs/bulk")
    @Transactional
    public List<Program> bulk_programs(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(programs, Program.class, body, "Program", auth != null ? auth.getName() : "api"); }

    @PutMapping("/programs/{id}")
    @Transactional
    public Program replace_programs(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(programs, Program.class, id, body, "Program", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/programs/{id}")
    @Transactional
    public Program patch_programs(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(programs, Program.class, id, body, "Program", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/programs/{id}")
    @Transactional
    public Map<String, Object> delete_programs(@PathVariable String id, Authentication auth) { return crud.delete(programs, id, "Program", auth != null ? auth.getName() : "api"); }


    // --- Semester (semesters) ---
    @GetMapping("/semesters")
    public List<Semester> list_semesters() { return crud.list(semesters); }

    @GetMapping("/semesters/count")
    public Map<String, Object> count_semesters() { return crud.count(semesters, "Semester"); }

    @GetMapping("/semesters/search")
    public List<Semester> search_semesters(@RequestParam(required = false) String q) { return crud.search(semesters, q); }

    @GetMapping("/semesters/{id}")
    public Semester get_semesters(@PathVariable String id) { return crud.getById(semesters, id, "Semester"); }

    @GetMapping("/semesters/{id}/exists")
    public Map<String, Object> exists_semesters(@PathVariable String id) { return crud.exists(semesters, id, "Semester"); }

    @PostMapping("/semesters")
    @Transactional
    public Semester create_semesters(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(semesters, Semester.class, body, "Semester", auth != null ? auth.getName() : "api"); }

    @PostMapping("/semesters/bulk")
    @Transactional
    public List<Semester> bulk_semesters(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(semesters, Semester.class, body, "Semester", auth != null ? auth.getName() : "api"); }

    @PutMapping("/semesters/{id}")
    @Transactional
    public Semester replace_semesters(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(semesters, Semester.class, id, body, "Semester", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/semesters/{id}")
    @Transactional
    public Semester patch_semesters(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(semesters, Semester.class, id, body, "Semester", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/semesters/{id}")
    @Transactional
    public Map<String, Object> delete_semesters(@PathVariable String id, Authentication auth) { return crud.delete(semesters, id, "Semester", auth != null ? auth.getName() : "api"); }


    // --- Course (courses) ---
    @GetMapping("/courses")
    public List<Course> list_courses() { return crud.list(courses); }

    @GetMapping("/courses/count")
    public Map<String, Object> count_courses() { return crud.count(courses, "Course"); }

    @GetMapping("/courses/search")
    public List<Course> search_courses(@RequestParam(required = false) String q) { return crud.search(courses, q); }

    @GetMapping("/courses/{id}")
    public Course get_courses(@PathVariable String id) { return crud.getById(courses, id, "Course"); }

    @GetMapping("/courses/{id}/exists")
    public Map<String, Object> exists_courses(@PathVariable String id) { return crud.exists(courses, id, "Course"); }

    @PostMapping("/courses")
    @Transactional
    public Course create_courses(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(courses, Course.class, body, "Course", auth != null ? auth.getName() : "api"); }

    @PostMapping("/courses/bulk")
    @Transactional
    public List<Course> bulk_courses(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(courses, Course.class, body, "Course", auth != null ? auth.getName() : "api"); }

    @PutMapping("/courses/{id}")
    @Transactional
    public Course replace_courses(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(courses, Course.class, id, body, "Course", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/courses/{id}")
    @Transactional
    public Course patch_courses(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(courses, Course.class, id, body, "Course", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/courses/{id}")
    @Transactional
    public Map<String, Object> delete_courses(@PathVariable String id, Authentication auth) { return crud.delete(courses, id, "Course", auth != null ? auth.getName() : "api"); }


    // --- CourseOffering (offerings) ---
    @GetMapping("/offerings")
    public List<CourseOffering> list_offerings() { return crud.list(offerings); }

    @GetMapping("/offerings/count")
    public Map<String, Object> count_offerings() { return crud.count(offerings, "CourseOffering"); }

    @GetMapping("/offerings/search")
    public List<CourseOffering> search_offerings(@RequestParam(required = false) String q) { return crud.search(offerings, q); }

    @GetMapping("/offerings/{id}")
    public CourseOffering get_offerings(@PathVariable String id) { return crud.getById(offerings, id, "CourseOffering"); }

    @GetMapping("/offerings/{id}/exists")
    public Map<String, Object> exists_offerings(@PathVariable String id) { return crud.exists(offerings, id, "CourseOffering"); }

    @PostMapping("/offerings")
    @Transactional
    public CourseOffering create_offerings(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(offerings, CourseOffering.class, body, "CourseOffering", auth != null ? auth.getName() : "api"); }

    @PostMapping("/offerings/bulk")
    @Transactional
    public List<CourseOffering> bulk_offerings(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(offerings, CourseOffering.class, body, "CourseOffering", auth != null ? auth.getName() : "api"); }

    @PutMapping("/offerings/{id}")
    @Transactional
    public CourseOffering replace_offerings(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(offerings, CourseOffering.class, id, body, "CourseOffering", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/offerings/{id}")
    @Transactional
    public CourseOffering patch_offerings(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(offerings, CourseOffering.class, id, body, "CourseOffering", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/offerings/{id}")
    @Transactional
    public Map<String, Object> delete_offerings(@PathVariable String id, Authentication auth) { return crud.delete(offerings, id, "CourseOffering", auth != null ? auth.getName() : "api"); }


    // --- Enrollment (enrollments) ---
    @GetMapping("/enrollments")
    public List<Enrollment> list_enrollments() { return crud.list(enrollments); }

    @GetMapping("/enrollments/count")
    public Map<String, Object> count_enrollments() { return crud.count(enrollments, "Enrollment"); }

    @GetMapping("/enrollments/search")
    public List<Enrollment> search_enrollments(@RequestParam(required = false) String q) { return crud.search(enrollments, q); }

    @GetMapping("/enrollments/{id}")
    public Enrollment get_enrollments(@PathVariable String id) { return crud.getById(enrollments, id, "Enrollment"); }

    @GetMapping("/enrollments/{id}/exists")
    public Map<String, Object> exists_enrollments(@PathVariable String id) { return crud.exists(enrollments, id, "Enrollment"); }

    @PostMapping("/enrollments")
    @Transactional
    public Enrollment create_enrollments(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(enrollments, Enrollment.class, body, "Enrollment", auth != null ? auth.getName() : "api"); }

    @PostMapping("/enrollments/bulk")
    @Transactional
    public List<Enrollment> bulk_enrollments(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(enrollments, Enrollment.class, body, "Enrollment", auth != null ? auth.getName() : "api"); }

    @PutMapping("/enrollments/{id}")
    @Transactional
    public Enrollment replace_enrollments(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(enrollments, Enrollment.class, id, body, "Enrollment", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/enrollments/{id}")
    @Transactional
    public Enrollment patch_enrollments(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(enrollments, Enrollment.class, id, body, "Enrollment", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/enrollments/{id}")
    @Transactional
    public Map<String, Object> delete_enrollments(@PathVariable String id, Authentication auth) { return crud.delete(enrollments, id, "Enrollment", auth != null ? auth.getName() : "api"); }


    // --- Attendance (attendance) ---
    @GetMapping("/attendance")
    public List<Attendance> list_attendance() { return crud.list(attendances); }

    @GetMapping("/attendance/count")
    public Map<String, Object> count_attendance() { return crud.count(attendances, "Attendance"); }

    @GetMapping("/attendance/search")
    public List<Attendance> search_attendance(@RequestParam(required = false) String q) { return crud.search(attendances, q); }

    @GetMapping("/attendance/{id}")
    public Attendance get_attendance(@PathVariable String id) { return crud.getById(attendances, id, "Attendance"); }

    @GetMapping("/attendance/{id}/exists")
    public Map<String, Object> exists_attendance(@PathVariable String id) { return crud.exists(attendances, id, "Attendance"); }

    @PostMapping("/attendance")
    @Transactional
    public Attendance create_attendance(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(attendances, Attendance.class, body, "Attendance", auth != null ? auth.getName() : "api"); }

    @PostMapping("/attendance/bulk")
    @Transactional
    public List<Attendance> bulk_attendance(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(attendances, Attendance.class, body, "Attendance", auth != null ? auth.getName() : "api"); }

    @PutMapping("/attendance/{id}")
    @Transactional
    public Attendance replace_attendance(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(attendances, Attendance.class, id, body, "Attendance", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/attendance/{id}")
    @Transactional
    public Attendance patch_attendance(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(attendances, Attendance.class, id, body, "Attendance", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/attendance/{id}")
    @Transactional
    public Map<String, Object> delete_attendance(@PathVariable String id, Authentication auth) { return crud.delete(attendances, id, "Attendance", auth != null ? auth.getName() : "api"); }


    // --- GradeScale (grade-scales) ---
    @GetMapping("/grade-scales")
    public List<GradeScale> list_grade_scales() { return crud.list(gradeScales); }

    @GetMapping("/grade-scales/count")
    public Map<String, Object> count_grade_scales() { return crud.count(gradeScales, "GradeScale"); }

    @GetMapping("/grade-scales/search")
    public List<GradeScale> search_grade_scales(@RequestParam(required = false) String q) { return crud.search(gradeScales, q); }

    @GetMapping("/grade-scales/{id}")
    public GradeScale get_grade_scales(@PathVariable String id) { return crud.getById(gradeScales, id, "GradeScale"); }

    @GetMapping("/grade-scales/{id}/exists")
    public Map<String, Object> exists_grade_scales(@PathVariable String id) { return crud.exists(gradeScales, id, "GradeScale"); }

    @PostMapping("/grade-scales")
    @Transactional
    public GradeScale create_grade_scales(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(gradeScales, GradeScale.class, body, "GradeScale", auth != null ? auth.getName() : "api"); }

    @PostMapping("/grade-scales/bulk")
    @Transactional
    public List<GradeScale> bulk_grade_scales(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(gradeScales, GradeScale.class, body, "GradeScale", auth != null ? auth.getName() : "api"); }

    @PutMapping("/grade-scales/{id}")
    @Transactional
    public GradeScale replace_grade_scales(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(gradeScales, GradeScale.class, id, body, "GradeScale", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/grade-scales/{id}")
    @Transactional
    public GradeScale patch_grade_scales(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(gradeScales, GradeScale.class, id, body, "GradeScale", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/grade-scales/{id}")
    @Transactional
    public Map<String, Object> delete_grade_scales(@PathVariable String id, Authentication auth) { return crud.delete(gradeScales, id, "GradeScale", auth != null ? auth.getName() : "api"); }


    // --- FinalResult (final-results) ---
    @GetMapping("/final-results")
    public List<FinalResult> list_final_results() { return crud.list(finalResults); }

    @GetMapping("/final-results/count")
    public Map<String, Object> count_final_results() { return crud.count(finalResults, "FinalResult"); }

    @GetMapping("/final-results/search")
    public List<FinalResult> search_final_results(@RequestParam(required = false) String q) { return crud.search(finalResults, q); }

    @GetMapping("/final-results/{id}")
    public FinalResult get_final_results(@PathVariable String id) { return crud.getById(finalResults, id, "FinalResult"); }

    @GetMapping("/final-results/{id}/exists")
    public Map<String, Object> exists_final_results(@PathVariable String id) { return crud.exists(finalResults, id, "FinalResult"); }

    @PostMapping("/final-results")
    @Transactional
    public FinalResult create_final_results(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(finalResults, FinalResult.class, body, "FinalResult", auth != null ? auth.getName() : "api"); }

    @PostMapping("/final-results/bulk")
    @Transactional
    public List<FinalResult> bulk_final_results(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(finalResults, FinalResult.class, body, "FinalResult", auth != null ? auth.getName() : "api"); }

    @PutMapping("/final-results/{id}")
    @Transactional
    public FinalResult replace_final_results(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(finalResults, FinalResult.class, id, body, "FinalResult", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/final-results/{id}")
    @Transactional
    public FinalResult patch_final_results(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(finalResults, FinalResult.class, id, body, "FinalResult", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/final-results/{id}")
    @Transactional
    public Map<String, Object> delete_final_results(@PathVariable String id, Authentication auth) { return crud.delete(finalResults, id, "FinalResult", auth != null ? auth.getName() : "api"); }

}
