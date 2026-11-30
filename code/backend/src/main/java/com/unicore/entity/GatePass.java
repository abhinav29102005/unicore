package com.unicore.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "gate_passes")
public class GatePass {
    @Id
    private String id;
    private String studentNo;
    private String studentName;
    private String destination;
    private String reason;
    private String outDate;
    private String inDate;
    private String status;
    private String reviewedBy;
    private String createdAt;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getStudentNo() { return studentNo; }
    public void setStudentNo(String studentNo) { this.studentNo = studentNo; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
    public String getOutDate() { return outDate; }
    public void setOutDate(String outDate) { this.outDate = outDate; }
    public String getInDate() { return inDate; }
    public void setInDate(String inDate) { this.inDate = inDate; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getReviewedBy() { return reviewedBy; }
    public void setReviewedBy(String reviewedBy) { this.reviewedBy = reviewedBy; }
    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }
}
