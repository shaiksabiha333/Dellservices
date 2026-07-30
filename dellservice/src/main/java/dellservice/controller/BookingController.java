package dellservice.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import dellservice.entity.Booking;
import dellservice.repository.BookingRepository;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173") // Use 3000 if using Create React App
public class BookingController {

    @Autowired
    private BookingRepository repo;

    @PostMapping("/book")
    public Booking saveBooking(@RequestBody Booking booking) {
        return repo.save(booking);
    }
}