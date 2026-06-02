package com.springboot.college_fee_portal.controller.admin;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.springboot.college_fee_portal.dto.FeePaymentResponseDTO;
import com.springboot.college_fee_portal.dto.FeeSummaryDTO;
import com.springboot.college_fee_portal.service.PaymentService;

@RestController
@RequestMapping("/api/admin/payments")
public class AdminPaymentController {

    private final PaymentService paymentService;

    public AdminPaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @GetMapping
    public List<FeePaymentResponseDTO> getAllPayments() {
        return paymentService.getAllPayments();
    }
    @GetMapping("/student/{id}/summary")
    public FeeSummaryDTO getSummary(@PathVariable Long id) {
        double totalFee = 100000; // later derive from quota/fee table
        return paymentService.getFeeSummary(id, totalFee);
    }


    // 🔥 GET ALL payments of ONE student
    @GetMapping("/student/{studentId}")
    public List<FeePaymentResponseDTO> getPaymentsOfStudent(
            @PathVariable Long studentId) {

        return paymentService.getPaymentsByStudent(studentId);
    }
}
