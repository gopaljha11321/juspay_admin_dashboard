import SearchIcon from "../../../public/assets/svgs/search";
import styles from "./SearchInput.module.css";

type SearchInputProps = {
  placeholder?: string;
};

export const SearchInput = ({ placeholder = "Search" }: SearchInputProps) => {
  return (
    <div className={styles.root}>
      <div className={styles.field}>
        <SearchIcon />
        <input
          type="text"
          placeholder={placeholder}
          style={{
            background: "transparent",
            border: "none",
            fontSize: "14px",
            width: "96px",
          }}
        />
        <kbd className={styles.shortcut}>⌘ /</kbd>
      </div>
    </div>
  );
};
