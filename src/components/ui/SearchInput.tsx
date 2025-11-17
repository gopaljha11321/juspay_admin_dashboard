import Search from "../../public/assets/svgs/search";
import styles from "./SearchInput.module.css";

type SearchInputProps = {
  placeholder?: string;
};

export const SearchInput = ({ placeholder = "Search" }: SearchInputProps) => {
  return (
    <div className={styles.root}>
      <div className={styles.field}>
        <Search />
        <input
          type="text"
          placeholder={placeholder}
          style={{
            border: "none",
          }}
        />
        <kbd className={styles.shortcut}>⌘ /</kbd>
      </div>
    </div>
  );
};
