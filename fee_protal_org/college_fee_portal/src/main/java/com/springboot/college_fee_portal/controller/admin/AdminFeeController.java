package com.springboot.college_fee_portal.controller.admin;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.springboot.college_fee_portal.dto.FeePaymentRequestDTO;
import com.springboot.college_fee_portal.dto.FeeResponseDTO;
import com.springboot.college_fee_portal.dto.PendingDetailsResponseDTO;
import com.springboot.college_fee_portal.service.FeeService;

@RestController
@RequestMapping("/api/admin/fees")
public class AdminFeeController {

    private final FeeService feeService;

    public AdminFeeController(FeeService feeService) {
        this.feeService = feeService;
    }

    // ===============================
    // GENERATE FEE
    // ===============================
    @PostMapping("/generate/{studentId}")
    public ResponseEntity<?> generateFee(@PathVariable Long studentId) {
        return ResponseEntity.ok(
                feeService.generateFeeForStudent(studentId));
    }

    // ===============================
    // GET FEE BY STUDENT ID
    // ===============================
    @GetMapping("/student/{studentId}")
    public FeeResponseDTO getFee(@PathVariable Long studentId) {
        return feeService.getFeeByStudentId(studentId);
    }

    // ===============================
    // GET PENDING DETAILS
    // ===============================
    @GetMapping("/pending/{studentId}")
    public PendingDetailsResponseDTO pending(@PathVariable Long studentId) {
        return feeService.getPendingDetails(studentId);
    }

    // ===============================
    // PAY FEE ✅ (ONLY ONE PAY ENDPOINT)
    // ===============================
    @PutMapping("/pay/{feeId}")
    public ResponseEntity<?> payFee(
            @PathVariable Long feeId,
            @RequestBody FeePaymentRequestDTO dto) {

        System.out.println("DEBUG feeId = " + feeId);
        System.out.println("DEBUG paidAmount = " + dto.getPaidAmount());

        feeService.payFee(feeId, dto.getPaidAmount());
        return ResponseEntity.ok().build();
    }

}
