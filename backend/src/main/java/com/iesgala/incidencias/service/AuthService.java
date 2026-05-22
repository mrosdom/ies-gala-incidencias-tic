package com.iesgala.incidencias.service;

import com.iesgala.incidencias.dto.AuthResponse;
import com.iesgala.incidencias.dto.LoginRequest;
import com.iesgala.incidencias.dto.RefreshTokenRequest;
import com.iesgala.incidencias.dto.RegisterRequest;
import com.iesgala.incidencias.exception.EmailAlreadyExistsException;
import com.iesgala.incidencias.exception.TokenRefreshException;
import com.iesgala.incidencias.model.RefreshToken;
import com.iesgala.incidencias.model.Usuario;
import com.iesgala.incidencias.repository.RefreshTokenRepository;
import com.iesgala.incidencias.repository.UsuarioRepository;
import com.iesgala.incidencias.security.JwtUtils;
import com.iesgala.incidencias.security.TokenBlacklistService;
import com.iesgala.incidencias.security.UserDetailsImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UsuarioRepository usuarioRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder encoder;
    private final JwtUtils jwtUtils;
    private final TokenBlacklistService tokenBlacklistService;

    @Value("${app.jwt.refresh-expiration-ms}")
    private Long refreshTokenDurationMs;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (usuarioRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException("Error: El email ya está en uso");
        }

        Usuario usuario = new Usuario();
        usuario.setNombre(request.getNombre());
        usuario.setApellidos(request.getApellidos());
        usuario.setEmail(request.getEmail());
        usuario.setPassword(encoder.encode(request.getPassword()));
        usuario.setRol(request.getRol());
        usuario.setDepartamento(request.getDepartamento());
        usuario.setCurso(request.getCurso());
        usuario.setActivo(true);
        usuario.setFechaCreacion(LocalDateTime.now());

        usuarioRepository.save(usuario);

        // Autenticar y generar token automáticamente después del registro
        LoginRequest loginRequest = new LoginRequest();
        loginRequest.setEmail(request.getEmail());
        loginRequest.setPassword(request.getPassword());
        
        return login(loginRequest);
    }

    @Transactional
    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        String jwt = jwtUtils.generateAccessToken(userDetails);
        
        // Eliminar posibles refresh tokens antiguos del usuario
        refreshTokenRepository.deleteByUserId(userDetails.getId());
        
        // Crear nuevo refresh token
        RefreshToken refreshToken = createRefreshToken(userDetails.getId());

        return AuthResponse.builder()
                .accessToken(jwt)
                .refreshToken(refreshToken.getToken())
                .id(userDetails.getId())
                .nombre(userDetails.getNombre())
                .apellidos(userDetails.getApellidos())
                .email(userDetails.getEmail())
                .rol(com.iesgala.incidencias.model.Rol.valueOf(userDetails.getRol()))
                .build();
    }

    @Transactional
    public AuthResponse refreshToken(RefreshTokenRequest request) {
        String requestRefreshToken = request.getRefreshToken();

        return refreshTokenRepository.findByToken(requestRefreshToken)
                .map(this::verifyExpiration)
                .map(RefreshToken::getUserId)
                .map(userId -> {
                    Usuario usuario = usuarioRepository.findById(userId)
                            .orElseThrow(() -> new TokenRefreshException(requestRefreshToken, "Usuario no encontrado"));
                    
                    String token = jwtUtils.generateAccessToken(UserDetailsImpl.build(usuario));
                    
                    return AuthResponse.builder()
                            .accessToken(token)
                            .refreshToken(requestRefreshToken)
                            .id(usuario.getId())
                            .nombre(usuario.getNombre())
                            .apellidos(usuario.getApellidos())
                            .email(usuario.getEmail())
                            .rol(usuario.getRol())
                            .build();
                })
                .orElseThrow(() -> new TokenRefreshException(requestRefreshToken, "Refresh token no está en la base de datos"));
    }

    @Transactional
    public void logout(String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            
            try {
                // 1. Añadir access token a blacklist en Redis
                String jti = jwtUtils.getJtiFromToken(token);
                long remainingMillis = ChronoUnit.MILLIS.between(
                        Instant.now(), 
                        jwtUtils.getExpirationFromToken(token).toInstant()
                );
                
                if (remainingMillis > 0) {
                    tokenBlacklistService.blacklistToken(jti, remainingMillis);
                }
                
                // 2. Eliminar refresh token de MongoDB
                String email = jwtUtils.getEmailFromToken(token);
                usuarioRepository.findByEmail(email).ifPresent(usuario -> 
                    refreshTokenRepository.deleteByUserId(usuario.getId())
                );
                
            } catch (Exception e) {
                // El token ya podría estar expirado, ignorar
            }
        }
    }

    private RefreshToken createRefreshToken(String userId) {
        RefreshToken refreshToken = new RefreshToken();
        refreshToken.setUserId(userId);
        refreshToken.setExpiryDate(Instant.now().plusMillis(refreshTokenDurationMs));
        refreshToken.setToken(jwtUtils.generateRefreshToken());

        return refreshTokenRepository.save(refreshToken);
    }

    private RefreshToken verifyExpiration(RefreshToken token) {
        if (token.getExpiryDate().compareTo(Instant.now()) < 0) {
            refreshTokenRepository.delete(token);
            throw new TokenRefreshException(token.getToken(), "El Refresh token ha expirado. Por favor, inicie sesión nuevamente.");
        }
        return token;
    }
}
