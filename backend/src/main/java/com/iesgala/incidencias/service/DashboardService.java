package com.iesgala.incidencias.service;

import com.iesgala.incidencias.dto.DashboardStats;
import com.iesgala.incidencias.model.EstadoIncidencia;
import com.iesgala.incidencias.model.Prioridad;
import com.iesgala.incidencias.model.TipoIncidencia;
import com.iesgala.incidencias.repository.IncidenciaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final IncidenciaRepository incidenciaRepository;

    public DashboardStats getStats() {
        DashboardStats stats = new DashboardStats();
        
        stats.setTotalIncidencias(incidenciaRepository.count());
        stats.setAbiertas(incidenciaRepository.countByEstado(EstadoIncidencia.ABIERTA));
        stats.setEnProceso(incidenciaRepository.countByEstado(EstadoIncidencia.EN_PROCESO));
        stats.setResueltas(incidenciaRepository.countByEstado(EstadoIncidencia.RESUELTA));
        stats.setCerradas(incidenciaRepository.countByEstado(EstadoIncidencia.CERRADA));
        
        Map<String, Long> porTipo = new HashMap<>();
        porTipo.put("EQUIPO", incidenciaRepository.countByTipo(TipoIncidencia.EQUIPO));
        porTipo.put("AULA", incidenciaRepository.countByTipo(TipoIncidencia.AULA));
        porTipo.put("RED", incidenciaRepository.countByTipo(TipoIncidencia.RED));
        stats.setPorTipo(porTipo);
        
        Map<String, Long> porPrioridad = new HashMap<>();
        porPrioridad.put("BAJA", incidenciaRepository.countByPrioridad(Prioridad.BAJA));
        porPrioridad.put("MEDIA", incidenciaRepository.countByPrioridad(Prioridad.MEDIA));
        porPrioridad.put("ALTA", incidenciaRepository.countByPrioridad(Prioridad.ALTA));
        porPrioridad.put("CRITICA", incidenciaRepository.countByPrioridad(Prioridad.CRITICA));
        stats.setPorPrioridad(porPrioridad);
        
        stats.setRecientes(incidenciaRepository.findTop10ByOrderByFechaCreacionDesc());
        
        return stats;
    }
}
