import {
  Activity,
  Bell,
  Boxes,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Download,
  Factory,
  Gauge,
  HeartPulse,
  Menu,
  Search,
  ShieldCheck,
  UserRoundCheck,
  UsersRound,
  Wifi,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  attendanceRecords,
  complianceItems,
  departmentChart,
  employees,
  financeRows,
  financeTransactions,
  formatMoney,
  initialNotifications,
  inventoryItems,
  inventoryRows,
  leaveRecords,
  moduleMetrics,
  payrollChart,
  payrollRecords,
  projectRecords,
  projectRows,
  salesDeals,
  salesRows,
} from './data'
import type {
  AttendanceRecord,
  ComplianceItem,
  Employee,
  FinanceTransaction,
  InventoryItem,
  LeaveRecord,
  ModuleName,
  NotificationItem,
  PayrollRecord,
  Priority,
  ProjectRecord,
  SalesDeal,
} from './types'

const modules: Array<{ name: ModuleName; icon: typeof UsersRound; detail: string }> = [
  { name: 'HRMS', icon: UsersRound, detail: 'Employees, biodata, leave balances, reviews' },
  { name: 'Payroll', icon: CircleDollarSign, detail: 'Salary, deductions, bonus, payslip status' },
  { name: 'Attendance', icon: CalendarCheck, detail: 'Live check-ins, shifts, work hours' },
  { name: 'Finance', icon: BriefcaseBusiness, detail: 'Ledger, invoices, expense approvals' },
  { name: 'Inventory', icon: Boxes, detail: 'Warehouses, stock, reorder operations' },
  { name: 'Sales CRM', icon: Building2, detail: 'Leads, customers, deal progression' },
  { name: 'Projects', icon: ClipboardList, detail: 'Milestones, task progress, due dates' },
  { name: 'Compliance', icon: ShieldCheck, detail: 'Audit logs, risks, policy approvals' },
]

const realtimeMessages = [
  ['Attendance', 'Live check-in synced from Mumbai office gate.', 'Low'],
  ['Projects', 'Task moved to review in ERP Mobile App.', 'Medium'],
  ['Finance', 'Expense claim above policy routed to CFO.', 'High'],
  ['Inventory', 'Hyderabad warehouse received 2,400 units.', 'Low'],
  ['HRMS', 'Probation review due for 8 employees.', 'Medium'],
  ['Sales CRM', 'Lead score changed for Mahadev Industries.', 'High'],
] as const

const dealStages: SalesDeal['stage'][] = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Won']

function App() {
  const [activeModule, setActiveModule] = useState<ModuleName>('HRMS')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('All')
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(employees[0].id)
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications)
  const [livePulse, setLivePulse] = useState(97)
  const [payrollState, setPayrollState] = useState<PayrollRecord[]>(payrollRecords)
  const [attendanceState, setAttendanceState] = useState<AttendanceRecord[]>(attendanceRecords)
  const [leaveState, setLeaveState] = useState<LeaveRecord[]>(leaveRecords)
  const [financeState, setFinanceState] = useState<FinanceTransaction[]>(financeTransactions)
  const [inventoryState, setInventoryState] = useState<InventoryItem[]>(inventoryItems)
  const [salesState, setSalesState] = useState<SalesDeal[]>(salesDeals)
  const [projectState, setProjectState] = useState<ProjectRecord[]>(projectRecords)
  const [complianceState, setComplianceState] = useState<ComplianceItem[]>(complianceItems)
  const [reportStatus, setReportStatus] = useState('No report generated yet.')

  const selectedEmployee = employees.find((employee) => employee.id === selectedEmployeeId) ?? employees[0]

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLivePulse((value) => (value >= 100 ? 94 : value + 1))
      setNotifications((current) => {
        const [module, message, priority] = realtimeMessages[Math.floor(Math.random() * realtimeMessages.length)]

        return [
          {
            id: Date.now(),
            message,
            module,
            priority: priority as Priority,
            time: 'Live',
          },
          ...current.slice(0, 5),
        ]
      })
    }, 4500)

    return () => window.clearInterval(interval)
  }, [])

  const departments = useMemo(
    () => ['All', ...Array.from(new Set(employees.map((employee) => employee.department)))],
    [],
  )

  const filteredEmployees = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return employees
      .filter((employee) => selectedDepartment === 'All' || employee.department === selectedDepartment)
      .filter((employee) =>
        [employee.id, employee.name, employee.email, employee.designation, employee.location, employee.phone]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery),
      )
      .slice(0, 12)
  }, [query, selectedDepartment])

  const payrollTotal = employees.reduce((total, employee) => total + employee.salary, 0)
  const activeEmployees = employees.filter((employee) => employee.status === 'Active').length

  const pushNotification = (module: ModuleName, message: string, priority: Priority = 'Medium') => {
    setNotifications((current) => [{ id: Date.now(), message, module, priority, time: 'Live action' }, ...current.slice(0, 5)])
  }

  const generateReport = () => {
    const summary = `${activeModule} report generated at ${new Date().toLocaleTimeString()} with ${employees.length} employees tracked.`
    setReportStatus(summary)
    pushNotification(activeModule, summary, 'Low')
  }

  const exportEmployees = () => {
    const header = ['id', 'name', 'email', 'phone', 'department', 'designation', 'salary', 'shift', 'workHours', 'leaveBalance']
    const rows = employees.map((employee) =>
      [
        employee.id,
        employee.name,
        employee.email,
        employee.phone,
        employee.department,
        employee.designation,
        employee.salary,
        employee.shift,
        employee.workHours,
        employee.leaveBalance,
      ].join(','),
    )
    const csv = [header.join(','), ...rows].join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'aurora-erp-employees.csv'
    anchor.click()
    URL.revokeObjectURL(url)
    pushNotification('HRMS', 'Employee master data exported as CSV.', 'Low')
  }

  const processNextPayroll = () => {
    const pending = payrollState.find((record) => record.status === 'Pending' || record.status === 'On Hold')
    if (!pending) return pushNotification('Payroll', 'All payroll records are already processed.', 'Low')

    setPayrollState((records) =>
      records.map((record) => (record.id === pending.id ? { ...record, status: 'Processed' } : record)),
    )
    pushNotification('Payroll', `${pending.id} processed and payslip marked ready.`, 'High')
  }

  const approveLeave = () => {
    const pending = leaveState.find((record) => record.status === 'Pending')
    if (!pending) return pushNotification('HRMS', 'No pending leave requests found.', 'Low')

    setLeaveState((records) =>
      records.map((record) => (record.id === pending.id ? { ...record, status: 'Approved' } : record)),
    )
    pushNotification('HRMS', `${pending.id} leave request approved.`, 'Medium')
  }

  const markAttendance = () => {
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setAttendanceState((records) => {
      const existingRecord = records.find((record) => record.employeeId === selectedEmployee.id)
      if (existingRecord) {
        return records.map((record) =>
          record.employeeId === selectedEmployee.id
            ? { ...record, checkIn: currentTime, status: 'Present', hours: Math.max(record.hours, 8.5) }
            : record,
        )
      }

      return [
        {
          employeeId: selectedEmployee.id,
          date: '2026-06-16',
          shift: selectedEmployee.shift,
          checkIn: currentTime,
          checkOut: '--',
          hours: 0,
          status: 'Present',
        },
        ...records,
      ]
    })
    pushNotification('Attendance', `${selectedEmployee.name} marked present for ${selectedEmployee.shift}.`, 'Medium')
  }

  const approveFinance = () => {
    const pending = financeState.find((transaction) => transaction.status === 'Pending')
    if (!pending) return pushNotification('Finance', 'No pending finance approvals remain.', 'Low')

    setFinanceState((transactions) =>
      transactions.map((transaction) =>
        transaction.id === pending.id ? { ...transaction, status: 'Approved' } : transaction,
      ),
    )
    pushNotification('Finance', `${pending.id} approved for ${formatMoney(pending.amount)}.`, 'High')
  }

  const reorderStock = () => {
    const lowStock = inventoryState.find((item) => item.status === 'Low Stock')
    if (!lowStock) return pushNotification('Inventory', 'Every SKU is currently healthy.', 'Low')

    setInventoryState((items) =>
      items.map((item) =>
        item.sku === lowStock.sku
          ? { ...item, stock: item.stock + item.reorderLevel, status: 'Reorder Placed' }
          : item,
      ),
    )
    pushNotification('Inventory', `Purchase order raised for ${lowStock.name}.`, 'Critical')
  }

  const advanceDeal = () => {
    const openDeal = salesState.find((deal) => deal.stage !== 'Won')
    if (!openDeal) return pushNotification('Sales CRM', 'All tracked deals are already won.', 'Low')
    const nextStage = dealStages[Math.min(dealStages.indexOf(openDeal.stage) + 1, dealStages.length - 1)]

    setSalesState((deals) =>
      deals.map((deal) =>
        deal.id === openDeal.id
          ? { ...deal, stage: nextStage, probability: Math.min(deal.probability + 14, 100) }
          : deal,
      ),
    )
    pushNotification('Sales CRM', `${openDeal.customer} advanced to ${nextStage}.`, 'High')
  }

  const updateProject = () => {
    const activeProject = projectState.find((project) => project.status !== 'Complete')
    if (!activeProject) return pushNotification('Projects', 'All projects are complete.', 'Low')
    const nextProgress = Math.min(activeProject.progress + 10, 100)

    setProjectState((projects) =>
      projects.map((project) =>
        project.id === activeProject.id
          ? { ...project, progress: nextProgress, status: nextProgress === 100 ? 'Complete' : project.status }
          : project,
      ),
    )
    pushNotification('Projects', `${activeProject.name} updated to ${nextProgress}% complete.`, 'Medium')
  }

  const resolveCompliance = () => {
    const openItem = complianceState.find((item) => item.status !== 'Resolved')
    if (!openItem) return pushNotification('Compliance', 'No unresolved compliance items remain.', 'Low')

    setComplianceState((items) =>
      items.map((item) => (item.id === openItem.id ? { ...item, status: 'Resolved' } : item)),
    )
    pushNotification('Compliance', `${openItem.area} marked resolved.`, openItem.risk)
  }

  return (
    <div className="app-shell">
      <div className={`sidebar-overlay ${sidebarOpen ? 'visible' : ''}`} onClick={() => setSidebarOpen(false)} />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <Factory />
          <div>
            <strong>Aurora ERP</strong>
            <span>Real-time command center</span>
          </div>
          <button className="sidebar-close" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>
        <nav>
          {modules.map((module) => (
            <button
              className={activeModule === module.name ? 'nav-button active' : 'nav-button'}
              key={module.name}
              onClick={() => { setActiveModule(module.name); setSidebarOpen(false) }}
            >
              <module.icon size={18} />
              {module.name}
            </button>
          ))}
        </nav>
        <div className="system-card">
          <Wifi />
          <div>
            <strong>{livePulse}% live sync</strong>
            <span>Live state simulation active across modules.</span>
          </div>
        </div>
      </aside>

      <main>
        <button className="sidebar-toggle" onClick={() => setSidebarOpen(true)}>
          <Menu size={20} />
        </button>
        <header className="hero-panel">
          <div>
            <span className="eyebrow">
              <Activity size={16} /> Enterprise Resource Planning
            </span>
            <h1>Operational ERP with clickable realtime modules.</h1>
            <p>
              Track salaries, biodata, leave requests, shifts, work hours, finance approvals, inventory,
              sales deals, projects, and compliance actions from a single live workspace.
            </p>
            <span className="report-status">{reportStatus}</span>
          </div>
          <div className="hero-actions">
            <button onClick={generateReport}>
              <CheckCircle2 size={17} /> Generate report
            </button>
            <button className="secondary" onClick={exportEmployees}>
              <Download size={17} /> Export data
            </button>
          </div>
        </header>

        <section className="metric-grid">
          {moduleMetrics.map((metric) => (
            <article className={`metric-card ${metric.tone}`} key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
              <small>{metric.delta}</small>
            </article>
          ))}
        </section>

        <section className="module-grid">
          {modules.map((module) => (
            <button
              className={activeModule === module.name ? 'module-card selected' : 'module-card'}
              id={module.name}
              key={module.name}
              onClick={() => setActiveModule(module.name)}
            >
              <module.icon />
              <div>
                <h3>{module.name}</h3>
                <p>{module.detail}</p>
              </div>
              <ChevronRight />
            </button>
          ))}
        </section>

        <section className="dashboard-grid">
          <article className="panel wide">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">Active module</span>
                <h2>{activeModule} operations</h2>
              </div>
              <Gauge />
            </div>
            <ModuleOperations
              activeModule={activeModule}
              selectedEmployee={selectedEmployee}
              payrollState={payrollState}
              attendanceState={attendanceState}
              leaveState={leaveState}
              financeState={financeState}
              inventoryState={inventoryState}
              salesState={salesState}
              projectState={projectState}
              complianceState={complianceState}
              onProcessPayroll={processNextPayroll}
              onApproveLeave={approveLeave}
              onMarkAttendance={markAttendance}
              onApproveFinance={approveFinance}
              onReorderStock={reorderStock}
              onAdvanceDeal={advanceDeal}
              onUpdateProject={updateProject}
              onResolveCompliance={resolveCompliance}
            />
          </article>

          <article className="panel">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">Realtime</span>
                <h2>Live event stream</h2>
              </div>
              <Bell />
            </div>
            <div className="notification-list">
              {notifications.map((notification) => (
                <div className="notification" key={notification.id}>
                  <span className={`priority ${notification.priority.toLowerCase()}`}>{notification.priority}</span>
                  <strong>{notification.module}</strong>
                  <p>{notification.message}</p>
                  <small>{notification.time}</small>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="dashboard-grid">
          <article className="panel">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">Analytics</span>
                <h2>Department strength & attendance</h2>
              </div>
              <UserRoundCheck />
            </div>
            <ResponsiveContainer width="100%" height={310}>
              <BarChart data={departmentChart}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="department" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="employees" fill="#2563eb" radius={[8, 8, 0, 0]} />
                <Bar dataKey="attendance" fill="#22c55e" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </article>

          <article className="panel">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">Finance</span>
                <h2>Revenue vs payroll</h2>
              </div>
              <HeartPulse />
            </div>
            <ResponsiveContainer width="100%" height={310}>
              <AreaChart data={payrollChart}>
                <defs>
                  <linearGradient id="revenue" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Area dataKey="revenue" stroke="#7c3aed" fill="url(#revenue)" strokeWidth={3} />
                <Area dataKey="payroll" stroke="#16a34a" fill="#dcfce7" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </article>
        </section>

        <section className="dashboard-grid">
          <DataPanel title="Finance & Accounting" rows={financeRows} />
          <DataPanel title="Inventory & Procurement" rows={inventoryRows} />
          <DataPanel title="Sales, CRM & Support" rows={salesRows} />
          <DataPanel title="Projects & Tasks" rows={projectRows} />
        </section>

        <section className="dashboard-grid">
          <EmployeeDirectory
            activeEmployees={activeEmployees}
            departments={departments}
            employees={filteredEmployees}
            payrollTotal={payrollTotal}
            query={query}
            selectedDepartment={selectedDepartment}
            selectedEmployeeId={selectedEmployee.id}
            onQueryChange={setQuery}
            onDepartmentChange={setSelectedDepartment}
            onSelectEmployee={setSelectedEmployeeId}
          />
          <EmployeeBio employee={selectedEmployee} attendanceState={attendanceState} leaveState={leaveState} payrollState={payrollState} />
        </section>
      </main>
    </div>
  )
}

function ModuleOperations({
  activeModule,
  selectedEmployee,
  payrollState,
  attendanceState,
  leaveState,
  financeState,
  inventoryState,
  salesState,
  projectState,
  complianceState,
  onProcessPayroll,
  onApproveLeave,
  onMarkAttendance,
  onApproveFinance,
  onReorderStock,
  onAdvanceDeal,
  onUpdateProject,
  onResolveCompliance,
}: {
  activeModule: ModuleName
  selectedEmployee: Employee
  payrollState: PayrollRecord[]
  attendanceState: AttendanceRecord[]
  leaveState: LeaveRecord[]
  financeState: FinanceTransaction[]
  inventoryState: InventoryItem[]
  salesState: SalesDeal[]
  projectState: ProjectRecord[]
  complianceState: ComplianceItem[]
  onProcessPayroll: () => void
  onApproveLeave: () => void
  onMarkAttendance: () => void
  onApproveFinance: () => void
  onReorderStock: () => void
  onAdvanceDeal: () => void
  onUpdateProject: () => void
  onResolveCompliance: () => void
}) {
  if (activeModule === 'Payroll') {
    return (
      <OperationalTable
        actionLabel="Process next payroll"
        headers={['Payroll ID', 'Employee', 'Gross', 'Deductions', 'Bonus', 'Net', 'Status']}
        rows={payrollState.slice(0, 10).map((record) => [
          record.id,
          record.employeeId,
          formatMoney(record.grossSalary),
          formatMoney(record.deductions),
          formatMoney(record.bonus),
          formatMoney(record.netSalary),
          record.status,
        ])}
        summary={`${payrollState.filter((record) => record.status === 'Processed').length} processed / ${payrollState.length} payroll records`}
        onAction={onProcessPayroll}
      />
    )
  }

  if (activeModule === 'Attendance') {
    return (
      <OperationalTable
        actionLabel={`Mark ${selectedEmployee.name} present`}
        headers={['Employee', 'Date', 'Shift', 'Check in', 'Check out', 'Hours', 'Status']}
        rows={attendanceState.slice(0, 10).map((record) => [
          record.employeeId,
          record.date,
          record.shift,
          record.checkIn,
          record.checkOut,
          record.hours.toFixed(1),
          record.status,
        ])}
        summary={`${selectedEmployee.name}: ${selectedEmployee.shift}, ${selectedEmployee.workHours} monthly hours`}
        onAction={onMarkAttendance}
      />
    )
  }

  if (activeModule === 'Finance') {
    return (
      <OperationalTable
        actionLabel="Approve next finance item"
        headers={['Txn ID', 'Type', 'Party', 'Amount', 'Status']}
        rows={financeState.map((transaction) => [
          transaction.id,
          transaction.type,
          transaction.party,
          formatMoney(transaction.amount),
          transaction.status,
        ])}
        summary={`${formatMoney(financeState.reduce((total, transaction) => total + transaction.amount, 0))} total tracked ledger value`}
        onAction={onApproveFinance}
      />
    )
  }

  if (activeModule === 'Inventory') {
    return (
      <OperationalTable
        actionLabel="Reorder lowest stock"
        headers={['SKU', 'Item', 'Warehouse', 'Stock', 'Reorder level', 'Status']}
        rows={inventoryState.map((item) => [item.sku, item.name, item.warehouse, String(item.stock), String(item.reorderLevel), item.status])}
        summary={`${inventoryState.filter((item) => item.status === 'Low Stock').length} low-stock SKUs need action`}
        onAction={onReorderStock}
      />
    )
  }

  if (activeModule === 'Sales CRM') {
    return (
      <OperationalTable
        actionLabel="Advance next deal"
        headers={['Deal ID', 'Customer', 'Owner', 'Value', 'Stage', 'Probability']}
        rows={salesState.map((deal) => [
          deal.id,
          deal.customer,
          deal.owner,
          formatMoney(deal.value),
          deal.stage,
          `${deal.probability}%`,
        ])}
        summary={`${formatMoney(salesState.reduce((total, deal) => total + deal.value, 0))} active pipeline value`}
        onAction={onAdvanceDeal}
      />
    )
  }

  if (activeModule === 'Projects') {
    return (
      <OperationalTable
        actionLabel="Update next project"
        headers={['Project ID', 'Name', 'Owner', 'Progress', 'Due date', 'Status']}
        rows={projectState.map((project) => [
          project.id,
          project.name,
          project.owner,
          `${project.progress}%`,
          project.dueDate,
          project.status,
        ])}
        summary={`${Math.round(projectState.reduce((total, project) => total + project.progress, 0) / projectState.length)}% average progress`}
        onAction={onUpdateProject}
      />
    )
  }

  if (activeModule === 'Compliance') {
    return (
      <OperationalTable
        actionLabel="Resolve next compliance item"
        headers={['Item ID', 'Area', 'Owner', 'Risk', 'Status']}
        rows={complianceState.map((item) => [item.id, item.area, item.owner, item.risk, item.status])}
        summary={`${complianceState.filter((item) => item.status !== 'Resolved').length} unresolved compliance risks`}
        onAction={onResolveCompliance}
      />
    )
  }

  return (
    <OperationalTable
      actionLabel="Approve next leave request"
      headers={['Leave ID', 'Employee', 'Type', 'From', 'To', 'Days', 'Status']}
      rows={leaveState.slice(0, 10).map((record) => [
        record.id,
        record.employeeId,
        record.type,
        record.from,
        record.to,
        String(record.days),
        record.status,
      ])}
      summary={`${leaveState.filter((record) => record.status === 'Pending').length} pending leave requests`}
      onAction={onApproveLeave}
    />
  )
}

function OperationalTable({
  actionLabel,
  headers,
  rows,
  summary,
  onAction,
}: {
  actionLabel: string
  headers: string[]
  rows: string[][]
  summary: string
  onAction: () => void
}) {
  return (
    <div className="operation-block">
      <div className="operation-toolbar">
        <strong>{summary}</strong>
        <button onClick={onAction}>{actionLabel}</button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.join('-')}>
                {row.map((cell) => (
                  <td key={cell}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function EmployeeDirectory({
  activeEmployees,
  departments,
  employees,
  payrollTotal,
  query,
  selectedDepartment,
  selectedEmployeeId,
  onQueryChange,
  onDepartmentChange,
  onSelectEmployee,
}: {
  activeEmployees: number
  departments: string[]
  employees: Employee[]
  payrollTotal: number
  query: string
  selectedDepartment: string
  selectedEmployeeId: string
  onQueryChange: (value: string) => void
  onDepartmentChange: (value: string) => void
  onSelectEmployee: (value: string) => void
}) {
  return (
    <section className="panel employee-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Seeded master data</span>
          <h2>Employee directory</h2>
          <p>
            {activeEmployees} active employees · {formatMoney(payrollTotal)} annualized salary base · 1,000 records loaded.
          </p>
        </div>
        <div className="filters">
          <label>
            <Search size={16} />
            <input
              placeholder="Search employees, IDs, locations..."
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
            />
          </label>
          <select value={selectedDepartment} onChange={(event) => onDepartmentChange(event.target.value)}>
            {departments.map((department) => (
              <option value={department} key={department}>
                {department}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Role</th>
              <th>Status</th>
              <th>Hours</th>
              <th>Salary</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <EmployeeRow
                employee={employee}
                isSelected={selectedEmployeeId === employee.id}
                key={employee.id}
                onSelectEmployee={onSelectEmployee}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function EmployeeRow({
  employee,
  isSelected,
  onSelectEmployee,
}: {
  employee: Employee
  isSelected: boolean
  onSelectEmployee: (value: string) => void
}) {
  return (
    <tr className={isSelected ? 'selected-row' : undefined}>
      <td>
        <button className="link-button" onClick={() => onSelectEmployee(employee.id)}>
          {employee.name}
        </button>
        <span>
          {employee.id} · {employee.email}
        </span>
      </td>
      <td>{employee.department}</td>
      <td>
        <strong>{employee.designation}</strong>
        <span>
          {employee.location} · Manager: {employee.manager}
        </span>
      </td>
      <td>
        <span className={`status ${employee.status.toLowerCase().replace(' ', '-')}`}>{employee.status}</span>
      </td>
      <td>{employee.workHours}h</td>
      <td>{formatMoney(employee.salary)}</td>
    </tr>
  )
}

function EmployeeBio({
  employee,
  attendanceState,
  leaveState,
  payrollState,
}: {
  employee: Employee
  attendanceState: AttendanceRecord[]
  leaveState: LeaveRecord[]
  payrollState: PayrollRecord[]
}) {
  const attendance = attendanceState.find((record) => record.employeeId === employee.id)
  const payroll = payrollState.find((record) => record.employeeId === employee.id)
  const leaves = leaveState.filter((record) => record.employeeId === employee.id)

  return (
    <section className="panel bio-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Employee biodata</span>
          <h2>{employee.name}</h2>
          <p>{employee.designation} · {employee.department}</p>
        </div>
        <span className={`status ${employee.status.toLowerCase().replace(' ', '-')}`}>{employee.status}</span>
      </div>
      <div className="bio-grid">
        <Info label="Employee ID" value={employee.id} />
        <Info label="Phone" value={employee.phone} />
        <Info label="DOB" value={employee.dateOfBirth} />
        <Info label="Blood Group" value={employee.bloodGroup} />
        <Info label="Address" value={employee.address} />
        <Info label="Emergency" value={employee.emergencyContact} />
        <Info label="Shift" value={employee.shift} />
        <Info label="Monthly Hours" value={`${employee.workHours}h`} />
        <Info label="Leave Balance" value={`${employee.leaveBalance} days`} />
        <Info label="Used Leaves" value={`${employee.usedLeaves} days`} />
        <Info label="Gross Salary" value={formatMoney(employee.salary)} />
        <Info label="Payroll Status" value={payroll?.status ?? 'Not in current batch'} />
        <Info label="Last Check-in" value={attendance?.checkIn ?? employee.lastCheckIn} />
        <Info label="Last Check-out" value={attendance?.checkOut ?? employee.lastCheckOut} />
        <Info label="Leave Requests" value={`${leaves.length} tracked`} />
      </div>
    </section>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="info-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function DataPanel({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <article className="panel compact">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Snapshot</span>
          <h2>{title}</h2>
        </div>
      </div>
      <div className="data-list">
        {rows.map(([label, value, helper]) => (
          <div key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
            <small>{helper}</small>
          </div>
        ))}
      </div>
    </article>
  )
}

export default App
