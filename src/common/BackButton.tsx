import { useNavigate } from "react-router-dom";

interface BackButtonProps {
  label?: string;
  to?: string;
}

const BackButton = ({ label = "Back to Shop", to = "/" }: BackButtonProps) => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(to);
  };

  return (
    <button
      onClick={handleBack}
      className="mt-4 inline-block bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors"
    >
      {label}
    </button>
  );
};

export default BackButton;
