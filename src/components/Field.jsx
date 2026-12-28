import './Field.css'

function Field({ id, label, error, after, children }) {
  return (
    <div className={error ? 'field has-error' : 'field'}>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <div>
        {children}
        {error && <span className="field-error">{error}</span>}
        {after}
      </div>
    </div>
  )
}

export default Field
