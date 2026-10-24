// frontend/src/components/Button.jsx
// Reusable Button Component with customizable variant and icon
//
// Viva Tip: This component showcases reusable UI design and default props.
// The 'children' prop accepts whatever text or nested elements are placed inside <Button>...</Button>.

function Button({
  children,
  variant = 'primary',
  onClick,
  type = 'button',
  icon,
  disabled = false,
  className = ''
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} ${className}`}
    >
      {/* Conditionally render icon only if the 'icon' prop was passed */}
      {icon && <span className="material-symbols-outlined btn-icon">{icon}</span>}
      {children}
    </button>
  );
}

export default Button;

