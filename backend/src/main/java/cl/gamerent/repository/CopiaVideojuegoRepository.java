package cl.gamerent.repository;

import cl.gamerent.entity.CopiaVideojuego;
import org.springframework.data.jpa.repository.JpaRepository;
public interface CopiaVideojuegoRepository extends JpaRepository<CopiaVideojuego, Long> {
}
