import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Activity, ArrowUpRight, Bell, BriefcaseBusiness, Building2, Check, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, ClipboardList, Ellipsis, FileText, House, LayoutGrid, LogOut, Menu, MoreHorizontal, Palette, Plus, Search, Settings, SlidersHorizontal, UserRound, Users, X } from 'lucide-react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { authApi, employeeApi } from './services/api'
import MorePages from './pages/MorePages'
import './App.css'

const moreItems = ['Multiple Tabs', 'Menu', 'Autocomplete', 'Collapsible Content', 'Images', 'Slider', 'Tooltips', 'Popups', 'Links', 'CSS Properties', 'iFrames']
const settingsItems = ['General Settings', 'Profile Settings', 'Theme Settings']
const pageSlug = (label) => label.toLowerCase().replaceAll(' ', '-')
const employeeFields = [
  ['employeeId', 'Employee ID', 'text'], ['firstName', 'First name', 'text'], ['lastName', 'Last name', 'text'], ['email', 'Email address', 'email'], ['mobile', 'Mobile number', 'tel'], ['gender', 'Gender', 'select'], ['dateOfBirth', 'Date of birth', 'date'], ['department', 'Department', 'text'], ['designation', 'Designation', 'text'], ['joiningDate', 'Joining date', 'date'], ['status', 'Status', 'select'],
]
const emptyEmployee = Object.fromEntries(employeeFields.map(([key]) => [key, '']))
const employeeName = (employee) => `${employee.firstName ?? ''} ${employee.lastName ?? ''}`.trim() || 'Unnamed employee'
const initials = (employee) => `${employee.firstName?.[0] ?? ''}${employee.lastName?.[0] ?? ''}`.toUpperCase() || 'NA'

function App() {
  return <BrowserRouter><DashboardShell /></BrowserRouter>
}

function DashboardShell() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState('Employee')
  const [theme, setTheme] = useState(() => localStorage.getItem('magnus-theme') || 'light')
  const [sidebarColor, setSidebarColor] = useState(() => localStorage.getItem('magnus-sidebar') || '#202d35')
  const [font, setFont] = useState(() => localStorage.getItem('magnus-font') || 'Inter')
  const [authenticated, setAuthenticated] = useState(() => Boolean(localStorage.getItem('magnus-token')))
  const navigate = useNavigate()
  const location = useLocation()
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('magnus-theme', theme) }, [theme])
  useEffect(() => { document.documentElement.style.setProperty('--sidebar', sidebarColor); localStorage.setItem('magnus-sidebar', sidebarColor) }, [sidebarColor])
  useEffect(() => { document.documentElement.style.setProperty('--font', `'${font}', sans-serif`); localStorage.setItem('magnus-font', font) }, [font])

  const groups = [
    { title: 'Workspace', items: [{ label: 'Home', path: '/', icon: House }] },
    { title: 'People', items: [{ label: 'Employees', icon: Users, children: [{ label: 'Create employee', path: '/employees/create' }, { label: 'Search employees', path: '/employees' }] }] },
    { title: 'Components', items: [{ label: 'More', icon: LayoutGrid, children: moreItems.map((label) => ({ label, path: `/more/${pageSlug(label)}` })) }] },
    { title: 'Preferences', items: [{ label: 'Settings', icon: Settings, children: settingsItems.map((label) => ({ label, path: `/settings/${pageSlug(label)}` })) }] },
  ]
  const currentLabel = [...moreItems, ...settingsItems].find((label) => location.pathname.endsWith(pageSlug(label)))
  return <div className="app-shell">
    {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
    <aside className={`sidebar ${collapsed ? 'is-collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <NavLink to="/" className="brand" onClick={() => setMobileOpen(false)}><span className="brand-mark">M</span><span className="brand-name">Magnus<span>PEOPLE OPERATIONS</span></span></NavLink>
      <div className="workspace-switch"><span className="workspace-symbol"><Building2 size={17} /></span><span className="workspace-copy">Magnus HQ<small>Enterprise workspace</small></span><ChevronDown size={15} /></div>
      <nav className="side-nav" aria-label="Main navigation">
        {groups.map((group) => <div className="nav-group" key={group.title}><div className="nav-caption">{group.title}</div>{group.items.map((item) => {
          const Icon = item.icon
          const expanded = openGroup === item.label
          const active = item.path === location.pathname || item.children?.some((child) => child.path === location.pathname)
          return <div key={item.label} className="nav-entry"><button className={`nav-link ${active ? 'active' : ''}`} title={collapsed ? item.label : undefined} onClick={() => item.children ? setOpenGroup(expanded ? '' : item.label) : (setMobileOpen(false), navigate(item.path))}><Icon size={18} strokeWidth={1.8} /><span>{item.label}</span>{item.children && !collapsed && <ChevronDown className={`nav-chevron ${expanded ? 'expanded' : ''}`} size={15} />}</button>
            {item.children && expanded && !collapsed && <div className="nav-children">{item.children.map((child) => <NavLink key={child.path} to={child.path} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-child ${isActive ? 'active' : ''}`}><span className="nav-child-dot" />{child.label}</NavLink>)}</div>}
          </div>
        })}</div>)}
      </nav>
      <div className="sidebar-bottom"><div className="help-card"><CircleHelp size={17} /><span>Need a hand?<small>Visit the help center</small></span><ArrowUpRight size={14} /></div><div className="profile-mini"><div className="avatar avatar-blue">JD</div><div className="profile-copy">Jordan Davis<small>Administrator</small></div><Ellipsis size={18} /></div></div>
    </aside>
    <div className={`main-column ${collapsed ? 'sidebar-collapsed' : ''}`}>
        <header className="topbar"><div className="topbar-left"><button className="icon-button menu-button" aria-label="Toggle navigation" onClick={() => { if (window.innerWidth <= 760) setMobileOpen(!mobileOpen); else setCollapsed(!collapsed) }}>{mobileOpen ? <X size={19} /> : <Menu size={19} />}</button><div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{currentLabel || (location.pathname.startsWith('/employees') ? 'Employees' : 'Overview')}</strong></div></div><div className="topbar-actions"><button className="icon-button notification-button" aria-label="Notifications" onClick={() => toast.info('You are all caught up.')}><Bell size={18} /><i /></button><div className="topbar-divider" />{authenticated ? <button className="top-user" onClick={() => { localStorage.removeItem('magnus-token'); localStorage.removeItem('magnus-user'); setAuthenticated(false); navigate('/login') }} title="Sign out"><span className="avatar avatar-blue">{(JSON.parse(localStorage.getItem('magnus-user') || '{"name":"Jordan Davis"}').name || 'JD').split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</span><span>{JSON.parse(localStorage.getItem('magnus-user') || '{"name":"Jordan Davis"}').name}</span><LogOut size={15} /></button> : <Link className="button button-secondary auth-link" to="/login">Sign in</Link>}</div></header>
      <main className="page-content"><Routes><Route path="/" element={<HomePage />} /><Route path="/login" element={<AuthPage mode="login" onAuthenticated={() => setAuthenticated(true)} />} /><Route path="/register" element={<AuthPage mode="register" onAuthenticated={() => setAuthenticated(true)} />} /><Route path="/employees" element={<RequireAuth authenticated={authenticated}><EmployeeList /></RequireAuth>} /><Route path="/employees/create" element={<RequireAuth authenticated={authenticated}><EmployeeForm /></RequireAuth>} /><Route path="/employees/:id" element={<RequireAuth authenticated={authenticated}><EmployeeDetail /></RequireAuth>} /><Route path="/employees/:id/edit" element={<RequireAuth authenticated={authenticated}><EmployeeForm /></RequireAuth>} /><Route path="/more/:page" element={<MorePages />} /><Route path="/settings/:page" element={<SettingsPage theme={theme} setTheme={setTheme} sidebarColor={sidebarColor} setSidebarColor={setSidebarColor} font={font} setFont={setFont} />} /><Route path="*" element={<NotFound />} /></Routes></main>
      <footer className="app-footer"><span>© 2026 Magnus</span><span>All rights reserved.</span><span className="footer-status"><i /> All systems operational</span></footer>
    </div><ToastContainer position="bottom-right" theme={theme} autoClose={3000} />
  </div>
}

function PageHeading({ eyebrow, title, description, actions }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{actions && <div className="heading-actions">{actions}</div>}</div>
}

function Button({ children, variant = 'primary', ...props }) { return <button className={`button button-${variant}`} {...props}>{children}</button> }

function useEmployees() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const refresh = async (showLoading = true) => {
    if (showLoading) { setLoading(true); setError('') }
    try { setEmployees(await employeeApi.list()) } catch (requestError) { setError(requestError.response?.data?.message || 'Could not connect to the employee service. Start the backend to load records.') }
    finally { setLoading(false) }
  }
  useEffect(() => {
    let active = true
    employeeApi.list().then((items) => { if (active) setEmployees(items) })
      .catch((requestError) => { if (active) setError(requestError.response?.data?.message || 'Could not connect to the employee service. Start the backend to load records.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])
  return { employees, loading, error, refresh }
}

function HomePage() {
  const { employees, loading, error } = useEmployees()
  const [now] = useState(() => Date.now())
  const active = employees.filter((employee) => employee.status?.toLowerCase() === 'active').length
  const newest = [...employees].sort((a, b) => new Date(b.createdAt || b.joiningDate) - new Date(a.createdAt || a.joiningDate)).slice(0, 5)
  const recentCount = employees.filter((employee) => new Date(employee.createdAt || employee.joiningDate).getTime() >= now - 30 * 24 * 60 * 60 * 1000).length
  const departments = Object.entries(employees.reduce((acc, employee) => ({ ...acc, [employee.department || 'Unassigned']: (acc[employee.department || 'Unassigned'] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]).slice(0, 4)
  const stats = [{ title: 'Total employees', value: employees.length, icon: Users, color: 'blue', note: 'Across all departments' }, { title: 'Active employees', value: active, icon: Activity, color: 'green', note: `${employees.length ? Math.round(active / employees.length * 100) : 0}% of your workforce` }, { title: 'Inactive employees', value: employees.length - active, icon: UserRound, color: 'amber', note: 'Not currently active' }, { title: 'Recently added', value: recentCount, icon: Plus, color: 'rose', note: 'Added in the last 30 days' }]
  return <>
    <PageHeading eyebrow="Tuesday, December 30, 2026" title="Welcome back, Jordan" description="Here’s what’s happening across your team today." actions={<><Link className="button button-secondary" to="/employees"><Search size={16} /> Find an employee</Link><Link className="button button-primary" to="/employees/create"><Plus size={17} /> Add employee</Link></>} />
    {error && <div className="inline-alert"><CircleHelp size={17} /><span>{error} Employee totals will appear when the API is available.</span></div>}
    <section className="stats-grid" aria-label="Employee summary">{stats.map(({ title, value, icon: Icon, color, note }) => <article className="stat-card" key={title}><div className={`stat-icon ${color}`}><Icon size={19} /></div><div className="stat-label">{title}</div><div className="stat-number">{loading ? '—' : value}</div><div className="stat-note"><span>{note}</span><span className="stat-trend"><ArrowUpRight size={14} /></span></div></article>)}</section>
    <div className="dashboard-grid"><section className="panel recent-panel"><div className="panel-heading"><div><h2>Recent employees</h2><p>Your latest employee records</p></div><Link to="/employees" className="text-link">View all <ArrowUpRight size={14} /></Link></div><EmployeeTable employees={newest} loading={loading} compact /></section>
      <section className="panel department-panel"><div className="panel-heading"><div><h2>Team by department</h2><p>Workforce distribution</p></div><button className="icon-button subtle" aria-label="Department options"><MoreHorizontal size={18} /></button></div>{loading ? <div className="empty-compact">Loading departments…</div> : departments.length ? <div className="department-list">{departments.map(([name, count], index) => <div className="department-row" key={name}><span className={`department-badge badge-${index}`}>{name.slice(0, 1)}</span><div className="department-info"><div><strong>{name}</strong><span>{count} {count === 1 ? 'person' : 'people'}</span></div><div className="progress-track"><i style={{ width: `${Math.max(count / employees.length * 100, 4)}%` }} /></div></div><span className="department-count">{String(count).padStart(2, '0')}</span></div>)}</div> : <EmptyState title="No departments yet" detail="Department totals will appear once employee records are added." />}</section></div>
    <section className="welcome-strip"><div className="welcome-icon"><ClipboardList size={20} /></div><div><strong>Keep your people data up to date</strong><span>Create employee profiles to see your team insights here.</span></div><Link to="/employees/create" className="text-link">Create profile <ArrowUpRight size={14} /></Link></section>
  </>
}

function EmptyState({ title, detail, action }) { return <div className="empty-state"><div className="empty-icon"><Users size={20} /></div><strong>{title}</strong><p>{detail}</p>{action}</div> }
function LoadingRows() { return <div className="loading-rows"><span /><span /><span /></div> }

function EmployeeTable({ employees, loading, onEdit, onDelete, compact = false }) {
  if (loading) return <LoadingRows />
  if (!employees.length) return <EmptyState title="No employee records" detail="There are no employee records to show yet." />
  return <div className="table-wrap"><table className="employee-table"><thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>ROLE</th>{!compact && <th>STATUS</th>}<th>{compact ? 'JOINED' : 'ACTIONS'}</th></tr></thead><tbody>{employees.map((employee) => <tr key={employee._id || employee.id}><td><Link className="employee-cell" to={`/employees/${employee._id || employee.id}`}><span className="avatar avatar-soft">{initials(employee)}</span><span><strong>{employeeName(employee)}</strong><small>{employee.email}</small></span></Link></td><td>{employee.department || '—'}</td><td>{employee.designation || '—'}</td>{!compact && <td><span className={`status-pill ${employee.status?.toLowerCase() === 'active' ? 'status-active' : 'status-inactive'}`}><i />{employee.status || 'Inactive'}</span></td>}<td>{compact ? new Date(employee.joiningDate || employee.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : <div className="row-actions"><Link className="table-action" to={`/employees/${employee._id || employee.id}`} title="View employee"><UserRound size={15} /></Link><button className="table-action" title="Edit employee" onClick={() => onEdit?.(employee)}><FileText size={15} /></button><button className="table-action danger-action" title="Delete employee" onClick={() => onDelete?.(employee)}><X size={15} /></button></div>}</td></tr>)}</tbody></table></div>
}

function EmployeeList() {
  const { employees, loading, error, refresh } = useEmployees()
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [toDelete, setToDelete] = useState(null)
  const navigate = useNavigate()
  const departments = [...new Set(employees.map((employee) => employee.department).filter(Boolean))]
  const filtered = useMemo(() => employees.filter((employee) => `${employee.employeeId} ${employee.firstName} ${employee.lastName} ${employee.email}`.toLowerCase().includes(query.toLowerCase()) && (!department || employee.department === department) && (!status || employee.status === status)), [employees, query, department, status])
  const pageSize = 8
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize)
  const remove = async () => { try { await employeeApi.remove(toDelete._id); toast.success(`${employeeName(toDelete)} was removed.`); setToDelete(null); refresh() } catch (requestError) { toast.error(requestError.response?.data?.message || 'Could not delete employee.') } }
  return <><PageHeading eyebrow="People directory" title="Employees" description="Manage your team, employee details, and records." actions={<Link className="button button-primary" to="/employees/create"><Plus size={17} /> Add employee</Link>} />
    {error && <div className="inline-alert"><CircleHelp size={17} /><span>{error}</span><Button variant="secondary" onClick={refresh}>Retry</Button></div>}
    <section className="panel directory-panel"><div className="directory-toolbar"><div className="search-box"><Search size={17} /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1) }} placeholder="Search name, ID, or email" aria-label="Search employees" /></div><div className="filter-controls"><label><SlidersHorizontal size={15} /><select value={department} onChange={(event) => setDepartment(event.target.value)} aria-label="Filter by department"><option value="">All departments</option>{departments.map((item) => <option key={item}>{item}</option>)}</select></label><label><Activity size={15} /><select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status"><option value="">All statuses</option><option>Active</option><option>Inactive</option></select></label></div></div>
      <EmployeeTable employees={visible} loading={loading} onEdit={(employee) => navigate(`/employees/${employee._id}/edit`)} onDelete={setToDelete} />
      <div className="table-pagination"><span>Showing <strong>{filtered.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filtered.length)}</strong> of <strong>{filtered.length}</strong></span><div><button className="pagination-button" disabled={page === 1} aria-label="Previous page" onClick={() => setPage(page - 1)}><ChevronLeft size={16} /></button><span className="page-number">{page} / {pages}</span><button className="pagination-button" disabled={page === pages} aria-label="Next page" onClick={() => setPage(page + 1)}><ChevronRight size={16} /></button></div></div>
    </section>
    {toDelete && <div className="modal-backdrop" role="presentation" onClick={() => setToDelete(null)}><section className="confirm-modal" role="dialog" aria-modal="true" aria-labelledby="delete-title" onClick={(event) => event.stopPropagation()}><div className="modal-icon danger"><X size={20} /></div><h2 id="delete-title">Delete employee?</h2><p>This will permanently remove <strong>{employeeName(toDelete)}</strong> and their employee record.</p><div className="modal-actions"><Button variant="secondary" onClick={() => setToDelete(null)}>Cancel</Button><Button variant="danger" onClick={remove}>Delete employee</Button></div></section></div>}
  </>
}

function RequireAuth({ authenticated, children }) {
  return authenticated ? children : <Navigate to="/login" replace />
}

function AuthPage({ mode, onAuthenticated }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const register = mode === 'register'
  const submit = async (event) => {
    event.preventDefault(); setError(''); setSubmitting(true)
    try {
      const session = register ? await authApi.register({ name, email, password }) : await authApi.login({ email, password })
      localStorage.setItem('magnus-user', JSON.stringify(session.user))
      localStorage.setItem('magnus-token', session.token)
      onAuthenticated()
      toast.success(register ? 'Your account is ready.' : 'Welcome back.')
      navigate('/employees')
    } catch (requestError) { setError(requestError.response?.data?.message || 'The authentication service is unavailable. Check your API configuration.') }
    finally { setSubmitting(false) }
  }
  return <div className="auth-wrap"><form className="panel auth-panel" onSubmit={submit}><div className="auth-brand"><span className="brand-mark">M</span><span>Magnus</span></div><div className="eyebrow">PEOPLE OPERATIONS</div><h1>{register ? 'Create your account' : 'Welcome back'}</h1><p>{register ? 'Register an administrator account to manage your workspace.' : 'Sign in to continue to your employee workspace.'}</p>{register && <label className="form-field"><span>Full name</span><input value={name} onChange={(event) => setName(event.target.value)} required minLength="2" autoComplete="name" /></label>}<label className="form-field"><span>Email address</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" /></label><label className="form-field"><span>Password</span><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={register ? 8 : 1} autoComplete={register ? 'new-password' : 'current-password'} /></label>{error && <div className="form-error">{error}</div>}<Button type="submit" disabled={submitting}>{submitting ? 'Please wait…' : register ? 'Create account' : 'Sign in'}</Button><div className="auth-switch">{register ? 'Already have an account?' : 'New to Magnus?'} <Link to={register ? '/login' : '/register'}>{register ? 'Sign in' : 'Create an account'}</Link></div></form></div>
}

function EmployeeForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(emptyEmployee)
  const [loading, setLoading] = useState(Boolean(id))
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  useEffect(() => { if (!id) return; employeeApi.get(id).then((employee) => setForm({ ...emptyEmployee, ...employee })).catch((error) => setFormError(error.response?.data?.message || 'Could not load employee details.')).finally(() => setLoading(false)) }, [id])
  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value })
  const submit = async (event) => {
    event.preventDefault(); setFormError('')
    const required = ['employeeId', 'firstName', 'lastName', 'email', 'mobile', 'department', 'designation', 'joiningDate']
    if (required.some((key) => !form[key]?.trim())) return setFormError('Please complete all required fields.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setFormError('Enter a valid email address.')
    if (!/^\+?[0-9\s()-]{7,20}$/.test(form.mobile)) return setFormError('Enter a valid mobile number.')
    setSaving(true)
    try { const payload = { ...form, salary: form.salary === '' ? undefined : Number(form.salary) }; if (id) await employeeApi.update(id, payload); else await employeeApi.create(payload); toast.success(id ? 'Employee details updated.' : 'Employee created successfully.'); navigate('/employees') }
    catch (error) { setFormError(error.response?.data?.message || 'Unable to save. Check that the backend is running and try again.') }
    finally { setSaving(false) }
  }
  return <><PageHeading eyebrow="People directory" title={id ? 'Edit employee' : 'Create employee'} description={id ? 'Update this employee’s information.' : 'Add a new person to your organization.'} actions={<Link className="button button-secondary" to="/employees"><ChevronLeft size={16} /> Back to employees</Link>} />
    {loading ? <section className="panel form-panel"><LoadingRows /></section> : <form className="panel form-panel" onSubmit={submit}><div className="form-section"><div className="form-section-heading"><div className="section-icon"><UserRound size={17} /></div><div><h2>Personal information</h2><p>Basic details for this employee profile.</p></div></div><div className="form-grid">{employeeFields.slice(0, 7).map(([name, label, type]) => <FormField key={name} name={name} label={label} type={type} value={form[name]} onChange={updateField} required={['employeeId', 'firstName', 'lastName', 'email', 'mobile'].includes(name)} />)}</div></div><div className="form-section"><div className="form-section-heading"><div className="section-icon"><BriefcaseBusiness size={17} /></div><div><h2>Work information</h2><p>Role, team, compensation, and start date.</p></div></div><div className="form-grid">{employeeFields.slice(7, 12).map(([name, label, type]) => <FormField key={name} name={name} label={label} type={type} value={form[name]} onChange={updateField} required={['department', 'designation', 'joiningDate'].includes(name)} />)}</div></div><div className="form-section address-section"><div className="form-section-heading"><div className="section-icon"><Building2 size={17} /></div><div><h2>Additional details</h2><p>Optional contact and location information.</p></div></div><div className="form-grid"><FormField name="address" label="Address" type="text" value={form.address} onChange={updateField} /><FormField name="salary" label="Annual salary" type="number" value={form.salary} onChange={updateField} /></div></div>{formError && <div className="form-error">{formError}</div>}<div className="form-actions"><Button type="button" variant="secondary" onClick={() => id ? navigate(`/employees/${id}`) : setForm(emptyEmployee)}>Reset</Button><Button type="submit" disabled={saving}>{saving ? 'Saving…' : <><Check size={16} /> {id ? 'Save changes' : 'Create employee'}</>}</Button></div></form>}
  </>
}

function FormField({ name, label, type, value, onChange, required }) {
  const select = type === 'select'
  return <label className="form-field"><span>{label}{required && <i> *</i>}</span>{select ? <select name={name} value={value || ''} onChange={onChange} required={required}><option value="">Select {label.toLowerCase()}</option>{(name === 'gender' ? ['Female', 'Male', 'Non-binary', 'Prefer not to say'] : ['Active', 'Inactive']).map((option) => <option key={option}>{option}</option>)}</select> : <input name={name} type={type} value={value || ''} onChange={onChange} required={required} min={type === 'number' ? 0 : undefined} placeholder={type === 'number' ? '0.00' : undefined} />}</label>
}

function EmployeeDetail() {
  const { id } = useParams()
  const [employee, setEmployee] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => { employeeApi.get(id).then(setEmployee).catch((requestError) => setError(requestError.response?.data?.message || 'Unable to load employee details.')) }, [id])
  if (error) return <><PageHeading eyebrow="People directory" title="Employee profile" /><div className="inline-alert">{error}</div><Link className="text-link" to="/employees">Back to employees</Link></>
  if (!employee) return <section className="panel form-panel"><LoadingRows /></section>
  return <><PageHeading eyebrow="People directory" title="Employee profile" description="Employee details and work information." actions={<><Link className="button button-secondary" to="/employees"><ChevronLeft size={16} /> Back</Link><Link className="button button-primary" to={`/employees/${id}/edit`}><FileText size={16} /> Edit profile</Link></>} /><section className="panel detail-panel"><div className="detail-hero"><span className="avatar avatar-large">{initials(employee)}</span><div><h2>{employeeName(employee)}</h2><p>{employee.designation || 'Team member'}{employee.department ? ` · ${employee.department}` : ''}</p></div><span className={`status-pill ${employee.status?.toLowerCase() === 'active' ? 'status-active' : 'status-inactive'}`}><i />{employee.status || 'Inactive'}</span></div><div className="detail-grid">{[['Employee ID', employee.employeeId], ['Email', employee.email], ['Mobile number', employee.mobile], ['Gender', employee.gender], ['Date of birth', employee.dateOfBirth], ['Department', employee.department], ['Designation', employee.designation], ['Salary', employee.salary ? Number(employee.salary).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }) : '—'], ['Joining date', employee.joiningDate], ['Address', employee.address]].map(([label, value]) => <div className="detail-field" key={label}><span>{label}</span><strong>{value || '—'}</strong></div>)}</div></section></>
}

function SettingsPage({ theme, setTheme, sidebarColor, setSidebarColor, font, setFont }) {
  const { page } = useParams()
  const title = settingsItems.find((label) => pageSlug(label) === page) || 'Settings'
  const [saved, setSaved] = useState(false)
  const [accent, setAccent] = useState(() => localStorage.getItem('magnus-accent') || '#2786b5')
  const save = () => { localStorage.setItem('magnus-accent', accent); localStorage.setItem('magnus-sidebar', sidebarColor); localStorage.setItem('magnus-font', font); document.documentElement.style.setProperty('--primary', accent); setSaved(true); toast.success('Preferences saved.'); setTimeout(() => setSaved(false), 1800) }
  useEffect(() => { document.documentElement.style.setProperty('--primary', localStorage.getItem('magnus-accent') || '#2786b5') }, [])
  return <><PageHeading eyebrow="Workspace preferences" title={title} description="Manage your workspace preferences." /><section className="panel settings-panel">{page === 'theme-settings' ? <><div className="settings-row"><div><strong>Appearance</strong><p>Choose the look that works best for you.</p></div><div className="segmented-control"><button className={theme === 'light' ? 'selected' : ''} onClick={() => setTheme('light')}><Activity size={15} /> Light</button><button className={theme === 'dark' ? 'selected' : ''} onClick={() => setTheme('dark')}><Palette size={15} /> Dark</button></div></div><div className="settings-row"><div><strong>Primary color</strong><p>Set the accent color used throughout Magnus.</p></div><label className="color-setting"><input type="color" value={accent} onChange={(event) => setAccent(event.target.value)} /><span>{accent.toUpperCase()}</span></label></div><div className="settings-row"><div><strong>Sidebar color</strong><p>Choose the navigation background color.</p></div><label className="color-setting"><input type="color" value={sidebarColor} onChange={(event) => setSidebarColor(event.target.value)} /><span>{sidebarColor.toUpperCase()}</span></label></div><div className="settings-row"><div><strong>Interface font</strong><p>Typography for your dashboard.</p></div><select className="setting-select" value={font} onChange={(event) => setFont(event.target.value)}><option>Inter</option><option>Arial</option><option>Georgia</option></select></div></> : page === 'profile-settings' ? <><div className="settings-row"><div><strong>Profile</strong><p>Update your administrator profile details.</p></div><span className="setting-value">Jordan Davis</span></div><div className="settings-row"><div><strong>Email address</strong><p>Account notifications will be sent here.</p></div><span className="setting-value">Administrator account</span></div></> : <><div className="settings-row"><div><strong>Workspace name</strong><p>The name displayed in your navigation.</p></div><span className="setting-value">Magnus HQ</span></div><div className="settings-row"><div><strong>Language</strong><p>Language used for dates and formatting.</p></div><span className="setting-value">English (United States)</span></div><div className="settings-row"><div><strong>Time zone</strong><p>Used for activity timestamps.</p></div><span className="setting-value">Pacific Time (UTC−08:00)</span></div></>}<div className="settings-actions"><Button onClick={save}>{saved ? <><Check size={16} /> Saved</> : 'Save preferences'}</Button></div></section></>
}

function NotFound() { return <div className="not-found"><div className="empty-icon"><CircleHelp size={22} /></div><h1>Page not found</h1><p>That page isn’t part of this workspace.</p><Link className="button button-primary" to="/">Return home</Link></div> }

export default App
