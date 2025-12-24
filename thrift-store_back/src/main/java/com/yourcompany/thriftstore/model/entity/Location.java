package com.yourcompany.thriftstore.model.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "locations")
public class Location {
    @Id
    private String id;
    
    private String name;
    private String code;
    private LocationType type;
    private String parentId; // Reference to parent location ID
    
    public Location() {}
    
    public Location(String name, String code, LocationType type) {
        this.name = name;
        this.code = code;
        this.type = type;
    }
    
    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public LocationType getType() { return type; }
    public void setType(LocationType type) { this.type = type; }
    public String getParentId() { return parentId; }
    public void setParentId(String parentId) { this.parentId = parentId; }
}