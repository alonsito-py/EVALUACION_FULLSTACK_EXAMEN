export default function Notice({ message, onClose }) {
  if (!message) return null

  return (
    <div className="notice" role="status">
      {message}
      <button onClick={onClose} aria-label="Cerrar aviso">×</button>
    </div>
  )
}
