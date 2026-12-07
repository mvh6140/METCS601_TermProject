import { Outlet } from "react-router";
import { Header } from "./sections/Header";
import { Footer } from "./sections/Footer";
import "./styles.css";

/**
 * Defines the main app structure (Header, Main Content, and Footer)
 * @returns App component
 */
export const App = () => {
  return (
    <div className="app-section">
      <Header />
      <div className="main-content">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}