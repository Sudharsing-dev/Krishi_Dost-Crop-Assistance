package com.springboot.college_fee_portal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.springboot.college_fee_portal.Entity.FeeComponent;

public interface FeeComponentRepository extends JpaRepository<FeeComponent, Long> {
}
