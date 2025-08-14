import { useState } from "react";
import { Link } from "react-router-dom";
import BackButton from "./BackButton";
import AlertMessage from "./AlertMessage";

interface AuthFormProps {
  title: string;
  buttonText: string;
  linkTo: string;
  linkText: string;
  onSubmit: (data: any) => void;
  showRepeatPassword?: boolean;
  alertMessage?: string;
  themeColor?: string;
}

const AuthForm: React.FC<AuthFormProps> = ({
  title,
  buttonText,
  linkTo,
  linkText,
  onSubmit,
  showRepeatPassword = false,
  alertMessage = "Success!",
  themeColor = "blue",
}) => {
  const [showAlert, setShowAlert] = useState(false);
  const [errorAlert, setErrorAlert] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    repeatPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (showRepeatPassword && formData.password !== formData.repeatPassword) {
      setErrorAlert(true);
      setTimeout(() => setErrorAlert(false), 2000);
      return;
    }

    const { username, email, password } = formData;
    onSubmit({ username, email, password });

    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 2000);

    setFormData({
      username: "",
      email: "",
      password: "",
      repeatPassword: "",
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4 relative">
      {showAlert && (
        <AlertMessage
          type="success"
          message={`✅ ${alertMessage}`}
          bgColor="bg-green-600"
        />
      )}
      {errorAlert && (
        <AlertMessage
          type="error"
          message="❌ Passwords do not match"
          color="bg-red-600"
        />
      )}

      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">{title}</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            className="w-full px-4 py-2 border rounded"
            value={formData.username}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full px-4 py-2 border rounded"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded"
            value={formData.password}
            onChange={handleChange}
            required
          />
          {showRepeatPassword && (
            <input
              type="password"
              name="repeatPassword"
              placeholder="Repeat Password"
              className="w-full px-4 py-2 border rounded"
              value={formData.repeatPassword}
              onChange={handleChange}
              required
            />
          )}
          <button
            type="submit"
            className={`w-full py-2 rounded text-white 
              ${themeColor === "blue" ? "bg-blue-600 hover:bg-blue-700" : ""}
              ${themeColor === "green" ? "bg-green-600 hover:bg-green-700" : ""}
            `}
          >
            {buttonText}
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          {linkText}{" "}
          <Link to={linkTo} className="text-blue-600 hover:underline">
            {title === "Login" ? "Sign Up" : "Login"}
          </Link>
        </p>
        <div className="mt-4 flex justify-center">
          <BackButton />
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
