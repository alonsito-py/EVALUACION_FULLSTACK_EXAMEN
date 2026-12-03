package cl.gamerent.entity;

import java.math.BigDecimal;
import jakarta.persistence.*;

@Entity
@Table(name = "detalles_alquiler")
public class DetalleAlquiler {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false)
    @JoinColumn(name = "alquiler_id")
    private Alquiler alquiler;
    @ManyToOne(optional = false)
    @JoinColumn(name = "copia_id")
    private CopiaVideojuego copia;
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal precioDiario;
    @Column(nullable = false)
    private Integer dias;
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal subtotal;
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Alquiler getAlquiler() {
        return alquiler;
    }

    public void setAlquiler(Alquiler alquiler) {
        this.alquiler = alquiler;
    }

    public CopiaVideojuego getCopia() {
        return copia;
    }

    public void setCopia(CopiaVideojuego copia) {
        this.copia = copia;
    }

    public BigDecimal getPrecioDiario() {
        return precioDiario;
    }

    public void setPrecioDiario(BigDecimal precioDiario) {
        this.precioDiario = precioDiario;
    }

    public Integer getDias() {
        return dias;
    }

    public void setDias(Integer dias) {
        this.dias = dias;
    }

    public BigDecimal getSubtotal() {
        return subtotal;
    }

    public void setSubtotal(BigDecimal subtotal) {
        this.subtotal = subtotal;
    }
}
