package cl.gamerent.controller;

import java.util.List;
import cl.gamerent.entity.Usuario;
import cl.gamerent.repository.UsuarioRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "http://localhost:5173")
public class UsuarioController {
    private final UsuarioRepository repository;
    private final PasswordEncoder passwordEncoder;

    public UsuarioController(UsuarioRepository repository, PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping
    public List<Usuario> listar() { return repository.findAll(); }

    @GetMapping("/{id}")
    public Usuario obtener(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Registro no encontrado"));
    }

    @PostMapping("/login")
    public Usuario iniciarSesion(@RequestBody LoginRequest datos) {
        Usuario usuario = repository.findByCorreoIgnoreCase(datos.correo() == null ? "" : datos.correo().trim())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Correo o contraseña incorrectos"));
        String guardada = usuario.getPassword();
        boolean coincide = guardada != null && (guardada.startsWith("$2a$") || guardada.startsWith("$2b$") || guardada.startsWith("$2y$"))
            ? passwordEncoder.matches(datos.password() == null ? "" : datos.password(), guardada)
            : guardada != null && guardada.equals(datos.password());
        if (!coincide) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Correo o contraseña incorrectos");
        return usuario;
    }

    @PostMapping("/registro")
    @ResponseStatus(HttpStatus.CREATED)
    public Usuario registrarCliente(@RequestBody RegistroRequest datos) {
        if (datos.nombre() == null || datos.nombre().isBlank()
                || datos.correo() == null || datos.correo().isBlank()
                || datos.password() == null || datos.password().length() < 4) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                "Completa nombre, correo y contraseña (mínimo 4 caracteres)");
        }
        String correo = datos.correo().trim().toLowerCase();
        if (repository.findByCorreoIgnoreCase(correo).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "El correo ya está registrado");
        }
        Usuario nuevo = new Usuario();
        nuevo.setNombre(datos.nombre().trim());
        nuevo.setCorreo(correo);
        nuevo.setTelefono(datos.telefono() == null ? null : datos.telefono().trim());
        nuevo.setPassword(passwordEncoder.encode(datos.password()));
        // El registro público siempre crea clientes; nunca permite autoasignarse ADMINISTRADOR.
        nuevo.setRol(cl.gamerent.entity.Rol.CLIENTE);
        return repository.save(nuevo);
    }

    public record RegistroRequest(String nombre, String correo, String telefono, String password) {}

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Usuario crear(@RequestBody Usuario item) {
        item.setId(null);
        if (item.getPassword() == null || item.getPassword().isBlank()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La contraseña es obligatoria");
        if (repository.findByCorreoIgnoreCase(item.getCorreo()).isPresent()) throw new ResponseStatusException(HttpStatus.CONFLICT, "El correo ya está registrado");
        item.setPassword(passwordEncoder.encode(item.getPassword()));
        return repository.save(item);
    }

    @PutMapping("/{id}")
    public Usuario actualizar(@PathVariable Long id, @RequestBody Usuario item) {
        Usuario existente = repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Registro no encontrado"));
        item.setId(id);
        if (item.getPassword() == null || item.getPassword().isBlank()) item.setPassword(existente.getPassword());
        else item.setPassword(passwordEncoder.encode(item.getPassword()));
        if (item.getCreadoEn() == null) item.setCreadoEn(existente.getCreadoEn());
        return repository.save(item);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        if (!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        repository.deleteById(id);
    }

    public record LoginRequest(String correo, String password) {}
}
