import { createBrowserRouter } from "react-router";
import { LandingPage } from "./components/website/LandingPage";
import { Blog } from "./components/website/Blog";
import { BlogPost } from "./components/website/BlogPost";
import { Contact } from "./components/website/Contact";
import { AppContainer } from "./AppContainer";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/:slug",
    element: <BlogPost />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/app",
    element: <AppContainer />,
  },
  {
    path: "/app/*",
    element: <AppContainer />,
  },
]);
