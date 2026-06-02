package com.springboot.college_fee_portal.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.springboot.college_fee_portal.Entity.Fee;

public interface FeeRepository extends JpaRepository<Fee, Long> {

    Optional<Fee> findByStudentId(Long studentId);

    void deleteByStudentId(Long studentId);

    java.util.List<Fee> findByPendingAmountGreaterThanAndDueDateBefore(Double amount, java.time.LocalDate date);
}
