package com.iesgala.incidencias.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ComentarioRequest {

    @NotBlank(message = "El texto del comentario es obligatorio")
    private String texto;
}
