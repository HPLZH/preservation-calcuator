import { createRoot } from "react-dom/client";
import { page } from "./components/root"


const root = createRoot(document.body);

root.render(page());
