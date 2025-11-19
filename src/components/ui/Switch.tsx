import Sun from "src/assets/svgs/sun";

type SwitchProps = {
  checked: boolean;
  onChange: () => void;
};

export const Switch = ({ checked, onChange }: SwitchProps) => {
  return (
    <button type="button" aria-checked={checked} onClick={onChange}>
      <Sun />
    </button>
  );
};
