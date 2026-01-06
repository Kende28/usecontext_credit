import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export function Theme() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <>
      <button onClick={() => {setTheme(!theme)}}>🔆</button>
    </>
  );
}
