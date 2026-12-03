package cl.gamerent.controller;

import java.util.List;
import cl.gamerent.entity.Alquiler;
import cl.gamerent.repository.AlquilerRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/alquileres")
@CrossOrigin(origins = "http://localhost:5173")
public class AlquilerController {
    private final AlquilerRepository repository;
    public AlquilerController(AlquilerRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Alquiler> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Alquiler obtener(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(()-> new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.NOT_FOUND, "Registro no encontrado"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Alquiler crear(@RequestBody Alquiler item) {
        item.setId(null);
        return repository.save(item);
    }

    @PutMapping("/{id}")
    public Alquiler actualizar(@PathVariable Long id, @RequestBody Alquiler item) {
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
