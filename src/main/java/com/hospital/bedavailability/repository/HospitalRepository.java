package com.hospital.bedavailability.repository;

import com.hospital.bedavailability.model.Hospital;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface HospitalRepository extends JpaRepository<Hospital, Long> {

    List<Hospital> findByState(String state);

    List<Hospital> findByCity(String city);

    List<Hospital> findByNameContainingIgnoreCase(String name);

    List<Hospital> findByAvailableBedsGreaterThan(int beds);
}
