const steps = [
  {
    number: '01',
    title: 'Explora',
    description:
      'Busca por título, plataforma o categoría y encuentra tu próximo juego.',
  },
  {
    number: '02',
    title: 'Alquila',
    description:
      'Selecciona el videojuego y registra un período de arriendo de siete días.',
  },
  {
    number: '03',
    title: 'Disfruta',
    description:
      'Juega durante el período contratado y devuelve la copia al finalizar.',
  },
]

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="steps section-wrap">
      <p className="eyebrow">ASÍ DE FÁCIL</p>
      <h2>Tu próxima aventura en <em>tres pasos.</em></h2>

      <div className="step-grid">
        {steps.map((step) => (
          <div key={step.number}>
            <b>{step.number}</b>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
