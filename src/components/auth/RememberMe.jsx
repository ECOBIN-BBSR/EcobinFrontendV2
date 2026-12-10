
function RememberMe({ checked, onChange }) {
  return (
    <div className="login-options">
      <label className="remember-option">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />

        <span>Remember me</span>
      </label>
    </div>
  );
}

export default RememberMe;