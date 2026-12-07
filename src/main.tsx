import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { ErrorPage } from './pages/ErrorPage.tsx';
import { MainPage } from './pages/MainPage.tsx';
import { ResumePage } from './pages/ResumePage.tsx';
import { InterestsPage } from './pages/InterestsPages.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { PhotosPage } from './pages/PhotosPage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';

// defines paths for the browser
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { path: "", element: <MainPage /> },
      { path: "/resume", element: <ResumePage /> },
      { path: "/interests", element: <InterestsPage /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "/photos", element: <PhotosPage /> },
      { path: "/about", element: <AboutPage /> },
    ],
  },
], { basename: "/METCS601_TermProject" }); // adds the basename to allow functionality with github pages

// renders the router as the root element in the DOM
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
