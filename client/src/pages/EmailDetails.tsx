import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Loader from "../components/common/Loader";
import Button from "../components/common/Button";
import { getEmailById } from "../services/emailService";
import { Email } from "../types/emailTypes";

const EmailDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [email, setEmail] = useState<Email | null>(null);
  const [loading, setLoading] = useState(true);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    const fetchEmail = async () => {
      try {
        if (!id) return;
        const response = await getEmailById(id);
        setEmail(response.data);
      } catch (error) {
        console.error("Failed to fetch email:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEmail();
  }, [id]);

  const handleCopy = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email.generatedEmail);
      setCopySuccess(true);
      setTimeout(() => {
        setCopySuccess(false);
      }, 2000);
    } catch (error) {
      console.error("Copy failed :", error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!email) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <h2 className="text-xl font-semibold mb-4">
            Email Not Found
          </h2>
          <Link to="/dashboard">
            <Button>
              Back To Dashboard
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6">
      <div className="bg-white rounded-xl shadow-md p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <h1 className="text-2xl font-bold">
            Generated Email
          </h1>
          <Link to="/dashboard">
            <Button variant="secondary">
              Back
            </Button>
          </Link>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-gray-500 text-sm">
              Purpose
            </p>
            <p className="font-medium">
              {email.purpose}
            </p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">
              Tone
            </p>
            <p className="font-medium">
              {email.tone}
            </p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">
              Length
            </p>
            <p className="font-medium">
              {email.length}
            </p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">
              Created At
            </p>
            <p className="font-medium">
              {new Date(
                email.createdAt
              ).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Generated Email */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold">Email Content</h2>
            <Button
              onClick={handleCopy}
              variant="primary"
            >
              {copySuccess ? "Copied!" : "Copy Email"}
            </Button>
          </div>
          <div className="bg-gray-50 border rounded-lg p-4">
            <pre className="whitespace-pre-wrap text-sm md:text-base text-gray-800 font-sans">
              {email.generatedEmail}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
export default EmailDetails;