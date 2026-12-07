package com.keystone.dto.request;

import java.math.BigDecimal;
import java.util.List;

public class PropertySearchCriteria {
    private String query;
    private String city;
    private String location;
    private String propertyType;
    private List<String> propertyTypes;
    private String propertyCategory;
    private String listingType;
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private Integer bedrooms;
    private Boolean exactBedrooms;
    private Integer bathrooms;
    private Double minArea;
    private Double maxArea;
    private String furnished;
    private String status;
    private String constructionStatus;
    private String postedBy;
    private List<String> commercialPlotTypes;
    private String officeType;
    private List<String> retailTypes;
    private List<String> otherCommercialTypes;
    private List<String> factoryTypes;
    private List<String> investmentOptions;
    private String seats;
    private List<String> seatTypes;
    private String plan;
    private List<String> situatedIn;
    private List<String> businessTypes;
    private Boolean gradeA;
    private Boolean isFeatured;
    private String sortBy = "createdAt";
    private String sortDirection = "DESC";

    public PropertySearchCriteria() {
    }

    public String getQuery() { return query; }
    public void setQuery(String query) { this.query = query; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getPropertyType() { return propertyType; }
    public void setPropertyType(String propertyType) { this.propertyType = propertyType; }

    public List<String> getPropertyTypes() { return propertyTypes; }
    public void setPropertyTypes(List<String> propertyTypes) { this.propertyTypes = propertyTypes; }

    public String getPropertyCategory() { return propertyCategory; }
    public void setPropertyCategory(String propertyCategory) { this.propertyCategory = propertyCategory; }

    public String getListingType() { return listingType; }
    public void setListingType(String listingType) { this.listingType = listingType; }

    public BigDecimal getMinPrice() { return minPrice; }
    public void setMinPrice(BigDecimal minPrice) { this.minPrice = minPrice; }

    public BigDecimal getMaxPrice() { return maxPrice; }
    public void setMaxPrice(BigDecimal maxPrice) { this.maxPrice = maxPrice; }

    public Integer getBedrooms() { return bedrooms; }
    public void setBedrooms(Integer bedrooms) { this.bedrooms = bedrooms; }

    public Boolean getExactBedrooms() { return exactBedrooms; }
    public void setExactBedrooms(Boolean exactBedrooms) { this.exactBedrooms = exactBedrooms; }

    public Integer getBathrooms() { return bathrooms; }
    public void setBathrooms(Integer bathrooms) { this.bathrooms = bathrooms; }

    public Double getMinArea() { return minArea; }
    public void setMinArea(Double minArea) { this.minArea = minArea; }

    public Double getMaxArea() { return maxArea; }
    public void setMaxArea(Double maxArea) { this.maxArea = maxArea; }

    public String getFurnished() { return furnished; }
    public void setFurnished(String furnished) { this.furnished = furnished; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getConstructionStatus() { return constructionStatus; }
    public void setConstructionStatus(String constructionStatus) { this.constructionStatus = constructionStatus; }

    public String getPostedBy() { return postedBy; }
    public void setPostedBy(String postedBy) { this.postedBy = postedBy; }

    public List<String> getCommercialPlotTypes() { return commercialPlotTypes; }
    public void setCommercialPlotTypes(List<String> commercialPlotTypes) { this.commercialPlotTypes = commercialPlotTypes; }

    public String getOfficeType() { return officeType; }
    public void setOfficeType(String officeType) { this.officeType = officeType; }

    public List<String> getRetailTypes() { return retailTypes; }
    public void setRetailTypes(List<String> retailTypes) { this.retailTypes = retailTypes; }

    public List<String> getOtherCommercialTypes() { return otherCommercialTypes; }
    public void setOtherCommercialTypes(List<String> otherCommercialTypes) { this.otherCommercialTypes = otherCommercialTypes; }

    public List<String> getFactoryTypes() { return factoryTypes; }
    public void setFactoryTypes(List<String> factoryTypes) { this.factoryTypes = factoryTypes; }

    public List<String> getInvestmentOptions() { return investmentOptions; }
    public void setInvestmentOptions(List<String> investmentOptions) { this.investmentOptions = investmentOptions; }

    public String getSeats() { return seats; }
    public void setSeats(String seats) { this.seats = seats; }

    public List<String> getSeatTypes() { return seatTypes; }
    public void setSeatTypes(List<String> seatTypes) { this.seatTypes = seatTypes; }

    public String getPlan() { return plan; }
    public void setPlan(String plan) { this.plan = plan; }

    public List<String> getSituatedIn() { return situatedIn; }
    public void setSituatedIn(List<String> situatedIn) { this.situatedIn = situatedIn; }

    public List<String> getBusinessTypes() { return businessTypes; }
    public void setBusinessTypes(List<String> businessTypes) { this.businessTypes = businessTypes; }

    public Boolean getGradeA() { return gradeA; }
    public void setGradeA(Boolean gradeA) { this.gradeA = gradeA; }

    public Boolean getIsFeatured() { return isFeatured; }
    public void setIsFeatured(Boolean isFeatured) { this.isFeatured = isFeatured; }

    public String getSortBy() { return sortBy; }
    public void setSortBy(String sortBy) { this.sortBy = sortBy; }

    public String getSortDirection() { return sortDirection; }
    public void setSortDirection(String sortDirection) { this.sortDirection = sortDirection; }
}
