import React from "react";

interface AlertMessageProps {
  message: string;
  color?: string;
}

const AlertMessage: React.FC<AlertMessageProps> = ({
  message,
  color = "bg-green-500",
}) => {
  return (
    <div
      className={`fixed top-16 left-1/2 transform -translate-x-1/2 ${color} text-black px-6 py-2 rounded-full shadow-lg z-50 transition duration-300 ease-in-out`}
    >
      {message}
    </div>
  );
};

export default AlertMessage;
