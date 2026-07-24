import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Github, { githubInfoLoader } from "./components/Github";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      {
        path: "github",
        element: <Github />,
        loader: githubInfoLoader,
      },
    ],
  },
]);

function App() {
  return (
    <>
      <h1 className="bg-green-600">React Router Demo</h1>
    </>
  );
}

export default App;
