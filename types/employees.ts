export type Employee = {
  id: number;
  employee_name: string;
  employee_age: string;
  employee_salary: string;
};

export type ApiResponse = {
  status: string;
  data: Employee[];
  message: string;
};