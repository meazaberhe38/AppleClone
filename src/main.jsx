import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./assets/css/bootstrap.css";
import "./component/Header/Header.css";
import "./component/Alert/Alert.css";
import "./component/FirstSection/FirstSection.css";
import "./component/SecondSection/SecondSection.css";
import "./component/ThirdSection/ThirdSection.css";
import "./component/FourthSection/FourthSection.css";
import "./component/FifthSection/FifthSection.css";
import "./component/SixthSection/SixthSection.css";
import "./component/Footer/Footer.css";
import "./assets/css/styles.css";
import App from "./App.jsx";
import "./assets/css/styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
