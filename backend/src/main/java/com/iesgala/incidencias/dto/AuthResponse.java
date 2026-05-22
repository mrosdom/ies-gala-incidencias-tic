package com.iesgala.incidencias.dto;

import com.iesgala.incidencias.model.Rol;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private String accessToken;
    private String refreshToken;
    @Builder.Default
    private String tokenType = "Bearer";
    private String id;
    private String nombre;
    private String apellidos;
    private String email;
    private Rol rol;
}
