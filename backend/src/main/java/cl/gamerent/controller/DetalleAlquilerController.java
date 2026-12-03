package cl.gamerent.controller;

import java.util.List;
import cl.gamerent.entity.DetalleAlquiler;
import cl.gamerent.repository.DetalleAlquilerRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/detalles-alquiler")
@CrossOrigin(origins = "http://localhost:5173")
public class DetalleAlquilerController {
    private final DetalleAlquilerRepository repository;
    public DetalleAlquilerController(DetalleAlquilerRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<DetalleAlquiler> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public DetalleAlquiler obtener(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(()-> new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.NOT_FOUND, "Registro no encontrado"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public DetalleAlquiler crear(@RequestBody DetalleAlquiler item) {
        item.setId(null);
        return repository.save(item);
    }

    @PutMapping("/{id}")
    public DetalleAlquiler actualizar(@PathVariable Long id, @RequestBody DetalleAlquiler item) {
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
