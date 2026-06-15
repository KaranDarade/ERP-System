import type {
  AttendanceRecord,
  ComplianceItem,
  Department,
  Employee,
  FinanceTransaction,
  InventoryItem,
  LeaveRecord,
  ModuleMetric,
  NotificationItem,
  PayrollRecord,
  ProjectRecord,
  SalesDeal,
} from './types'

const departments: Department[] = [
  'Executive',
  'Human Resources',
  'Finance',
  'Engineering',
  'Sales',
  'Marketing',
  'Operations',
  'Procurement',
  'Support',
  'Logistics',
]

const firstNames = [
  'Aarav',
  'Vivaan',
  'Aditya',
  'Vihaan',
  'Arjun',
  'Sai',
  'Reyansh',
  'Ayaan',
  'Krishna',
  'Ishaan',
  'Anaya',
  'Diya',
  'Myra',
  'Aadhya',
  'Saanvi',
  'Kiara',
  'Ira',
  'Meera',
  'Tara',
  'Riya',
]

const lastNames = [
  'Sharma',
  'Verma',
  'Iyer',
  'Nair',
  'Patel',
  'Rao',
  'Mehta',
  'Kapoor',
  'Das',
  'Bose',
  'Khan',
  'Singh',
  'Reddy',
  'Gupta',
  'Chopra',
  'Menon',
  'Joshi',
  'Malhotra',
  'Pillai',
  'Mishra',
]

const designations: Record<Department, string[]> = {
  Executive: ['CEO', 'COO', 'CFO', 'Strategy Director'],
  'Human Resources': ['HR Manager', 'Recruiter', 'People Ops Lead', 'HR Analyst'],
  Finance: ['Accountant', 'Finance Controller', 'Payroll Specialist', 'Auditor'],
  Engineering: ['Software Engineer', 'QA Engineer', 'DevOps Engineer', 'Product Engineer'],
  Sales: ['Sales Executive', 'Account Manager', 'Regional Sales Lead', 'Sales Analyst'],
  Marketing: ['Growth Manager', 'Content Strategist', 'Brand Designer', 'SEO Specialist'],
  Operations: ['Operations Lead', 'Process Analyst', 'Shift Supervisor', 'Facilities Manager'],
  Procurement: ['Purchase Manager', 'Vendor Analyst', 'Sourcing Lead', 'Contract Specialist'],
  Support: ['Support Engineer', 'Customer Success Manager', 'Helpdesk Analyst', 'Escalation Lead'],
  Logistics: ['Warehouse Lead', 'Fleet Coordinator', 'Dispatch Planner', 'Inventory Controller'],
}

const locations = ['Bengaluru', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad']
const statuses = ['Active', 'On Leave', 'Remote', 'Probation'] as const
const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'O+', 'O-']
const shifts = ['Morning 06:00-14:00', 'General 09:30-18:30', 'Evening 14:00-22:00', 'Night 22:00-06:00']

const currency = new Intl.NumberFormat('en-IN', {
  currency: 'INR',
  maximumFractionDigits: 0,
  style: 'currency',
})

export const formatMoney = (value: number) => currency.format(value)

export const employees: Employee[] = Array.from({ length: 1000 }, (_, index) => {
  const employeeNumber = index + 1
  const department = departments[index % departments.length]
  const firstName = firstNames[index % firstNames.length]
  const lastName = lastNames[(index * 7) % lastNames.length]
  const designation = designations[department][index % designations[department].length]
  const year = 2016 + (index % 10)
  const month = String((index % 12) + 1).padStart(2, '0')
  const day = String((index % 27) + 1).padStart(2, '0')

  return {
    id: `EMP-${String(employeeNumber).padStart(4, '0')}`,
    name: `${firstName} ${lastName}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${employeeNumber}@aurora-erp.local`,
    phone: `+91 9${String(100000000 + ((index * 7919) % 899999999)).padStart(9, '0')}`,
    address: `${24 + (index % 180)}, Sector ${1 + (index % 18)}, ${locations[index % locations.length]}`,
    dateOfBirth: `${1983 + (index % 20)}-${month}-${day}`,
    bloodGroup: bloodGroups[index % bloodGroups.length],
    emergencyContact: `+91 8${String(100000000 + ((index * 3571) % 899999999)).padStart(9, '0')}`,
    department,
    designation,
    location: locations[index % locations.length],
    manager: `${firstNames[(index + 5) % firstNames.length]} ${lastNames[(index + 3) % lastNames.length]}`,
    status: statuses[index % statuses.length],
    salary: 420000 + ((index * 17329) % 1850000),
    joinDate: `${year}-${month}-${day}`,
    attendance: 82 + (index % 18),
    performance: 70 + ((index * 3) % 30),
    shift: shifts[index % shifts.length],
    workHours: 148 + (index % 38),
    leaveBalance: 6 + (index % 18),
    usedLeaves: index % 9,
    lastCheckIn: `${String(8 + (index % 3)).padStart(2, '0')}:${String((index * 7) % 60).padStart(2, '0')}`,
    lastCheckOut: `${String(17 + (index % 4)).padStart(2, '0')}:${String((index * 11) % 60).padStart(2, '0')}`,
  }
})

export const moduleMetrics: ModuleMetric[] = [
  { label: 'Employees', value: '1,000', delta: '+42 this quarter', tone: 'blue' },
  { label: 'Monthly Payroll', value: formatMoney(84200000), delta: '98.4% processed', tone: 'green' },
  { label: 'Open Sales Pipeline', value: formatMoney(126500000), delta: '+18.2% forecast', tone: 'purple' },
  { label: 'Inventory Health', value: '94%', delta: '17 low-stock alerts', tone: 'amber' },
  { label: 'Pending Approvals', value: '128', delta: 'Across HR, finance, PO', tone: 'rose' },
]

export const financeRows = [
  ['Revenue', formatMoney(384200000), '+12.6%'],
  ['Expenses', formatMoney(214800000), '-3.1%'],
  ['Receivables', formatMoney(46800000), '21 days avg'],
  ['Vendor Payables', formatMoney(29300000), '64 invoices'],
]

export const inventoryRows = [
  ['Raw Materials', '18,420 units', '96% available'],
  ['Finished Goods', '8,975 units', '91% available'],
  ['Warehouses', '12 active', '4 cities'],
  ['Purchase Orders', '73 open', '₹8.7Cr committed'],
]

export const salesRows = [
  ['Enterprise Leads', '318', '+28 new'],
  ['Won Deals', '72', '₹15.4Cr'],
  ['Renewals Due', '44', 'Next 30 days'],
  ['Support Tickets', '256', '91% SLA'],
]

export const projectRows = [
  ['ERP Mobile App', '72%', 'Engineering'],
  ['ISO Audit Prep', '58%', 'Operations'],
  ['Hiring Sprint', '81%', 'HR'],
  ['Warehouse Upgrade', '46%', 'Logistics'],
]

export const initialNotifications: NotificationItem[] = [
  { id: 1, message: 'Payroll batch for June is ready for finance approval.', module: 'Payroll', priority: 'High', time: 'Now' },
  { id: 2, message: '17 SKUs crossed reorder threshold in Bengaluru warehouse.', module: 'Inventory', priority: 'Critical', time: '2m ago' },
  { id: 3, message: 'Engineering attendance dipped below target for night shift.', module: 'Attendance', priority: 'Medium', time: '7m ago' },
  { id: 4, message: 'New enterprise quote awaiting legal review.', module: 'Sales', priority: 'High', time: '11m ago' },
]

export const departmentChart = departments.map((department) => {
  const group = employees.filter((employee) => employee.department === department)

  return {
    department: department.replace('Human Resources', 'HR'),
    employees: group.length,
    attendance: Math.round(group.reduce((total, employee) => total + employee.attendance, 0) / group.length),
  }
})

export const payrollChart = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, index) => ({
  month,
  payroll: 68 + index * 2.7 + (index % 2) * 4,
  revenue: 240 + index * 18 + (index % 3) * 12,
}))

export const payrollRecords: PayrollRecord[] = employees.slice(0, 60).map((employee, index) => {
  const bonus = index % 5 === 0 ? 28000 + index * 150 : 0
  const deductions = Math.round(employee.salary * 0.08)

  return {
    id: `PAY-${String(index + 1).padStart(4, '0')}`,
    employeeId: employee.id,
    grossSalary: employee.salary,
    deductions,
    bonus,
    netSalary: employee.salary - deductions + bonus,
    status: index % 7 === 0 ? 'On Hold' : index % 3 === 0 ? 'Processed' : 'Pending',
  }
})

export const attendanceRecords: AttendanceRecord[] = employees.slice(0, 80).map((employee, index) => ({
  employeeId: employee.id,
  date: '2026-06-16',
  shift: employee.shift,
  checkIn: employee.lastCheckIn,
  checkOut: employee.lastCheckOut,
  hours: employee.workHours / 22,
  status: employee.status === 'On Leave' ? 'Leave' : index % 6 === 0 ? 'Late' : employee.status === 'Remote' ? 'Remote' : 'Present',
}))

export const leaveRecords: LeaveRecord[] = employees.slice(0, 45).map((employee, index) => ({
  id: `LV-${String(index + 1).padStart(4, '0')}`,
  employeeId: employee.id,
  type: ['Casual', 'Sick', 'Earned', 'Unpaid'][index % 4] as LeaveRecord['type'],
  from: `2026-06-${String(10 + (index % 15)).padStart(2, '0')}`,
  to: `2026-06-${String(11 + (index % 15)).padStart(2, '0')}`,
  days: 1 + (index % 4),
  status: index % 4 === 0 ? 'Pending' : index % 5 === 0 ? 'Rejected' : 'Approved',
}))

export const financeTransactions: FinanceTransaction[] = [
  { id: 'FIN-001', type: 'Revenue', party: 'Mahadev Industries', amount: 18400000, status: 'Approved' },
  { id: 'FIN-002', type: 'Expense', party: 'Cloud Infrastructure', amount: 4200000, status: 'Pending' },
  { id: 'FIN-003', type: 'Receivable', party: 'Northstar Retail', amount: 7600000, status: 'Pending' },
  { id: 'FIN-004', type: 'Payable', party: 'Prime Logistics', amount: 2800000, status: 'Paid' },
  { id: 'FIN-005', type: 'Expense', party: 'Office Expansion', amount: 6400000, status: 'Pending' },
]

export const inventoryItems: InventoryItem[] = [
  { sku: 'SKU-RM-104', name: 'Raw Material Alpha', warehouse: 'Bengaluru', stock: 820, reorderLevel: 1000, status: 'Low Stock' },
  { sku: 'SKU-FG-221', name: 'Finished Goods Pro', warehouse: 'Mumbai', stock: 3420, reorderLevel: 900, status: 'Healthy' },
  { sku: 'SKU-PK-018', name: 'Packaging Kit', warehouse: 'Hyderabad', stock: 410, reorderLevel: 700, status: 'Low Stock' },
  { sku: 'SKU-SP-778', name: 'Spare Assembly', warehouse: 'Chennai', stock: 1180, reorderLevel: 650, status: 'Healthy' },
]

export const salesDeals: SalesDeal[] = [
  { id: 'CRM-001', customer: 'Mahadev Industries', owner: 'Anaya Sharma', value: 22400000, stage: 'Proposal', probability: 62 },
  { id: 'CRM-002', customer: 'Northstar Retail', owner: 'Vivaan Singh', value: 15600000, stage: 'Negotiation', probability: 74 },
  { id: 'CRM-003', customer: 'BluePeak Systems', owner: 'Kiara Mehta', value: 8800000, stage: 'Qualified', probability: 48 },
  { id: 'CRM-004', customer: 'Aster Healthcare', owner: 'Ishaan Rao', value: 31200000, stage: 'Lead', probability: 28 },
]

export const projectRecords: ProjectRecord[] = [
  { id: 'PRJ-001', name: 'ERP Mobile App', owner: 'Engineering', progress: 72, dueDate: '2026-07-18', status: 'On Track' },
  { id: 'PRJ-002', name: 'ISO Audit Prep', owner: 'Operations', progress: 58, dueDate: '2026-07-02', status: 'At Risk' },
  { id: 'PRJ-003', name: 'Hiring Sprint', owner: 'HR', progress: 81, dueDate: '2026-06-28', status: 'On Track' },
  { id: 'PRJ-004', name: 'Warehouse Upgrade', owner: 'Logistics', progress: 46, dueDate: '2026-08-10', status: 'Delayed' },
]

export const complianceItems: ComplianceItem[] = [
  { id: 'CMP-001', area: 'Payroll tax filing', owner: 'Finance', risk: 'High', status: 'In Review' },
  { id: 'CMP-002', area: 'Vendor KYC renewal', owner: 'Procurement', risk: 'Medium', status: 'Open' },
  { id: 'CMP-003', area: 'Access control audit', owner: 'IT Security', risk: 'Critical', status: 'Open' },
  { id: 'CMP-004', area: 'Employee document verification', owner: 'HR', risk: 'Low', status: 'Resolved' },
]
