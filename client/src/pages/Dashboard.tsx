import { useEffect, useState } from "react";
import Loader from "../components/common/Loader";
import EmailForm from "../components/email/EmailForm";
import EmailList from "../components/email/EmailList";
import { Email, GenerateEmailPayload } from "../types/emailTypes";
import {
  generateEmail,
  getEmails,
  deleteEmail,
} from "../services/emailService";

const Dashboard = () => {
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  const fetchEmails = async () => {
    try {
      setLoading(true);
      const response = await getEmails();
      setEmails(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const loadEmails = () => {
      fetchEmails();
    };
    loadEmails();
  }, []);

  const handleGenerate = async (payload: GenerateEmailPayload) => {
    try {
      setGenerating(true);
      await generateEmail(payload);
      await fetchEmails();
    } finally {
      setGenerating(false);
    }
  };
  const handleDelete = async (id: string) => {
    await deleteEmail(id);
    setEmails((prev) => prev.filter((email) => email._id !== id));
  };
  if (loading) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-8">
      <EmailForm onSubmit={handleGenerate} loading={generating} />
      <EmailList emails={emails} onDelete={handleDelete} />
    </div>
  );
};
export default Dashboard;
