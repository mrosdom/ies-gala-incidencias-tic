package com.iesgala.incidencias.dto;

import com.iesgala.incidencias.model.Rol;
import lombok.Data;

@Data
public class UsuarioUpdateRequest {
    private String nombre;
    private String apellidos;
    private String email;
    private String departamento;
    private String curso;
    private Boolean activo;
    private Rol rol;
}
