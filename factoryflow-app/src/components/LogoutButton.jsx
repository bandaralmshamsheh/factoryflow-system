import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function LogoutButton() {
  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <button
      onClick={handleLogout}
      style={{
        background: "#dc2626",
        color: "white",
        border: "none",
        padding: "12px 20px",
        borderRadius: "8px",
      }}
    >
      Logout
    </button>
  );
}

export default LogoutButton;
