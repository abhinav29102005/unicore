package com.unicore.controller.api;

import com.unicore.entity.HostelRoom;
import com.unicore.repository.HostelRoomRepository;
import com.unicore.entity.HostelBed;
import com.unicore.repository.HostelBedRepository;
import com.unicore.entity.HostelAllocation;
import com.unicore.repository.HostelAllocationRepository;
import com.unicore.entity.LibraryIssue;
import com.unicore.repository.LibraryIssueRepository;
import com.unicore.entity.LibraryFine;
import com.unicore.repository.LibraryFineRepository;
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
@RequestMapping("/api/staff/v1")
public class StaffWorkspaceApiController {

    private final DomainCrudHelper crud;
    private final HostelRoomRepository hostelRooms;
    private final HostelBedRepository hostelBeds;
    private final HostelAllocationRepository hostelAllocations;
    private final LibraryIssueRepository issues;
    private final LibraryFineRepository fines;
    private final GatePassRepository gatePasses;
    private final MessRebateRepository messRebates;

    public StaffWorkspaceApiController(
            DomainCrudHelper crud,
            HostelRoomRepository hostelRooms,
            HostelBedRepository hostelBeds,
            HostelAllocationRepository hostelAllocations,
            LibraryIssueRepository issues,
            LibraryFineRepository fines,
            GatePassRepository gatePasses,
            MessRebateRepository messRebates
    ) {
        this.crud = crud;
        this.hostelRooms = hostelRooms;
        this.hostelBeds = hostelBeds;
        this.hostelAllocations = hostelAllocations;
        this.issues = issues;
        this.fines = fines;
        this.gatePasses = gatePasses;
        this.messRebates = messRebates;
    }

    // --- StaffHostelRoom (hostel-rooms) ---
    @GetMapping("/hostel-rooms")
    public List<HostelRoom> list_hostel_rooms() { return crud.list(hostelRooms); }

    @GetMapping("/hostel-rooms/count")
    public Map<String, Object> count_hostel_rooms() { return crud.count(hostelRooms, "StaffHostelRoom"); }

    @GetMapping("/hostel-rooms/search")
    public List<HostelRoom> search_hostel_rooms(@RequestParam(required = false) String q) { return crud.search(hostelRooms, q); }

    @GetMapping("/hostel-rooms/{id}")
    public HostelRoom get_hostel_rooms(@PathVariable String id) { return crud.getById(hostelRooms, id, "StaffHostelRoom"); }

    @GetMapping("/hostel-rooms/{id}/exists")
    public Map<String, Object> exists_hostel_rooms(@PathVariable String id) { return crud.exists(hostelRooms, id, "StaffHostelRoom"); }

    @PostMapping("/hostel-rooms")
    @Transactional
    public HostelRoom create_hostel_rooms(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(hostelRooms, HostelRoom.class, body, "StaffHostelRoom", auth != null ? auth.getName() : "api"); }

    @PostMapping("/hostel-rooms/bulk")
    @Transactional
    public List<HostelRoom> bulk_hostel_rooms(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(hostelRooms, HostelRoom.class, body, "StaffHostelRoom", auth != null ? auth.getName() : "api"); }

    @PutMapping("/hostel-rooms/{id}")
    @Transactional
    public HostelRoom replace_hostel_rooms(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(hostelRooms, HostelRoom.class, id, body, "StaffHostelRoom", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/hostel-rooms/{id}")
    @Transactional
    public HostelRoom patch_hostel_rooms(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(hostelRooms, HostelRoom.class, id, body, "StaffHostelRoom", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/hostel-rooms/{id}")
    @Transactional
    public Map<String, Object> delete_hostel_rooms(@PathVariable String id, Authentication auth) { return crud.delete(hostelRooms, id, "StaffHostelRoom", auth != null ? auth.getName() : "api"); }


    // --- StaffHostelBed (hostel-beds) ---
    @GetMapping("/hostel-beds")
    public List<HostelBed> list_hostel_beds() { return crud.list(hostelBeds); }

    @GetMapping("/hostel-beds/count")
    public Map<String, Object> count_hostel_beds() { return crud.count(hostelBeds, "StaffHostelBed"); }

    @GetMapping("/hostel-beds/search")
    public List<HostelBed> search_hostel_beds(@RequestParam(required = false) String q) { return crud.search(hostelBeds, q); }

    @GetMapping("/hostel-beds/{id}")
    public HostelBed get_hostel_beds(@PathVariable String id) { return crud.getById(hostelBeds, id, "StaffHostelBed"); }

    @GetMapping("/hostel-beds/{id}/exists")
    public Map<String, Object> exists_hostel_beds(@PathVariable String id) { return crud.exists(hostelBeds, id, "StaffHostelBed"); }

    @PostMapping("/hostel-beds")
    @Transactional
    public HostelBed create_hostel_beds(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(hostelBeds, HostelBed.class, body, "StaffHostelBed", auth != null ? auth.getName() : "api"); }

    @PostMapping("/hostel-beds/bulk")
    @Transactional
    public List<HostelBed> bulk_hostel_beds(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(hostelBeds, HostelBed.class, body, "StaffHostelBed", auth != null ? auth.getName() : "api"); }

    @PutMapping("/hostel-beds/{id}")
    @Transactional
    public HostelBed replace_hostel_beds(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(hostelBeds, HostelBed.class, id, body, "StaffHostelBed", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/hostel-beds/{id}")
    @Transactional
    public HostelBed patch_hostel_beds(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(hostelBeds, HostelBed.class, id, body, "StaffHostelBed", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/hostel-beds/{id}")
    @Transactional
    public Map<String, Object> delete_hostel_beds(@PathVariable String id, Authentication auth) { return crud.delete(hostelBeds, id, "StaffHostelBed", auth != null ? auth.getName() : "api"); }


    // --- StaffHostelAllocation (hostel-allocations) ---
    @GetMapping("/hostel-allocations")
    public List<HostelAllocation> list_hostel_allocations() { return crud.list(hostelAllocations); }

    @GetMapping("/hostel-allocations/count")
    public Map<String, Object> count_hostel_allocations() { return crud.count(hostelAllocations, "StaffHostelAllocation"); }

    @GetMapping("/hostel-allocations/search")
    public List<HostelAllocation> search_hostel_allocations(@RequestParam(required = false) String q) { return crud.search(hostelAllocations, q); }

    @GetMapping("/hostel-allocations/{id}")
    public HostelAllocation get_hostel_allocations(@PathVariable String id) { return crud.getById(hostelAllocations, id, "StaffHostelAllocation"); }

    @GetMapping("/hostel-allocations/{id}/exists")
    public Map<String, Object> exists_hostel_allocations(@PathVariable String id) { return crud.exists(hostelAllocations, id, "StaffHostelAllocation"); }

    @PostMapping("/hostel-allocations")
    @Transactional
    public HostelAllocation create_hostel_allocations(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(hostelAllocations, HostelAllocation.class, body, "StaffHostelAllocation", auth != null ? auth.getName() : "api"); }

    @PostMapping("/hostel-allocations/bulk")
    @Transactional
    public List<HostelAllocation> bulk_hostel_allocations(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(hostelAllocations, HostelAllocation.class, body, "StaffHostelAllocation", auth != null ? auth.getName() : "api"); }

    @PutMapping("/hostel-allocations/{id}")
    @Transactional
    public HostelAllocation replace_hostel_allocations(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(hostelAllocations, HostelAllocation.class, id, body, "StaffHostelAllocation", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/hostel-allocations/{id}")
    @Transactional
    public HostelAllocation patch_hostel_allocations(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(hostelAllocations, HostelAllocation.class, id, body, "StaffHostelAllocation", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/hostel-allocations/{id}")
    @Transactional
    public Map<String, Object> delete_hostel_allocations(@PathVariable String id, Authentication auth) { return crud.delete(hostelAllocations, id, "StaffHostelAllocation", auth != null ? auth.getName() : "api"); }


    // --- StaffLibraryIssue (library-issues) ---
    @GetMapping("/library-issues")
    public List<LibraryIssue> list_library_issues() { return crud.list(issues); }

    @GetMapping("/library-issues/count")
    public Map<String, Object> count_library_issues() { return crud.count(issues, "StaffLibraryIssue"); }

    @GetMapping("/library-issues/search")
    public List<LibraryIssue> search_library_issues(@RequestParam(required = false) String q) { return crud.search(issues, q); }

    @GetMapping("/library-issues/{id}")
    public LibraryIssue get_library_issues(@PathVariable String id) { return crud.getById(issues, id, "StaffLibraryIssue"); }

    @GetMapping("/library-issues/{id}/exists")
    public Map<String, Object> exists_library_issues(@PathVariable String id) { return crud.exists(issues, id, "StaffLibraryIssue"); }

    @PostMapping("/library-issues")
    @Transactional
    public LibraryIssue create_library_issues(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(issues, LibraryIssue.class, body, "StaffLibraryIssue", auth != null ? auth.getName() : "api"); }

    @PostMapping("/library-issues/bulk")
    @Transactional
    public List<LibraryIssue> bulk_library_issues(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(issues, LibraryIssue.class, body, "StaffLibraryIssue", auth != null ? auth.getName() : "api"); }

    @PutMapping("/library-issues/{id}")
    @Transactional
    public LibraryIssue replace_library_issues(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(issues, LibraryIssue.class, id, body, "StaffLibraryIssue", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/library-issues/{id}")
    @Transactional
    public LibraryIssue patch_library_issues(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(issues, LibraryIssue.class, id, body, "StaffLibraryIssue", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/library-issues/{id}")
    @Transactional
    public Map<String, Object> delete_library_issues(@PathVariable String id, Authentication auth) { return crud.delete(issues, id, "StaffLibraryIssue", auth != null ? auth.getName() : "api"); }


    // --- StaffLibraryFine (library-fines) ---
    @GetMapping("/library-fines")
    public List<LibraryFine> list_library_fines() { return crud.list(fines); }

    @GetMapping("/library-fines/count")
    public Map<String, Object> count_library_fines() { return crud.count(fines, "StaffLibraryFine"); }

    @GetMapping("/library-fines/search")
    public List<LibraryFine> search_library_fines(@RequestParam(required = false) String q) { return crud.search(fines, q); }

    @GetMapping("/library-fines/{id}")
    public LibraryFine get_library_fines(@PathVariable String id) { return crud.getById(fines, id, "StaffLibraryFine"); }

    @GetMapping("/library-fines/{id}/exists")
    public Map<String, Object> exists_library_fines(@PathVariable String id) { return crud.exists(fines, id, "StaffLibraryFine"); }

    @PostMapping("/library-fines")
    @Transactional
    public LibraryFine create_library_fines(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(fines, LibraryFine.class, body, "StaffLibraryFine", auth != null ? auth.getName() : "api"); }

    @PostMapping("/library-fines/bulk")
    @Transactional
    public List<LibraryFine> bulk_library_fines(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(fines, LibraryFine.class, body, "StaffLibraryFine", auth != null ? auth.getName() : "api"); }

    @PutMapping("/library-fines/{id}")
    @Transactional
    public LibraryFine replace_library_fines(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(fines, LibraryFine.class, id, body, "StaffLibraryFine", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/library-fines/{id}")
    @Transactional
    public LibraryFine patch_library_fines(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(fines, LibraryFine.class, id, body, "StaffLibraryFine", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/library-fines/{id}")
    @Transactional
    public Map<String, Object> delete_library_fines(@PathVariable String id, Authentication auth) { return crud.delete(fines, id, "StaffLibraryFine", auth != null ? auth.getName() : "api"); }


    // --- StaffGatePass (gate-passes) ---
    @GetMapping("/gate-passes")
    public List<GatePass> list_gate_passes() { return crud.list(gatePasses); }

    @GetMapping("/gate-passes/count")
    public Map<String, Object> count_gate_passes() { return crud.count(gatePasses, "StaffGatePass"); }

    @GetMapping("/gate-passes/search")
    public List<GatePass> search_gate_passes(@RequestParam(required = false) String q) { return crud.search(gatePasses, q); }

    @GetMapping("/gate-passes/{id}")
    public GatePass get_gate_passes(@PathVariable String id) { return crud.getById(gatePasses, id, "StaffGatePass"); }

    @GetMapping("/gate-passes/{id}/exists")
    public Map<String, Object> exists_gate_passes(@PathVariable String id) { return crud.exists(gatePasses, id, "StaffGatePass"); }

    @PostMapping("/gate-passes")
    @Transactional
    public GatePass create_gate_passes(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(gatePasses, GatePass.class, body, "StaffGatePass", auth != null ? auth.getName() : "api"); }

    @PostMapping("/gate-passes/bulk")
    @Transactional
    public List<GatePass> bulk_gate_passes(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(gatePasses, GatePass.class, body, "StaffGatePass", auth != null ? auth.getName() : "api"); }

    @PutMapping("/gate-passes/{id}")
    @Transactional
    public GatePass replace_gate_passes(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(gatePasses, GatePass.class, id, body, "StaffGatePass", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/gate-passes/{id}")
    @Transactional
    public GatePass patch_gate_passes(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(gatePasses, GatePass.class, id, body, "StaffGatePass", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/gate-passes/{id}")
    @Transactional
    public Map<String, Object> delete_gate_passes(@PathVariable String id, Authentication auth) { return crud.delete(gatePasses, id, "StaffGatePass", auth != null ? auth.getName() : "api"); }


    // --- StaffMessRebate (mess-rebates) ---
    @GetMapping("/mess-rebates")
    public List<MessRebate> list_mess_rebates() { return crud.list(messRebates); }

    @GetMapping("/mess-rebates/count")
    public Map<String, Object> count_mess_rebates() { return crud.count(messRebates, "StaffMessRebate"); }

    @GetMapping("/mess-rebates/search")
    public List<MessRebate> search_mess_rebates(@RequestParam(required = false) String q) { return crud.search(messRebates, q); }

    @GetMapping("/mess-rebates/{id}")
    public MessRebate get_mess_rebates(@PathVariable String id) { return crud.getById(messRebates, id, "StaffMessRebate"); }

    @GetMapping("/mess-rebates/{id}/exists")
    public Map<String, Object> exists_mess_rebates(@PathVariable String id) { return crud.exists(messRebates, id, "StaffMessRebate"); }

    @PostMapping("/mess-rebates")
    @Transactional
    public MessRebate create_mess_rebates(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(messRebates, MessRebate.class, body, "StaffMessRebate", auth != null ? auth.getName() : "api"); }

    @PostMapping("/mess-rebates/bulk")
    @Transactional
    public List<MessRebate> bulk_mess_rebates(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(messRebates, MessRebate.class, body, "StaffMessRebate", auth != null ? auth.getName() : "api"); }

    @PutMapping("/mess-rebates/{id}")
    @Transactional
    public MessRebate replace_mess_rebates(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(messRebates, MessRebate.class, id, body, "StaffMessRebate", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/mess-rebates/{id}")
    @Transactional
    public MessRebate patch_mess_rebates(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(messRebates, MessRebate.class, id, body, "StaffMessRebate", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/mess-rebates/{id}")
    @Transactional
    public Map<String, Object> delete_mess_rebates(@PathVariable String id, Authentication auth) { return crud.delete(messRebates, id, "StaffMessRebate", auth != null ? auth.getName() : "api"); }

}
