package cl.gamerent.controller;

import java.util.List;
import cl.gamerent.entity.*;
import cl.gamerent.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/pagos")
@CrossOrigin(origins = "http://localhost:5173")
public class PagoController {
    private final PagoRepository repository;
    private final DetalleAlquilerRepository detalleRepository;
    private final CopiaVideojuegoRepository copiaRepository;
    private final AlquilerRepository alquilerRepository;

    public PagoController(PagoRepository repository,
                          DetalleAlquilerRepository detalleRepository,
                          CopiaVideojuegoRepository copiaRepository,
                          AlquilerRepository alquilerRepository) {
        this.repository = repository;
        this.detalleRepository = detalleRepository;
        this.copiaRepository = copiaRepository;
        this.alquilerRepository = alquilerRepository;
    }

    @GetMapping
    public List<Pago> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Pago obtener(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(() ->
            new ResponseStatusException(HttpStatus.NOT_FOUND, "Pago no encontrado"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Pago crear(@RequestBody Pago item) {
        item.setId(null);
        Pago guardado = repository.save(item);
        sincronizarInventario(guardado);
        return guardado;
    }

    @PutMapping("/{id}")
    @Transactional
    public Pago actualizar(@PathVariable Long id, @RequestBody Pago item) {
        Pago existente = repository.findById(id).orElseThrow(() ->
            new ResponseStatusException(HttpStatus.NOT_FOUND, "Pago no encontrado"));

        existente.setEstado(item.getEstado());
        existente.setMetodo(item.getMetodo());
        existente.setMonto(item.getMonto());
        existente.setReferencia(item.getReferencia());
        Pago actualizado = repository.save(existente);
        sincronizarInventario(actualizado);
        return actualizado;
    }

    /*
     * La copia queda reservada/alquilada mientras el pago está pendiente o aprobado.
     * Si el pago se rechaza, se libera y el alquiler se cancela.
     * Una aprobación mantiene la copia como ALQUILADA.
     */
    private void sincronizarInventario(Pago pago) {
        if (pago.getAlquiler() == null || pago.getAlquiler().getId() == null) return;

        Long alquilerId = pago.getAlquiler().getId();
        Alquiler alquiler = alquilerRepository.findById(alquilerId).orElseThrow(() ->
            new ResponseStatusException(HttpStatus.BAD_REQUEST, "El alquiler asociado no existe"));

        if (pago.getEstado() == EstadoPago.RECHAZADO) {
            // No liberar las copias si existe otro pago aprobado para el mismo alquiler.
            boolean tieneOtroPagoAprobado = repository.findByAlquiler_Id(alquilerId).stream()
                .anyMatch(otro -> !otro.getId().equals(pago.getId())
                    && otro.getEstado() == EstadoPago.PAGADO);
            if (!tieneOtroPagoAprobado) {
                detalleRepository.findByAlquiler_Id(alquilerId).forEach(detalle -> {
                    CopiaVideojuego copia = detalle.getCopia();
                    if (copia != null && copia.getEstado() == EstadoCopia.ALQUILADA) {
                        copia.setEstado(EstadoCopia.DISPONIBLE);
                        copiaRepository.save(copia);
                    }
                });
                alquiler.setEstado(EstadoAlquiler.CANCELADO);
                alquilerRepository.save(alquiler);
            }
        } else if (pago.getEstado() == EstadoPago.PAGADO || pago.getEstado() == EstadoPago.PENDIENTE) {
            detalleRepository.findByAlquiler_Id(alquilerId).forEach(detalle -> {
                CopiaVideojuego copia = detalle.getCopia();
                if (copia != null && copia.getEstado() == EstadoCopia.DISPONIBLE) {
                    copia.setEstado(EstadoCopia.ALQUILADA);
                    copiaRepository.save(copia);
                }
            });
            if (alquiler.getEstado() == EstadoAlquiler.CANCELADO) {
                alquiler.setEstado(EstadoAlquiler.ACTIVO);
                alquilerRepository.save(alquiler);
            }
        }
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Transactional
    public void eliminar(@PathVariable Long id) {
        Pago pago = repository.findById(id).orElseThrow(() ->
            new ResponseStatusException(HttpStatus.NOT_FOUND, "Pago no encontrado"));
        repository.delete(pago);
        // La eliminación del pago no libera inventario: se conserva el estado del alquiler.
    }
}
