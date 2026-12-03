package cl.gamerent.controller;

import java.util.List;
import cl.gamerent.entity.Plataforma;
import cl.gamerent.repository.PlataformaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/plataformas")
@CrossOrigin(origins = "http://localhost:5173")
public class PlataformaController {
    private final PlataformaRepository repository;
    public PlataformaController(PlataformaRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Plataforma> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Plataforma obtener(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(()-> new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.NOT_FOUND, "Registro no encontrado"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Plataforma crear(@RequestBody Plataforma item) {
        item.setId(null);
        return repository.save(item);
    }

    @PutMapping("/{id}")
    public Plataforma actualizar(@PathVariable Long id, @RequestBody Plataforma item) {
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
