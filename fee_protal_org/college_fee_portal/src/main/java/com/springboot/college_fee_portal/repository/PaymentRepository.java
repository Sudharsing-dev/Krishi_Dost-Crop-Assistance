package com.springboot.college_fee_portal.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.springboot.college_fee_portal.Entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
	List<Payment> findByStudentId(Long studentId);

	void deleteByStudentId(Long studentId);

}
