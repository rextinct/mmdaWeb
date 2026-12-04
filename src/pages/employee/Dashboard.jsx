import { Link } from "react-router-dom";
import { CalendarDays, Megaphone, LifeBuoy, ClipboardCheck, ArrowRight } from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";
import Button from "../../components/Button";
import { PtHead, Badge, LEAVE_TONE } from "../../components/portal/PortalUI";
import { useAuth } from "../../context/AuthContext";
import { usePortalData } from "../../context/PortalDataContext";
import { ANNOUNCEMENTS } from "../../utils/employeePortalData";
import { formatDate } from "../../utils/portalDates";

const BASE = "/employee/portal";

export default function Dashboard() {
  usePageTitle("Employee Dashboard");
  const { user } = useAuth();
  const { balances, myLeave, myTickets, unreadCount, pendingApprovals, isRead } = usePortalData();

  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const vacation = balances.find((b) => b.type === "Vacation");

  const stats = [
    { icon: CalendarDays, value: vacation.remaining, label: "Vacation days left", to: `${BASE}/leave` },
    { icon: ClipboardCheck, value: myLeave.filter((r) => r.status === "pending").length, label: "Pending leave requests", to: `${BASE}/leave` },
    { icon: Megaphone, value: unreadCount, label: "Unread announcements", to: `${BASE}/announcements` },
    { icon: LifeBuoy, value: myTickets.filter((t) => t.status !== "Closed").length, label: "Open IT tickets", to: `${BASE}/support` },
  ];
  const latest = [...ANNOUNCEMENTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <>
      <PtHead
        title={`${greet}, ${user.name.split(" ")[0]}`}
        sub={`${user.position} - ${user.division}`}
        action={<Button to={`${BASE}/leave`} size="lg">File a leave request</Button>}
      />

      {pendingApprovals.length > 0 && (
        <div className="pt-card pt-alert">
          <ClipboardCheck size={16} />
          <span><b>{pendingApprovals.length} leave request(s)</b> are waiting for your approval.</span>
          <Link className="pt-link" to={`${BASE}/leave`}>Review now</Link>
        </div>
      )}

      <div className="pt-stats">
        {stats.map(({ icon: Icon, value, label, to }) => (
          <Link className="pt-stat" to={to} key={label}>
            <Icon size={18} />
            <b>{value}</b>
            <span>{label}</span>
          </Link>
        ))}
      </div>

      <div className="pt-two">
        <section className="pt-card">
          <h3>Latest announcements</h3>
          {latest.map((a) => (
            <div className="pt-li" key={a.id}>
              <div>
                <b>{a.title}</b>
                <span>{formatDate(a.date)} - {a.category}</span>
              </div>
              {!isRead(a.id) && <Badge tone="warn">New</Badge>}
            </div>
          ))}
          <Link className="pt-more" to={`${BASE}/announcements`}>View all <ArrowRight size={12} /></Link>
        </section>

        <section className="pt-card">
          <h3>My recent leave</h3>
          {myLeave.length === 0 && <p className="pt-hint">No leave requests yet.</p>}
          {myLeave.slice(0, 3).map((r) => (
            <div className="pt-li" key={r.id}>
              <div>
                <b>{r.type} leave - {r.days} day(s)</b>
                <span>{formatDate(r.from)} to {formatDate(r.to)}</span>
              </div>
              <Badge tone={LEAVE_TONE[r.status]}>{r.status}</Badge>
            </div>
          ))}
          <Link className="pt-more" to={`${BASE}/leave`}>Manage leave <ArrowRight size={12} /></Link>
        </section>
      </div>
    </>
  );
}
