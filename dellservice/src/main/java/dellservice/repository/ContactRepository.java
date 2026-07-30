package dellservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import dellservice.entity.Contact;

public interface ContactRepository extends JpaRepository<Contact, Integer> {

}