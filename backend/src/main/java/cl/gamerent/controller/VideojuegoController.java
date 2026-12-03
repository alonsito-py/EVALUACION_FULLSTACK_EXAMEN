package cl.gamerent.controller;

import cl.gamerent.entity.CopiaVideojuego;
import cl.gamerent.entity.EstadoCopia;
import cl.gamerent.entity.Videojuego;
import cl.gamerent.repository.CopiaVideojuegoRepository;
import cl.gamerent.repository.VideojuegoRepository;
import jakarta.transaction.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/videojuegos")
@CrossOrigin(origins = "http://localhost:5173")
public class VideojuegoController {

    private final VideojuegoRepository videojuegoRepository;
    private final CopiaVideojuegoRepository copiaRepository;

    public VideojuegoController(
            VideojuegoRepository videojuegoRepository,
            CopiaVideojuegoRepository copiaRepository) {
        this.videojuegoRepository = videojuegoRepository;
        this.copiaRepository = copiaRepository;
    }

    @GetMapping
    public List<Videojuego> listar() {
        return videojuegoRepository.findAll();
    }

    @GetMapping("/{id}")
    public Videojuego obtener(@PathVariable Long id) {
        return videojuegoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Videojuego no encontrado"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Videojuego crear(@RequestBody Videojuego item) {
        String titulo = item.getTitulo() == null ? "" : item.getTitulo().trim();

        if (titulo.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "El título del videojuego es obligatorio");
        }

        if (item.getPlataforma() == null || item.getPlataforma().getId() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Debes seleccionar una plataforma");
        }

        boolean yaExiste = videojuegoRepository
                .existsByTituloIgnoreCaseAndPlataforma_Id(
                        titulo, item.getPlataforma().getId());

        if (yaExiste) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Ya existe un videojuego con ese título para la plataforma seleccionada");
        }

        int cantidadCopias = item.getStockInicial() == null ? 1 : item.getStockInicial();

        if (cantidadCopias < 1 || cantidadCopias > 100) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "La disponibilidad inicial debe estar entre 1 y 100 copias");
        }

        item.setId(null);
        item.setTitulo(titulo);
        item.setStockInicial(cantidadCopias);

        Videojuego videojuegoGuardado = videojuegoRepository.save(item);

        for (int numero = 1; numero <= cantidadCopias; numero++) {
            CopiaVideojuego copia = new CopiaVideojuego();
            copia.setCodigoInventario(
                    "GR-" + videojuegoGuardado.getId() + "-" + numero);
            copia.setVideojuego(videojuegoGuardado);
            copia.setEstado(EstadoCopia.DISPONIBLE);
            copiaRepository.save(copia);
        }

        return videojuegoGuardado;
    }

    @PutMapping("/{id}")
    public Videojuego actualizar(@PathVariable Long id, @RequestBody Videojuego item) {
        if (!videojuegoRepository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Videojuego no encontrado");
        }

        item.setId(id);
        return videojuegoRepository.save(item);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        if (!videojuegoRepository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Videojuego no encontrado");
        }

        videojuegoRepository.deleteById(id);
    }
}
