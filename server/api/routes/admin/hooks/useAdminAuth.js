export default function useAdminAuth() {
  const token = localStorage.getItem("admin_token");

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };

  return { token, headers };
}
