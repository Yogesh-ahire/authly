package com.authapp.authapp_backend.auth.config;

import com.authapp.authapp_backend.auth.entities.Provider;
import com.authapp.authapp_backend.auth.entities.RefreshToken;
import com.authapp.authapp_backend.auth.entities.Role;
import com.authapp.authapp_backend.auth.entities.User;
import com.authapp.authapp_backend.auth.repositories.RefreshTokenRepository;
import com.authapp.authapp_backend.auth.repositories.RoleRepository;
import com.authapp.authapp_backend.auth.repositories.UserRepository;
import com.authapp.authapp_backend.auth.services.security.CookieService;
import com.authapp.authapp_backend.auth.services.security.JwtService;
import com.authapp.authapp_backend.config.AppConstants;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.Instant;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class OAuth2SuccessHandler implements AuthenticationSuccessHandler {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final CookieService cookieService;
    private final RefreshTokenRepository refreshTokenRepository;
    private final RoleRepository roleRepository;

    @Value("${app.auth.frontend.success-redirect}")
    private String frontendSuccessUrl;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {


        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();

        //identify user

        String registrationId = "unknown";
        if(authentication instanceof OAuth2AuthenticationToken token){
            registrationId = token.getAuthorizedClientRegistrationId();
        }

        User user;
        switch (registrationId) {
            case "google" -> {
                String googleId = oAuth2User.getAttributes().getOrDefault("sub", "").toString();
                String email = oAuth2User.getAttributes().getOrDefault("email", "").toString();
                String name = oAuth2User.getAttributes().getOrDefault("name", "").toString();
                String image = oAuth2User.getAttributes().getOrDefault("picture", "").toString();

                User newUser = User.builder()
                        .email(email)
                        .name(name)
                        .image(image)
                        .enable(true)
                        .provider(Provider.GOOGLE)
                        .providerId(googleId)
                        .build();

                Role role = roleRepository
                        .findByName("ROLE_" + AppConstants.GUEST_ROLE)
                        .orElseThrow(() ->
                                new IllegalStateException("Default GUEST role not found")
                        );

                newUser.getRoles().add(role);

                user =  userRepository.findByEmail(email).orElseGet(()-> userRepository.save(newUser));
            }

            case "github" -> {
                String name = oAuth2User.getAttributes().getOrDefault("login", "").toString();
                String githubId = oAuth2User.getAttributes().getOrDefault("id", "").toString();
                String  image = oAuth2User.getAttributes().getOrDefault("avatar_url", "").toString();

                String email = (String) oAuth2User.getAttributes().get("email");
                if(email==null){
                    email = name+"@gmail.com";
                }

                User newUser = User.builder()
                        .email(email)
                        .name(name)
                        .image(image)
                        .enable(true)
                        .provider(Provider.GITHUB)
                        .providerId(githubId)
                        .build();

                Role role = roleRepository
                        .findByName("ROLE_" + AppConstants.GUEST_ROLE)
                        .orElseThrow(() ->
                                new IllegalStateException("Default GUEST role not found")
                        );

                newUser.getRoles().add(role);

                user =  userRepository.findByEmail(email).orElseGet(()-> userRepository.save(newUser));

            }

            default -> {
                throw new RuntimeException("Invalid registration id");
            }
        }

        // jwt token
        String jti = UUID.randomUUID().toString();
        RefreshToken refreshTokenOb = RefreshToken.builder()
                .jti(jti)
                .user(user)
                .revoked(false)
                .createdAt(Instant.now())
                .expiresAt(Instant.now().plusSeconds(jwtService.getRefreshTtlSeconds()))
                .build();

        refreshTokenRepository.save(refreshTokenOb);

        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = jwtService.generateRefreshToken(user,refreshTokenOb.getJti());
        cookieService.attachRefreshCookie(response, refreshToken, (int)jwtService.getRefreshTtlSeconds());

        response.sendRedirect(frontendSuccessUrl);
    }
}
