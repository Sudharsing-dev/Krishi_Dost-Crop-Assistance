package com.springboot.college_fee_portal.controller.student;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.springboot.college_fee_portal.dto.FeePaymentResponseDTO;
import com.springboot.college_fee_portal.service.PaymentService;

@RestController
@RequestMapping("/api/student/payments")
@org.springframework.web.bind.annotation.CrossOrigin(origins = "http://localhost:3000")
public class StudentPaymentController {

    private final PaymentService paymentService;
    private final com.springboot.college_fee_portal.repository.StudentRepository studentRepository;

    public StudentPaymentController(PaymentService paymentService,
            com.springboot.college_fee_portal.repository.StudentRepository studentRepository) {
        this.paymentService = paymentService;
        this.studentRepository = studentRepository;
    }

    @GetMapping
    public List<FeePaymentResponseDTO> getMyPayments(java.security.Principal principal) {
        String email = principal.getName();
        var student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return paymentService.getPaymentsByStudent(student.getId());
    }
}
