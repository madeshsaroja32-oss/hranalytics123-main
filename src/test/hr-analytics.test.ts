import { describe, expect, it } from "vitest";
import {
  attritionByDepartment,
  attritionByAge,
  attritionByProjects,
  filterEmployees,
  parseEmployeeCsv,
  summarizeEmployees,
  type EmployeeRecord,
} from "@/lib/hr-analytics";

const smallWorkforce: EmployeeRecord[] = [
  { id: "A-01", department: "Sales", attrition: "Yes", projects: 2, tenure: 1, income: 3000, promotionGap: 0, performance: 3, age: 27, gender: "Female", jobRole: "Analyst" },
  { id: "A-02", department: "Sales", attrition: "No", projects: 3, tenure: 5, income: 5000, promotionGap: 2, performance: 4, age: 38, gender: "Male", jobRole: "Manager" },
  { id: "A-03", department: "R&D", attrition: "Yes", projects: 1, tenure: 2, income: 3200, promotionGap: 1, performance: 3, age: 29, gender: "Female", jobRole: "Engineer" },
  { id: "A-04", department: "R&D", attrition: "No", projects: 4, tenure: 4, income: 4800, promotionGap: 2, performance: 4, age: 36, gender: "Male", jobRole: "Engineer" },
];

describe("HR workforce analysis", () => {
  it("calculates attrition as leavers out of the selected workforce", () => {
    expect(summarizeEmployees(smallWorkforce)).toMatchObject({ total: 4, leavers: 2, attritionRate: 50 });
  });

  it("returns finite zero metrics when the selected workforce is empty", () => {
    expect(summarizeEmployees([])).toEqual({
      total: 0,
      leavers: 0,
      attritionRate: 0,
      averageTenure: 0,
      medianIncome: 0,
    });
  });

  it("compares leavers and employee counts for both project buckets", () => {
    expect(attritionByProjects(smallWorkforce)).toEqual([
      { name: "< 3 projects", employees: 2, leavers: 2, rate: 100 },
      { name: "3+ projects", employees: 2, leavers: 0, rate: 0 },
    ]);
  });

  it("returns the department with the highest observed attrition rate first", () => {
    expect(attritionByDepartment(smallWorkforce).map(({ name, rate }) => [name, rate])).toEqual([
      ["R&D", 50],
      ["Sales", 50],
    ]);
  });

  it("applies department and employee-status filters together", () => {
    expect(filterEmployees(smallWorkforce, "R&D", "left").map(({ id }) => id)).toEqual(["A-03"]);
  });

  it("imports common spreadsheet field names and preserves quoted comma values", () => {
    const employees = parseEmployeeCsv(
      'EmployeeID,Department,Attrition,Projects,Tenure,MonthlyIncome,JobRole\nE-01,"Research, Design",Yes,2,1,"3,200",Engineer',
    );

    expect(employees[0]).toMatchObject({
      id: "E-01",
      department: "Research, Design",
      attrition: "Yes",
      projects: 2,
      income: 3200,
    });
  });

  it("keeps missing ages out of demographic groups instead of treating them as under 25", () => {
    const employees = parseEmployeeCsv(
      "EmployeeID,Department,Attrition,Projects,Tenure,MonthlyIncome,JobRole\nE-02,Sales,Yes,2,1,3200,Associate",
    );

    expect(employees[0]?.age).toBeNull();
    expect(attritionByAge(employees).map(({ employees: count }) => count)).toEqual([0, 0, 0, 0]);
  });
});