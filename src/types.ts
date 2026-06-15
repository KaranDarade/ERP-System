export type Department =
  | 'Executive'
  | 'Human Resources'
  | 'Finance'
  | 'Engineering'
  | 'Sales'
  | 'Marketing'
  | 'Operations'
  | 'Procurement'
  | 'Support'
  | 'Logistics'

export type EmployeeStatus = 'Active' | 'On Leave' | 'Remote' | 'Probation'
export type Priority = 'Low' | 'Medium' | 'High' | 'Critical'
export type ModuleName =
  | 'HRMS'
  | 'Payroll'
  | 'Attendance'
  | 'Finance'
  | 'Inventory'
  | 'Sales CRM'
  | 'Projects'
  | 'Compliance'

export interface Employee {
  id: string
  name: string
  email: string
  phone: string
  address: string
  dateOfBirth: string
  bloodGroup: string
  emergencyContact: string
  department: Department
  designation: string
  location: string
  manager: string
  status: EmployeeStatus
  salary: number
  joinDate: string
  attendance: number
  performance: number
  shift: string
  workHours: number
  leaveBalance: number
  usedLeaves: number
  lastCheckIn: string
  lastCheckOut: string
}

export interface ModuleMetric {
  label: string
  value: string
  delta: string
  tone: 'blue' | 'green' | 'amber' | 'purple' | 'rose'
}

export interface NotificationItem {
  id: number
  message: string
  module: string
  priority: Priority
  time: string
}

export interface PayrollRecord {
  id: string
  employeeId: string
  grossSalary: number
  deductions: number
  bonus: number
  netSalary: number
  status: 'Pending' | 'Processed' | 'On Hold'
}

export interface AttendanceRecord {
  employeeId: string
  date: string
  shift: string
  checkIn: string
  checkOut: string
  hours: number
  status: 'Present' | 'Late' | 'Remote' | 'Leave'
}

export interface LeaveRecord {
  id: string
  employeeId: string
  type: 'Casual' | 'Sick' | 'Earned' | 'Unpaid'
  from: string
  to: string
  days: number
  status: 'Pending' | 'Approved' | 'Rejected'
}

export interface FinanceTransaction {
  id: string
  type: 'Revenue' | 'Expense' | 'Receivable' | 'Payable'
  party: string
  amount: number
  status: 'Pending' | 'Approved' | 'Paid'
}

export interface InventoryItem {
  sku: string
  name: string
  warehouse: string
  stock: number
  reorderLevel: number
  status: 'Healthy' | 'Low Stock' | 'Reorder Placed'
}

export interface SalesDeal {
  id: string
  customer: string
  owner: string
  value: number
  stage: 'Lead' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Won'
  probability: number
}

export interface ProjectRecord {
  id: string
  name: string
  owner: string
  progress: number
  dueDate: string
  status: 'On Track' | 'At Risk' | 'Delayed' | 'Complete'
}

export interface ComplianceItem {
  id: string
  area: string
  owner: string
  risk: Priority
  status: 'Open' | 'In Review' | 'Resolved'
}
