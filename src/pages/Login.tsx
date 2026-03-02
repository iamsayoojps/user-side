import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../store/slices/userSlice";
import AuthForm from "../common/AuthForm";
import API from "../api/axios";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [alertMessage, setAlertMessage] = useState("");

  const handleLogin = async (data: any) => {
    try {
      const res = await API.post("/auth/login", {
        email: data.email,
        password: data.password,
      });

      console.log("Login success:", res.data);

      //  Save user + token in Redux Persist
      dispatch(
        loginUser({
          username: res.data.user.username,
          email: res.data.user.email,
          token: res.data.token,
        })
      );

      //  Set success alert
      setAlertMessage("Successfully logged in!");

      setTimeout(() => navigate("/profile"), 1000);
    } catch (error: any) {
      console.error("Login failed:", error.response?.data || error);

      //  Show error instead of success
      setAlertMessage(error.response?.data?.message || "Login failed!");
    }
  };

  return (
    <AuthForm
      title="Login"
      buttonText="Login"
      linkTo="/register"
      linkText="Don't have an account?"
      onSubmit={handleLogin}
      alertMessage={alertMessage}
      themeColor="blue"
    />
  );
};

export default Login;
