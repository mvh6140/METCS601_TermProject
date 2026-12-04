import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { ErrorPage } from './pages/ErrorPage.tsx';
import { MainPage } from './pages/MainPage.tsx';
import { ResumePage } from './pages/ResumePage.tsx';
import { InterestsPage } from './pages/InterestsPages.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { BiographyPage } from './pages/BiographyPage.tsx';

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
      { path: "/bio", element: <BiographyPage /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
