import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../src/pages/Home";
import Aboute from "../src/pages/About";
import Contact from "../src/pages/Contact";
import Doctors from "../src/pages/Doctors";
import Login from "../src/pages/Login";
import MyProfile from "../src/pages/MyProfile";
import MyAppointments from "../src/pages/MyAppointments";
import Appointments from "../src/pages/Appointments";
import MainLayout from "./MainLayout/MainLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "doctors", element: <Doctors /> },
      { path: "doctors/:speciality", element: <Doctors /> },
      { path: "about", element: <Aboute /> },
      { path: "contact", element: <Contact /> },
      { path: "login", element: <Login /> },
      { path: "my-profile", element: <MyProfile /> },
      { path: "my-appointments", element: <MyAppointments /> },
      { path: "appointments/:docId", element: <Appointments /> },
    ],
  },
]);

function App() {
  return (
    <div className="mx-4 sm:mx-[10%]">
      <RouterProvider router={router}></RouterProvider>
    </div>
  );
}

export default App;
