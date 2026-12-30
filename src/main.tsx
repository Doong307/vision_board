import { createRoot } from "react-dom/client";
import "./index.css";

const showcase = /^\/design-system\/?$/.test(location.pathname);
if (showcase) document.title = "Design System · Manifestopia";
const entry = showcase ? import("./DesignSystem") : import("./Editor");
entry.then(({ default: Page }) => {
  createRoot(document.getElementById("root")!).render(<Page />);
});
