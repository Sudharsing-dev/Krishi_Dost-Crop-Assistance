package com.springboot.college_fee_portal.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.springboot.college_fee_portal.Entity.Quota;
import com.springboot.college_fee_portal.repository.QuotaRepository;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner initData(QuotaRepository quotaRepository) {
        return args -> {
            if (quotaRepository.count() == 0) {
                Quota q1 = new Quota();
                q1.setName("Government");
                quotaRepository.save(q1);

                Quota q2 = new Quota();
                q2.setName("Management");
                quotaRepository.save(q2);

                System.out.println("✅ Default Quotas Seeded: Government, Management");
            }
        };
    }
}
