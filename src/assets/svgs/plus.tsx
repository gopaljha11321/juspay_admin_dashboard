type PlusIconProps = {
  width?: number;
  height?: number;
  className?: string;
};

const PlusIcon = ({
  width = 20,
  height = 20,
  className,
}: PlusIconProps) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
      className={className}
    >
      <path
        d="M5 10H15"
        stroke="var(--color-text-strong)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10 5V15"
        stroke="var(--color-text-strong)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default PlusIcon;

