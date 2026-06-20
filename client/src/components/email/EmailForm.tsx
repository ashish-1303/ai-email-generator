import { useState } from "react";
import Button from "../common/Button";
import Input from "../common/Input";
import {
  EmailLength,
  EmailTone,
  GenerateEmailPayload,
} from "../../types/emailTypes";
import { generateEmailSchema } from "../../validators/emailValidator";

interface EmailFormProps {
  onSubmit: (data: GenerateEmailPayload) => Promise<void>;
  loading: boolean;
}
const EmailForm = ({ onSubmit, loading }: EmailFormProps) => {
  const [purpose, setPurpose] = useState("");
  const [tone, setTone] = useState<EmailTone>("Professional");
  const [length, setLength] = useState<EmailLength>("Medium");
  const [errors, setErrors] = useState({ purpose: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = generateEmailSchema.safeParse({
      purpose, 
      tone,
      length
    });
    if(!result.success) {
      const fieldErrors = { purpose: "" };
      result.error.issues.forEach((issue) => {
          const field = issue.path[0] as keyof typeof fieldErrors;
          fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return; 
    }
    await onSubmit({ purpose, tone, length });
    setPurpose("");
  };

  return (
    <>
      <h1 className="text-2xl text-center">
        Generate Email Using Google Gemini
      </h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow p-4.5 space-y-3"
      >
        <label className="block mb-2 font-bold text-lg">Purpose</label>
        <Input
          label=""
          placeholder="Write purpose of email..."
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
        />
        {errors.purpose && (
          <p className="text-red-500 text-md">{errors.purpose}</p>
        )}
        <div>
          <label className="block mb-2 text-lg font-bold">Tone</label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value as EmailTone)}
            className="w-full border rounded-lg p-2"
          >
            <option>Professional</option>
            <option>Formal</option>
            <option>Informal</option>
            <option>Casual</option>
          </select>
        </div>
        <div>
          <label className="block mb-2 text-lg font-bold">Length</label>
          <select
            value={length}
            onChange={(e) => setLength(e.target.value as EmailLength)}
            className="w-full border rounded-lg p-2"
          >
            <option>Short</option>
            <option>Medium</option>
            <option>Long</option>
          </select>
        </div>
        <Button type="submit" className="mt-6 text-xl" fullWidth isLoading={loading}>
          Generate Email
        </Button>
      </form>
    </>
  );
};
export default EmailForm;
