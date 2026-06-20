export type EmailTone = "Professional" | "Formal" | "Informal" | "Casual";
export type EmailLength = "Short" | "Medium" | "Long";
export interface Email {
  _id: string;
  user: string;
  purpose: string;
  tone: EmailTone;
  length: EmailLength;
  prompt: string;
  generatedEmail: string;
  createdAt: string;
  updatedAt: string;
}
export interface GenerateEmailPayload {
  purpose: string;
  tone: EmailTone;
  length: EmailLength;
}
export interface GenerateEmailResponse {
  success: boolean;
  data: Email;
}
export interface EmailsResponse {
  success: boolean;
  data: Email[];
}
export interface EmailResponse {
  success: boolean;
  data: Email;
}