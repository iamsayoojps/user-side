import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../store/slices/userSlice";
import AuthForm from "../common/AuthForm";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = (data: any) => {
    const user = { username: data.username, email: data.email };
    localStorage.setItem("user", JSON.stringify(user));
    dispatch(loginUser(user));
    setTimeout(() => navigate("/profile"), 1000);
  };

  return (
    <AuthForm
      title="Login"
      buttonText="Login"
      linkTo="/register"
      linkText="Don't have an account?"
      onSubmit={handleLogin}
      alertMessage="Successfully logged in!"
      themeColor="blue"
    />
  );
};

export default Login;
