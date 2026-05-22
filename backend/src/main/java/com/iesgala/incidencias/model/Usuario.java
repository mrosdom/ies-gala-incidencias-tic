package com.iesgala.incidencias.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

/**
 * Entidad Usuario almacenada en MongoDB.
 * Representa a profesores, alumnos y administradores del centro.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "usuarios")
public class Usuario {

    @Id
    private String id;

    private String nombre;

    private String apellidos;

    @Indexed(unique = true)
    private String email;

    private String password;

    private Rol rol;

    /** Departamento (solo para profesores) */
    private String departamento;

    /** Curso (solo para alumnos) */
    private String curso;

    private boolean activo = true;

    private LocalDateTime fechaCreacion = LocalDateTime.now();
}
