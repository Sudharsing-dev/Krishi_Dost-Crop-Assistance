package com.springboot.college_fee_portal.controller.auth;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.springboot.college_fee_portal.Entity.AppUser;
import com.springboot.college_fee_portal.Entity.Quota;
import com.springboot.college_fee_portal.Entity.Role;
import com.springboot.college_fee_portal.Entity.Student;
import com.springboot.college_fee_portal.dto.LoginRequestDTO;
import com.springboot.college_fee_portal.dto.LoginResponseDTO;
import com.springboot.college_fee_portal.dto.RegisterRequestDTO;
import com.springboot.college_fee_portal.repository.AppUserRepository;
import com.springboot.college_fee_portal.repository.StudentRepository;
import com.springboot.college_fee_portal.repository.QuotaRepository;
import com.springboot.college_fee_portal.security.JwtUtil;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    private final AppUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final StudentRepository studentRepository;
    private final QuotaRepository quotaRepository;

    public AuthController(
            AppUserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtUtil jwtUtil,
            StudentRepository studentRepository,
            QuotaRepository quotaRepository) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.studentRepository = studentRepository;
        this.quotaRepository = quotaRepository;
    }

    // ============================
    // LOGIN
    // ============================
    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(
            @Valid @RequestBody LoginRequestDTO dto) {

        AppUser user = userRepository.findByEmail(dto.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(
                user.getEmail(),
                user.getRole().name());

        return ResponseEntity.ok(
                new LoginResponseDTO(
                        token,
                        user.getRole().name(),
                        user.getEmail(),
                        user.getId()
                )
        );
    }

    // ============================
    // REGISTER
    // ============================
    @PostMapping("/register")
    public ResponseEntity<?> register(
            @Valid @RequestBody RegisterRequestDTO dto) {

        // Email uniqueness validation
        if (userRepository.existsByEmail(dto.getEmail())) {
            return ResponseEntity
                    .badRequest()
                    .body("Email already exists");
        }

        //Create AppUser
        AppUser user = new AppUser();
        user.setEmail(dto.getEmail());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setRole(Role.valueOf(dto.getRole().toUpperCase()));

        userRepository.save(user);

        //If STUDENT → create Student profile
        if (user.getRole() == Role.STUDENT) {

            Student student = new Student();
            student.setName(dto.getName());
            student.setEmail(dto.getEmail());

            String quotaName =
                    dto.getQuotaName() != null
                            ? dto.getQuotaName()
                            : "GENERAL";

            Quota quota = quotaRepository
                    .findByNameIgnoreCase(quotaName)
                    .orElseThrow(() ->
                            new RuntimeException("Invalid quota: " + quotaName));

            student.setQuota(quota);
            studentRepository.save(student);
        }

        return ResponseEntity.ok("Registration successful");
    }
}
