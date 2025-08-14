import { useNavigate } from "react-router-dom";
import AuthForm from "../common/AuthForm";

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (data: any) => {
    console.log("Registered data:", data);

    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  return (
    <AuthForm
      title="Register"
      buttonText="Register"
      linkTo="/login"
      linkText="Already have an account?"
      onSubmit={handleRegister}
      showRepeatPassword
      alertMessage="Successfully registered!"
      themeColor="green"
    />
  );
};

export default Register;
