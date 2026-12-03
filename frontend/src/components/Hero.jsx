export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">JUEGA MÁS. GASTA MENOS.</p>
        <h1>
          Tu próximo juego
          <br />
          <em>está a un alquiler.</em>
        </h1>
        <p>
          Descubre videojuegos para tus plataformas favoritas. Elige, alquila y
          disfruta sin comprar cada título.
        </p>
        <a className="primary-btn" href="#catalogo">
          Explorar catálogo <b>↗</b>
        </a>
      </div>

      <div className="hero-art">
        <div className="disc disc-one">GAME<br />ON</div>
        <div className="disc disc-two">RENT<br />PLAY</div>
        <div className="hero-cross">✳</div>
      </div>

      <div className="hero-foot">
        <span>CATÁLOGO SELECCIONADO</span>
        <span>ARRENDAMIENTO SIMPLE · EXPERIENCIA GAMER</span>
      </div>
    </section>
  )
}
