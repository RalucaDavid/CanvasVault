import "./App.css";
import Drawer from "./components/drawer";
import PaintingScreen from "./components/painting-screen";
import SavedPaintingsProvider from "./context/saved-paintings/SavedPaintingsProvider";

function App() {
  return (
    <>
      <SavedPaintingsProvider>
        <Drawer />
        <PaintingScreen />
      </SavedPaintingsProvider>
    </>
  );
}

export default App;
