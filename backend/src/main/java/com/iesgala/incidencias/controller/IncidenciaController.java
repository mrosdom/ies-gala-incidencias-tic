package com.iesgala.incidencias.controller;

import com.iesgala.incidencias.dto.ComentarioRequest;
import com.iesgala.incidencias.dto.EstadoRequest;
import com.iesgala.incidencias.dto.IncidenciaRequest;
import com.iesgala.incidencias.dto.IncidenciaUpdateRequest;
import com.iesgala.incidencias.dto.MessageResponse;
import com.iesgala.incidencias.dto.PrioridadRequest;
import com.iesgala.incidencias.model.EstadoIncidencia;
import com.iesgala.incidencias.model.Incidencia;
import com.iesgala.incidencias.model.Prioridad;
import com.iesgala.incidencias.model.TipoIncidencia;
import com.iesgala.incidencias.security.UserDetailsImpl;
import com.iesgala.incidencias.service.IncidenciaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/incidencias")
@Tag(name = "Incidencias", description = "Endpoints para la gestión de incidencias TIC")
@SecurityRequirement(name = "bearerAuth")
@RequiredArgsConstructor
public class IncidenciaController {

    private final IncidenciaService incidenciaService;

    @GetMapping
    @Operation(summary = "Obtener todas las incidencias (con filtros opcionales)")
    public ResponseEntity<List<Incidencia>> findAll(
            @RequestParam(required = false) EstadoIncidencia estado,
            @RequestParam(required = false) TipoIncidencia tipo,
            @RequestParam(required = false) Prioridad prioridad,
            @RequestParam(required = false) String creadorId) {
        return ResponseEntity.ok(incidenciaService.findAll(estado, tipo, prioridad, creadorId));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener detalle de una incidencia por ID")
    public ResponseEntity<Incidencia> findById(@PathVariable String id) {
        return ResponseEntity.ok(incidenciaService.findById(id));
    }

    @PostMapping
    @Operation(summary = "Crear una nueva incidencia")
    public ResponseEntity<Incidencia> create(
            @Valid @RequestBody IncidenciaRequest request,
            @AuthenticationPrincipal UserDetailsImpl userDetails) {
        return ResponseEntity.status(HttpStatus.CREATED).body(incidenciaService.create(request, userDetails));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar una incidencia")
    public ResponseEntity<Incidencia> update(
            @PathVariable String id,
            @Valid @RequestBody IncidenciaUpdateRequest request,
            @AuthenticationPrincipal UserDetailsImpl userDetails) {
        return ResponseEntity.ok(incidenciaService.update(id, request, userDetails));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Eliminar una incidencia (Solo ADMIN)")
    public ResponseEntity<MessageResponse> delete(@PathVariable String id) {
        incidenciaService.delete(id);
        return ResponseEntity.ok(MessageResponse.ok("Incidencia eliminada con éxito"));
    }

    @PatchMapping("/{id}/estado")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Cambiar el estado de una incidencia (Solo ADMIN)")
    public ResponseEntity<Incidencia> cambiarEstado(
            @PathVariable String id,
            @Valid @RequestBody EstadoRequest request) {
        return ResponseEntity.ok(incidenciaService.cambiarEstado(id, request));
    }

    @PatchMapping("/{id}/prioridad")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Cambiar la prioridad de una incidencia (Solo ADMIN)")
    public ResponseEntity<Incidencia> cambiarPrioridad(
            @PathVariable String id,
            @Valid @RequestBody PrioridadRequest request) {
        return ResponseEntity.ok(incidenciaService.cambiarPrioridad(id, request));
    }

    @PostMapping("/{id}/comentarios")
    @Operation(summary = "Añadir un comentario a una incidencia")
    public ResponseEntity<Incidencia> addComentario(
            @PathVariable String id,
            @Valid @RequestBody ComentarioRequest request,
            @AuthenticationPrincipal UserDetailsImpl userDetails) {
        return ResponseEntity.ok(incidenciaService.addComentario(id, request, userDetails));
    }
}
