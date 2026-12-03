package cl.gamerent.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "copias_videojuego")
public class CopiaVideojuego {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, unique = true, length = 40)
    private String codigoInventario;
    @ManyToOne(optional = false)
    @JoinColumn(name = "videojuego_id")
    private Videojuego videojuego;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private EstadoCopia estado = EstadoCopia.DISPONIBLE;
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCodigoInventario() {
        return codigoInventario;
    }

    public void setCodigoInventario(String codigoInventario) {
        this.codigoInventario = codigoInventario;
    }

    public Videojuego getVideojuego() {
        return videojuego;
    }

    public void setVideojuego(Videojuego videojuego) {
        this.videojuego = videojuego;
    }

    public EstadoCopia getEstado() {
        return estado;
    }

    public void setEstado(EstadoCopia estado) {
        this.estado = estado;
    }
}
