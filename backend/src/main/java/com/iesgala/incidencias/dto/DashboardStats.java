package com.iesgala.incidencias.dto;

import com.iesgala.incidencias.model.Incidencia;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStats {
    private long totalIncidencias;
    private long abiertas;
    private long enProceso;
    private long resueltas;
    private long cerradas;
    private Map<String, Long> porTipo;
    private Map<String, Long> porPrioridad;
    private List<Incidencia> recientes;
}
