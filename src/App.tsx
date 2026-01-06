import { useContext } from "react";
import { Credit } from "./components/Credit";
import { Theme } from "./components/Theme";
import { ThemeContext } from "./contexts/ThemeContext";

function App() {
  const {theme, setTheme} = useContext(ThemeContext)
  return (
    <>
      <body style={theme? { color: "black", background: "white"} : { color: "white", background: "midnightblue"}}>
        <Credit />
        <Theme />
      </body>
    </>
  );
}

export default App;
