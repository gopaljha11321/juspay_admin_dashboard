type FilterIconProps = {
  width?: number;
  height?: number;
  className?: string;
};

const FilterIcon = ({
  width = 20,
  height = 20,
  className,
}: FilterIconProps) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
      className={className}
    >
      <path
        d="M4 6H16M6 10H14M8 14H12"
        stroke="var(--color-text-strong)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default FilterIcon;

