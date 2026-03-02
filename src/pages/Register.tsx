import { useNavigate } from "react-router-dom";
import { useState } from "react";
import AuthForm from "../common/AuthForm";
import API from "../api/axios";

const Register = () => {
  const navigate = useNavigate();
  const [alertMessage, setAlertMessage] = useState("");

  const handleRegister = async (data: any) => {
    try {
      const res = await API.post("/auth/register", {
        username: data.username,
        email: data.email,
        password: data.password,
      });

      // Set success message only if registration worked
      setAlertMessage("Successfully registered!");

      // Navigate after 1s
      setTimeout(() => navigate("/login"), 1000);
    } catch (error: any) {
      console.error("Registration failed:", error.response?.data || error);

      // Show error alert instead of success
      setAlertMessage(error.response?.data?.message || "Registration failed!");
    }
  };

  return (
    <AuthForm
      title="Register"
      buttonText="Register"
      linkTo="/login"
      linkText="Already have an account?"
      onSubmit={handleRegister}
      showRepeatPassword
      alertMessage={alertMessage}
      themeColor="green"
    />
  );
};

export default Register;
