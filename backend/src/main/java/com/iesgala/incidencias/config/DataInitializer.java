package com.iesgala.incidencias.config;

import com.iesgala.incidencias.model.Rol;
import com.iesgala.incidencias.model.Usuario;
import com.iesgala.incidencias.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (usuarioRepository.count() == 0) {
            log.info("Inicializando datos por defecto...");
            
            Usuario admin = new Usuario();
            admin.setNombre("Administrador");
            admin.setApellidos("Sistema");
            admin.setEmail("admin@iesgala.es");
            admin.setPassword(passwordEncoder.encode("Admin123!"));
            admin.setRol(Rol.ADMIN);
            admin.setActivo(true);
            admin.setFechaCreacion(LocalDateTime.now());
            
            usuarioRepository.save(admin);
            
            log.info("Usuario administrador por defecto creado: admin@iesgala.es / Admin123!");
        }
    }
}
