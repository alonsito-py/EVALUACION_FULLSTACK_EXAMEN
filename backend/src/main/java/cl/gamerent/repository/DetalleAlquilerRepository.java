package cl.gamerent.repository;

import cl.gamerent.entity.DetalleAlquiler;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DetalleAlquilerRepository extends JpaRepository<DetalleAlquiler, Long> {
    List<DetalleAlquiler> findByAlquiler_Id(Long alquilerId);
}
