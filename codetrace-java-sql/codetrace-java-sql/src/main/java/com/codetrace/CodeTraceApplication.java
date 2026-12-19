package com.codetrace;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class CodeTraceApplication {

    public static void main(String[] args) {
        SpringApplication.run(CodeTraceApplication.class, args);
        System.out.println("\n========================================================");
        System.out.println("  CodeTrace Java + SQL Server is RUNNING!");
        System.out.println("  Open in browser: http://localhost:8080");
        System.out.println("  SQL Console    : http://localhost:8080/h2-console");
        System.out.println("========================================================\n");
    }
}
