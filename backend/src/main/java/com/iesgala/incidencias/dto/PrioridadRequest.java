package com.iesgala.incidencias.dto;

import com.iesgala.incidencias.model.Prioridad;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class PrioridadRequest {

    @NotNull(message = "La prioridad es obligatoria")
    private Prioridad prioridad;
}
