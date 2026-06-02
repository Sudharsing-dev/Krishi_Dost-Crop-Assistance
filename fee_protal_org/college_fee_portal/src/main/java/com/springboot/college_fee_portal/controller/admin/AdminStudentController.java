package com.springboot.college_fee_portal.controller.admin;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.springboot.college_fee_portal.dto.StudentRequestDTO;
import com.springboot.college_fee_portal.dto.StudentResponseDTO;
import com.springboot.college_fee_portal.service.StudentService;

@RestController
@RequestMapping("/api/admin/students")
public class AdminStudentController {

	private final StudentService studentService;
	private final com.springboot.college_fee_portal.service.QuotaService quotaService;

	public AdminStudentController(StudentService studentService,
			com.springboot.college_fee_portal.service.QuotaService quotaService) {
		this.studentService = studentService;
		this.quotaService = quotaService;
	}
	@PostMapping
	public StudentResponseDTO addStudent(@RequestBody StudentRequestDTO requestDTO) {
		return studentService.addStudent(requestDTO);
	}

	@GetMapping
	public List<StudentResponseDTO> getAllStudents() {
		return studentService.getAllStudents();
	}

	@GetMapping("/quotas")
	public List<com.springboot.college_fee_portal.Entity.Quota> getAllQuotas() {
		List<com.springboot.college_fee_portal.Entity.Quota> list = quotaService.getAllQuotas();
		if (list.isEmpty()) {
			System.out.println("⚠️ Quotas empty! Auto-seeding...");
			com.springboot.college_fee_portal.Entity.Quota q1 = new com.springboot.college_fee_portal.Entity.Quota();
			q1.setName("Government");
			quotaService.save(q1);

			com.springboot.college_fee_portal.Entity.Quota q2 = new com.springboot.college_fee_portal.Entity.Quota();
			q2.setName("Management");
			quotaService.save(q2);

			list = quotaService.getAllQuotas();
		}
		System.out.println("✅ Accessing Quotas: Found " + list.size());
		return list;
	}

	
	@GetMapping("/{id}")
	public StudentResponseDTO getStudentById(@PathVariable Long id) {
		return studentService.getStudentById(id);
	}

	@PutMapping("/{id}")
	public StudentResponseDTO updateStudent(@PathVariable Long id, @RequestBody StudentRequestDTO requestDTO) {
		return studentService.updateStudent(id, requestDTO);
	}

	@DeleteMapping("/{id}")
	public String deleteStudent(@PathVariable Long id) {
		studentService.deleteStudent(id);
		return "Student Deleted Successfully";
	}
}
