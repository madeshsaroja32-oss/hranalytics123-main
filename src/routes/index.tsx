import { useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  DollarSign,
  FileSpreadsheet,
  Gauge,
  HeartPulse,
  Lightbulb,
  Search,
  Sparkles,
  Upload,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  attritionByAge,
  attritionByDepartment,
  attritionByProjects,
  attritionByPromotion,
  filterEmployees,
  incomeByAttrition,
  parseEmployeeCsv,
  SAMPLE_EMPLOYEES,
  summarizeEmployees,
  type AttritionFilter,
  type EmployeeRecord,
} from "@/lib/hr-analytics";
import { createFileRoute } from "@tanstack/react-router";

const PAGE_SIZE = 8;
const currency = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const tooltipStyle = { borderRadius: 8, border: "1px solid var(--border)", boxShadow: "var(--shadow-panel)" };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PeopleLens | SimpleYard people analytics" },
      {
        name: "description",
        content:
          "Explore employee attrition, workforce trends, and people insights with the SimpleYard HR analytics dashboard.",
      },
      { property: "og:title", content: "PeopleLens | SimpleYard people analytics" },
      {
        property: "og:description",
        content: "A clear, practical view of employee retention, attrition, and workforce trends.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "PeopleLens | SimpleYard people analytics" },
      {
        name: "twitter:description",
        content: "A clear, practical view of employee retention, attrition, and workforce trends.",
      },
    ],
  }),
  component: PeopleLensDashboard,
});

function PeopleLensDashboard() {
  const [employees, setEmployees] = useState<EmployeeRecord[]>(SAMPLE_EMPLOYEES);
  const [department, setDepartment] = useState("all");
  const [attrition, setAttrition] = useState<AttritionFilter>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [isSample, setIsSample] = useState(true);
  const [uploadMessage, setUploadMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const departmentOptions = useMemo(
    () => [...new Set(employees.map((employee) => employee.department))].sort(),
    [employees],
  );
  const departmentFiltered = useMemo(
    () => filterEmployees(employees, department, attrition),
    [employees, department, attrition],
  );
  const visibleEmployees = useMemo(
    () =>
      departmentFiltered.filter((employee) =>
        [employee.id, employee.department, employee.jobRole, employee.gender]
          .join(" ")
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      ),
    [departmentFiltered, search],
  );
  const employeeSummary = useMemo(() => summarizeEmployees(departmentFiltered), [departmentFiltered]);
  const departmentGroups = useMemo(() => attritionByDepartment(departmentFiltered), [departmentFiltered]);
  const projectGroups = useMemo(() => attritionByProjects(departmentFiltered), [departmentFiltered]);
  const promotionGroups = useMemo(() => attritionByPromotion(departmentFiltered), [departmentFiltered]);
  const ageGroups = useMemo(() => attritionByAge(departmentFiltered), [departmentFiltered]);
  const incomeGroups = useMemo(() => incomeByAttrition(departmentFiltered), [departmentFiltered]);
  const totalPages = Math.max(1, Math.ceil(visibleEmployees.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = visibleEmployees.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const highestAttrition = departmentGroups[0];
  const lowerProjectGroup = projectGroups[0];
  const higherProjectGroup = projectGroups[1];
  const earlyLeavers = departmentFiltered.filter((employee) => employee.attrition === "Yes" && employee.tenure <= 2).length;
  const stayedIncome = incomeGroups[0]?.income ?? 0;
  const leftIncome = incomeGroups[1]?.income ?? 0;
  const projectDifference = (lowerProjectGroup?.rate ?? 0) - (higherProjectGroup?.rate ?? 0);

  async function handleUpload(file: File | undefined) {
    if (!file) return;
    setUploadMessage("");

    try {
      const importedEmployees = parseEmployeeCsv(await file.text());
      setEmployees(importedEmployees);
      setDepartment("all");
      setAttrition("all");
      setSearch("");
      setPage(1);
      setIsSample(false);
      setUploadMessage(`${number.format(importedEmployees.length)} employee records imported.`);
    } catch (error) {
      setUploadMessage(error instanceof Error ? error.message : "Unable to read this CSV file.");
    }

    if (inputRef.current) inputRef.current.value = "";
  }

  function resetSample() {
    setEmployees(SAMPLE_EMPLOYEES);
    setDepartment("all");
    setAttrition("all");
    setSearch("");
    setPage(1);
    setIsSample(true);
    setUploadMessage("");
    if (inputRef.current) inputRef.current.value = "";
  }

  function handleDownloadCsv() {
    const header = ["Employee ID", "Department", "Attrition", "Projects", "Tenure", "Monthly Income", "Years Since Promotion", "Age", "Gender", "Job Role"];
    const rows = visibleEmployees.map((employee) => [
      employee.id,
      employee.department,
      employee.attrition,
      employee.projects,
      employee.tenure,
      employee.income,
      employee.promotionGap,
      employee.age,
      employee.gender,
      employee.jobRole,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","))
      .join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "peoplelens-employee-report.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="dashboard-sidebar">
        <a className="sidebar-brand" href="#overview" aria-label="PeopleLens overview">
          <span className="brand-mark"><Activity size={19} strokeWidth={2.2} /></span>
          <span className="brand-wordmark">people<span>lens</span></span>
        </a>

        <span className="sidebar-eyebrow">WORKSPACE</span>
        <nav className="sidebar-nav" aria-label="Dashboard sections">
          <a className="sidebar-link sidebar-link-active" href="#overview"><Gauge size={17} /> Overview</a>
          <a className="sidebar-link" href="#attrition"><HeartPulse size={17} /> Attrition</a>
          <a className="sidebar-link" href="#workforce"><Users size={17} /> Workforce</a>
          <a className="sidebar-link" href="#employees"><BriefcaseBusiness size={17} /> Employee records</a>
        </nav>

        <div className="sidebar-company">
          <span className="sidebar-company-icon"><Building2 size={17} /></span>
          <span><strong>SimpleYard</strong><small>People team</small></span>
          <span className="company-status" aria-label="Workspace active" />
        </div>
      </aside>

      <main className="dashboard-main" id="overview">
        <header className="topbar">
          <span className="breadcrumb">People analytics <span>/</span> Overview</span>
          <div className="topbar-right">
            <Badge variant="outline" className={`source-badge ${isSample ? "" : "source-badge-live"}`}>
              <span className="source-dot" /> {isSample ? "Sample dataset" : "Uploaded dataset"}
            </Badge>
            <span className="topbar-avatar" aria-label="People team">P</span>
          </div>
        </header>

        <div className="page-content">
          <section className="page-heading">
            <div>
              <span className="eyebrow"><span className="eyebrow-line" /> PEOPLE INTELLIGENCE</span>
              <h1>Your people, in perspective.</h1>
              <p>Understand the signals behind your workforce and where retention needs a closer look.</p>
            </div>
            <div className="heading-actions">
              <Button variant="outline" size="sm" onClick={resetSample} title="Reset to sample data">
                Reset data
              </Button>
              <input
                ref={inputRef}
                className="sr-only"
                id="employee-csv-upload"
                type="file"
                accept=".csv,text/csv"
                aria-label="Upload employee CSV"
                onChange={(event) => void handleUpload(event.target.files?.[0])}
              />
              <Button size="sm" onClick={() => inputRef.current?.click()}>
                <Upload size={15} /> Import CSV
              </Button>
            </div>
          </section>

          <section className="filter-bar" aria-label="Dashboard filters">
            <span className="filter-icon"><Search size={16} /></span>
            <span className="filter-label">Filters</span>
            <div className="filter-divider" />
            <label className="filter-control-label" htmlFor="department-filter">Department</label>
            <Select value={department} onValueChange={(value) => { setDepartment(value); setPage(1); }}>
              <SelectTrigger className="filter-select" id="department-filter" aria-label="Department filter">
                <SelectValue placeholder="All departments" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All departments</SelectItem>
                {departmentOptions.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}
              </SelectContent>
            </Select>
            <label className="filter-control-label attrition-filter-label" htmlFor="attrition-filter">Status</label>
            <Select value={attrition} onValueChange={(value) => { setAttrition(value as AttritionFilter); setPage(1); }}>
              <SelectTrigger className="filter-select filter-select-short" id="attrition-filter" aria-label="Employee status filter">
                <SelectValue placeholder="All employees" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All employees</SelectItem>
                <SelectItem value="left">Left</SelectItem>
                <SelectItem value="stayed">Stayed</SelectItem>
              </SelectContent>
            </Select>
            <span className="filter-count">{number.format(departmentFiltered.length)} employees</span>
          </section>

          {uploadMessage && (
            <p className="upload-message" role="status" aria-live="polite">
              {uploadMessage.includes("imported") ? <Check size={15} /> : <FileSpreadsheet size={15} />}
              {uploadMessage}
            </p>
          )}

          <section className="metrics-section" aria-label="Workforce metrics">
            <div className="section-label-row">
              <h2>At a glance</h2>
              <span>{isSample ? "Illustrative sample · 30 employee records" : `Filtered view · ${number.format(departmentFiltered.length)} records`}</span>
            </div>
            <div className="metrics-grid">
              <Metric icon={<Users size={17} />} label="Total workforce" value={number.format(employeeSummary.total)} caption="employees in view" variant="mint" />
              <Metric icon={<Activity size={17} />} label="Attrition rate" value={`${employeeSummary.attritionRate.toFixed(1)}%`} caption={`${number.format(employeeSummary.leavers)} employees left`} variant="coral" trend="↑" />
              <Metric icon={<Clock3 size={17} />} label="Average tenure" value={`${employeeSummary.averageTenure.toFixed(1)} yrs`} caption="time at the company" variant="blue" />
              <Metric icon={<DollarSign size={17} />} label="Median monthly pay" value={`$${currency.format(employeeSummary.medianIncome)}`} caption="across all employees" variant="gold" />
            </div>
          </section>

          <section className="analysis-section" id="attrition">
            <div className="section-heading">
              <div><h2>Retention &amp; attrition</h2><p>Signals across departments, workload, and career progression.</p></div>
              <span className="live-indicator"><span /> UPDATED WITH FILTERS</span>
            </div>

            <div className="charts-grid">
              <ChartPanel title="Attrition by department" description="Share of each department's team who left" headerAside={<span className="chart-unit">RATE</span>}>
                <div className="chart-frame chart-tall">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[...departmentGroups].reverse()} layout="vertical" margin={{ top: 2, right: 24, bottom: 0, left: 8 }}>
                      <CartesianGrid horizontal={false} stroke="var(--chart-grid)" />
                      <XAxis type="number" domain={[0, 100]} tickFormatter={(value: number) => `${value}%`} axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                      <YAxis dataKey="name" type="category" width={130} axisLine={false} tickLine={false} tick={{ fill: "var(--foreground)", fontSize: 12 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${Number(value).toFixed(1)}%`, "Attrition rate"]} />
                      <Bar dataKey="rate" radius={[0, 4, 4, 0]} barSize={20}>
                        {departmentGroups.map((group) => <Cell key={group.name} fill={group.rate > employeeSummary.attritionRate ? "var(--chart-2)" : "var(--chart-1)"} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </ChartPanel>

              <ChartPanel title="Workload &amp; attrition" description="Active project allocation by employee status" headerAside={<div className="chart-legend"><span><i className="legend-dot legend-coral" />Left</span><span><i className="legend-dot legend-mint" />Stayed</span></div>}>
                <div className="chart-frame chart-tall">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={projectGroups.map((group) => ({ name: group.name, left: group.leavers, stayed: group.employees - group.leavers }))} margin={{ top: 10, right: 12, bottom: 4, left: -18 }}>
                      <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                      <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Bar dataKey="left" name="Left" stackId="a" fill="var(--chart-2)" barSize={42} />
                      <Bar dataKey="stayed" name="Stayed" stackId="a" fill="var(--chart-1)" radius={[4, 4, 0, 0]} barSize={42} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="chart-footnote"><span>Attrition rate</span><strong>{(lowerProjectGroup?.rate ?? 0).toFixed(1)}%</strong><span>under 3 projects</span><strong className="footnote-green">{(higherProjectGroup?.rate ?? 0).toFixed(1)}%</strong><span>3 or more</span></div>
              </ChartPanel>

              <ChartPanel title="Tenure &amp; project mix" description="Employee tenure against current project count" headerAside={<div className="chart-legend"><span><i className="legend-dot legend-mint" />Stayed</span><span><i className="legend-dot legend-coral" />Left</span></div>}>
                <div className="chart-frame chart-mid">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 12, right: 18, bottom: 2, left: -12 }}>
                      <CartesianGrid stroke="var(--chart-grid)" />
                      <XAxis type="number" dataKey="tenure" name="Tenure" domain={[0, "dataMax + 1"]} tickFormatter={(value: number) => `${value}y`} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} tickLine={false} axisLine={false} />
                      <YAxis type="number" dataKey="projects" name="Projects" domain={[0, "dataMax + 1"]} allowDecimals={false} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} tickLine={false} axisLine={false} />
                      <Tooltip cursor={{ strokeDasharray: "3 3" }} contentStyle={tooltipStyle} formatter={(value, name) => [value, name === "tenure" ? "Years at company" : "Projects"]} />
                      <Scatter name="Stayed" data={departmentFiltered.filter((employee) => employee.attrition === "No")} dataKey="projects" fill="var(--chart-1)" />
                      <Scatter name="Left" data={departmentFiltered.filter((employee) => employee.attrition === "Yes")} dataKey="projects" fill="var(--chart-2)" />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
                <div className="chart-axis-note">YEARS AT COMPANY <span>·</span> NUMBER OF PROJECTS</div>
              </ChartPanel>

              <ChartPanel title="Monthly pay by status" description="Average income for current and former employees" headerAside={<DollarSign size={16} className="subtle-icon" />}>
                <div className="chart-frame chart-mid">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={incomeGroups} margin={{ top: 12, right: 18, bottom: 2, left: -6 }}>
                      <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                      <YAxis tickFormatter={(value: number) => `$${number.format(value / 1000)}k`} axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
                      <ReferenceLine y={(stayedIncome + leftIncome) / 2} stroke="var(--chart-grid)" strokeDasharray="4 4" />
                      <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`$${currency.format(Number(value))}`, "Average monthly pay"]} />
                      <Bar dataKey="income" radius={[4, 4, 0, 0]} barSize={58}>
                        {incomeGroups.map((group) => <Cell key={group.name} fill={group.name === "Left" ? "var(--chart-2)" : "var(--chart-1)"} />)}
                      </Bar>
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
                <div className="chart-footnote salary-footnote"><span>Stayed</span><strong>${currency.format(stayedIncome)}</strong><span>Left</span><strong className="footnote-coral">${currency.format(leftIncome)}</strong></div>
              </ChartPanel>

              <ChartPanel title="Time since last promotion" description="Attrition rate by time since last promotion" headerAside={<span className="chart-unit">RATE</span>}>
                <div className="chart-frame chart-short">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={promotionGroups} margin={{ top: 12, right: 18, bottom: 4, left: -14 }}>
                      <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                      <YAxis domain={[0, 100]} tickFormatter={(value: number) => `${value}%`} axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${Number(value).toFixed(1)}%`, "Attrition rate"]} />
                      <Line type="monotone" dataKey="rate" stroke="var(--chart-4)" strokeWidth={3} dot={{ fill: "var(--chart-4)", r: 5, strokeWidth: 0 }} activeDot={{ r: 7 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </ChartPanel>

              <ChartPanel title="Attrition by age" description="Share of each age group who left" headerAside={<span className="chart-unit">RATE</span>}>
                <div className="chart-frame chart-short">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ageGroups} margin={{ top: 12, right: 8, bottom: 2, left: -16 }}>
                      <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
                      <YAxis domain={[0, 100]} tickFormatter={(value: number) => `${value}%`} axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${Number(value).toFixed(1)}%`, "Attrition rate"]} />
                      <Bar dataKey="rate" fill="var(--chart-3)" radius={[4, 4, 0, 0]} barSize={34} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </ChartPanel>
            </div>
          </section>

          <section className="insights-section" id="workforce">
            <div className="section-heading">
              <div><h2>Signals worth a conversation</h2><p>Patterns to explore with your teams, not assumptions about individuals.</p></div>
            </div>
            <div className="insights-grid">
              <Insight icon={<Building2 size={18} />} label="DEPARTMENT FOCUS" headline={highestAttrition ? `${highestAttrition.name} has the highest exit rate` : "No department records in this view"} description={highestAttrition ? `${highestAttrition.rate.toFixed(1)}% attrition · ${highestAttrition.leavers} of ${highestAttrition.employees} employees` : "Adjust your filters to explore another group."} tone="coral" />
              <Insight icon={<BriefcaseBusiness size={18} />} label="WORKLOAD PATTERN" headline={projectDifference > 0 ? "Lower project counts align with higher attrition" : "Project count is not higher among early exits"} description={`${(lowerProjectGroup?.rate ?? 0).toFixed(1)}% with fewer than 3 projects · ${(higherProjectGroup?.rate ?? 0).toFixed(1)}% with 3 or more`} tone="mint" />
              <Insight icon={<Clock3 size={18} />} label="EARLY TENURE" headline={earlyLeavers ? `${earlyLeavers} exits happened within the first two years` : "No early-tenure exits in this view"} description="Consider exploring onboarding and early check-in practices." tone="blue" />
            </div>
            <div className="insights-caution"><Lightbulb size={15} /><span>These are directional patterns in the selected records, not evidence that any single factor caused an employee to leave.</span></div>
          </section>

          <section className="employees-section" id="employees">
            <div className="employee-section-heading">
              <div><h2>Employee records</h2><p>Search and export the records in your current view.</p></div>
              <Button variant="outline" size="sm" onClick={handleDownloadCsv} disabled={visibleEmployees.length === 0}>
                <ArrowDownRight size={15} /> Export CSV
              </Button>
            </div>
            <div className="table-toolbar">
              <div className="table-search"><Search size={15} /><Input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search people, roles, departments..." aria-label="Search employee records" /></div>
              <span className="table-result-count">{number.format(visibleEmployees.length)} records</span>
            </div>
            <div className="employee-table-wrap">
              <table className="employee-table">
                <thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>STATUS</th><th>PROJECTS</th><th>TENURE</th><th>MONTHLY PAY</th><th>PROMOTION GAP</th></tr></thead>
                <tbody>
                  {pageRows.map((employee) => (
                    <tr key={employee.id}>
                      <td><div className="employee-name-cell"><span className="employee-avatar">{employee.id.slice(-2)}</span><span><strong>{employee.id}</strong><small>{employee.jobRole}</small></span></div></td>
                      <td><span className="department-cell"><Building2 size={14} />{employee.department}</span></td>
                      <td><span className={`status-pill ${employee.attrition === "Yes" ? "status-left" : "status-stayed"}`}><i />{employee.attrition === "Yes" ? "Left" : "Stayed"}</span></td>
                      <td>{employee.projects}</td>
                      <td>{employee.tenure} {employee.tenure === 1 ? "year" : "years"}</td>
                      <td>${currency.format(employee.income)}</td>
                      <td>{employee.promotionGap === null ? "—" : `${employee.promotionGap} ${employee.promotionGap === 1 ? "year" : "years"}`}</td>
                    </tr>
                  ))}
                  {pageRows.length === 0 && <tr><td className="empty-table" colSpan={7}>No employee records match these filters.</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="table-footer">
              <span>Showing {visibleEmployees.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, visibleEmployees.length)} of {number.format(visibleEmployees.length)}</span>
              <div className="pagination-controls">
                <Button variant="outline" size="icon" aria-label="Previous page" title="Previous page" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={currentPage <= 1}><ChevronLeft size={16} /></Button>
                <span>Page {currentPage} of {totalPages}</span>
                <Button variant="outline" size="icon" aria-label="Next page" title="Next page" onClick={() => setPage((current) => Math.min(totalPages, current + 1))} disabled={currentPage >= totalPages}><ChevronRight size={16} /></Button>
              </div>
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>PEOPLELENS <i>×</i> SIMPLEYARD</span>
            <span>{isSample ? "Illustrative sample records only" : `Dataset · ${number.format(employees.length)} employee records`}</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

function Metric({
  icon,
  label,
  value,
  caption,
  variant,
  trend,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  caption: string;
  variant: string;
  trend?: string;
}) {
  return (
    <div className="metric-item">
      <span className={`metric-icon metric-icon-${variant}`}>{icon}</span>
      <div className="metric-copy"><span className="metric-label">{label}</span><strong className="metric-value">{value}</strong><span className="metric-caption">{caption}</span></div>
      {trend && <ArrowUpRight size={16} className="metric-trend" aria-label="Attrition" />}
    </div>
  );
}

function ChartPanel({
  title,
  description,
  headerAside,
  children,
}: {
  title: string;
  description: string;
  headerAside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <article className="chart-panel">
      <div className="chart-panel-header">
        <div><h3>{title}</h3><p>{description}</p></div>
        {headerAside && <div className="chart-header-aside">{headerAside}</div>}
      </div>
      {children}
    </article>
  );
}

function Insight({ icon, label, headline, description, tone }: { icon: React.ReactNode; label: string; headline: string; description: string; tone: string }) {
  return (
    <article className={`insight-item insight-${tone}`}>
      <div className="insight-icon">{icon}</div>
      <span className="insight-label">{label}</span>
      <h3>{headline}</h3>
      <p>{description}</p>
      <span className="insight-hint">Explore with your team <ArrowRight size={14} /></span>
    </article>
  );
}
