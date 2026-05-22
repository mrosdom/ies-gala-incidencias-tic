package com.iesgala.incidencias.dto;

import com.iesgala.incidencias.model.EstadoIncidencia;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class EstadoRequest {

    @NotNull(message = "El estado es obligatorio")
    private EstadoIncidencia estado;
}
