package com.iesgala.incidencias.dto;

import com.iesgala.incidencias.model.Prioridad;
import com.iesgala.incidencias.model.TipoIncidencia;
import lombok.Data;

@Data
public class IncidenciaUpdateRequest {

    private String titulo;
    private String descripcion;
    private TipoIncidencia tipo;
    private Prioridad prioridad;
    private String ubicacion;
    private String equipoAfectado;
}
