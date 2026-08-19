import { Outlet } from "react-router-dom";

import {
  AdminAuthProvider,
} from "../context/AdminAuthContext";


export default function AdminAuthRoute() {
  return (
    <AdminAuthProvider>
      <Outlet />
    </AdminAuthProvider>
  );
}