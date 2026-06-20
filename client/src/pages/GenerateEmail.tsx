import { useState } from "react";
import { useNavigate } from "react-router-dom";
import EmailForm from "../components/email/EmailForm";
import Loader from "../components/common/Loader";
import { generateEmail } from "../services/emailService";
import { GenerateEmailPayload } from "../types/emailTypes";

const GenerateEmail = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleGenerate = async (payload: GenerateEmailPayload) => {
    try {
      setLoading(true);
      setError("");
      const response = await generateEmail(payload);
      navigate(`/emails/${response.data._id}`);
    } catch (err) {
      console.error(err);
      setError("Failed to generate email. Please try again!");
    } finally {
      setLoading(false);
    }
  };
  if (loading) return <Loader />;

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6">
      <div className="bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6">
          Generate AI Email
        </h1>
        {error && (
          <div className="mb-4 rounded-lg bg-red-100 border border-red-300 p-3 text-red-700">
            {error}
          </div>
        )}
        <EmailForm
          onSubmit={handleGenerate}
          loading={loading}
        />
      </div>
    </div>
  );
};
export default GenerateEmail;