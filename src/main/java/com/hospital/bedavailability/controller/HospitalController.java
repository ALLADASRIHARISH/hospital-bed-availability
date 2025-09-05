package com.hospital.bedavailability.controller;

import com.hospital.bedavailability.model.Hospital;
import com.hospital.bedavailability.service.HospitalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hospitals")
@CrossOrigin(origins = "*") // Allow frontend access
public class HospitalController {

    @Autowired
    private HospitalService hospitalService;

    @GetMapping
    public List<Hospital> getAllHospitals() {
        return hospitalService.getAllHospitals();
    }

    @GetMapping("/state/{state}")
    public List<Hospital> getHospitalsByState(@PathVariable String state) {
        return hospitalService.getHospitalsByState(state);
    }

    @GetMapping("/city/{city}")
    public List<Hospital> getHospitalsByCity(@PathVariable String city) {
        return hospitalService.getHospitalsByCity(city);
    }

    @GetMapping("/search")
    public List<Hospital> searchHospitals(@RequestParam String keyword) {
        return hospitalService.searchHospitals(keyword);
    }

    @GetMapping("/available")
    public List<Hospital> getHospitalsWithAvailableBeds(@RequestParam int beds) {
        return hospitalService.getHospitalsWithAvailableBeds(beds);
    }

    @PutMapping("/{id}/updateBeds")
    public Hospital updateAvailableBeds(@PathVariable Long id, @RequestParam int beds) {
        return hospitalService.updateAvailableBeds(id, beds);
    }
}
