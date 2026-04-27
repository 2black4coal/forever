import AdminSidebar from "../components/AdminSidebar";

export default function Dashboard() {
  return (
    <div style={{ display: "flex" }}>
      <AdminSidebar />

      <div style={{ padding: 40 }}>
        <h1>Admin Dashboard</h1>
        <p>Welcome to the control panel.</p>
      </div>
    </div>
  );
}
