package com.springboot.college_fee_portal.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.springboot.college_fee_portal.Entity.FeeStructure;

public interface FeeStructureRepository extends JpaRepository<FeeStructure, Long> {

    List<FeeStructure> findByQuotaId(Long quotaId);

}
