package com.unicore.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "campus_protocols")
public class CampusProtocol {
    @Id
    private String id;
    @Column(unique = true)
    private String code;
    private String title;
    @Column(name = "protocol_value")
    private String protocolValue;
    private String unit;
    private String domain;
    private String updatedBy;
    private String updatedAt;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getProtocolValue() { return protocolValue; }
    public void setProtocolValue(String protocolValue) { this.protocolValue = protocolValue; }
    public String getUnit() { return unit; }
    public void setUnit(String unit) { this.unit = unit; }
    public String getDomain() { return domain; }
    public void setDomain(String domain) { this.domain = domain; }
    public String getUpdatedBy() { return updatedBy; }
    public void setUpdatedBy(String updatedBy) { this.updatedBy = updatedBy; }
    public String getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(String updatedAt) { this.updatedAt = updatedAt; }
}
