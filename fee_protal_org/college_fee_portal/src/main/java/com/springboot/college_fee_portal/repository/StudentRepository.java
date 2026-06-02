package com.springboot.college_fee_portal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.springboot.college_fee_portal.Entity.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {
    java.util.Optional<Student> findByEmail(String email);

}
