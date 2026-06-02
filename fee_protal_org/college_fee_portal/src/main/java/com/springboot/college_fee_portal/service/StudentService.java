package com.springboot.college_fee_portal.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.springboot.college_fee_portal.Entity.Quota;
import com.springboot.college_fee_portal.Entity.Student;
import com.springboot.college_fee_portal.dto.StudentRequestDTO;
import com.springboot.college_fee_portal.dto.StudentResponseDTO;
import com.springboot.college_fee_portal.repository.QuotaRepository;
import com.springboot.college_fee_portal.repository.StudentRepository;
import com.springboot.college_fee_portal.repository.FeeRepository;
import com.springboot.college_fee_portal.repository.PaymentRepository;

@Service
public class StudentService {

	private final QuotaRepository quotaRepository;
	private final StudentRepository studentRepository;
	private final com.springboot.college_fee_portal.repository.AppUserRepository userRepository;
	private final FeeRepository feeRepository;
	private final PaymentRepository paymentRepository;
	private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

	// Constructor Injection (recommended)
	public StudentService(StudentRepository studentRepository,
			QuotaRepository quotaRepository,
			com.springboot.college_fee_portal.repository.AppUserRepository userRepository,
			FeeRepository feeRepository,
			PaymentRepository paymentRepository,
			org.springframework.security.crypto.password.PasswordEncoder passwordEncoder) {
		this.quotaRepository = quotaRepository;
		this.studentRepository = studentRepository;
		this.userRepository = userRepository;
		this.feeRepository = feeRepository;
		this.paymentRepository = paymentRepository;
		this.passwordEncoder = passwordEncoder;
	}

	@Transactional
	public StudentResponseDTO addStudent(StudentRequestDTO dto) {

		if (dto.getQuotaId() == null) {
			throw new RuntimeException("Quota ID cannot be null");
		}

		System.out.println("DEBUG: Creating Student and AppUser for email: " + dto.getEmail());

		// 1. Create AppUser first
		if (userRepository.findByEmail(dto.getEmail()).isPresent()) {
			System.out.println("DEBUG: User already exists for email: " + dto.getEmail());
			throw new RuntimeException("User with this email already exists");
		}

		com.springboot.college_fee_portal.Entity.AppUser user = new com.springboot.college_fee_portal.Entity.AppUser();
		user.setEmail(dto.getEmail());
		user.setPassword(passwordEncoder.encode(dto.getPassword()));
		user.setRole(com.springboot.college_fee_portal.Entity.Role.STUDENT);
		userRepository.save(user);
		System.out.println("DEBUG: AppUser saved successfully");

		// 2. Create Student profile
		Quota quota = quotaRepository.findById(dto.getQuotaId())
				.orElseThrow(() -> new RuntimeException("Quota not found"));

		Student student = new Student();
		student.setName(dto.getName());
		student.setRollNumber(dto.getRollNumber());
		student.setDepartment(dto.getDepartment());
		student.setYear(dto.getYear());
		student.setCourse(dto.getCourse());
		student.setMobileNumber(dto.getMobileNumber());
		student.setEmail(dto.getEmail()); // Set Email
		student.setQuota(quota);

		Student saved = studentRepository.save(student);
		System.out.println("DEBUG: Student profile saved successfully for email: " + dto.getEmail());

		return mapToResponse(saved);
	}

	public List<StudentResponseDTO> getAllStudents() {

		List<Student> students = studentRepository.findAll();
		List<StudentResponseDTO> responseList = new ArrayList<>();

		for (Student student : students) {
			responseList.add(mapToResponse(student)); // 🔥 reuse mapper
		}

		return responseList;
	}

	public StudentResponseDTO getStudentById(Long id) {
		if (id == null) {
			throw new RuntimeException("Student ID cannot be null");
		}
		Student student = studentRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Student not found"));

		return mapToResponse(student);
	}

	public StudentResponseDTO getStudentByEmail(String email) {
		Student student = studentRepository.findByEmail(email)
				.orElseThrow(() -> new com.springboot.college_fee_portal.exception.ResourceNotFoundException(
						"Student profile not found for email: " + email));
		return mapToResponse(student);
	}

	public StudentResponseDTO updateStudent(Long id, StudentRequestDTO requestDTO) {
		// TODO Auto-generated method stub
		Student student = studentRepository.findById(id).orElseThrow(null);
		student.setName(requestDTO.getName());
		student.setRollNumber(requestDTO.getRollNumber());
		student.setDepartment(requestDTO.getDepartment());
		student.setYear(requestDTO.getYear());
		student.setCourse(requestDTO.getCourse());
		student.setMobileNumber(requestDTO.getMobileNumber());
		student.setEmail(requestDTO.getEmail());

		Student savedStudent = studentRepository.save(student);

		return mapToResponse(savedStudent);
	}

	@Transactional
	public String deleteStudent(Long id) {
		Student student = studentRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Student not found with id: " + id));

		String email = student.getEmail();

		// 1. Delete associated payments
		System.out.println("DEBUG: Deleting payments for student id: " + id);
		paymentRepository.deleteByStudentId(id);

		// 2. Delete associated fee profile
		System.out.println("DEBUG: Deleting fee for student id: " + id);
		feeRepository.deleteByStudentId(id);

		// 3. Delete student profile
		System.out.println("DEBUG: Deleting student profile for id: " + id);
		studentRepository.delete(student);

		// 4. Also delete the AppUser if exists
		if (email != null) {
			userRepository.findByEmail(email).ifPresent(user -> {
				userRepository.delete(user);
				System.out.println("DEBUG: Deleted AppUser for email: " + email);
			});
		}

		return "Deleted Successfully";
	}

	private StudentResponseDTO mapToResponse(Student student) {

		StudentResponseDTO dto = new StudentResponseDTO();
		dto.setId(student.getId());
		dto.setName(student.getName());
		dto.setRollNumber(student.getRollNumber());
		dto.setDepartment(student.getDepartment());
		dto.setYear(student.getYear());
		dto.setCourse(student.getCourse());
		dto.setMobileNumber(student.getMobileNumber());
		dto.setEmail(student.getEmail());

		if (student.getQuota() != null) {
			dto.setQuotaId(student.getQuota().getId());
			dto.setQuotaName(student.getQuota().getName());
		}

		return dto;
	}

}
