package com.iesgala.incidencias.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Entidad Incidencia almacenada en MongoDB.
 * Representa una incidencia TIC reportada en el centro.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "incidencias")
public class Incidencia {

    @Id
    private String id;

    private String titulo;

    private String descripcion;

    private TipoIncidencia tipo;

    private Prioridad prioridad = Prioridad.MEDIA;

    private EstadoIncidencia estado = EstadoIncidencia.ABIERTA;

    /** ID del usuario que creó la incidencia */
    private String creadorId;

    /** Nombre completo del creador (desnormalizado para consultas rápidas) */
    private String creadorNombre;

    /** Ubicación: aula, planta, edificio... */
    private String ubicacion;

    /** Identificador del equipo afectado (opcional) */
    private String equipoAfectado;

    /** ID del administrador asignado a resolver la incidencia */
    private String asignadoA;

    /** Lista de comentarios embebidos */
    private List<Comentario> comentarios = new ArrayList<>();

    private LocalDateTime fechaCreacion = LocalDateTime.now();

    private LocalDateTime fechaActualizacion = LocalDateTime.now();

    private LocalDateTime fechaResolucion;
}
