package com.unicore.security;

import com.unicore.repository.*;
import com.unicore.entity.*;
import com.unicore.service.SeedService;
import java.nio.file.*;
import java.nio.file.attribute.PosixFilePermissions;
import java.security.SecureRandom;
import java.util.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.boot.CommandLineRunner;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

@Component
public class BootstrapAccounts implements CommandLineRunner {
    private static final Logger log = LoggerFactory.getLogger(BootstrapAccounts.class);

    private final UserRepository users;
    private final RoleRepository roles;
    private final UserRoleRepository userRoles;
    private final SeedService seed;
    private final PasswordEncoder passwords;

    @Value("${unicore.bootstrap-email:}")
    private String email;

    @Value("${unicore.sample-data:false}")
    private boolean samples;

    @Value("${unicore.data-dir:./data}")
    private String directory;

    public BootstrapAccounts(UserRepository u, RoleRepository r, UserRoleRepository ur, SeedService s, PasswordEncoder p) {
        users = u;
        roles = r;
        userRoles = ur;
        seed = s;
        passwords = p;
    }

    public static String randomPassword() {
        byte[] value = new byte[24];
        new SecureRandom().nextBytes(value);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(value);
    }

    @Override
    @Transactional
    public void run(String... args) {
        try {
            if (email.isBlank() || users.count() > 0) {
                return;
            }

            if (samples) {
                seed.seedAll();
            }

            Properties credentials = new Properties();
            for (var u : users.findAll()) {
                String password = randomPassword();
                u.setPasswordHash(passwords.encode(password));
                users.save(u);
                credentials.setProperty(u.getEmail(), password);
            }

            for (String role : List.of("admin", "student", "faculty", "staff")) {
                if (roles.findByCode(role.toUpperCase()).isEmpty()) {
                    roles.save(new Role(role.toUpperCase(), role, role + " access"));
                }
            }

            var existingOwner = users.findByEmailAndDeletedAtIsNull(email.toLowerCase());
            User owner;
            String ownerPassword = randomPassword();
            if (existingOwner.isPresent()) {
                owner = existingOwner.get();
                owner.setPasswordHash(passwords.encode(ownerPassword));
                users.save(owner);
            } else {
                owner = users.save(new User(email.toLowerCase(), "Server", "Owner", passwords.encode(ownerPassword), "active"));
            }

            var adminRole = roles.findByCode("ADMIN").orElseThrow();
            boolean hasAdminRole = userRoles.findByUserId(owner.getId()).stream()
                    .anyMatch(ur -> ur.getRoleId().equals(adminRole.getId()));
            if (!hasAdminRole) {
                userRoles.save(new UserRole(owner.getId(), adminRole.getId()));
            }
            credentials.setProperty(owner.getEmail(), ownerPassword);

            var path = Path.of(directory);
            Files.createDirectories(path);
            try {
                Files.setPosixFilePermissions(path, PosixFilePermissions.fromString("rwx------"));
            } catch (Exception ignored) {}

            var file = path.resolve("initial-logins.properties");
            try (var out = Files.newOutputStream(file, StandardOpenOption.CREATE, StandardOpenOption.TRUNCATE_EXISTING)) {
                try {
                    Files.setPosixFilePermissions(file, PosixFilePermissions.fromString("rw-------"));
                } catch (Exception ignored) {}
                credentials.store(out, "Private initial UniCore passwords. Change these after first sign-in. Never publish this file.");
            }
            log.info("UniCore accounts bootstrapped successfully with initial credentials written to {}", file);
        } catch (Exception ex) {
            log.error("UniCore bootstrap account setup encountered an error but continuing server startup: {}", ex.getMessage(), ex);
        }
    }
}
