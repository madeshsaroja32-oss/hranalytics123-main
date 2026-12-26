export type AttritionFilter = "all" | "left" | "stayed";

export type EmployeeRecord = {
  id: string;
  department: string;
  attrition: "Yes" | "No";
  projects: number;
  tenure: number;
  income: number;
  promotionGap: number | null;
  performance: number | null;
  age: number | null;
  gender: string;
  jobRole: string;
};

export type WorkforceGroup = {
  name: string;
  employees: number;
  leavers: number;
  rate: number;
};

export const SAMPLE_EMPLOYEES: EmployeeRecord[] = [
  { id: "SY-1042", department: "Engineering", attrition: "No", projects: 4, tenure: 6, income: 7200, promotionGap: 1, performance: 4, age: 34, gender: "Female", jobRole: "Software Engineer" },
  { id: "SY-1088", department: "Sales", attrition: "Yes", projects: 2, tenure: 1, income: 3900, promotionGap: 0, performance: 3, age: 26, gender: "Male", jobRole: "Sales Associate" },
  { id: "SY-1121", department: "Operations", attrition: "No", projects: 3, tenure: 8, income: 5600, promotionGap: 2, performance: 4, age: 41, gender: "Female", jobRole: "Operations Analyst" },
  { id: "SY-1164", department: "Engineering", attrition: "No", projects: 5, tenure: 4, income: 6800, promotionGap: 1, performance: 4, age: 31, gender: "Male", jobRole: "Data Engineer" },
  { id: "SY-1207", department: "Customer Success", attrition: "Yes", projects: 2, tenure: 2, income: 4200, promotionGap: 1, performance: 3, age: 29, gender: "Female", jobRole: "Customer Partner" },
  { id: "SY-1249", department: "Sales", attrition: "No", projects: 4, tenure: 5, income: 6100, promotionGap: 2, performance: 4, age: 37, gender: "Female", jobRole: "Account Manager" },
  { id: "SY-1293", department: "People", attrition: "No", projects: 3, tenure: 7, income: 5900, promotionGap: 1, performance: 4, age: 39, gender: "Male", jobRole: "People Partner" },
  { id: "SY-1330", department: "Engineering", attrition: "Yes", projects: 1, tenure: 1, income: 4500, promotionGap: 0, performance: 3, age: 24, gender: "Female", jobRole: "QA Analyst" },
  { id: "SY-1376", department: "Operations", attrition: "No", projects: 4, tenure: 3, income: 5100, promotionGap: 1, performance: 3, age: 32, gender: "Male", jobRole: "Operations Lead" },
  { id: "SY-1418", department: "Finance", attrition: "No", projects: 3, tenure: 9, income: 7400, promotionGap: 3, performance: 4, age: 46, gender: "Female", jobRole: "Financial Analyst" },
  { id: "SY-1462", department: "Sales", attrition: "Yes", projects: 1, tenure: 2, income: 3700, promotionGap: 1, performance: 3, age: 28, gender: "Male", jobRole: "Sales Associate" },
  { id: "SY-1504", department: "Customer Success", attrition: "No", projects: 4, tenure: 6, income: 5800, promotionGap: 2, performance: 4, age: 35, gender: "Female", jobRole: "Customer Partner" },
  { id: "SY-1547", department: "Engineering", attrition: "No", projects: 3, tenure: 11, income: 8200, promotionGap: 4, performance: 5, age: 48, gender: "Male", jobRole: "Engineering Manager" },
  { id: "SY-1591", department: "Operations", attrition: "Yes", projects: 2, tenure: 1, income: 4000, promotionGap: 0, performance: 3, age: 23, gender: "Female", jobRole: "Operations Associate" },
  { id: "SY-1635", department: "Finance", attrition: "No", projects: 4, tenure: 5, income: 6300, promotionGap: 2, performance: 4, age: 38, gender: "Male", jobRole: "Payroll Specialist" },
  { id: "SY-1679", department: "People", attrition: "No", projects: 2, tenure: 4, income: 5200, promotionGap: 1, performance: 4, age: 33, gender: "Female", jobRole: "Talent Partner" },
  { id: "SY-1722", department: "Sales", attrition: "No", projects: 5, tenure: 7, income: 6900, promotionGap: 3, performance: 4, age: 43, gender: "Male", jobRole: "Account Manager" },
  { id: "SY-1768", department: "Engineering", attrition: "Yes", projects: 2, tenure: 3, income: 5700, promotionGap: 2, performance: 3, age: 30, gender: "Female", jobRole: "Software Engineer" },
  { id: "SY-1810", department: "Customer Success", attrition: "No", projects: 3, tenure: 2, income: 4700, promotionGap: 1, performance: 4, age: 27, gender: "Male", jobRole: "Support Specialist" },
  { id: "SY-1853", department: "Operations", attrition: "No", projects: 5, tenure: 12, income: 7800, promotionGap: 5, performance: 5, age: 52, gender: "Female", jobRole: "Operations Manager" },
  { id: "SY-1897", department: "Finance", attrition: "Yes", projects: 2, tenure: 2, income: 4300, promotionGap: 1, performance: 3, age: 31, gender: "Male", jobRole: "Accounts Associate" },
  { id: "SY-1941", department: "Engineering", attrition: "No", projects: 4, tenure: 8, income: 7600, promotionGap: 2, performance: 4, age: 40, gender: "Female", jobRole: "Product Engineer" },
  { id: "SY-1984", department: "Sales", attrition: "No", projects: 3, tenure: 3, income: 5400, promotionGap: 1, performance: 4, age: 34, gender: "Female", jobRole: "Sales Associate" },
  { id: "SY-2028", department: "People", attrition: "Yes", projects: 1, tenure: 1, income: 4100, promotionGap: 0, performance: 3, age: 25, gender: "Male", jobRole: "Recruiting Coordinator" },
  { id: "SY-2070", department: "Customer Success", attrition: "No", projects: 5, tenure: 10, income: 7100, promotionGap: 3, performance: 4, age: 45, gender: "Female", jobRole: "Customer Success Lead" },
  { id: "SY-2116", department: "Engineering", attrition: "No", projects: 3, tenure: 2, income: 5400, promotionGap: 0, performance: 3, age: 28, gender: "Male", jobRole: "QA Engineer" },
  { id: "SY-2160", department: "Operations", attrition: "Yes", projects: 2, tenure: 3, income: 4600, promotionGap: 2, performance: 3, age: 36, gender: "Female", jobRole: "Operations Analyst" },
  { id: "SY-2205", department: "Finance", attrition: "No", projects: 4, tenure: 6, income: 6600, promotionGap: 2, performance: 4, age: 42, gender: "Male", jobRole: "Financial Analyst" },
  { id: "SY-2248", department: "Sales", attrition: "No", projects: 4, tenure: 10, income: 7500, promotionGap: 4, performance: 5, age: 50, gender: "Female", jobRole: "Regional Manager" },
  { id: "SY-2292", department: "People", attrition: "No", projects: 3, tenure: 5, income: 6000, promotionGap: 2, performance: 4, age: 37, gender: "Female", jobRole: "People Partner" },
];

export function summarizeEmployees(employees: EmployeeRecord[]) {
  const total = employees.length;
  const leavers = employees.filter((employee) => employee.attrition === "Yes").length;
  const tenures = employees.map((employee) => employee.tenure);
  const incomes = employees.map((employee) => employee.income).sort((a, b) => a - b);
  const middle = Math.floor(incomes.length / 2);
  const medianIncome = incomes.length === 0
    ? 0
    : incomes.length % 2 === 0
      ? ((incomes[middle - 1] ?? 0) + (incomes[middle] ?? 0)) / 2
      : incomes[middle] ?? 0;

  return {
    total,
    leavers,
    attritionRate: total === 0 ? 0 : (leavers / total) * 100,
    averageTenure: total === 0 ? 0 : tenures.reduce((sum, tenure) => sum + tenure, 0) / total,
    medianIncome,
  };
}

export function filterEmployees(
  employees: EmployeeRecord[],
  department: string,
  attrition: AttritionFilter,
) {
  return employees.filter((employee) => {
    const matchesDepartment = department === "all" || employee.department === department;
    const matchesStatus = attrition === "all"
      || (attrition === "left" && employee.attrition === "Yes")
      || (attrition === "stayed" && employee.attrition === "No");
    return matchesDepartment && matchesStatus;
  });
}

function makeGroup(name: string, employees: EmployeeRecord[]): WorkforceGroup {
  const leavers = employees.filter((employee) => employee.attrition === "Yes").length;
  return {
    name,
    employees: employees.length,
    leavers,
    rate: employees.length === 0 ? 0 : (leavers / employees.length) * 100,
  };
}

export function attritionByDepartment(employees: EmployeeRecord[]): WorkforceGroup[] {
  const departments = [...new Set(employees.map((employee) => employee.department))];
  return departments
    .map((department) => makeGroup(
      department,
      employees.filter((employee) => employee.department === department),
    ))
    .sort((left, right) => right.rate - left.rate || left.name.localeCompare(right.name));
}

export function attritionByProjects(employees: EmployeeRecord[]): WorkforceGroup[] {
  return [
    makeGroup("< 3 projects", employees.filter((employee) => employee.projects < 3)),
    makeGroup("3+ projects", employees.filter((employee) => employee.projects >= 3)),
  ];
}

export function attritionByPromotion(employees: EmployeeRecord[]): WorkforceGroup[] {
  const buckets: Array<{ name: string; matches: (employee: EmployeeRecord) => boolean }> = [
    { name: "0–2 years", matches: (employee) => employee.promotionGap !== null && employee.promotionGap <= 2 },
    { name: "3–5 years", matches: (employee) => employee.promotionGap !== null && employee.promotionGap >= 3 && employee.promotionGap <= 5 },
    { name: "6+ years", matches: (employee) => employee.promotionGap !== null && employee.promotionGap >= 6 },
  ];
  return buckets.map(({ name, matches }) => makeGroup(name, employees.filter(matches)));
}

export function attritionByAge(employees: EmployeeRecord[]): WorkforceGroup[] {
  const buckets: Array<{ name: string; matches: (employee: EmployeeRecord) => boolean }> = [
    { name: "Under 25", matches: (employee) => employee.age !== null && employee.age < 25 },
    { name: "25–34", matches: (employee) => employee.age !== null && employee.age >= 25 && employee.age <= 34 },
    { name: "35–44", matches: (employee) => employee.age !== null && employee.age >= 35 && employee.age <= 44 },
    { name: "45+", matches: (employee) => employee.age !== null && employee.age >= 45 },
  ];
  return buckets.map(({ name, matches }) => makeGroup(name, employees.filter(matches)));
}

export function incomeByAttrition(employees: EmployeeRecord[]) {
  return ([
    { name: "Stayed", status: "No" },
    { name: "Left", status: "Yes" },
  ] as const).map(({ name, status }) => {
    const group = employees.filter((employee) => employee.attrition === status);
    const totalIncome = group.reduce((sum, employee) => sum + employee.income, 0);
    return { name, income: group.length === 0 ? 0 : totalIncome / group.length };
  });
}

const HEADER_ALIASES = {
  id: ["employeeid", "employeenumber", "id"],
  department: ["department", "departmentname"],
  attrition: ["attrition", "employmentstatus", "status"],
  projects: ["projects", "numberofprojects", "numprojects", "projectcount"],
  tenure: ["tenure", "timespentatcompany", "yearsatcompany", "companytenure"],
  income: ["monthlyincome", "income", "monthlypay", "salary"],
  promotionGap: ["yearssincelastpromotion", "promotiongap", "yearssincepromotion"],
  performance: ["performancerating", "performance", "rating"],
  age: ["age"],
  gender: ["gender", "sex"],
  jobRole: ["jobrole", "role", "position"],
} as const;

function parseCsvRows(csv: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < csv.length; index += 1) {
    const character = csv[index];
    if (character === undefined) continue;

    if (quoted) {
      if (character === '"' && csv[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
    } else if (character === '"') {
      quoted = true;
    } else if (character === ",") {
      row.push(field);
      field = "";
    } else if (character === "\n" || character === "\r") {
      if (character === "\r" && csv[index + 1] === "\n") index += 1;
      row.push(field);
      if (row.some((cell) => cell.trim() !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += character;
    }
  }

  if (quoted) throw new Error("This CSV contains an unclosed quoted field.");
  row.push(field);
  if (row.some((cell) => cell.trim() !== "")) rows.push(row);
  return rows;
}

function parseNumber(value: string | undefined, fieldName: string, rowNumber: number): number {
  const normalized = (value ?? "").trim().replace(/[,$\s]/g, "");
  const parsed = Number(normalized);
  if (normalized === "" || !Number.isFinite(parsed)) {
    throw new Error(`Row ${rowNumber}: ${fieldName} must be a number.`);
  }
  return parsed;
}

export function parseEmployeeCsv(csv: string): EmployeeRecord[] {
  const rows = parseCsvRows(csv.replace(/^\uFEFF/, ""));
  const [headerRow, ...dataRows] = rows;
  if (!headerRow) throw new Error("The CSV file is empty.");

  const headers = headerRow.map((header) => header.trim().toLowerCase().replace(/[^a-z0-9]/g, ""));
  const columns = Object.fromEntries(
    Object.entries(HEADER_ALIASES).map(([field, aliases]) => [
      field,
      headers.findIndex((header) => (aliases as readonly string[]).includes(header)),
    ]),
  ) as Record<keyof typeof HEADER_ALIASES, number>;

  const requiredFields: Array<keyof typeof HEADER_ALIASES> = ["id", "department", "attrition", "projects", "tenure", "income"];
  const missingFields = requiredFields.filter((field) => columns[field] < 0);
  if (missingFields.length > 0) {
    throw new Error(`Missing required CSV columns: ${missingFields.join(", ")}.`);
  }

  return dataRows.map((row, index) => {
    const rowNumber = index + 2;
    const read = (field: keyof typeof HEADER_ALIASES) => {
      const column = columns[field];
      return column < 0 ? undefined : row[column];
    };
    const id = read("id")?.trim();
    const department = read("department")?.trim();
    const attritionValue = read("attrition")?.trim().toLowerCase();
    if (!id || !department) throw new Error(`Row ${rowNumber}: employee ID and department are required.`);
    if (!["yes", "no", "left", "stayed", "true", "false", "1", "0"].includes(attritionValue ?? "")) {
      throw new Error(`Row ${rowNumber}: attrition must be Yes or No.`);
    }

    return {
      id,
      department,
      attrition: ["yes", "left", "true", "1"].includes(attritionValue ?? "") ? "Yes" : "No",
      projects: parseNumber(read("projects"), "projects", rowNumber),
      tenure: parseNumber(read("tenure"), "tenure", rowNumber),
      income: parseNumber(read("income"), "monthly income", rowNumber),
      promotionGap: read("promotionGap")?.trim() ? parseNumber(read("promotionGap"), "promotion gap", rowNumber) : null,
      performance: read("performance")?.trim() ? parseNumber(read("performance"), "performance", rowNumber) : null,
      age: read("age")?.trim() ? parseNumber(read("age"), "age", rowNumber) : null,
      gender: read("gender")?.trim() || "Unspecified",
      jobRole: read("jobRole")?.trim() || "Unspecified",
    };
  });
}