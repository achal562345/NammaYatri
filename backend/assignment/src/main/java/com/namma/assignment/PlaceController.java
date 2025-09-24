package com.namma.assignment;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/places")
@CrossOrigin
public class PlaceController {
    private final PlaceRepository placeRepository;

    public PlaceController(PlaceRepository placeRepository) {
        this.placeRepository = placeRepository;
    }

    @GetMapping
    public List<Place> getAll() {
        return placeRepository.findAll();
    }

    @PostMapping
    public Place create(@RequestBody Place place) {
        return placeRepository.save(place);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        placeRepository.deleteById(id);
    }
}
