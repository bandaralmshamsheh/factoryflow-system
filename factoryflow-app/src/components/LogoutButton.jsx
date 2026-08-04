import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function LogoutButton() {
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setLoading(true);
      await signOut(auth);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      style={{
        background: "#dc2626",
        color: "white",
        border: "none",
        padding: "12px 20px",
        borderRadius: "12px",
        fontWeight: "600",
        cursor: "pointer",
      }}
    >
      {loading ? "Logging out..." : "Logout"}
    </button>
  );
}

export default LogoutButton;
