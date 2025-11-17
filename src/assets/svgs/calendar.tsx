type CalendarIconProps = {
  width?: number;
  height?: number;
  className?: string;
};

const CalendarIcon = ({
  width = 16,
  height = 16,
  className,
}: CalendarIconProps) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <rect
        x="2"
        y="3"
        width="12"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M2 6H14"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M5 1.5V4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M11 1.5V4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default CalendarIcon;

