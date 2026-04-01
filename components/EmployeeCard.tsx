import { StyleSheet, Text, View } from "react-native";
import { Employee } from "../types/employees";

type Props = {
  employee: Employee;
};

export default function EmployeeCard({ employee }: Props) {
  const age = Number(employee.employee_age);

  const getBackgroundColor = () => {
    if (age >= 50) return "green";
    if (age >= 40) return "yellow";
    if (age >= 30) return "blue";
    if (age >= 20) return "red";
    return "#f2f2f2";
  };

  return (
    <View style={[styles.card, { backgroundColor: getBackgroundColor() }]}>
      <Text style={styles.name}>{employee.employee_name}</Text>
      <Text>Age: {employee.employee_age}</Text>
      <Text>Salary: ${employee.employee_salary}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
});