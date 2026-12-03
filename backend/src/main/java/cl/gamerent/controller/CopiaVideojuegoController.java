package cl.gamerent.controller;

import java.util.List;
import cl.gamerent.entity.CopiaVideojuego;
import cl.gamerent.repository.CopiaVideojuegoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/copias")
@CrossOrigin(origins = "http://localhost:5173")
public class CopiaVideojuegoController {
    private final CopiaVideojuegoRepository repository;
    public CopiaVideojuegoController(CopiaVideojuegoRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<CopiaVideojuego> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public CopiaVideojuego obtener(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(()-> new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.NOT_FOUND, "Registro no encontrado"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CopiaVideojuego crear(@RequestBody CopiaVideojuego item) {
        item.setId(null);
        return repository.save(item);
    }

    @PutMapping("/{id}")
    public CopiaVideojuego actualizar(@PathVariable Long id, @RequestBody CopiaVideojuego item) {
        if(!repository.existsById(id))throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.NOT_FOUND);
        item.setId(id);
        return repository.save(item);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        if(!repository.existsById(id))throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.NOT_FOUND);
        repository.deleteById(id);
    }
}
