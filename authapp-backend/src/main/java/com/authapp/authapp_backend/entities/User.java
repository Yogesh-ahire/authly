package com.authapp.authapp_backend.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "user_id")
    private UUID id;
    @Column(name = "user_email", unique = true,  nullable = false)
    private String email;
    @Column(name = "user_name", nullable = false)
    private String name;
    private String password;
    private String image;
    private boolean enable = true;

    private Instant createsAt =  Instant.now();
    private Instant updatesAt =  Instant.now();

    @Enumerated(EnumType.STRING)
    private Provider  provider = Provider.LOCAL;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(name = "user_roles",
        joinColumns = @JoinColumn(name = "user_id"),
        inverseJoinColumns = @JoinColumn(name = "role_id")
    )
    private Set<Role> roles = new HashSet<>();

    @PrePersist
    protected void onCreate() {
        Instant now = Instant.now();
        if(createsAt == null) createsAt = now;
        updatesAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        updatesAt = Instant.now();
    }
}
