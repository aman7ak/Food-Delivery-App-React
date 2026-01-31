import { useState } from "react";
import "./App.css";
import Home from "./pages/Home";
import UserContext from "./contexts/UserContext";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { ToastContainer } from "react-toast";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Provider store={store}>
      <UserContext>
        <Home />
        <ToastContainer position="top-right" />
      </UserContext>
    </Provider>
  );
}

export default App;
