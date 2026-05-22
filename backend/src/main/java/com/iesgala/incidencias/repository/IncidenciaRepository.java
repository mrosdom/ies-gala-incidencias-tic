package com.iesgala.incidencias.repository;

import com.iesgala.incidencias.model.EstadoIncidencia;
import com.iesgala.incidencias.model.Incidencia;
import com.iesgala.incidencias.model.Prioridad;
import com.iesgala.incidencias.model.TipoIncidencia;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IncidenciaRepository extends MongoRepository<Incidencia, String> {
    List<Incidencia> findByCreadorId(String creadorId);
    List<Incidencia> findByEstado(EstadoIncidencia estado);
    List<Incidencia> findByTipo(TipoIncidencia tipo);
    List<Incidencia> findByPrioridad(Prioridad prioridad);
    
    long countByEstado(EstadoIncidencia estado);
    long countByTipo(TipoIncidencia tipo);
    long countByPrioridad(Prioridad prioridad);
    
    List<Incidencia> findTop10ByOrderByFechaCreacionDesc();
}
