package com.iesgala.incidencias.service;

import com.iesgala.incidencias.dto.ComentarioRequest;
import com.iesgala.incidencias.dto.EstadoRequest;
import com.iesgala.incidencias.dto.IncidenciaRequest;
import com.iesgala.incidencias.dto.IncidenciaUpdateRequest;
import com.iesgala.incidencias.dto.PrioridadRequest;
import org.springframework.security.access.AccessDeniedException;
import com.iesgala.incidencias.exception.ResourceNotFoundException;
import com.iesgala.incidencias.model.Comentario;
import com.iesgala.incidencias.model.EstadoIncidencia;
import com.iesgala.incidencias.model.Incidencia;
import com.iesgala.incidencias.model.Prioridad;
import com.iesgala.incidencias.model.TipoIncidencia;
import com.iesgala.incidencias.repository.IncidenciaRepository;
import com.iesgala.incidencias.security.UserDetailsImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class IncidenciaService {

    private final IncidenciaRepository incidenciaRepository;

    public List<Incidencia> findAll(EstadoIncidencia estado, TipoIncidencia tipo, Prioridad prioridad, String creadorId) {
        List<Incidencia> incidencias = incidenciaRepository.findAll();
        
        return incidencias.stream()
                .filter(i -> estado == null || i.getEstado() == estado)
                .filter(i -> tipo == null || i.getTipo() == tipo)
                .filter(i -> prioridad == null || i.getPrioridad() == prioridad)
                .filter(i -> creadorId == null || i.getCreadorId().equals(creadorId))
                .collect(Collectors.toList());
    }

    public Incidencia findById(String id) {
        return incidenciaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Incidencia no encontrada con id: " + id));
    }

    public Incidencia create(IncidenciaRequest request, UserDetailsImpl user) {
        Incidencia incidencia = new Incidencia();
        incidencia.setTitulo(request.getTitulo());
        incidencia.setDescripcion(request.getDescripcion());
        incidencia.setTipo(request.getTipo());
        incidencia.setPrioridad(request.getPrioridad() != null ? request.getPrioridad() : Prioridad.MEDIA);
        incidencia.setEstado(EstadoIncidencia.ABIERTA);
        incidencia.setUbicacion(request.getUbicacion());
        incidencia.setEquipoAfectado(request.getEquipoAfectado());
        
        incidencia.setCreadorId(user.getId());
        incidencia.setCreadorNombre(user.getNombre() + " " + user.getApellidos());
        
        return incidenciaRepository.save(incidencia);
    }

    public Incidencia update(String id, IncidenciaUpdateRequest request, UserDetailsImpl user) {
        Incidencia incidencia = findById(id);
        
        // Solo el creador o un ADMIN puede modificar
        if (!incidencia.getCreadorId().equals(user.getId()) && !user.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
            throw new AccessDeniedException("No tienes permisos para modificar esta incidencia");
        }

        if (request.getTitulo() != null) incidencia.setTitulo(request.getTitulo());
        if (request.getDescripcion() != null) incidencia.setDescripcion(request.getDescripcion());
        if (request.getTipo() != null) incidencia.setTipo(request.getTipo());
        if (request.getPrioridad() != null) incidencia.setPrioridad(request.getPrioridad());
        if (request.getUbicacion() != null) incidencia.setUbicacion(request.getUbicacion());
        if (request.getEquipoAfectado() != null) incidencia.setEquipoAfectado(request.getEquipoAfectado());
        
        incidencia.setFechaActualizacion(LocalDateTime.now());
        
        return incidenciaRepository.save(incidencia);
    }

    public void delete(String id) {
        if (!incidenciaRepository.existsById(id)) {
            throw new ResourceNotFoundException("Incidencia no encontrada con id: " + id);
        }
        incidenciaRepository.deleteById(id);
    }

    public Incidencia cambiarEstado(String id, EstadoRequest request) {
        Incidencia incidencia = findById(id);
        incidencia.setEstado(request.getEstado());
        
        if (request.getEstado() == EstadoIncidencia.RESUELTA || request.getEstado() == EstadoIncidencia.CERRADA) {
            incidencia.setFechaResolucion(LocalDateTime.now());
        }
        
        incidencia.setFechaActualizacion(LocalDateTime.now());
        return incidenciaRepository.save(incidencia);
    }

    public Incidencia cambiarPrioridad(String id, PrioridadRequest request) {
        Incidencia incidencia = findById(id);
        incidencia.setPrioridad(request.getPrioridad());
        incidencia.setFechaActualizacion(LocalDateTime.now());
        return incidenciaRepository.save(incidencia);
    }

    public Incidencia addComentario(String id, ComentarioRequest request, UserDetailsImpl user) {
        Incidencia incidencia = findById(id);
        
        Comentario comentario = new Comentario();
        comentario.setTexto(request.getTexto());
        comentario.setAutorId(user.getId());
        comentario.setAutorNombre(user.getNombre() + " " + user.getApellidos());
        
        incidencia.getComentarios().add(comentario);
        incidencia.setFechaActualizacion(LocalDateTime.now());
        
        return incidenciaRepository.save(incidencia);
    }
}
