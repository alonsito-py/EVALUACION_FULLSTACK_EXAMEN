package cl.gamerent.repository;

import cl.gamerent.entity.Videojuego;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VideojuegoRepository extends JpaRepository<Videojuego, Long> {

    boolean existsByTituloIgnoreCaseAndPlataforma_Id(String titulo, Long plataformaId);

}
