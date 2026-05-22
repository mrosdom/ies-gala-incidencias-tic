package com.iesgala.incidencias.controller;

import com.iesgala.incidencias.dto.MessageResponse;
import com.iesgala.incidencias.dto.UsuarioUpdateRequest;
import com.iesgala.incidencias.model.Usuario;
import com.iesgala.incidencias.service.UsuarioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
@Tag(name = "Usuarios", description = "Endpoints para la gestión de usuarios")
@SecurityRequirement(name = "bearerAuth")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class UsuarioController {

    private final UsuarioService usuarioService;

    @GetMapping
    @Operation(summary = "Obtener todos los usuarios (Solo ADMIN)")
    public ResponseEntity<List<Usuario>> findAll() {
        return ResponseEntity.ok(usuarioService.findAll());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener detalle de un usuario por ID (Solo ADMIN)")
    public ResponseEntity<Usuario> findById(@PathVariable String id) {
        return ResponseEntity.ok(usuarioService.findById(id));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar un usuario (Solo ADMIN)")
    public ResponseEntity<Usuario> update(@PathVariable String id, @RequestBody UsuarioUpdateRequest request) {
        return ResponseEntity.ok(usuarioService.update(id, request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar un usuario (Solo ADMIN)")
    public ResponseEntity<MessageResponse> delete(@PathVariable String id) {
        usuarioService.delete(id);
        return ResponseEntity.ok(MessageResponse.ok("Usuario eliminado con éxito"));
    }
}
