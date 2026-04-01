import { useEffect, useState } from "react";
import { fetchEmployeesAPI } from "../services/employeeService";
import { Employee } from "../types/employees";

export const useEmployees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchEmployees = async () => {
    setLoading(true);
    setError(false);

    let retry = 0;
    const maxRetry = 3;

    while (retry <= maxRetry) {
      try {
        const result = await fetchEmployeesAPI();

        const filtered = result.data.filter(
  (emp) => Number(emp.employee_salary) > 500000
);

setEmployees(filtered);
        setLoading(false);
        return;

      } catch (err) {
        retry++;

        if (retry > maxRetry) {
          setError(true);
          setLoading(false);
        } else {
          await new Promise(res => setTimeout(res, 1000));
        }
      }
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return { employees, loading, error, refetch: fetchEmployees };
};