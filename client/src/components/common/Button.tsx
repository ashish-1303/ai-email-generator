import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  isLoading?: boolean;
  fullWidth?: boolean;
  variant?: "primary" | "secondary" | "danger";
}

const Button = ({
  children,
  isLoading = false,
  fullWidth = false,
  variant = "primary",
  className = "",
  disabled,
  ...props
}: ButtonProps) => {
  const variantClasses = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      disabled={disabled || isLoading}
      className={`
        inline-flex
        items-center
        justify-center
        px-4
        py-2
        rounded-lg
        font-medium
        transition-colors
        duration-200
        cursor-pointer
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${variantClasses[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {isLoading ? "Please wait..." : children}
    </button>
  );
};
export default Button;