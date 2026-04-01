import { ApiResponse } from "../types/employees";

export const fetchEmployeesAPI = async (): Promise<ApiResponse> => {
  const response = await fetch(
    "https://dummy.restapiexample.com/api/v1/employees"
  );

  const text = await response.text();

  if (text.startsWith("<")) {
    throw new Error("Blocked / HTML response");
  }

  return JSON.parse(text);
};