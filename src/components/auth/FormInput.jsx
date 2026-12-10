
function FormInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  autoComplete
}) {
  return (
    <div className="form-group">
      <label>{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete={autoComplete}
      />
    </div>
  );
}

export default FormInput;
