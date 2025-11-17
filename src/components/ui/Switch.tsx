type SwitchProps = {
  checked: boolean;
  onChange: () => void;
};

export const Switch = ({ checked, onChange }: SwitchProps) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`switch ${checked ? "switch--on" : ""}`}
      onClick={onChange}
    >
      <span className="switch__thumb" />
    </button>
  );
};
