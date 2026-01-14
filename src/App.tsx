import { BrowserRouter, Route, Routes } from "react-router-dom";
import TypingSpeed from "./page/TypingSpeed";
import Layout from "./layouts/Layout";
import TextSelectionComponent from "./page/TextSelectionComponent";
import { ThemeProvider } from "./components/theme-provider";
import HomePage from "./page/HomePage";
import Dashboard from "./page/Dashboard";

function App() {
  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <Layout>
                  <HomePage />
                </Layout>
              }
            />
            <Route
              path="/select"
              element={
                <Layout>
                  <TextSelectionComponent />
                </Layout>
              }
            />
            <Route path="/typing" element={<TypingSpeed />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </>
  );
}

export default App;
