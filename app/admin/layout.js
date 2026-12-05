import { AdminAuthProvider } from "../../context/AdminAuthContext"

export const metadata = { title: "Admin — Jobson Portfolio" }

export default function AdminLayout({ children }) {
  return (
    <AdminAuthProvider>
      {/* admin UI is designed dark-only — pin the theme tokens */}
      <div className="dark">{children}</div>
    </AdminAuthProvider>
  )
}
