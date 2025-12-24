package com.yourcompany.thriftstore.model.entity;

// Address is now embedded in User (MongoDB style), not a separate collection
public class Address {
    private String street;
    private String villageName;
    private String cellName;
    private String sectorName;
    private String districtName;
    private String provinceName;
    
    public Address() {}
    
    // Getters and Setters
    public String getStreet() { return street; }
    public void setStreet(String street) { this.street = street; }
    public String getVillageName() { return villageName; }
    public void setVillageName(String villageName) { this.villageName = villageName; }
    public String getCellName() { return cellName; }
    public void setCellName(String cellName) { this.cellName = cellName; }
    public String getSectorName() { return sectorName; }
    public void setSectorName(String sectorName) { this.sectorName = sectorName; }
    public String getDistrictName() { return districtName; }
    public void setDistrictName(String districtName) { this.districtName = districtName; }
    public String getProvinceName() { return provinceName; }
    public void setProvinceName(String provinceName) { this.provinceName = provinceName; }
}