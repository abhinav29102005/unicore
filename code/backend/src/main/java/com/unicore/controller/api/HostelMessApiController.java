package com.unicore.controller.api;

import com.unicore.entity.Hostel;
import com.unicore.repository.HostelRepository;
import com.unicore.entity.HostelBlock;
import com.unicore.repository.HostelBlockRepository;
import com.unicore.entity.HostelRoom;
import com.unicore.repository.HostelRoomRepository;
import com.unicore.entity.HostelBed;
import com.unicore.repository.HostelBedRepository;
import com.unicore.entity.HostelAllocation;
import com.unicore.repository.HostelAllocationRepository;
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
@RequestMapping("/api/v1/campus")
public class HostelMessApiController {

    private final DomainCrudHelper crud;
    private final HostelRepository hostels;
    private final HostelBlockRepository hostelBlocks;
    private final HostelRoomRepository hostelRooms;
    private final HostelBedRepository hostelBeds;
    private final HostelAllocationRepository hostelAllocations;
    private final GatePassRepository gatePasses;
    private final MessRebateRepository messRebates;

    public HostelMessApiController(
            DomainCrudHelper crud,
            HostelRepository hostels,
            HostelBlockRepository hostelBlocks,
            HostelRoomRepository hostelRooms,
            HostelBedRepository hostelBeds,
            HostelAllocationRepository hostelAllocations,
            GatePassRepository gatePasses,
            MessRebateRepository messRebates
    ) {
        this.crud = crud;
        this.hostels = hostels;
        this.hostelBlocks = hostelBlocks;
        this.hostelRooms = hostelRooms;
        this.hostelBeds = hostelBeds;
        this.hostelAllocations = hostelAllocations;
        this.gatePasses = gatePasses;
        this.messRebates = messRebates;
    }

    // --- Hostel (hostels) ---
    @GetMapping("/hostels")
    public List<Hostel> list_hostels() { return crud.list(hostels); }

    @GetMapping("/hostels/count")
    public Map<String, Object> count_hostels() { return crud.count(hostels, "Hostel"); }

    @GetMapping("/hostels/search")
    public List<Hostel> search_hostels(@RequestParam(required = false) String q) { return crud.search(hostels, q); }

    @GetMapping("/hostels/{id}")
    public Hostel get_hostels(@PathVariable String id) { return crud.getById(hostels, id, "Hostel"); }

    @GetMapping("/hostels/{id}/exists")
    public Map<String, Object> exists_hostels(@PathVariable String id) { return crud.exists(hostels, id, "Hostel"); }

    @PostMapping("/hostels")
    @Transactional
    public Hostel create_hostels(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(hostels, Hostel.class, body, "Hostel", auth != null ? auth.getName() : "api"); }

    @PostMapping("/hostels/bulk")
    @Transactional
    public List<Hostel> bulk_hostels(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(hostels, Hostel.class, body, "Hostel", auth != null ? auth.getName() : "api"); }

    @PutMapping("/hostels/{id}")
    @Transactional
    public Hostel replace_hostels(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(hostels, Hostel.class, id, body, "Hostel", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/hostels/{id}")
    @Transactional
    public Hostel patch_hostels(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(hostels, Hostel.class, id, body, "Hostel", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/hostels/{id}")
    @Transactional
    public Map<String, Object> delete_hostels(@PathVariable String id, Authentication auth) { return crud.delete(hostels, id, "Hostel", auth != null ? auth.getName() : "api"); }


    // --- HostelBlock (hostel-blocks) ---
    @GetMapping("/hostel-blocks")
    public List<HostelBlock> list_hostel_blocks() { return crud.list(hostelBlocks); }

    @GetMapping("/hostel-blocks/count")
    public Map<String, Object> count_hostel_blocks() { return crud.count(hostelBlocks, "HostelBlock"); }

    @GetMapping("/hostel-blocks/search")
    public List<HostelBlock> search_hostel_blocks(@RequestParam(required = false) String q) { return crud.search(hostelBlocks, q); }

    @GetMapping("/hostel-blocks/{id}")
    public HostelBlock get_hostel_blocks(@PathVariable String id) { return crud.getById(hostelBlocks, id, "HostelBlock"); }

    @GetMapping("/hostel-blocks/{id}/exists")
    public Map<String, Object> exists_hostel_blocks(@PathVariable String id) { return crud.exists(hostelBlocks, id, "HostelBlock"); }

    @PostMapping("/hostel-blocks")
    @Transactional
    public HostelBlock create_hostel_blocks(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(hostelBlocks, HostelBlock.class, body, "HostelBlock", auth != null ? auth.getName() : "api"); }

    @PostMapping("/hostel-blocks/bulk")
    @Transactional
    public List<HostelBlock> bulk_hostel_blocks(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(hostelBlocks, HostelBlock.class, body, "HostelBlock", auth != null ? auth.getName() : "api"); }

    @PutMapping("/hostel-blocks/{id}")
    @Transactional
    public HostelBlock replace_hostel_blocks(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(hostelBlocks, HostelBlock.class, id, body, "HostelBlock", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/hostel-blocks/{id}")
    @Transactional
    public HostelBlock patch_hostel_blocks(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(hostelBlocks, HostelBlock.class, id, body, "HostelBlock", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/hostel-blocks/{id}")
    @Transactional
    public Map<String, Object> delete_hostel_blocks(@PathVariable String id, Authentication auth) { return crud.delete(hostelBlocks, id, "HostelBlock", auth != null ? auth.getName() : "api"); }


    // --- HostelRoom (hostel-rooms) ---
    @GetMapping("/hostel-rooms")
    public List<HostelRoom> list_hostel_rooms() { return crud.list(hostelRooms); }

    @GetMapping("/hostel-rooms/count")
    public Map<String, Object> count_hostel_rooms() { return crud.count(hostelRooms, "HostelRoom"); }

    @GetMapping("/hostel-rooms/search")
    public List<HostelRoom> search_hostel_rooms(@RequestParam(required = false) String q) { return crud.search(hostelRooms, q); }

    @GetMapping("/hostel-rooms/{id}")
    public HostelRoom get_hostel_rooms(@PathVariable String id) { return crud.getById(hostelRooms, id, "HostelRoom"); }

    @GetMapping("/hostel-rooms/{id}/exists")
    public Map<String, Object> exists_hostel_rooms(@PathVariable String id) { return crud.exists(hostelRooms, id, "HostelRoom"); }

    @PostMapping("/hostel-rooms")
    @Transactional
    public HostelRoom create_hostel_rooms(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(hostelRooms, HostelRoom.class, body, "HostelRoom", auth != null ? auth.getName() : "api"); }

    @PostMapping("/hostel-rooms/bulk")
    @Transactional
    public List<HostelRoom> bulk_hostel_rooms(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(hostelRooms, HostelRoom.class, body, "HostelRoom", auth != null ? auth.getName() : "api"); }

    @PutMapping("/hostel-rooms/{id}")
    @Transactional
    public HostelRoom replace_hostel_rooms(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(hostelRooms, HostelRoom.class, id, body, "HostelRoom", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/hostel-rooms/{id}")
    @Transactional
    public HostelRoom patch_hostel_rooms(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(hostelRooms, HostelRoom.class, id, body, "HostelRoom", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/hostel-rooms/{id}")
    @Transactional
    public Map<String, Object> delete_hostel_rooms(@PathVariable String id, Authentication auth) { return crud.delete(hostelRooms, id, "HostelRoom", auth != null ? auth.getName() : "api"); }


    // --- HostelBed (hostel-beds) ---
    @GetMapping("/hostel-beds")
    public List<HostelBed> list_hostel_beds() { return crud.list(hostelBeds); }

    @GetMapping("/hostel-beds/count")
    public Map<String, Object> count_hostel_beds() { return crud.count(hostelBeds, "HostelBed"); }

    @GetMapping("/hostel-beds/search")
    public List<HostelBed> search_hostel_beds(@RequestParam(required = false) String q) { return crud.search(hostelBeds, q); }

    @GetMapping("/hostel-beds/{id}")
    public HostelBed get_hostel_beds(@PathVariable String id) { return crud.getById(hostelBeds, id, "HostelBed"); }

    @GetMapping("/hostel-beds/{id}/exists")
    public Map<String, Object> exists_hostel_beds(@PathVariable String id) { return crud.exists(hostelBeds, id, "HostelBed"); }

    @PostMapping("/hostel-beds")
    @Transactional
    public HostelBed create_hostel_beds(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(hostelBeds, HostelBed.class, body, "HostelBed", auth != null ? auth.getName() : "api"); }

    @PostMapping("/hostel-beds/bulk")
    @Transactional
    public List<HostelBed> bulk_hostel_beds(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(hostelBeds, HostelBed.class, body, "HostelBed", auth != null ? auth.getName() : "api"); }

    @PutMapping("/hostel-beds/{id}")
    @Transactional
    public HostelBed replace_hostel_beds(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(hostelBeds, HostelBed.class, id, body, "HostelBed", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/hostel-beds/{id}")
    @Transactional
    public HostelBed patch_hostel_beds(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(hostelBeds, HostelBed.class, id, body, "HostelBed", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/hostel-beds/{id}")
    @Transactional
    public Map<String, Object> delete_hostel_beds(@PathVariable String id, Authentication auth) { return crud.delete(hostelBeds, id, "HostelBed", auth != null ? auth.getName() : "api"); }


    // --- HostelAllocation (hostel-allocations) ---
    @GetMapping("/hostel-allocations")
    public List<HostelAllocation> list_hostel_allocations() { return crud.list(hostelAllocations); }

    @GetMapping("/hostel-allocations/count")
    public Map<String, Object> count_hostel_allocations() { return crud.count(hostelAllocations, "HostelAllocation"); }

    @GetMapping("/hostel-allocations/search")
    public List<HostelAllocation> search_hostel_allocations(@RequestParam(required = false) String q) { return crud.search(hostelAllocations, q); }

    @GetMapping("/hostel-allocations/{id}")
    public HostelAllocation get_hostel_allocations(@PathVariable String id) { return crud.getById(hostelAllocations, id, "HostelAllocation"); }

    @GetMapping("/hostel-allocations/{id}/exists")
    public Map<String, Object> exists_hostel_allocations(@PathVariable String id) { return crud.exists(hostelAllocations, id, "HostelAllocation"); }

    @PostMapping("/hostel-allocations")
    @Transactional
    public HostelAllocation create_hostel_allocations(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(hostelAllocations, HostelAllocation.class, body, "HostelAllocation", auth != null ? auth.getName() : "api"); }

    @PostMapping("/hostel-allocations/bulk")
    @Transactional
    public List<HostelAllocation> bulk_hostel_allocations(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(hostelAllocations, HostelAllocation.class, body, "HostelAllocation", auth != null ? auth.getName() : "api"); }

    @PutMapping("/hostel-allocations/{id}")
    @Transactional
    public HostelAllocation replace_hostel_allocations(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(hostelAllocations, HostelAllocation.class, id, body, "HostelAllocation", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/hostel-allocations/{id}")
    @Transactional
    public HostelAllocation patch_hostel_allocations(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(hostelAllocations, HostelAllocation.class, id, body, "HostelAllocation", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/hostel-allocations/{id}")
    @Transactional
    public Map<String, Object> delete_hostel_allocations(@PathVariable String id, Authentication auth) { return crud.delete(hostelAllocations, id, "HostelAllocation", auth != null ? auth.getName() : "api"); }


    // --- GatePass (gate-passes) ---
    @GetMapping("/gate-passes")
    public List<GatePass> list_gate_passes() { return crud.list(gatePasses); }

    @GetMapping("/gate-passes/count")
    public Map<String, Object> count_gate_passes() { return crud.count(gatePasses, "GatePass"); }

    @GetMapping("/gate-passes/search")
    public List<GatePass> search_gate_passes(@RequestParam(required = false) String q) { return crud.search(gatePasses, q); }

    @GetMapping("/gate-passes/{id}")
    public GatePass get_gate_passes(@PathVariable String id) { return crud.getById(gatePasses, id, "GatePass"); }

    @GetMapping("/gate-passes/{id}/exists")
    public Map<String, Object> exists_gate_passes(@PathVariable String id) { return crud.exists(gatePasses, id, "GatePass"); }

    @PostMapping("/gate-passes")
    @Transactional
    public GatePass create_gate_passes(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(gatePasses, GatePass.class, body, "GatePass", auth != null ? auth.getName() : "api"); }

    @PostMapping("/gate-passes/bulk")
    @Transactional
    public List<GatePass> bulk_gate_passes(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(gatePasses, GatePass.class, body, "GatePass", auth != null ? auth.getName() : "api"); }

    @PutMapping("/gate-passes/{id}")
    @Transactional
    public GatePass replace_gate_passes(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(gatePasses, GatePass.class, id, body, "GatePass", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/gate-passes/{id}")
    @Transactional
    public GatePass patch_gate_passes(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(gatePasses, GatePass.class, id, body, "GatePass", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/gate-passes/{id}")
    @Transactional
    public Map<String, Object> delete_gate_passes(@PathVariable String id, Authentication auth) { return crud.delete(gatePasses, id, "GatePass", auth != null ? auth.getName() : "api"); }


    // --- MessRebate (mess-rebates) ---
    @GetMapping("/mess-rebates")
    public List<MessRebate> list_mess_rebates() { return crud.list(messRebates); }

    @GetMapping("/mess-rebates/count")
    public Map<String, Object> count_mess_rebates() { return crud.count(messRebates, "MessRebate"); }

    @GetMapping("/mess-rebates/search")
    public List<MessRebate> search_mess_rebates(@RequestParam(required = false) String q) { return crud.search(messRebates, q); }

    @GetMapping("/mess-rebates/{id}")
    public MessRebate get_mess_rebates(@PathVariable String id) { return crud.getById(messRebates, id, "MessRebate"); }

    @GetMapping("/mess-rebates/{id}/exists")
    public Map<String, Object> exists_mess_rebates(@PathVariable String id) { return crud.exists(messRebates, id, "MessRebate"); }

    @PostMapping("/mess-rebates")
    @Transactional
    public MessRebate create_mess_rebates(@RequestBody Map<String, Object> body, Authentication auth) { return crud.create(messRebates, MessRebate.class, body, "MessRebate", auth != null ? auth.getName() : "api"); }

    @PostMapping("/mess-rebates/bulk")
    @Transactional
    public List<MessRebate> bulk_mess_rebates(@RequestBody List<Map<String, Object>> body, Authentication auth) { return crud.bulkCreate(messRebates, MessRebate.class, body, "MessRebate", auth != null ? auth.getName() : "api"); }

    @PutMapping("/mess-rebates/{id}")
    @Transactional
    public MessRebate replace_mess_rebates(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.replace(messRebates, MessRebate.class, id, body, "MessRebate", auth != null ? auth.getName() : "api"); }

    @PatchMapping("/mess-rebates/{id}")
    @Transactional
    public MessRebate patch_mess_rebates(@PathVariable String id, @RequestBody Map<String, Object> body, Authentication auth) { return crud.patch(messRebates, MessRebate.class, id, body, "MessRebate", auth != null ? auth.getName() : "api"); }

    @DeleteMapping("/mess-rebates/{id}")
    @Transactional
    public Map<String, Object> delete_mess_rebates(@PathVariable String id, Authentication auth) { return crud.delete(messRebates, id, "MessRebate", auth != null ? auth.getName() : "api"); }

}
