import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css'
import { objetivos, userData, title, description, cGoal } from './data/ourData'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Homepage from './pages/Homepage'
import ContentPage from './pages/ContentPage'
import FrontOffice from './components/layout/FrontOffice'
import ErrorPage from './pages/ErrorPage'
import CoursesList from './pages/CoursesList'
import CoursesDetails from './pages/CoursesDetails'
import InitialContent from './pages/InitialContent'
import ViewPrendas from './pages/ViewPrendas';
import ViewDetailsPrenda from './pages/ViewDetailsPrenda';


const routes = createBrowserRouter([
  {
    path: '/',
    element: <FrontOffice />,
    errorElement: <ErrorPage/>,
    children: [
      { path: "/", element: <Homepage /> },
      { path: "/content", element: <ContentPage /> },
      { path: "/courses", element: <CoursesList /> },       
      { path: "/initial-content", element: <InitialContent /> },      
      { path: "/course-details/:name", element: <CoursesDetails /> },
      { path: "/prendas-natal", element: <ViewPrendas /> },
      { path: "/prenda-details/:pessoaId/:prendaId", element: <ViewDetailsPrenda /> }, 
    ]
  },
])


//componente App
function App() {

  return <RouterProvider router={routes} />
  return (
    <>       
    </>
  )
}

export default App

