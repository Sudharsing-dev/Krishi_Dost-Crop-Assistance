package com.springboot.college_fee_portal.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.springboot.college_fee_portal.Entity.Quota;

public interface QuotaRepository extends JpaRepository<Quota,Long>{
	Optional<Quota> findByNameIgnoreCase(String name);
}
