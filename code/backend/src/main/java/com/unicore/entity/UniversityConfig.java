package com.unicore.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "university_config")
public class UniversityConfig {
    @Id
    private String id;
    private String universityName;
    private String shortName;
    private String currentSemester;
    private String academicYear;
    private String cgpaScale;
    private String attendanceThreshold;
    private String currencyCode;
    private String supportEmail;
    private String updatedBy;
    private String updatedAt;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getUniversityName() { return universityName; }
    public void setUniversityName(String universityName) { this.universityName = universityName; }
    public String getShortName() { return shortName; }
    public void setShortName(String shortName) { this.shortName = shortName; }
    public String getCurrentSemester() { return currentSemester; }
    public void setCurrentSemester(String currentSemester) { this.currentSemester = currentSemester; }
    public String getAcademicYear() { return academicYear; }
    public void setAcademicYear(String academicYear) { this.academicYear = academicYear; }
    public String getCgpaScale() { return cgpaScale; }
    public void setCgpaScale(String cgpaScale) { this.cgpaScale = cgpaScale; }
    public String getAttendanceThreshold() { return attendanceThreshold; }
    public void setAttendanceThreshold(String attendanceThreshold) { this.attendanceThreshold = attendanceThreshold; }
    public String getCurrencyCode() { return currencyCode; }
    public void setCurrencyCode(String currencyCode) { this.currencyCode = currencyCode; }
    public String getSupportEmail() { return supportEmail; }
    public void setSupportEmail(String supportEmail) { this.supportEmail = supportEmail; }
    public String getUpdatedBy() { return updatedBy; }
    public void setUpdatedBy(String updatedBy) { this.updatedBy = updatedBy; }
    public String getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(String updatedAt) { this.updatedAt = updatedAt; }
}
