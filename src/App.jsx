import React, { useState, useEffect, useRef } from 'react';
import {
    LayoutDashboard,
    FileText,
    Users,
    Package,
    Settings,
    Plus,
    Search,
    Bell,
    Menu,
    X,
    Save,
    Download,
    Trash2,
    MoreVertical,
    ChevronRight,
    ChevronDown,
    TrendingUp,
    AlertCircle,
    CheckCircle,
    CreditCard,
    Sparkles,
    ClipboardList,
    PieChart,
    ShoppingBag,
    Clock,
    Share2,
    Smartphone,
    QrCode,
    RefreshCw,
    Zap,
    Palette,
    Globe,
    Shield,
    MessageSquare,
    Send,
    Paperclip,
    Play,
    Pause,
    DollarSign,
    Calendar,
    Layers,
    GitBranch,
    Landmark,
    FileCheck,
    Repeat,
    History,
    Activity,
    Wifi,
    WifiOff,
    LayoutTemplate,
    CloudLightning,
    Link,
    Mail,
    Truck,
    Database,
    BarChart4,
    MapPin,
    Box,
    Tag,
    UserCheck,
    AlertTriangle,
    Info,
    Bot,
    Cpu,
    ArrowRight,
    ThumbsUp,
    ThumbsDown,
    FileMinus,
    Receipt,
    List,
    Briefcase,
    Link2,
    CheckSquare,
    Columns,
    ListChecks
} from 'lucide-react';

// --- Mock Data & Constants ---

const INITIAL_CUSTOMERS = [
    { id: 1, name: 'Acme Corp', email: 'billing@acme.com', phone: '+1 555-0101', status: 'Active', creditScore: 98, currency: 'USD', paymentProb: 99, behavior: 'Pays Early', segment: 'Enterprise', creditLimit: 50000, creditUsed: 12500, ltv: 125000, activityLog: [{ date: '2023-11-01', type: 'Invoice', desc: 'Invoice #INV-2023-001 Sent ($1,529.99)' }] },
    { id: 2, name: 'Globex Inc', email: 'accounts@globex.com', phone: '+1 555-0102', status: 'Active', creditScore: 85, currency: 'EUR', paymentProb: 82, behavior: 'On Time', segment: 'SME', creditLimit: 10000, creditUsed: 8200, ltv: 45000, activityLog: [{ date: '2023-11-05', type: 'System', desc: 'Automated Reminder Sent' }] },
    { id: 3, name: 'Soylent Corp', email: 'contact@soylent.com', phone: '+1 555-0103', status: 'Overdue', creditScore: 45, currency: 'USD', paymentProb: 35, behavior: 'Frequent Delays', segment: 'At Risk', creditLimit: 5000, creditUsed: 4900, ltv: 12000, activityLog: [{ date: '2023-11-01', type: 'Alert', desc: 'Credit Limit Breached' }] },
];

const INITIAL_PRODUCTS = [
    { id: 1, name: 'Web Development Service', sku: 'SRV-001', price: 1500.00, stock: 'N/A', category: 'Service', hsn: '9983', variants: [], locations: [] },
    { id: 2, name: 'Hosting - Basic Plan', sku: 'HST-BAS', price: 29.99, stock: 'N/A', category: 'Subscription', hsn: '9984', variants: [{ name: 'Monthly', price: 29.99 }, { name: 'Yearly', price: 300.00 }], locations: [] },
    { id: 4, name: 'SSL Certificate', sku: 'SEC-SSL', price: 75.00, stock: 45, category: 'Product', hsn: '8523', variants: [{ name: '1 Year', price: 75.00 }, { name: '3 Years', price: 200.00 }], locations: [{ name: 'Main Warehouse', stock: 40 }], reorderPoint: 10 },
];

const INITIAL_INVOICES = [
    { id: 'INV-2023-001', customerId: 1, customerName: 'Acme Corp', date: '2023-10-15', total: 1529.99, currency: 'USD', status: 'Paid', aiPrediction: 'Low Risk', isEInvoice: true },
    { id: 'INV-2023-002', customerId: 2, customerName: 'Globex Inc', date: '2023-10-28', total: 4200.00, currency: 'EUR', status: 'Pending', aiPrediction: 'Medium Risk', isEInvoice: false },
    { id: 'INV-2023-003', customerId: 3, customerName: 'Soylent Corp', date: '2023-11-01', total: 850.00, currency: 'USD', status: 'Overdue', aiPrediction: 'High Risk', isEInvoice: true },
];

const INITIAL_SUBSCRIPTIONS = [
    { id: 'SUB-101', customerName: 'Acme Corp', plan: 'Enterprise Maintenance', amount: 2500, frequency: 'Monthly', nextBill: '2023-12-01', status: 'Active', mrr: 2500 },
    { id: 'SUB-102', customerName: 'Globex Inc', plan: 'Hosting Pro', amount: 150, frequency: 'Yearly', nextBill: '2024-01-15', status: 'Paused', mrr: 12.5 },
];

const INITIAL_ESTIMATES = [
    { id: 5001, customerName: 'Globex Inc', date: '2023-11-05', total: 3200.00, status: 'Sent', expiry: '2023-11-20' },
    { id: 5002, customerName: 'Stark Ind', date: '2023-11-06', total: 12500.00, status: 'Draft', expiry: '2023-11-30' },
];

const INITIAL_VENDORS = [
    { id: 1, name: 'AWS Cloud Services', type: 'Infrastructure', balance: 450.00, status: 'Active' },
    { id: 2, name: 'Office Depot', type: 'Supplies', balance: 0.00, status: 'Active' },
    { id: 3, name: 'TechStaffing Agency', type: 'Services', balance: 1200.00, status: 'Pending' },
];

const INITIAL_EXPENSE_CATEGORIES = [
    { id: 1, name: 'Infrastructure', budget: 5000, spent: 2100 },
    { id: 2, name: 'Office Supplies', budget: 1000, spent: 350 },
    { id: 3, name: 'Meals & Entertainment', budget: 800, spent: 450 },
    { id: 4, name: 'Travel', budget: 3000, spent: 1200 },
    { id: 5, name: 'Salaries', budget: 50000, spent: 48000 },
    { id: 6, name: 'Marketing', budget: 10000, spent: 6500 },
];

const INITIAL_CREDIT_NOTES = [
    { id: 'CN-001', invoiceRef: 'INV-2023-002', customerName: 'Globex Inc', date: '2023-11-02', amount: 200.00, reason: 'Service Interruption', status: 'Applied' },
    { id: 'CN-002', invoiceRef: 'INV-2023-005', customerName: 'Initech', date: '2023-11-10', amount: 50.00, reason: 'Late Delivery Discount', status: 'Open' },
];

const INITIAL_PAYMENT_LINKS = [
    { id: 'PL-101', customerName: 'Soylent Corp', amount: 850.00, created: '2023-11-01', status: 'Unpaid', views: 5 },
    { id: 'PL-102', customerName: 'Stark Ind', amount: 12500.00, created: '2023-11-06', status: 'Paid', views: 12 },
];

const INITIAL_PROJECTS = [
    { id: 1, name: 'Website Redesign', customerName: 'Acme Corp', budget: 5000, spent: 1250, status: 'In Progress', progress: 25 },
    { id: 2, name: 'Mobile App Dev', customerName: 'Globex Inc', budget: 15000, spent: 14200, status: 'At Risk', progress: 95 },
];

const INITIAL_TIMESHEETS = [
    { id: 1, user: 'John Doe', project: 'Website Redesign', task: 'Frontend', date: '2023-11-14', hours: 4.5, status: 'Approved' },
    { id: 2, user: 'Jane Smith', project: 'Mobile App Dev', task: 'API Integration', date: '2023-11-14', hours: 6.0, status: 'Pending' },
];

const INITIAL_NOTIFICATIONS = [
    { id: 1, title: 'Welcome', message: 'Welcome to Zenelait Billing System.', time: 'Just now', read: false },
    { id: 2, title: 'System Update', message: 'Tax rules updated automatically.', time: '2 hours ago', read: true }
];

// --- Sidebar Data Structure ---

const SIDEBAR_STRUCTURE = [
    { label: 'Home', id: 'dashboard', icon: LayoutDashboard },
    { label: 'Customers', id: 'customers', icon: Users },
    {
        label: 'Product Catalog',
        icon: Package,
        children: [
            { label: 'Items', id: 'products' },
            { label: 'Subscription Items', id: 'subscription_items' }
        ]
    },
    {
        label: 'Sales',
        icon: FileText,
        children: [
            { label: 'Estimates / Quotes', id: 'estimates' },
            { label: 'Invoices', id: 'invoices' },
            { label: 'Recurring Invoices', id: 'recurring_invoices' },
            { label: 'Credit Notes', id: 'credit_notes' }
        ]
    },
    {
        label: 'Payments',
        icon: CreditCard,
        children: [
            { label: 'Payment Links', id: 'payment_links' },
            { label: 'Payment Received', id: 'payments_received' },
            { label: 'Bank Reconciliation', id: 'bank_reconciliation' }
        ]
    },
    {
        label: 'Expenses',
        icon: ShoppingBag,
        children: [
            { label: 'Record Expense', id: 'expenses' },
            { label: 'Recurring Expense', id: 'recurring_expenses' },
            { label: 'Expense Categories', id: 'expense_categories' }
        ]
    },
    {
        label: 'Time Tracking',
        icon: Clock,
        children: [
            { label: 'Projects', id: 'projects' },
            { label: 'Timesheets', id: 'time_tracking' },
            { label: 'Billable Hours', id: 'billable_hours' }
        ]
    },
    {
        label: 'Events',
        icon: Calendar,
        children: [
            { label: 'Billing Events', id: 'billing_events' },
            { label: 'Reminders & Alerts', id: 'reminders' }
        ]
    },
    {
        label: 'Reports',
        icon: PieChart,
        children: [
            { label: 'Sales Reports', id: 'reports_sales' },
            { label: 'Payment & Aging Reports', id: 'reports_aging' },
            { label: 'Tax Reports', id: 'reports_tax' },
            { label: 'AI Insights & Forecasting', id: 'reports_ai' }
        ]
    }
];

// --- Helper Components ---

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 animate-fadeIn backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 overflow-hidden transform transition-all scale-100">
                <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-slate-50">
                    <h3 className="text-lg font-bold text-slate-800">{title}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <X size={20} />
                    </button>
                </div>
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );
};

const SidebarItem = ({ item, activeTab, onSelect, collapsed, expandedMenus, toggleMenu }) => {
    const Icon = item.icon;
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedMenus.includes(item.label);
    const isActive = activeTab === item.id || (hasChildren && item.children.some(child => child.id === activeTab));

    return (
        <div className="mb-1">
            <button
                onClick={() => hasChildren ? toggleMenu(item.label) : onSelect(item.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${isActive && !hasChildren
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                    }`}
            >
                <div className="flex items-center">
                    <Icon size={20} />
                    {!collapsed && <span className="ml-3 font-medium text-sm">{item.label}</span>}
                </div>
                {!collapsed && hasChildren && (
                    isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />
                )}
            </button>

            {!collapsed && hasChildren && isExpanded && (
                <div className="ml-4 pl-4 border-l border-slate-700 mt-1 space-y-1">
                    {item.children.map(child => (
                        <button
                            key={child.id}
                            onClick={() => onSelect(child.id)}
                            className={`w-full text-left py-2 px-2 text-sm rounded transition-colors ${activeTab === child.id ? 'text-blue-400 font-medium' : 'text-slate-500 hover:text-slate-300'
                                }`}
                        >
                            {child.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

const Card = ({ children, className = '' }) => (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-100 p-6 ${className}`}>
        {children}
    </div>
);

const StatCard = ({ title, value, trend, trendUp, icon: Icon, colorClass, subtitle }) => (
    <Card>
        <div className="flex justify-between items-start">
            <div>
                <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
                <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
                {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
            </div>
            <div className={`p-2 rounded-lg ${colorClass}`}>
                <Icon size={20} className="text-white" />
            </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
            <span className={`font-medium ${trendUp ? 'text-emerald-500' : 'text-rose-500'} flex items-center`}>
                {trendUp ? <TrendingUp size={14} className="mr-1" /> : <TrendingUp size={14} className="mr-1 rotate-180" />}
                {trend}
            </span>
            <span className="text-slate-400 ml-2">vs last month</span>
        </div>
    </Card>
);

const Badge = ({ status }) => {
    const styles = {
        Paid: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        Pending: 'bg-amber-100 text-amber-700 border-amber-200',
        Overdue: 'bg-rose-100 text-rose-700 border-rose-200',
        Active: 'bg-blue-100 text-blue-700 border-blue-200',
        Paused: 'bg-slate-200 text-slate-700 border-slate-300',
        Sent: 'bg-blue-50 text-blue-600 border-blue-100',
        Draft: 'bg-slate-100 text-slate-600 border-slate-200',
        Approved: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        Logged: 'bg-slate-100 text-slate-600 border-slate-200',
        Billed: 'bg-violet-100 text-violet-700 border-violet-200',
        Applied: 'bg-gray-100 text-gray-700 border-gray-200',
        Open: 'bg-sky-100 text-sky-700 border-sky-200',
        Unpaid: 'bg-amber-100 text-amber-700 border-amber-200',
        'Low Risk': 'bg-emerald-50 text-emerald-600 border-emerald-100',
        'Medium Risk': 'bg-amber-50 text-amber-600 border-amber-100',
        'High Risk': 'bg-rose-50 text-rose-600 border-rose-100',
        'Critical Risk': 'bg-rose-600 text-white border-rose-600',
        'Past Due': 'bg-orange-100 text-orange-700 border-orange-200',
        'Cancelled': 'bg-slate-200 text-slate-500 border-slate-300',
        'Suspended': 'bg-rose-50 text-rose-600 border-rose-200',
        'In Progress': 'bg-blue-100 text-blue-700 border-blue-200',
        'At Risk': 'bg-rose-100 text-rose-700 border-rose-200'
    };

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status] || 'bg-slate-100 text-slate-700'}`}>
            {status}
        </span>
    );
};

// --- Module Components ---

const DashboardView = ({ stats, recentInvoices }) => (
    <div className="space-y-6 animate-fadeIn">
        <div className="flex justify-between items-end">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Financial Overview</h2>
                <p className="text-slate-500">AI-Powered Insights & Real-time Data</p>
            </div>
            <div className="flex space-x-2">
                <select className="bg-white border border-slate-300 text-slate-700 text-sm rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500 block">
                    <option>All Branches</option>
                    <option>US Head Office</option>
                    <option>EU Division</option>
                    <option>India Ops</option>
                </select>
                <button className="flex items-center space-x-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all text-sm font-medium">
                    <Sparkles size={16} />
                    <span>Refresh AI Insights</span>
                </button>
            </div>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
                title="Total Revenue"
                value="$82,500"
                trend="+18.5%"
                trendUp={true}
                icon={CreditCard}
                colorClass="bg-blue-500"
            />
            <StatCard
                title="MRR (Recurring)"
                value="$12,850"
                subtitle="ARR: $154,200"
                trend="+8.2%"
                trendUp={true}
                icon={RefreshCw}
                colorClass="bg-violet-500"
            />
            <StatCard
                title="Pending Invoices"
                value="18"
                trend="+1.4%"
                trendUp={false}
                icon={FileText}
                colorClass="bg-amber-500"
            />
            <StatCard
                title="Cash Flow Forecast"
                value="$95,200"
                subtitle="Next 30 Days"
                trend="+22.1%"
                trendUp={true}
                icon={Activity}
                colorClass="bg-emerald-500"
            />
        </div>

        {/* AI & Automation Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Column 1: Anomaly Detection & Smart Pricing */}
            <div className="space-y-6">
                <Card className="border-l-4 border-l-rose-500">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-slate-800 flex items-center"><AlertTriangle size={16} className="text-rose-500 mr-2" /> Revenue Leakage</h3>
                        <span className="text-[10px] bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full font-bold">2 Anomalies</span>
                    </div>
                    <div className="space-y-3">
                        <div className="p-3 bg-slate-50 rounded-lg text-xs">
                            <div className="font-medium text-slate-800">Unbilled Hours Detected</div>
                            <div className="text-slate-500">Stark Industries Project: 12.5 hrs pending billing.</div>
                            <button className="mt-2 text-rose-600 font-medium hover:underline">Create Invoice</button>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg text-xs">
                            <div className="font-medium text-slate-800">Subscription Mismatch</div>
                            <div className="text-slate-500">Globex Inc using Pro features on Basic plan.</div>
                            <button className="mt-2 text-rose-600 font-medium hover:underline">Review Account</button>
                        </div>
                    </div>
                </Card>

                <Card className="border-l-4 border-l-blue-500">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-slate-800 flex items-center"><TrendingUp size={16} className="text-blue-500 mr-2" /> Smart Pricing</h3>
                        <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-bold">AI Suggestion</span>
                    </div>
                    <div className="text-xs text-slate-600 mb-3">
                        High demand detected for <strong>Consultation Hours</strong>. Competitor rates up 12%.
                    </div>
                    <div className="flex items-center justify-between bg-slate-50 p-2 rounded">
                        <span className="text-slate-500 strike-through line-through">$120/hr</span>
                        <ArrowRight size={14} className="text-slate-400" />
                        <span className="font-bold text-emerald-600">$135/hr</span>
                        <button className="text-xs bg-blue-600 text-white px-2 py-1 rounded">Apply</button>
                    </div>
                </Card>
            </div>

            {/* Column 2: Live Automation Feed */}
            <Card className="lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-slate-800 flex items-center"><Cpu size={18} className="text-violet-600 mr-2" /> Automation Activity Log</h3>
                    <span className="flex items-center text-xs text-emerald-600"><div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></div> Live</span>
                </div>
                <div className="space-y-0">
                    {[
                        { time: '10:45 AM', action: 'Payment Received', desc: 'Stark Industries paid $45,000 via Wire', icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-100' },
                        { time: '10:42 AM', action: 'Auto-Categorized', desc: 'Expense "Starbucks" tagged as "Meals"', icon: Tag, color: 'text-blue-500', bg: 'bg-blue-100' },
                        { time: '10:30 AM', action: 'Payment Reminder', desc: 'Sent SMS to Initech (Overdue 30+ days)', icon: Send, color: 'text-amber-500', bg: 'bg-amber-100' },
                        { time: '09:15 AM', action: 'Reconciliation', desc: 'Matched Stripe payment $1,529.99 to INV-2023-001', icon: Link, color: 'text-emerald-500', bg: 'bg-emerald-100' },
                        { time: '08:00 AM', action: 'Subscription', desc: 'Renewed Acme Corp Monthly Plan', icon: RefreshCw, color: 'text-violet-500', bg: 'bg-violet-100' },
                    ].map((log, i) => (
                        <div key={i} className="flex items-start space-x-4 p-3 hover:bg-slate-50 rounded-lg transition-colors border-b border-slate-50 last:border-0">
                            <div className={`p-2 rounded-full ${log.bg} ${log.color} mt-1`}>
                                <log.icon size={14} />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between">
                                    <span className="text-sm font-bold text-slate-700">{log.action}</span>
                                    <span className="text-xs text-slate-400 font-mono">{log.time}</span>
                                </div>
                                <p className="text-xs text-slate-500">{log.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    </div>
);

const CreditNotesView = ({ creditNotes }) => (
    <div className="space-y-6 animate-fadeIn">
        <div className="flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Credit Notes</h2>
                <p className="text-sm text-slate-500">Manage refunds and invoice adjustments</p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center space-x-2">
                <Plus size={16} />
                <span>New Credit Note</span>
            </button>
        </div>
        <Card>
            <table className="w-full">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                    <tr>
                        <th className="px-4 py-3 text-left">CN #</th>
                        <th className="px-4 py-3 text-left">Ref Invoice</th>
                        <th className="px-4 py-3 text-left">Customer</th>
                        <th className="px-4 py-3 text-left">Date</th>
                        <th className="px-4 py-3 text-left">Amount</th>
                        <th className="px-4 py-3 text-left">Reason</th>
                        <th className="px-4 py-3 text-left">Status</th>
                        <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {creditNotes.map(cn => (
                        <tr key={cn.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-4 py-3 font-medium text-slate-700">{cn.id}</td>
                            <td className="px-4 py-3 text-blue-600 hover:underline cursor-pointer">{cn.invoiceRef}</td>
                            <td className="px-4 py-3 text-slate-600">{cn.customerName}</td>
                            <td className="px-4 py-3 text-sm text-slate-500">{cn.date}</td>
                            <td className="px-4 py-3 font-bold text-slate-800">${cn.amount.toFixed(2)}</td>
                            <td className="px-4 py-3 text-sm text-slate-600">{cn.reason}</td>
                            <td className="px-4 py-3"><Badge status={cn.status} /></td>
                            <td className="px-4 py-3 text-right text-slate-400 hover:text-blue-600 cursor-pointer">
                                <MoreVertical size={16} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </Card>
    </div>
);

const PaymentLinksView = ({ links }) => (
    <div className="space-y-6 animate-fadeIn">
        <div className="flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Payment Links</h2>
                <p className="text-sm text-slate-500">Create quick links for easy collection</p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center space-x-2">
                <Link2 size={16} />
                <span>Create Link</span>
            </button>
        </div>
        <Card>
            <table className="w-full">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                    <tr>
                        <th className="px-4 py-3 text-left">Link ID</th>
                        <th className="px-4 py-3 text-left">Customer</th>
                        <th className="px-4 py-3 text-left">Created</th>
                        <th className="px-4 py-3 text-left">Amount</th>
                        <th className="px-4 py-3 text-left">Status</th>
                        <th className="px-4 py-3 text-left">Engagement</th>
                        <th className="px-4 py-3 text-right">Copy</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {links.map(pl => (
                        <tr key={pl.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-4 py-3 font-medium text-slate-700">{pl.id}</td>
                            <td className="px-4 py-3 text-slate-600">{pl.customerName}</td>
                            <td className="px-4 py-3 text-sm text-slate-500">{pl.created}</td>
                            <td className="px-4 py-3 font-bold text-slate-800">${pl.amount.toFixed(2)}</td>
                            <td className="px-4 py-3"><Badge status={pl.status} /></td>
                            <td className="px-4 py-3 text-sm text-slate-500">{pl.views} views</td>
                            <td className="px-4 py-3 text-right text-blue-600 hover:text-blue-800 cursor-pointer">
                                <span className="text-xs bg-blue-50 px-2 py-1 rounded border border-blue-100">Copy URL</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </Card>
    </div>
);

const BankReconciliationView = () => (
    <div className="space-y-6 animate-fadeIn h-[calc(100vh-140px)] overflow-y-auto">
        <div className="flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Bank Reconciliation</h2>
                <p className="text-sm text-slate-500">Match your bank feed with system records</p>
            </div>
            <div className="flex space-x-2">
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded text-sm font-medium">98% Matched</span>
                <button className="bg-white border border-slate-300 text-slate-600 px-3 py-1 rounded text-sm hover:bg-slate-50">Refresh Feed</button>
            </div>
        </div>
        <div className="grid grid-cols-2 gap-0 border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="bg-white border-r border-slate-200">
                <div className="p-4 bg-slate-50 border-b border-slate-200 font-bold text-slate-700 flex justify-between">
                    <span>System Transactions</span>
                    <span className="text-xs text-slate-500 font-normal">Internal Ledger</span>
                </div>
                <div className="divide-y divide-slate-100">
                    {[
                        { date: 'Nov 12', desc: 'Payment from Acme Corp', amount: 1529.99, id: 'INV-001' },
                        { date: 'Nov 13', desc: 'Expense: AWS Cloud', amount: -450.00, id: 'EXP-001' },
                        { date: 'Nov 14', desc: 'Consulting Income', amount: 1200.00, id: 'INV-005' },
                    ].map((item, i) => (
                        <div key={i} className="p-3 hover:bg-blue-50 cursor-pointer flex justify-between items-center group">
                            <div>
                                <div className="font-medium text-slate-800 text-sm">{item.desc}</div>
                                <div className="text-xs text-slate-400">{item.date} • {item.id}</div>
                            </div>
                            <div className={`font-mono text-sm ${item.amount > 0 ? 'text-emerald-600' : 'text-slate-600'}`}>
                                {item.amount > 0 ? '+' : ''}{item.amount.toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="bg-white">
                <div className="p-4 bg-slate-50 border-b border-slate-200 font-bold text-slate-700 flex justify-between">
                    <span>Bank Feed</span>
                    <span className="text-xs text-slate-500 font-normal">Chase Business Checking</span>
                </div>
                <div className="divide-y divide-slate-100">
                    {[
                        { date: 'Nov 12', desc: 'WIRE TRANSFER ACME CORP', amount: 1529.99, match: true },
                        { date: 'Nov 13', desc: 'AWS WEB SERVICES', amount: -450.00, match: true },
                        { date: 'Nov 15', desc: 'UNKOWN DEPOSIT 3321', amount: 1200.00, match: false },
                    ].map((item, i) => (
                        <div key={i} className="p-3 hover:bg-blue-50 flex justify-between items-center">
                            <div>
                                <div className="font-medium text-slate-800 text-sm">{item.desc}</div>
                                <div className="text-xs text-slate-400">{item.date}</div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className={`font-mono text-sm ${item.amount > 0 ? 'text-emerald-600' : 'text-slate-600'}`}>
                                    {item.amount > 0 ? '+' : ''}{item.amount.toFixed(2)}
                                </div>
                                {item.match ? (
                                    <CheckCircle size={16} className="text-emerald-500" />
                                ) : (
                                    <button className="text-xs bg-blue-600 text-white px-2 py-1 rounded">Match</button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

const ProjectsView = ({ projects }) => (
    <div className="space-y-6 animate-fadeIn">
        <div className="flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Projects</h2>
                <p className="text-sm text-slate-500">Track progress and budgets</p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center space-x-2">
                <Plus size={16} />
                <span>New Project</span>
            </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map(proj => (
                <Card key={proj.id} className="hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="font-bold text-slate-800">{proj.name}</h3>
                            <p className="text-sm text-slate-500">{proj.customerName}</p>
                        </div>
                        <Badge status={proj.status} />
                    </div>
                    <div className="mb-4">
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-500">Progress</span>
                            <span className="font-bold text-slate-700">{proj.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2">
                            <div className="h-2 rounded-full bg-blue-600" style={{ width: `${proj.progress}%` }}></div>
                        </div>
                    </div>
                    <div className="flex justify-between text-sm border-t border-slate-100 pt-3">
                        <div>
                            <span className="block text-slate-400 text-xs">Budget</span>
                            <span className="font-bold text-slate-700">${proj.budget.toLocaleString()}</span>
                        </div>
                        <div className="text-right">
                            <span className="block text-slate-400 text-xs">Spent</span>
                            <span className={`font-bold ${proj.spent > proj.budget ? 'text-rose-600' : 'text-emerald-600'}`}>${proj.spent.toLocaleString()}</span>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    </div>
);

const TimesheetsView = ({ timesheets }) => (
    <div className="space-y-6 animate-fadeIn">
        <div className="flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Timesheets</h2>
                <p className="text-sm text-slate-500">Approve logs and bill hours</p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center space-x-2">
                <Plus size={16} />
                <span>Log Time</span>
            </button>
        </div>
        <Card>
            <table className="w-full">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                    <tr>
                        <th className="px-4 py-3 text-left">Date</th>
                        <th className="px-4 py-3 text-left">User</th>
                        <th className="px-4 py-3 text-left">Project</th>
                        <th className="px-4 py-3 text-left">Task</th>
                        <th className="px-4 py-3 text-right">Hours</th>
                        <th className="px-4 py-3 text-left pl-6">Status</th>
                        <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {timesheets.map(log => (
                        <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-4 py-3 text-slate-500 text-sm">{log.date}</td>
                            <td className="px-4 py-3 font-medium text-slate-700">{log.user}</td>
                            <td className="px-4 py-3 text-slate-600">{log.project}</td>
                            <td className="px-4 py-3 text-sm text-slate-500">{log.task}</td>
                            <td className="px-4 py-3 text-right font-bold text-slate-800">{log.hours}</td>
                            <td className="px-4 py-3 pl-6"><Badge status={log.status} /></td>
                            <td className="px-4 py-3 text-right text-xs">
                                {log.status === 'Pending' && <button className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded hover:bg-emerald-200">Approve</button>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </Card>
    </div>
);

const ExpenseCategoriesView = ({ categories, onAddNew }) => (
    <div className="space-y-6 animate-fadeIn">
        <div className="flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Expense Categories</h2>
                <p className="text-sm text-slate-500">Budgets & Categorization</p>
            </div>
            <button
                onClick={onAddNew}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center space-x-2"
            >
                <Plus size={16} />
                <span>New Category</span>
            </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {categories.map((cat, i) => (
                <Card key={i} className="hover:border-blue-300 transition-colors cursor-pointer">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="font-bold text-slate-700">{cat.name}</h3>
                        <div className="bg-slate-100 p-1.5 rounded text-slate-500"><Tag size={16} /></div>
                    </div>
                    <div className="mb-2">
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-500">Monthly Budget</span>
                            <span className="font-medium text-slate-700">${cat.budget.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-1.5">
                            <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${(cat.spent / cat.budget) * 100}%` }}></div>
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                            <span>Spent: ${cat.spent}</span>
                            <span>{((cat.spent / cat.budget) * 100).toFixed(0)}%</span>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    </div>
);

const BillingEventsView = () => (
    <div className="space-y-6 animate-fadeIn h-[calc(100vh-140px)] overflow-y-auto">
        <div className="flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Billing Events</h2>
                <p className="text-sm text-slate-500">System-wide audit log</p>
            </div>
            <div className="flex space-x-2">
                <button className="text-slate-500 border border-slate-300 px-3 py-1.5 rounded text-sm hover:bg-slate-50">Export Log</button>
            </div>
        </div>
        <Card>
            <div className="space-y-6 pl-4 border-l-2 border-slate-100 ml-4 py-2">
                {[
                    { time: 'Today, 10:45 AM', event: 'Payment Received', desc: 'Stark Industries paid $45,000 via Wire', type: 'success' },
                    { time: 'Today, 09:30 AM', event: 'Invoice Sent', desc: 'System auto-sent Invoice #INV-2023-006 to Wayne Ent.', type: 'info' },
                    { time: 'Yesterday, 4:00 PM', event: 'Subscription Paused', desc: 'Globex Inc paused Hosting Pro plan.', type: 'warning' },
                    { time: 'Nov 12, 11:20 AM', event: 'Payment Failed', desc: 'Soylent Corp card ending in 4242 failed.', type: 'error' },
                ].map((evt, i) => (
                    <div key={i} className="relative">
                        <div className={`absolute -left-[23px] top-1 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm ${evt.type === 'success' ? 'bg-emerald-500' :
                            evt.type === 'error' ? 'bg-rose-500' :
                                evt.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
                            }`}></div>
                        <div className="text-xs text-slate-400 mb-0.5">{evt.time}</div>
                        <div className="text-sm font-bold text-slate-800">{evt.event}</div>
                        <div className="text-sm text-slate-600">{evt.desc}</div>
                    </div>
                ))}
            </div>
        </Card>
    </div>
);

// --- Chatbot Widget ---
const ChatbotWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm BillingBot 2.0. I can manage your billing, predict revenue, and automate tasks.", sender: 'bot', time: 'Now' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleQuickAction = (action) => {
        const userMsg = { id: Date.now(), text: action, sender: 'user', time: 'Now' };
        setMessages(prev => [...prev, userMsg]);
        processBotResponse(action);
    };

    const handleSend = () => {
        if (!input.trim()) return;
        const userMsg = { id: Date.now(), text: input, sender: 'user', time: 'Now' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        processBotResponse(input);
    };

    const processBotResponse = (text) => {
        setIsTyping(true);
        const lowerText = text.toLowerCase();

        setTimeout(() => {
            let responseText = "I'm not sure about that. Try asking about invoices, revenue, or creating an estimate.";

            if (lowerText.includes('revenue') || lowerText.includes('sales')) {
                responseText = "Based on current data, your Total Revenue this month is $82,500 (+18.5%). Forecast suggests hitting $95,200 by month-end.";
            } else if (lowerText.includes('invoice') && (lowerText.includes('create') || lowerText.includes('new'))) {
                responseText = "I've opened the Invoice Builder for you. Do you want me to pre-fill it for a specific client?";
            } else if (lowerText.includes('overdue') || lowerText.includes('late')) {
                responseText = "You have overdue invoices from Initech and Cyberdyne Systems totaling $3,700. Should I send reminders?";
            } else if (lowerText.includes('support') || lowerText.includes('help')) {
                responseText = "I've flagged this for human support. Ticket #9921 created. An agent will contact you shortly.";
            }

            setMessages(prev => [...prev, { id: Date.now(), text: responseText, sender: 'bot', time: 'Now' }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
            {isOpen && (
                <div className="bg-white w-80 sm:w-96 h-[500px] rounded-2xl shadow-2xl border border-slate-200 mb-4 flex flex-col overflow-hidden animate-fadeIn">
                    {/* Header */}
                    <div className="bg-slate-900 p-4 flex justify-between items-center shadow-md">
                        <div className="flex items-center space-x-3">
                            <div className="relative">
                                <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-violet-600 rounded-full flex items-center justify-center text-white shadow-lg">
                                    <Bot size={20} />
                                </div>
                                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full"></span>
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-sm">BillingBot Assistant</h3>
                                <span className="text-slate-400 text-xs flex items-center"><Sparkles size={10} className="mr-1" /> AI Online</span>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors"><X size={20} /></button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 bg-slate-50 p-4 overflow-y-auto space-y-4">
                        {messages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm ${msg.sender === 'user'
                                    ? 'bg-blue-600 text-white rounded-br-none'
                                    : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none'
                                    }`}>
                                    {msg.text}
                                    <div className={`text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-blue-200' : 'text-slate-400'}`}>{msg.time}</div>
                                </div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="flex justify-start animate-fadeIn">
                                <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-bl-none shadow-sm flex space-x-1 items-center">
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Actions (Context Aware) */}
                    <div className="p-2 bg-slate-50 border-t border-slate-100 overflow-x-auto whitespace-nowrap scrollbar-hide">
                        <div className="flex space-x-2">
                            <button onClick={() => handleQuickAction('Show Revenue Forecast')} className="text-xs bg-white border border-violet-200 text-violet-700 px-3 py-1.5 rounded-full hover:bg-violet-50 transition-colors shadow-sm">
                                📈 Revenue Forecast
                            </button>
                            <button onClick={() => handleQuickAction('Create New Invoice')} className="text-xs bg-white border border-blue-200 text-blue-700 px-3 py-1.5 rounded-full hover:bg-blue-50 transition-colors shadow-sm">
                                📝 Create Invoice
                            </button>
                            <button onClick={() => handleQuickAction('Check Overdue')} className="text-xs bg-white border border-rose-200 text-rose-700 px-3 py-1.5 rounded-full hover:bg-rose-50 transition-colors shadow-sm">
                                ⚠️ Check Overdue
                            </button>
                        </div>
                    </div>

                    {/* Input Area */}
                    <div className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ask BillingBot..."
                            className="flex-1 bg-slate-100 border-none rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder-slate-400"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim()}
                            className="p-2.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            )}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="group flex items-center justify-center w-14 h-14 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full shadow-xl text-white hover:scale-105 transition-all duration-300 hover:shadow-blue-500/30"
            >
                {isOpen ? <X size={24} /> : <Bot size={28} />}
                {!isOpen && <span className="absolute -top-1 -right-1 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
                </span>}
            </button>
        </div>
    );
};

const InvoiceBuilder = () => {
    const [items, setItems] = useState([{ id: 1, desc: '', qty: 1, rate: 0, tax: 0, total: 0 }]);
    const [subtotal, setSubtotal] = useState(0);

    const updateItem = (id, field, val) => {
        const newItems = items.map(item => {
            if (item.id === id) {
                const updated = { ...item, [field]: val };
                updated.total = updated.qty * updated.rate;
                return updated;
            }
            return item;
        });
        setItems(newItems);
        setSubtotal(newItems.reduce((acc, item) => acc + item.total, 0));
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Create New Invoice</h2>
                <div className="flex space-x-2">
                    <button className="bg-slate-100 text-slate-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-200 flex items-center">
                        <Save size={16} className="mr-2" /> Save Draft
                    </button>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center">
                        <Send size={16} className="mr-2" /> Send Invoice
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <Card>
                    <h3 className="font-bold text-slate-700 mb-4 border-b border-slate-100 pb-2 flex items-center">
                        <Users size={16} className="mr-2 text-blue-500" /> Customer Details
                    </h3>
                    <div className="space-y-3">
                        <select className="w-full p-2.5 border border-slate-200 rounded-lg text-sm">
                            <option>Select Customer</option>
                            <option>Acme Corp</option>
                            <option>Globex Inc</option>
                            <option>Soylent Corp</option>
                        </select>
                        <div className="text-xs text-slate-500 bg-blue-50 p-3 rounded-lg border border-blue-100">
                            <strong>Billing Address:</strong><br />
                            123 Innovation Way, Tech Park, CA 94043
                        </div>
                    </div>
                </Card>

                <Card>
                    <h3 className="font-bold text-slate-700 mb-4 border-b border-slate-100 pb-2 flex items-center">
                        <FileText size={16} className="mr-2 text-blue-500" /> Invoice Info
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs text-slate-500 mb-1">Invoice Date</label>
                            <input type="date" className="w-full p-2 border border-slate-200 rounded-lg text-sm" defaultValue={new Date().toISOString().split('T')[0]} />
                        </div>
                        <div>
                            <label className="block text-xs text-slate-500 mb-1">Due Date</label>
                            <input type="date" className="w-full p-2 border border-slate-200 rounded-lg text-sm" />
                        </div>
                    </div>
                </Card>
            </div>

            <Card className="overflow-hidden">
                <table className="w-full">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                        <tr>
                            <th className="px-4 py-3 text-left w-1/2">Item Description</th>
                            <th className="px-4 py-3 text-center">Qty</th>
                            <th className="px-4 py-3 text-right">Rate</th>
                            <th className="px-4 py-3 text-right">Amount</th>
                            <th className="px-4 py-3 text-center"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {items.map(item => (
                            <tr key={item.id}>
                                <td className="px-4 py-3">
                                    <input
                                        placeholder="Enter item name or description"
                                        className="w-full p-2 text-sm border-none focus:ring-0 focus:bg-slate-50 rounded"
                                        value={item.desc}
                                        onChange={(e) => updateItem(item.id, 'desc', e.target.value)}
                                    />
                                </td>
                                <td className="px-4 py-3 text-center w-24">
                                    <input
                                        type="number"
                                        className="w-full p-2 text-sm text-center border-none focus:ring-0"
                                        value={item.qty}
                                        onChange={(e) => updateItem(item.id, 'qty', parseInt(e.target.value) || 0)}
                                    />
                                </td>
                                <td className="px-4 py-3 text-right w-32">
                                    <input
                                        type="number"
                                        className="w-full p-2 text-sm text-right border-none focus:ring-0"
                                        value={item.rate}
                                        onChange={(e) => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                                    />
                                </td>
                                <td className="px-4 py-3 text-right font-medium text-slate-700 w-32">
                                    ${item.total.toFixed(2)}
                                </td>
                                <td className="px-4 py-3 text-center w-10">
                                    <button className="text-slate-300 hover:text-rose-500 transition-colors">
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center text-sm">
                    <button
                        onClick={() => setItems([...items, { id: Date.now(), desc: '', qty: 1, rate: 0, tax: 0, total: 0 }])}
                        className="text-blue-600 font-bold hover:underline flex items-center"
                    >
                        <Plus size={14} className="mr-1" /> Add Line Item
                    </button>
                    <div className="w-1/3 space-y-2">
                        <div className="flex justify-between text-slate-500">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-slate-500">
                            <span>Tax (0%)</span>
                            <span>$0.00</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold text-slate-800 pt-2 border-t border-slate-200">
                            <span>Total</span>
                            <span className="text-blue-600">${subtotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
};

const CustomerProfileView = ({ customer }) => {
    if (!customer) return null;

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-start">
                <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                        {customer.name.charAt(0)}
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-slate-800">{customer.name}</h2>
                        <div className="flex items-center space-x-3 mt-1 text-sm">
                            <span className="text-slate-500 flex items-center"><Mail size={14} className="mr-1" /> {customer.email}</span>
                            <span className="text-slate-500 flex items-center"><Smartphone size={14} className="mr-1" /> {customer.phone}</span>
                            <Badge status={customer.status} />
                        </div>
                    </div>
                </div>
                <div className="flex space-x-2">
                    <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"><Mail size={20} /></button>
                    <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"><MoreVertical size={20} /></button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Card className="bg-slate-50">
                            <p className="text-xs text-slate-500 uppercase font-bold mb-1">Lifetime Value</p>
                            <h4 className="text-xl font-bold text-slate-800">${customer.ltv.toLocaleString()}</h4>
                        </Card>
                        <Card className="bg-slate-50">
                            <p className="text-xs text-slate-500 uppercase font-bold mb-1">Credit Limit</p>
                            <h4 className="text-xl font-bold text-slate-800">${customer.creditLimit.toLocaleString()}</h4>
                        </Card>
                        <Card className="bg-slate-50">
                            <p className="text-xs text-slate-500 uppercase font-bold mb-1">Outstanding</p>
                            <h4 className="text-xl font-bold text-rose-600">${customer.creditUsed.toLocaleString()}</h4>
                        </Card>
                    </div>

                    <Card>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-slate-800">Recent Activity</h3>
                            <button className="text-blue-600 text-sm font-bold hover:underline">View All</button>
                        </div>
                        <div className="space-y-4">
                            {customer.activityLog.map((log, i) => (
                                <div key={i} className="flex items-start space-x-3 pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                                    <div className={`p-2 rounded-lg mt-1 ${log.type === 'Invoice' ? 'bg-blue-50 text-blue-600' :
                                        log.type === 'Alert' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-600'
                                        }`}>
                                        <History size={14} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-slate-700">{log.desc}</div>
                                        <div className="text-xs text-slate-400">{log.date} • {log.type}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                            <PieChart size={18} className="mr-2 text-violet-600" /> Payment Behavior
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-slate-500 font-medium">Payment Probability</span>
                                    <span className="font-bold text-emerald-600">{customer.paymentProb}%</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-2">
                                    <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${customer.paymentProb}%` }}></div>
                                </div>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                <p className="text-xs text-slate-500 uppercase font-bold mb-2">AI Insights</p>
                                <div className="text-sm text-slate-700 leading-relaxed italic">
                                    "{customer.name} typically pays 3 days before the due date. They are eligible for a 2% early payment discount."
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

const App = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [expandedMenus, setExpandedMenus] = useState(['Sales', 'Product Catalog']);
    const [searchQuery, setSearchQuery] = useState('');

    // Data State
    const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
    const [products, setProducts] = useState(INITIAL_PRODUCTS);
    const [invoices, setInvoices] = useState(INITIAL_INVOICES);
    const [subscriptions, setSubscriptions] = useState(INITIAL_SUBSCRIPTIONS);
    const [estimates, setEstimates] = useState(INITIAL_ESTIMATES);
    const [vendors, setVendors] = useState(INITIAL_VENDORS);
    const [expenseCategories, setExpenseCategories] = useState(INITIAL_EXPENSE_CATEGORIES);
    const [creditNotes] = useState(INITIAL_CREDIT_NOTES);
    const [paymentLinks] = useState(INITIAL_PAYMENT_LINKS);
    const [projects] = useState(INITIAL_PROJECTS);
    const [timesheets] = useState(INITIAL_TIMESHEETS);
    const [notifications] = useState(INITIAL_NOTIFICATIONS);

    const [activeCustomer, setActiveCustomer] = useState(null);

    // Modal State
    const [modalOpen, setModalOpen] = useState(false);
    const [modalType, setModalType] = useState(''); // 'customer', 'product', 'category', etc.
    const [formData, setFormData] = useState({});

    const toggleMenu = (label) => {
        setExpandedMenus(prev =>
            prev.includes(label) ? prev.filter(m => m !== label) : [...prev, label]
        );
    };

    const handleFormChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        switch (modalType) {
            case 'customer':
                const newCust = {
                    id: customers.length + 1,
                    name: formData.name || 'New Customer',
                    email: formData.email || '',
                    phone: formData.phone || '',
                    status: 'Active',
                    creditScore: 75,
                    currency: 'USD',
                    paymentProb: 50,
                    ltv: 0,
                    creditLimit: 5000,
                    creditUsed: 0,
                    activityLog: [{ date: new Date().toISOString().split('T')[0], type: 'System', desc: 'Customer Created' }]
                };
                setCustomers([...customers, newCust]);
                break;
            case 'product':
                const newProd = {
                    id: products.length + 1,
                    name: formData.name || 'New Product',
                    sku: formData.sku || 'SKU-000',
                    price: parseFloat(formData.price) || 0,
                    stock: parseInt(formData.stock) || 0,
                    category: formData.category || 'Product'
                };
                setProducts([...products, newProd]);
                break;
            case 'category':
                const newCat = {
                    id: expenseCategories.length + 1,
                    name: formData.name || 'New Category',
                    budget: parseFloat(formData.budget) || 1000,
                    spent: 0
                };
                setExpenseCategories([...expenseCategories, newCat]);
                break;
            case 'plan':
                const newPlan = {
                    id: `SUB-${Date.now()}`,
                    customerName: formData.customerName || 'Unknown',
                    plan: formData.planName || 'New Plan',
                    amount: parseFloat(formData.amount) || 0,
                    frequency: formData.frequency || 'Monthly',
                    nextBill: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    status: 'Active',
                    mrr: parseFloat(formData.amount) || 0
                };
                setSubscriptions([...subscriptions, newPlan]);
                break;
        }
        setModalOpen(false);
        setFormData({});
    };

    const renderContent = () => {
        if (activeCustomer) {
            return (
                <div className="space-y-4">
                    <button onClick={() => setActiveCustomer(null)} className="flex items-center text-sm text-blue-600 hover:underline mb-2">
                        <ChevronRight size={16} className="rotate-180 mr-1" /> Back to Customers
                    </button>
                    <CustomerProfileView customer={activeCustomer} />
                </div>
            );
        }

        switch (activeTab) {
            case 'dashboard':
                return <DashboardView stats={{}} recentInvoices={invoices.slice(0, 5)} />;
            case 'customers':
                return (
                    <div className="space-y-6 animate-fadeIn">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-bold text-slate-800">Customers</h2>
                            <button onClick={() => { setModalType('customer'); setModalOpen(true); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center">
                                <Plus size={16} className="mr-2" /> Add Customer
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {customers.map(cust => (
                                <Card key={cust.id} className="hover:border-blue-400 border-2 transition-all cursor-pointer group" >
                                    <div onClick={() => setActiveCustomer(cust)}>
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-blue-600 font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                                {cust.name.charAt(0)}
                                            </div>
                                            <Badge status={cust.status} />
                                        </div>
                                        <h3 className="font-bold text-slate-800 text-lg">{cust.name}</h3>
                                        <p className="text-sm text-slate-500 mb-4">{cust.email}</p>
                                        <div className="flex justify-between text-xs font-medium text-slate-400">
                                            <span>LTV: ${cust.ltv.toLocaleString()}</span>
                                            <span>Score: {cust.creditScore}</span>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                );
            case 'products':
                return (
                    <div className="space-y-6 animate-fadeIn">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-bold text-slate-800">Items & Services</h2>
                            <button onClick={() => { setModalType('product'); setModalOpen(true); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center">
                                <Plus size={16} className="mr-2" /> New Item
                            </button>
                        </div>
                        <Card>
                            <table className="w-full">
                                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                                    <tr>
                                        <th className="px-4 py-3 text-left">Name</th>
                                        <th className="px-4 py-3 text-left">SKU</th>
                                        <th className="px-4 py-3 text-right">Price</th>
                                        <th className="px-4 py-3 text-center">Stock</th>
                                        <th className="px-4 py-3 text-left pl-6">Category</th>
                                        <th className="px-4 py-3 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {products.map(prod => (
                                        <tr key={prod.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-4 py-3 font-medium text-slate-700">{prod.name}</td>
                                            <td className="px-4 py-3 text-sm text-slate-500 font-mono">{prod.sku}</td>
                                            <td className="px-4 py-3 text-right font-bold text-slate-800">${prod.price.toFixed(2)}</td>
                                            <td className="px-4 py-3 text-center text-sm text-slate-600">{prod.stock}</td>
                                            <td className="px-4 py-3 pl-6 text-sm text-slate-500">{prod.category}</td>
                                            <td className="px-4 py-3 text-right text-slate-400 hover:text-blue-600 cursor-pointer">
                                                <MoreVertical size={16} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </Card>
                    </div>
                );
            case 'invoices':
                return <InvoiceBuilder />;
            case 'subscription_items':
                return (
                    <div className="space-y-6 animate-fadeIn">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-bold text-slate-800">Subscriptions</h2>
                            <button onClick={() => { setModalType('plan'); setModalOpen(true); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center">
                                <Plus size={16} className="mr-2" /> New Subscription
                            </button>
                        </div>
                        <Card>
                            <table className="w-full">
                                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                                    <tr>
                                        <th className="px-4 py-3 text-left">Subscription ID</th>
                                        <th className="px-4 py-3 text-left">Customer</th>
                                        <th className="px-4 py-3 text-left">Plan</th>
                                        <th className="px-4 py-3 text-right">MRR</th>
                                        <th className="px-4 py-3 text-left pl-6">Status</th>
                                        <th className="px-4 py-3 text-right">Next Bill</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {subscriptions.map(sub => (
                                        <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-4 py-3 font-medium text-slate-700">{sub.id}</td>
                                            <td className="px-4 py-3 text-slate-600">{sub.customerName}</td>
                                            <td className="px-4 py-3 text-sm text-slate-500">{sub.plan}</td>
                                            <td className="px-4 py-3 text-right font-bold text-slate-800">${sub.amount}</td>
                                            <td className="px-4 py-3 pl-6"><Badge status={sub.status} /></td>
                                            <td className="px-4 py-3 text-right text-sm text-slate-400">{sub.nextBill}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </Card>
                    </div>
                );
            case 'estimates':
                return (
                    <div className="space-y-6 animate-fadeIn">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-bold text-slate-800">Estimates / Quotes</h2>
                            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">New Estimate</button>
                        </div>
                        <Card>
                            <table className="w-full">
                                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                                    <tr>
                                        <th className="px-4 py-3 text-left">ID</th>
                                        <th className="px-4 py-3 text-left">Customer</th>
                                        <th className="px-4 py-3 text-left">Date</th>
                                        <th className="px-4 py-3 text-right">Amount</th>
                                        <th className="px-4 py-3 text-left pl-6">Status</th>
                                        <th className="px-4 py-3 text-right">Expiry</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {estimates.map(est => (
                                        <tr key={est.id}>
                                            <td className="px-4 py-3 text-slate-700 font-medium">EST-{est.id}</td>
                                            <td className="px-4 py-3 text-slate-600">{est.customerName}</td>
                                            <td className="px-4 py-3 text-sm text-slate-500">{est.date}</td>
                                            <td className="px-4 py-3 text-right font-bold text-slate-800">${est.total.toFixed(2)}</td>
                                            <td className="px-4 py-3 pl-6"><Badge status={est.status} /></td>
                                            <td className="px-4 py-3 text-right text-sm text-slate-400">{est.expiry}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </Card>
                    </div>
                );
            case 'credit_notes': return <CreditNotesView creditNotes={creditNotes} />;
            case 'payment_links': return <PaymentLinksView links={paymentLinks} />;
            case 'bank_reconciliation': return <BankReconciliationView />;
            case 'projects': return <ProjectsView projects={projects} />;
            case 'time_tracking': return <TimesheetsView timesheets={timesheets} />;
            case 'expense_categories': return <ExpenseCategoriesView categories={expenseCategories} onAddNew={() => { setModalType('category'); setModalOpen(true); }} />;
            case 'billing_events': return <BillingEventsView />;
            default:
                return (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400 animate-pulse">
                        <LayoutTemplate size={64} className="mb-4 opacity-20" />
                        <p className="text-xl font-medium">Coming Soon</p>
                        <p className="text-sm">We are working hard to bring you the {activeTab.replace('_', ' ')} module.</p>
                    </div>
                );
        }
    };

    return (
        <div className="flex h-screen bg-slate-100 font-sans text-slate-800 overflow-hidden">

            {/* Sidebar */}
            <aside className={`bg-slate-900 text-white transition-all duration-300 flex flex-col ${isSidebarCollapsed ? 'w-20' : 'w-72'}`}>
                <div className="p-6 flex items-center justify-between border-b border-slate-800">
                    {!isSidebarCollapsed && (
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/50">
                                <Landmark size={24} className="text-white" />
                            </div>
                            <h1 className="text-xl font-black tracking-tight text-white italic">BILLING SOFTWARE</h1>
                        </div>
                    )}
                    <button
                        onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                        className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors"
                    >
                        {isSidebarCollapsed ? <ChevronRight size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto py-4 px-3 custom-scrollbar">
                    {SIDEBAR_STRUCTURE.map((item, idx) => (
                        <SidebarItem
                            key={idx}
                            item={item}
                            activeTab={activeTab}
                            onSelect={(id) => { setActiveTab(id); setActiveCustomer(null); }}
                            collapsed={isSidebarCollapsed}
                            expandedMenus={expandedMenus}
                            toggleMenu={toggleMenu}
                        />
                    ))}
                </div>

                <div className="p-4 border-t border-slate-800">
                    {!isSidebarCollapsed ? (
                        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                            <div className="flex items-center space-x-3 mb-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-400 to-blue-500"></div>
                                <div>
                                    <p className="text-xs font-bold">Workspace Pro</p>
                                    <p className="text-[10px] text-slate-400">98% used</p>
                                </div>
                            </div>
                            <div className="w-full bg-slate-700 rounded-full h-1">
                                <div className="h-1 rounded-full bg-emerald-500" style={{ width: '98%' }}></div>
                            </div>
                            <button className="w-full mt-3 py-2 text-[10px] font-bold text-blue-400 hover:text-blue-300 border border-blue-400/30 rounded-lg hover:bg-blue-400/10 transition-colors">
                                UPGRADE NOW
                            </button>
                        </div>
                    ) : (
                        <div className="flex justify-center">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                        </div>
                    )}
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">

                {/* Top Navbar */}
                <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10">
                    <div className="flex-1 max-w-xl">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="Search for invoices, customers, or items (Ctrl + K)..."
                                className="w-full bg-slate-100 border-none rounded-xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all transition-duration-300 outline-none"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-100">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                            <span className="text-xs font-bold font-mono">LIVE CONNECT</span>
                        </div>

                        <div className="flex items-center space-x-2">
                            <button className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all relative">
                                <Bell size={22} />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 border-2 border-white rounded-full"></span>
                            </button>
                            <div className="h-8 w-px bg-slate-200"></div>
                            <button className="flex items-center space-x-3 p-1.5 hover:bg-slate-50 rounded-xl transition-all">
                                <div className="w-9 h-9 bg-gradient-to-tr from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center text-white font-bold shadow-md">
                                    JD
                                </div>
                                {!isSidebarCollapsed && (
                                    <div className="text-left">
                                        <p className="text-sm font-bold text-slate-800">John Doe</p>
                                        <p className="text-[10px] text-slate-400 font-medium">Administrator</p>
                                    </div>
                                )}
                            </button>
                        </div>
                    </div>
                </header>

                {/* Dynamic Content */}
                <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-100 custom-scrollbar">
                    {renderContent()}
                </main>

                {/* Modals */}
                <Modal
                    isOpen={modalOpen}
                    onClose={() => setModalOpen(false)}
                    title={`Add New ${modalType.charAt(0).toUpperCase() + modalType.slice(1)}`}
                >
                    <div className="space-y-4">
                        {modalType === 'customer' && (
                            <>
                                <input name="name" placeholder="Full Name / Company Name" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded" />
                                <input name="email" type="email" placeholder="Email Address" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded" />
                                <input name="phone" placeholder="Phone Number" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded" />
                            </>
                        )}
                        {modalType === 'product' && (
                            <>
                                <input name="name" placeholder="Product Name" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded" />
                                <input name="sku" placeholder="SKU / Item Code" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded" />
                                <input name="price" type="number" placeholder="Price" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded" />
                                <input name="stock" type="number" placeholder="Stock Quantity" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded" />
                                <select name="category" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded">
                                    <option value="Product">Product</option>
                                    <option value="Service">Service</option>
                                    <option value="Subscription">Subscription</option>
                                </select>
                            </>
                        )}
                        {modalType === 'category' && (
                            <>
                                <input name="name" placeholder="Category Name" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded" />
                                <input name="budget" type="number" placeholder="Monthly Budget" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded" />
                            </>
                        )}
                        {modalType === 'plan' && (
                            <>
                                <input name="planName" placeholder="Subscription Plan Name" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded" />
                                <input name="customerName" placeholder="Customer Name" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded" />
                                <input name="amount" type="number" placeholder="Recurring Amount" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded" />
                                <select name="frequency" onChange={handleFormChange} className="w-full p-2 border border-slate-300 rounded">
                                    <option value="Monthly">Monthly</option>
                                    <option value="Quarterly">Quarterly</option>
                                    <option value="Yearly">Yearly</option>
                                </select>
                            </>
                        )}
                        <button
                            onClick={handleSubmit}
                            className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 mt-4"
                        >
                            Save {modalType.charAt(0).toUpperCase() + modalType.slice(1)}
                        </button>
                    </div>
                </Modal>

                {/* Global Components */}
                <ChatbotWidget />
            </div>

            <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
        </div>
    );
};

export default App;
