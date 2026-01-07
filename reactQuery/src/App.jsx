import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { MainAppLayout } from "./components/layout/MainAppLayout";
import { Home } from "./pages/Home";
import { FetchOld } from "./pages/FetchOld";
import { FetchRq } from "./pages/FetchRq";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";
import { useState } from "react";
import { IndividualCard } from "./components/ui/indivCardData";
import { InfiniteScrollComp } from "./pages/InfiniteScrollComp";
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainAppLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/fetchold",
        element: <FetchOld />,
      },
      {
        path: "/fetchrq",
        element: <FetchRq />,
      },
      {
        path: "/fetchrq/:id",
        element: <IndividualCard />,
      },
        {
        path: "/infinite",
        element: <InfiniteScrollComp />,
      },
    ],
  },
]);
const queryClient = new QueryClient();
const App = () => {
  const [isOpen, setIsopen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router}></RouterProvider>
      {/* <ReactQueryDevtools initialIsOpen={true}/> */}
      <button onClick={() => setIsopen(!isOpen)}>{`${
        isOpen ? "Close" : "Open"
      } the devTool Panel`}</button>
      {isOpen && <ReactQueryDevtoolsPanel onClose={() => setIsopen(false)} />}
    </QueryClientProvider>
  );
};
export default App;
