import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { loginUser } from "../services/authService";
import { useAuth } from "../hooks/useAuth";
import { toast } from "react-toastify";
import { loginSchema } from "../validators/authValidator";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = loginSchema.safeParse({
      email,
      password,
    });
    if (!result.success) {
      const fieldErrors = {
        email: "",
        password: "",
      };
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof typeof fieldErrors;
        fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    try {
      setLoading(true);
      const response = await loginUser({ email, password });
      login(response.data.token, response.data.user);
      toast.success("Login Successful!");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      toast.error("Invalid credentials!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-6 shadow rounded-xl space-y-4"
      >
        <h1 className="text-2xl font-bold">Login</h1>
        <Input
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <p className="text-red-500 text-md">{errors.email}</p>}
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && (
          <p className="text-red-500 text-md">{errors.password}</p>
        )}
        <Button type="submit" fullWidth isLoading={loading}>
          Login
        </Button>
        <Link to="/register" className="text-blue-600">
          Don't have an account? Register
        </Link>
      </form>
    </div>
  );
};
export default Login;
