import { Link } from "react-router-dom";
import Button from "../common/Button";
import { Email } from "../../types/emailTypes";

interface EmailCardProps {
  email: Email;
  onDelete: (id: string) => Promise<void>;
}

const EmailCard = ({ email, onDelete }: EmailCardProps) => {
  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h3 className="font-semibold">
        Purpose : {email.purpose}
      </h3>
      <p className="mt-2 text-gray-700 line-clamp-3">
        {email.generatedEmail}
      </p>
      <div className="flex gap-2 mt-4">
        <Link to={`/emails/${email._id}`}>
         <Button>
          View
         </Button>
        </Link>
        <Button
          variant="danger"
          onClick={() =>
            onDelete(email._id)
          }
        >
          Delete
        </Button>
      </div>
    </div>
  );
};
export default EmailCard;