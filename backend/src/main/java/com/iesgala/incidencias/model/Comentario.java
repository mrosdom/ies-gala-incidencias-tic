package com.iesgala.incidencias.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Comentario embebido dentro de una Incidencia.
 * No es un documento independiente en MongoDB.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Comentario {

    private String id = UUID.randomUUID().toString();

    private String texto;

    private String autorId;

    private String autorNombre;

    private LocalDateTime fecha = LocalDateTime.now();
}
