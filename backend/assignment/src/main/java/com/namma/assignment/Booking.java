package com.namma.assignment;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Place place;

    private String customerName;
    private String customerEmail;
    private String token;

    private boolean paid;
    private LocalDateTime bookingDate;
    private LocalDateTime validatedAt;
}
