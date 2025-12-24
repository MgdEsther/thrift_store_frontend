package com.yourcompany.thriftstore.controller;

import com.yourcompany.thriftstore.model.entity.Location;
import com.yourcompany.thriftstore.model.entity.LocationType;
import com.yourcompany.thriftstore.repository.LocationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/locations")
public class LocationController {
    
    @Autowired
    private LocationRepository locationRepository;
    
    @GetMapping
    public List<Location> getLocations(@RequestParam(required = false) String parentId, 
                                     @RequestParam(required = false) LocationType type) {
        if (parentId != null) {
            return locationRepository.findByParentId(parentId);
        }
        if (type != null) {
            return locationRepository.findByType(type);
        }
        // Default to PROVINCE if no params provided
        return locationRepository.findByType(LocationType.PROVINCE);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Location> getLocationById(@PathVariable String id) {
        Optional<Location> location = locationRepository.findById(id);
        return location.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/provinces")
    public List<Location> getAllProvinces() {
        return locationRepository.findByType(LocationType.PROVINCE);
    }
    
    @PostMapping
    public Location createLocation(@RequestBody Location location) {
        return locationRepository.save(location);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Location> updateLocation(@PathVariable String id, @RequestBody Location locationDetails) {
        Optional<Location> location = locationRepository.findById(id);
        if (location.isPresent()) {
            Location existingLocation = location.get();
            existingLocation.setName(locationDetails.getName());
            existingLocation.setCode(locationDetails.getCode());
            existingLocation.setType(locationDetails.getType());
            existingLocation.setParentId(locationDetails.getParentId());
            return ResponseEntity.ok(locationRepository.save(existingLocation));
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteLocation(@PathVariable String id) {
        if (locationRepository.existsById(id)) {
            locationRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}