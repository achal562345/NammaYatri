package com.namma.assignment;

import com.google.zxing.WriterException;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin
public class BookingController {
    private final BookingRepository bookingRepository;
    private final PlaceRepository placeRepository;
    private final QRCodeService qrCodeService;

    public BookingController(BookingRepository bookingRepository, PlaceRepository placeRepository, QRCodeService qrCodeService) {
        this.bookingRepository = bookingRepository;
        this.placeRepository = placeRepository;
        this.qrCodeService = qrCodeService;
    }

    @PostMapping
    public Map<String, Object> createBooking(@RequestParam Long placeId,
                                             @RequestParam String customerName,
                                             @RequestParam String customerEmail) throws IOException, WriterException {
        Place place = placeRepository.findById(placeId).orElseThrow();
        String token = UUID.randomUUID().toString();

        Booking booking = Booking.builder()
                .place(place)
                .customerName(customerName)
                .customerEmail(customerEmail)
                .token(token)
                .paid(true) // simulate payment success
                .bookingDate(LocalDateTime.now())
                .build();

        bookingRepository.save(booking);

        byte[] qrImage = qrCodeService.generateQRCodeImage(token, 200, 200);

        Map<String, Object> response = new HashMap<>();
        response.put("booking", booking);
        response.put("qrImage", Base64.getEncoder().encodeToString(qrImage));
        return response;
    }

    @PostMapping("/validate")
    public ResponseEntity<Map<String, Object>> validateTicket(@RequestParam String token) {
        Optional<Booking> bookingOpt = bookingRepository.findByToken(token);
        Map<String, Object> result = new HashMap<>();

        if (bookingOpt.isEmpty()) {
            result.put("valid", false);
            result.put("reason", "No such booking");
            return ResponseEntity.ok(result);
        }

        Booking booking = bookingOpt.get();
        if (!booking.isPaid()) {
            result.put("valid", false);
            result.put("reason", "Not paid");
        } else if (booking.getValidatedAt() != null) {
            result.put("valid", false);
            result.put("reason", "Already used");
        } else {
            booking.setValidatedAt(LocalDateTime.now());
            bookingRepository.save(booking);
            result.put("valid", true);
            result.put("booking", booking);
        }

        return ResponseEntity.ok(result);
    }

    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }
}
