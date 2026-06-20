import { axiosInstance } from "../api/axiosInstance";

import {
  EmailResponse,
  EmailsResponse,
  GenerateEmailPayload,
} from "../types/emailTypes";

export const generateEmail = async (
  payload: GenerateEmailPayload
): Promise<EmailResponse> => {
  const response =
    await axiosInstance.post<EmailResponse>(
      "/emails",
      payload
    );
  return response.data;
};

export const getEmails = async (): Promise<EmailsResponse> => {  
  const response =
    await axiosInstance.get<EmailsResponse>(
      "/emails"
    );
  return response.data;
};

export const getEmailById = async (
  id: string
): Promise<EmailResponse> => {
  const response =
    await axiosInstance.get<EmailResponse>(
      `/emails/${id}`
    );
  return response.data;
};

export const deleteEmail = async (
  id: string
): Promise<void> => {
  await axiosInstance.delete(
    `/emails/${id}`
  );
};