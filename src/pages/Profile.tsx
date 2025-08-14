import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../common/BackButton";
import AlertMessage from "../common/AlertMessage";

const Profile = () => {
  const [user, setUser] = useState<{ username: string; email: string } | null>(
    null
  );
  const [showAlert, setShowAlert] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
      navigate("/");
    }, 1500);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">My Profile</h2>
        <div className="space-y-2 text-gray-700">
          <p>
            <span className="font-semibold">Username:</span> {user.username}
          </p>
          <p>
            <span className="font-semibold">Email:</span> {user.email}
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="mt-6 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
        <div className="mt-4 flex justify-center">
          <BackButton />
        </div>
      </div>

      {showAlert && (
        <AlertMessage
          message="✅ Logged out successfully"
          color="bg-green-500"
        />
      )}
    </div>
  );
};

export default Profile;
