package com.springboot.college_fee_portal.controller.student;

import java.security.Principal;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.springboot.college_fee_portal.dto.FeePaymentRequestDTO;
import com.springboot.college_fee_portal.dto.FeeResponseDTO;
import com.springboot.college_fee_portal.dto.FeeStructureResponseDTO;
import com.springboot.college_fee_portal.dto.PendingDetailsResponseDTO;
import com.springboot.college_fee_portal.repository.StudentRepository;
import com.springboot.college_fee_portal.service.FeeService;
import com.springboot.college_fee_portal.service.FeeStructureService;

@RestController
@RequestMapping("/api/student/fees")
@CrossOrigin(origins = "http://localhost:3000")
public class StudentFeeController {

    private final FeeService feeService;
    private final StudentRepository studentRepository;
    private final FeeStructureService feeStructureService;

    public StudentFeeController(
            FeeService feeService,
            StudentRepository studentRepository,
            FeeStructureService feeStructureService) {

        this.feeService = feeService;
        this.studentRepository = studentRepository;
        this.feeStructureService = feeStructureService;
    }

    // =========================================
    // FEE BREAKDOWN (BY QUOTA)
    // =========================================
    @GetMapping
    public List<FeeStructureResponseDTO> getMyFeeBreakdown(Principal principal) {

        String email = principal.getName();
        var student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        return feeStructureService
                .getFeeStructureByQuota(student.getQuota().getId());
    }

    // =========================================
    // FEE SUMMARY
    // =========================================
    @GetMapping("/summary")
    public FeeResponseDTO getMyFeeSummary(Principal principal) {

        String email = principal.getName();
        var student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        return feeService.getFeeByStudentId(student.getId());
    }

    // =========================================
    // PENDING DETAILS
    // =========================================
    @GetMapping("/pending")
    public PendingDetailsResponseDTO getPending(Principal principal) {

        String email = principal.getName();
        var student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        return feeService.getPendingDetails(student.getId());
    }

    // =========================================
    // PAY FEE (STUDENT)
    // =========================================
    @PutMapping("/pay")
    public ResponseEntity<?> payMyFee(
            Principal principal,
            @RequestBody FeePaymentRequestDTO requestDTO) {

        String email = principal.getName();
        var student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        // 1️⃣ Get fee by studentId
        FeeResponseDTO fee = feeService.getFeeByStudentId(student.getId());

        // 2️⃣ Pay using feeId (NOT studentId)
        feeService.payFee(fee.getId(), requestDTO.getPaidAmount());

        return ResponseEntity.ok().build();
    }
}
