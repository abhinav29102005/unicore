package com.unicore.service;

import com.unicore.entity.AuditEvent;
import com.unicore.repository.AuditEventRepository;
import org.springframework.beans.BeanWrapper;
import org.springframework.beans.BeanWrapperImpl;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.beans.PropertyDescriptor;
import java.time.Instant;
import java.util.*;

@Service
public class DomainCrudHelper {

    private final AuditEventRepository audits;

    public DomainCrudHelper(AuditEventRepository audits) {
        this.audits = audits;
    }

    public <T> List<T> list(JpaRepository<T, String> repo) {
        return repo.findAll();
    }

    public <T> Map<String, Object> count(JpaRepository<T, String> repo, String resource) {
        return Map.of("resource", resource, "count", repo.count(), "timestamp", Instant.now().toString());
    }

    public <T> T getById(JpaRepository<T, String> repo, String id, String resource) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, resource + " not found: " + id));
    }

    public <T> List<T> search(JpaRepository<T, String> repo, String q) {
        if (q == null || q.isBlank()) return repo.findAll();
        String needle = q.toLowerCase();
        return repo.findAll().stream()
                .filter(item -> matchesQuery(item, needle))
                .toList();
    }

    public <T> T create(JpaRepository<T, String> repo, Class<T> type, Map<String, Object> body, String resource, String actor) {
        T entity = instantiate(type);
        BeanWrapper bw = new BeanWrapperImpl(entity);
        String id = body != null && body.get("id") != null ? String.valueOf(body.get("id")) : UUID.randomUUID().toString();
        if (bw.isWritableProperty("id")) bw.setPropertyValue("id", id);
        applyFields(bw, body, false);
        T saved = repo.save(entity);
        recordAudit(actor, resource, "CREATE", "Created " + resource + " (" + id + ")");
        return saved;
    }

    public <T> List<T> bulkCreate(JpaRepository<T, String> repo, Class<T> type, List<Map<String, Object>> items, String resource, String actor) {
        List<T> out = new ArrayList<>();
        if (items != null) {
            for (Map<String, Object> item : items) {
                T entity = instantiate(type);
                BeanWrapper bw = new BeanWrapperImpl(entity);
                String id = item.get("id") != null ? String.valueOf(item.get("id")) : UUID.randomUUID().toString();
                if (bw.isWritableProperty("id")) bw.setPropertyValue("id", id);
                applyFields(bw, item, false);
                out.add(entity);
            }
        }
        List<T> saved = repo.saveAll(out);
        recordAudit(actor, resource, "BULK_CREATE", "Created " + saved.size() + " " + resource + " records");
        return saved;
    }

    public <T> T replace(JpaRepository<T, String> repo, Class<T> type, String id, Map<String, Object> body, String resource, String actor) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, resource + " not found: " + id);
        }
        T entity = instantiate(type);
        BeanWrapper bw = new BeanWrapperImpl(entity);
        if (bw.isWritableProperty("id")) bw.setPropertyValue("id", id);
        applyFields(bw, body, false);
        T saved = repo.save(entity);
        recordAudit(actor, resource, "PUT_REPLACE", "Replaced " + resource + " (" + id + ")");
        return saved;
    }

    public <T> T patch(JpaRepository<T, String> repo, Class<T> type, String id, Map<String, Object> body, String resource, String actor) {
        T existing = getById(repo, id, resource);
        BeanWrapper bw = new BeanWrapperImpl(existing);
        applyFields(bw, body, true);
        T saved = repo.save(existing);
        recordAudit(actor, resource, "PATCH_UPDATE", "Patched " + resource + " (" + id + ")");
        return saved;
    }

    public <T> Map<String, Object> delete(JpaRepository<T, String> repo, String id, String resource, String actor) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, resource + " not found: " + id);
        }
        repo.deleteById(id);
        recordAudit(actor, resource, "DELETE", "Deleted " + resource + " (" + id + ")");
        return Map.of("deleted", true, "resource", resource, "id", id);
    }

    public <T> Map<String, Object> exists(JpaRepository<T, String> repo, String id, String resource) {
        return Map.of("resource", resource, "id", id, "exists", repo.existsById(id));
    }

    public void recordAudit(String actor, String domain, String action, String details) {
        AuditEvent ev = new AuditEvent();
        ev.setId(UUID.randomUUID().toString());
        ev.setTimestamp(Instant.now().toString());
        ev.setActorRole("API");
        ev.setActorName(actor != null ? actor : "system");
        ev.setTargetRole("All Campus Roles");
        ev.setDomain(domain);
        ev.setAction(action);
        ev.setDetails(details);
        audits.save(ev);
    }

    private <T> T instantiate(Class<T> type) {
        try {
            return type.getDeclaredConstructor().newInstance();
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Cannot instantiate " + type.getSimpleName());
        }
    }

    private void applyFields(BeanWrapper bw, Map<String, Object> body, boolean skipId) {
        if (body == null) return;
        for (Map.Entry<String, Object> entry : body.entrySet()) {
            String key = entry.getKey();
            if (skipId && "id".equals(key)) continue;
            if (bw.isWritableProperty(key)) {
                bw.setPropertyValue(key, entry.getValue());
            }
        }
    }

    private boolean matchesQuery(Object item, String needle) {
        BeanWrapper bw = new BeanWrapperImpl(item);
        for (PropertyDescriptor pd : bw.getPropertyDescriptors()) {
            if ("class".equals(pd.getName())) continue;
            Object val = bw.getPropertyValue(pd.getName());
            if (val != null && String.valueOf(val).toLowerCase().contains(needle)) {
                return true;
            }
        }
        return false;
    }
}
