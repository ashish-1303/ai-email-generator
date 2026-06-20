import { Email } from "../../types/emailTypes";
import EmailCard from "./EmailCard";

interface EmailListProps {
  emails: Email[];
  onDelete: (id: string) => Promise<void>;
}

const EmailList = ({ emails, onDelete }: EmailListProps) => {
  if (!emails.length) {
    return (
      <div className="text-center py-8">
        No emails generated yet.
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {emails.map((email) => (
        <EmailCard
          key={email._id}
          email={email}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
export default EmailList;