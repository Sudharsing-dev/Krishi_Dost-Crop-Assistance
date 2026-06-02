package com.springboot.college_fee_portal.controller.student;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.springboot.college_fee_portal.dto.StudentRequestDTO;
import com.springboot.college_fee_portal.dto.StudentResponseDTO;
import com.springboot.college_fee_portal.service.StudentService;

@RestController
@RequestMapping("/api/student/profile")
@org.springframework.web.bind.annotation.CrossOrigin(origins = "http://localhost:3000")
public class StudentProfileController {

    private final StudentService studentService;

    public StudentProfileController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    public StudentResponseDTO getMyProfile(java.security.Principal principal) {
        String email = principal.getName();
        return studentService.getStudentByEmail(email);
    }

    @PutMapping
    public StudentResponseDTO updateMyProfile(
            java.security.Principal principal,
            @RequestBody StudentRequestDTO requestDTO) {

        String email = principal.getName();
        StudentResponseDTO currentProfile = studentService.getStudentByEmail(email);
        return studentService.updateStudent(currentProfile.getId(), requestDTO);
    }

    
}
