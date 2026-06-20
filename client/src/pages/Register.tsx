import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { registerUser } from "../services/authService";
import { registerSchema } from "../validators/authValidator";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = registerSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors = {
        name: "",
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
      await registerUser(form);
      toast.success("Registered Successfully!");
      navigate("/login");
    } catch {
      toast.error("Registration failed!");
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
        <h1 className="text-2xl font-bold">Register</h1>
        <Input
          label="Name"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
        />
        {errors.name && <p className="text-red-500 text-md">{errors.name}</p>}
        <Input
          label="Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />
        {errors.email && <p className="text-red-500 text-md">{errors.email}</p>}
        <Input
          label="Password"
          type="password"
          value={form.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />
        {errors.password && (
          <p className="text-red-500 text-md">{errors.password}</p>
        )}
        <Button fullWidth isLoading={loading}>
          Register
        </Button>
        <Link to="/login">Already have an account?</Link>
      </form>
    </div>
  );
};
export default Register;
