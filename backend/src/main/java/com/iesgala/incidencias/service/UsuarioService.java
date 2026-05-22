package com.iesgala.incidencias.service;

import com.iesgala.incidencias.dto.UsuarioUpdateRequest;
import com.iesgala.incidencias.exception.ResourceNotFoundException;
import com.iesgala.incidencias.model.Usuario;
import com.iesgala.incidencias.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public List<Usuario> findAll() {
        return usuarioRepository.findAll();
    }

    public Usuario findById(String id) {
        return usuarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con id: " + id));
    }

    public Usuario update(String id, UsuarioUpdateRequest request) {
        Usuario usuario = findById(id);

        if (request.getNombre() != null) usuario.setNombre(request.getNombre());
        if (request.getApellidos() != null) usuario.setApellidos(request.getApellidos());
        // El email se podría actualizar, pero requeriría validación de duplicados
        if (request.getDepartamento() != null) usuario.setDepartamento(request.getDepartamento());
        if (request.getCurso() != null) usuario.setCurso(request.getCurso());
        if (request.getActivo() != null) usuario.setActivo(request.getActivo());
        if (request.getRol() != null) usuario.setRol(request.getRol());

        return usuarioRepository.save(usuario);
    }

    public void delete(String id) {
        if (!usuarioRepository.existsById(id)) {
            throw new ResourceNotFoundException("Usuario no encontrado con id: " + id);
        }
        usuarioRepository.deleteById(id);
    }
}
