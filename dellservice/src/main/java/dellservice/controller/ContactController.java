package dellservice.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import dellservice.entity.Contact;
import dellservice.repository.ContactRepository;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173") // Use 3000 if using Create React App
public class ContactController {

    @Autowired
    private ContactRepository repo;

    @PostMapping("/contact")
    public Contact saveContact(@RequestBody Contact contact) {
        return repo.save(contact);
    }
}