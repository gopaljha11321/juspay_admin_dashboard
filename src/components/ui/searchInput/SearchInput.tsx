import { CSSProperties, ChangeEvent } from "react";
import Search from "../../../assets/svgs/search";
import styles from "./SearchInput.module.css";

type SearchInputProps = {
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  hideKbdShortcut?: boolean;
  hocStyles?: CSSProperties;
};

export const SearchInput = ({
  value,
  onChange,
  placeholder = "Search",
  hideKbdShortcut = false,
  hocStyles,
}: SearchInputProps) => {
  return (
    <div className={styles.root} style={hocStyles}>
      <div className={styles.field}>
        <Search />
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={styles.input}
          style={{
            width: `calc(100% - ${!hideKbdShortcut ? "70px" : "24px"})`,
          }}
        />
        {!hideKbdShortcut && <kbd className={styles.shortcut}>⌘ /</kbd>}
      </div>
    </div>
  );
};
