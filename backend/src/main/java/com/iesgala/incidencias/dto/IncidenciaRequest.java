package com.iesgala.incidencias.dto;

import com.iesgala.incidencias.model.Prioridad;
import com.iesgala.incidencias.model.TipoIncidencia;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class IncidenciaRequest {

    @NotBlank(message = "El título es obligatorio")
    private String titulo;

    @NotBlank(message = "La descripción es obligatoria")
    private String descripcion;

    @NotNull(message = "El tipo es obligatorio")
    private TipoIncidencia tipo;

    private Prioridad prioridad;

    @NotBlank(message = "La ubicación es obligatoria")
    private String ubicacion;

    private String equipoAfectado;
}
