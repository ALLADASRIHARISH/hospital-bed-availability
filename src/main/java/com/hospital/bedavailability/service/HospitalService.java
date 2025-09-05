package com.hospital.bedavailability.service;

import com.hospital.bedavailability.model.Hospital;
import com.hospital.bedavailability.repository.HospitalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HospitalService {

    @Autowired
    private HospitalRepository hospitalRepository;

    public List<Hospital> getAllHospitals() {
        return hospitalRepository.findAll();
    }

    public List<Hospital> getHospitalsByState(String state) {
        return hospitalRepository.findByState(state);
    }

    public List<Hospital> getHospitalsByCity(String city) {
        return hospitalRepository.findByCity(city);
    }

    public List<Hospital> searchHospitals(String keyword) {
        return hospitalRepository.findByNameContainingIgnoreCase(keyword);
    }

    public List<Hospital> getHospitalsWithAvailableBeds(int minBeds) {
        return hospitalRepository.findByAvailableBedsGreaterThan(minBeds);
    }

    public Hospital updateAvailableBeds(Long id, int newAvailableBeds) {
        Hospital hospital = hospitalRepository.findById(id).orElseThrow();
        hospital.setAvailableBeds(newAvailableBeds);
        return hospitalRepository.save(hospital);
    }
}

