package cl.gamerent.config;

import java.math.BigDecimal;
import cl.gamerent.entity.*;
import cl.gamerent.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seed(PlataformaRepository plataformas, CategoriaRepository categorias, VideojuegoRepository juegos, CopiaVideojuegoRepository copias, UsuarioRepository usuarios, PasswordEncoder passwordEncoder) {
        return args -> {
            Plataforma pc = plataformas.findAll().stream().filter(p-> p.getNombre().equals("PC")).findFirst().orElseGet(()-> {
                Plataforma p = new Plataforma();p.setNombre("PC");p.setDescripcion("Computadores personales");return plataformas.save(p);
            }
            );
            Plataforma ps5 = plataformas.findAll().stream().filter(p-> p.getNombre().equals("PlayStation 5")).findFirst().orElseGet(()-> {
                Plataforma p = new Plataforma();p.setNombre("PlayStation 5");p.setDescripcion("Consola Sony");return plataformas.save(p);
            }
            );
            Categoria accion = categorias.findAll().stream().filter(c-> c.getNombre().equals("Acción")).findFirst().orElseGet(()-> {
                Categoria c = new Categoria();c.setNombre("Acción");c.setDescripcion("Juegos de acción y aventura");return categorias.save(c);
            }
            );
            Categoria deportes = categorias.findAll().stream().filter(c-> c.getNombre().equals("Deportes")).findFirst().orElseGet(()-> {
                Categoria c = new Categoria();c.setNombre("Deportes");c.setDescripcion("Simulación deportiva");return categorias.save(c);
            }
            );
            if(juegos.count()==0) {
                crearJuego(juegos, copias, "God of War Ragnarök", "Aventura épica de acción", BigDecimal.valueOf(3500), 2022, ps5, accion, "god-of-war.jpg", "PS5-001");
                crearJuego(juegos, copias, "EA Sports FC 26", "Simulación de fútbol", BigDecimal.valueOf(2800), 2025, ps5, deportes, "fc26.jpg", "PS5-002");
                crearJuego(juegos, copias, "Cyberpunk 2077", "RPG de mundo abierto futurista", BigDecimal.valueOf(2500), 2020, pc, accion, "cyberpunk.jpg", "PC-001");
                crearJuego(juegos, copias, "Red Dead Redemption 2", "Aventura western de mundo abierto", BigDecimal.valueOf(2200), 2018, pc, accion, "rdr2.jpg", "PC-002");
            }
            if(usuarios.count()==0) {
                Usuario u = new Usuario();
                u.setNombre("Administrador GameRent");
                u.setCorreo("admin@gamerent.cl");
                u.setPassword(passwordEncoder.encode("1234"));
                u.setRol(Rol.ADMINISTRADOR);
                usuarios.save(u);
            }
        }
        ;
    }

    private void crearJuego(VideojuegoRepository juegos, CopiaVideojuegoRepository copias, String titulo, String desc, BigDecimal precio, int anio, Plataforma plataforma, Categoria categoria, String image, String codigo) {
        Videojuego v = new Videojuego();
        v.setTitulo(titulo);
        v.setDescripcion(desc);
        v.setPrecioDiario(precio);
        v.setAnioLanzamiento(anio);
        v.setPlataforma(plataforma);
        v.setCategoria(categoria);
        v.setImageKey(image);
        juegos.save(v);
        CopiaVideojuego c = new CopiaVideojuego();
        c.setCodigoInventario(codigo);
        c.setVideojuego(v);
        c.setEstado(EstadoCopia.DISPONIBLE);
        copias.save(c);
    }
}
