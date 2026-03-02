import React, { useState } from "react";

const nodeStyles = {
  start: { bg: "#1e293b", text: "#fff", border: "#1e293b" },
  check: { bg: "#fef3c7", text: "#92400e", border: "#f59e0b" },
  block: { bg: "#fee2e2", text: "#991b1b", border: "#ef4444" },
  proceed: { bg: "#d1fae5", text: "#065f46", border: "#10b981" },
  end: { bg: "#dbeafe", text: "#1e40af", border: "#3b82f6" },
  action: { bg: "#f3e8ff", text: "#6b21a8", border: "#a855f7" },
};

const Diamond = ({ x, y, w, h, label, sublabel }) => (
  <g>
    <polygon
      points={`${x},${y - h / 2} ${x + w / 2},${y} ${x},${y + h / 2} ${x - w / 2},${y}`}
      fill={nodeStyles.check.bg}
      stroke={nodeStyles.check.border}
      strokeWidth="2"
    />
    <text x={x} y={sublabel ? y - 6 : y + 1} textAnchor="middle" fontSize="11" fontWeight="600" fill={nodeStyles.check.text}>
      {label}
    </text>
    {sublabel && (
      <text x={x} y={y + 10} textAnchor="middle" fontSize="9" fill={nodeStyles.check.text}>
        {sublabel}
      </text>
    )}
  </g>
);

const Rect = ({ x, y, w, h, label, sublabel, type = "proceed", rx = 8 }) => (
  <g>
    <rect
      x={x - w / 2} y={y - h / 2} width={w} height={h} rx={rx}
      fill={nodeStyles[type].bg} stroke={nodeStyles[type].border} strokeWidth="2"
    />
    <text x={x} y={sublabel ? y - 4 : y + 1} textAnchor="middle" fontSize="10" fontWeight="600" fill={nodeStyles[type].text}>
      {label}
    </text>
    {sublabel && (
      <text x={x} y={y + 12} textAnchor="middle" fontSize="9" fill={nodeStyles[type].text}>
        {sublabel}
      </text>
    )}
  </g>
);

const Arrow = ({ x1, y1, x2, y2, label, color = "#94a3b8", labelSide = "right" }) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const markerId = `arrow-${color.replace('#', '')}`;
  return (
    <g>
      <defs>
        <marker id={markerId} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill={color} />
        </marker>
      </defs>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.5" markerEnd={`url(#${markerId})`} />
      {label && (
        <text
          x={x1 === x2 ? (labelSide === "left" ? mx - 12 : mx + 12) : mx}
          y={y1 === y2 ? my - 6 : my}
          textAnchor={x1 === x2 ? (labelSide === "left" ? "end" : "start") : "middle"}
          fontSize="9" fontWeight="bold" fill={color === "#94a3b8" ? "#64748b" : color}
        >
          {label}
        </text>
      )}
    </g>
  );
};

function renderOverview() {
  return (
    <svg viewBox="0 0 800 520" width="100%" height="100%">
      <rect width="800" height="520" fill="#f8fafc" rx="12" />
      <text x="400" y="40" textAnchor="middle" fontSize="18" fontWeight="700" fill="#1e293b">Account Closure Flow — Overview</text>

      <Rect x={400} y={80} w={200} h={36} label="Customer Requests Closure" type="start" rx={18} />
      <Arrow x1={400} y1={98} x2={400} y2={130} />

      <Rect x={400} y={150} w={260} h={50} label="Phase 1: Identity & Account Status" sublabel="Primary Accountholder? Account Frozen?" type="check" rx={6} />
      <Arrow x1={400} y1={175} x2={400} y2={210} label="Pass" color="#10b981" />

      <Rect x={400} y={230} w={260} h={50} label="Phase 2: Balance Validation" sublabel="Available Balance / Current Balance" type="check" rx={6} />
      <Arrow x1={400} y1={255} x2={400} y2={290} label="Pass" color="#10b981" />

      <Rect x={400} y={310} w={260} h={50} label="Phase 3: Transaction & Dependency Checks" sublabel="Holds, Cards, Funding, ACH, Deposits..." type="check" rx={6} />
      <Arrow x1={400} y1={335} x2={400} y2={370} label="Pass" color="#10b981" />

      <Rect x={400} y={390} w={260} h={50} label="Phase 4: Third-Party & Final" sublabel="Disputes, Wise/Stripe, Provisional Credit" type="check" rx={6} />
      <Arrow x1={400} y1={415} x2={400} y2={450} label="Pass" color="#10b981" />

      <Rect x={400} y={475} w={200} h={36} label="✅ Account Closed" type="end" rx={18} />

      <Arrow x1={530} y1={150} x2={660} y2={150} label="Block ✕" color="#ef4444" />
      <Rect x={710} y={150} w={100} h={30} label="Denied" type="block" />
      <Arrow x1={530} y1={230} x2={660} y2={230} label="Block ✕" color="#ef4444" />
      <Rect x={710} y={230} w={100} h={30} label="Action Req." type="block" />
      <Arrow x1={530} y1={310} x2={660} y2={310} label="Block ✕" color="#ef4444" />
      <Rect x={710} y={310} w={100} h={30} label="Wait / Block" type="block" />
      <Arrow x1={530} y1={390} x2={660} y2={390} label="Block ✕" color="#ef4444" />
      <Rect x={710} y={390} w={100} h={30} label="Wait / Block" type="block" />
    </svg>
  );
}

function renderPhase1() {
  return (
    <svg viewBox="0 0 800 460" width="100%" height="100%">
      <rect width="800" height="460" fill="#f8fafc" rx="12" />
      <text x="400" y="35" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1e293b">Phase 1: Identity & Account Status Checks</text>

      <Rect x={400} y={70} w={220} h={34} label="Customer Requests Closure" type="start" rx={17} />
      <Arrow x1={400} y1={87} x2={400} y2={130} />

      <Diamond x={400} y={165} w={260} h={70} label="Primary Accountholder?" />
      <Arrow x1={400} y1={200} x2={400} y2={250} label="Yes" color="#10b981" />
      <Arrow x1={530} y1={165} x2={660} y2={165} label="No" color="#ef4444" />
      <Rect x={720} y={165} w={110} h={34} label="❌ Closure Denied" type="block" />

      <Diamond x={400} y={290} w={220} h={70} label="Account Frozen?" />
      <Arrow x1={400} y1={325} x2={400} y2={380} label="No" color="#10b981" />
      <Arrow x1={510} y1={290} x2={660} y2={290} label="Yes" color="#ef4444" />
      <Rect x={720} y={290} w={110} h={34} label="❌ Closure Denied" type="block" />

      <Rect x={400} y={410} w={250} h={36} label="✅ Proceed to Balance Checks" type="proceed" rx={8} />
    </svg>
  );
}

function renderPhase2() {
  return (
    <svg viewBox="0 0 850 560" width="100%" height="100%">
      <rect width="850" height="560" fill="#f8fafc" rx="12" />
      <text x="425" y="35" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1e293b">Phase 2: Balance Validation</text>

      <Rect x={425} y={65} w={230} h={32} label="From Phase 1 ✅" type="proceed" rx={16} />
      <Arrow x1={425} y1={81} x2={425} y2={120} />

      <Diamond x={425} y={155} w={250} h={68} label="Available Balance > 0?" />
      <Arrow x1={425} y1={189} x2={425} y2={235} label="No" color="#10b981" />
      <Arrow x1={550} y1={155} x2={690} y2={155} label="Yes" color="#ef4444" />
      <Rect x={755} y={155} w={150} h={40} label="❌ Withdraw Funds" sublabel="before closure" type="block" />

      <Diamond x={425} y={275} w={250} h={68} label="Available Balance < 0?" />
      <Arrow x1={425} y1={309} x2={425} y2={350} label="No (= 0)" color="#10b981" />
      <Arrow x1={550} y1={275} x2={690} y2={275} label="Yes" color="#ef4444" />
      <Rect x={755} y={275} w={150} h={40} label="❌ Settle Overdraft" sublabel="/ negative balance" type="block" />

      <Rect x={425} y={375} w={200} h={32} label="Available Balance = 0 ✅" type="proceed" rx={6} />
      <Arrow x1={425} y1={391} x2={425} y2={420} />

      <Diamond x={425} y={455} w={250} h={68} label="Current Balance > 0?" />
      <Arrow x1={425} y1={489} x2={425} y2={530} label="No (= 0)" color="#10b981" />
      <Arrow x1={550} y1={455} x2={690} y2={455} label="Yes" color="#ef4444" />
      <Rect x={755} y={455} w={120} h={34} label="Contact Support" type="block" />

      <Rect x={425} y={540} w={280} h={32} label="✅ Proceed to Transaction & Dependency Checks" type="proceed" rx={8} />
    </svg>
  );
}

function renderPhase3() {
  return (
    <svg viewBox="0 0 900 750" width="100%" height="100%">
      <rect width="900" height="750" fill="#f8fafc" rx="12" />
      <text x="420" y="30" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1e293b">Phase 3: Transaction & Dependency Checks</text>

      <Rect x={400} y={58} w={220} h={28} label="From Phase 2 ✅" type="proceed" rx={14} />
      <Arrow x1={400} y1={72} x2={400} y2={100} />

      <Diamond x={400} y={132} w={200} h={58} label="Hold > 0?" />
      <Arrow x1={400} y1={161} x2={400} y2={195} label="No" color="#10b981" />
      <Arrow x1={500} y1={132} x2={650} y2={132} label="Yes" color="#ef4444" />
      <Rect x={760} y={132} w={200} h={36} label="❌ Wait for settlement" sublabel="Direct to txn page" type="block" />

      <Diamond x={400} y={228} w={230} h={58} label="Active Credit Card?" />
      <Arrow x1={400} y1={257} x2={400} y2={290} label="No" color="#10b981" />
      <Arrow x1={515} y1={228} x2={650} y2={228} label="Yes" color="#ef4444" />
      <Rect x={760} y={228} w={200} h={36} label="❌ Close card first" sublabel="(0 balance) or contact support" type="block" />

      <Diamond x={400} y={323} w={240} h={58} label="Active/Outstanding" sublabel="Funding?" />
      <Arrow x1={400} y1={352} x2={400} y2={385} label="No" color="#10b981" />
      <Arrow x1={520} y1={323} x2={650} y2={323} label="Yes" color="#ef4444" />
      <Rect x={760} y={323} w={200} h={36} label="❌ Block — Contact Support" type="block" />

      <Diamond x={400} y={418} w={250} h={58} label="ACH Initiated/" sublabel="Approved?" />
      <Arrow x1={400} y1={447} x2={400} y2={480} label="No" color="#10b981" />
      <Arrow x1={525} y1={418} x2={650} y2={418} label="Yes" color="#ef4444" />
      <Rect x={760} y={418} w={200} h={36} label="❌ Wait 4 days or" sublabel="until Settled/Rejected" type="block" />

      <Diamond x={400} y={513} w={250} h={58} label="Remote Deposit" sublabel="Pending?" />
      <Arrow x1={400} y1={542} x2={400} y2={575} label="No" color="#10b981" />
      <Arrow x1={525} y1={513} x2={650} y2={513} label="Yes" color="#ef4444" />
      <Rect x={760} y={513} w={200} h={36} label="❌ Wait 4 days or" sublabel="until Deposited/Rejected" type="block" />

      <Diamond x={400} y={608} w={260} h={58} label="Outstanding" sublabel="Provisional Credit > 0?" />
      <Arrow x1={400} y1={637} x2={400} y2={670} label="No" color="#10b981" />
      <Arrow x1={530} y1={608} x2={650} y2={608} label="Yes" color="#ef4444" />
      <Rect x={760} y={608} w={200} h={36} label="❌ Wait 2-4 days" sublabel="for settlement" type="block" />

      <Rect x={400} y={700} w={260} h={32} label="✅ Proceed to Phase 4: Final Checks" type="proceed" rx={8} />
    </svg>
  );
}

function renderPhase4() {
  return (
    <svg viewBox="0 0 850 520" width="100%" height="100%">
      <rect width="850" height="520" fill="#f8fafc" rx="12" />
      <text x="400" y="32" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1e293b">Phase 4: Disputes & Third-Party Dependencies</text>

      <Rect x={400} y={62} w={220} h={28} label="From Phase 3 ✅" type="proceed" rx={14} />
      <Arrow x1={400} y1={76} x2={400} y2={108} />

      <Diamond x={400} y={142} w={260} h={62} label="Disputes Pending/" sublabel="Uploaded/Contacted?" />
      <Arrow x1={400} y1={173} x2={400} y2={215} label="No" color="#10b981" />
      <Arrow x1={530} y1={142} x2={660} y2={142} label="Yes" color="#ef4444" />
      <Rect x={760} y={142} w={160} h={40} label="❌ Wait or Cancel" sublabel="dispute first" type="block" />

      <Diamond x={400} y={252} w={260} h={62} label="Wise Payment" sublabel="in Progress?" />
      <Arrow x1={400} y1={283} x2={400} y2={320} label="No" color="#10b981" />
      <Arrow x1={530} y1={252} x2={660} y2={252} label="Yes" color="#f59e0b" />
      <Rect x={755} y={252} w={140} h={34} label="⚠ Rule Pending" sublabel="definition" type="action" />

      <Diamond x={400} y={356} w={260} h={62} label="Stripe Payment" sublabel="in Progress?" />
      <Arrow x1={400} y1={387} x2={400} y2={425} label="No" color="#10b981" />
      <Arrow x1={530} y1={356} x2={660} y2={356} label="Yes" color="#f59e0b" />
      <Rect x={755} y={356} w={140} h={34} label="⚠ Rule Pending" sublabel="definition" type="action" />

      <Rect x={400} y={460} w={220} h={40} label="✅ Account Closed" type="end" rx={20} />
    </svg>
  );
}

export default function App() {
  const [phase, setPhase] = useState(0);

  const phases = [
    "Overview",
    "Phase 1: Identity & Account Status",
    "Phase 2: Balance Validation",
    "Phase 3: Transaction & Dependency Checks",
    "Phase 4: Third-Party & Final"
  ];

  const renderers = [renderOverview, renderPhase1, renderPhase2, renderPhase3, renderPhase4];

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: "#f1f5f9", minHeight: "100vh", padding: "16px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#1e293b", textAlign: "center", marginBottom: 4 }}>
          Account Closure Flow — Fintech
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, marginBottom: 16 }}>
          Navigate through each phase of the account closure validation process
        </p>

        {/* Phase tabs */}
        <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap", justifyContent: "center" }}>
          {phases.map((p, i) => (
            <button
              key={i}
              onClick={() => setPhase(i)}
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                border: phase === i ? "2px solid #3b82f6" : "1px solid #cbd5e1",
                background: phase === i ? "#dbeafe" : "#fff",
                color: phase === i ? "#1e40af" : "#475569",
                fontWeight: phase === i ? 700 : 500,
                fontSize: 12,
                cursor: "pointer",
                transition: "all 0.15s"
              }}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Diagram */}
        <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.1)", padding: 8, overflow: "auto" }}>
          {renderers[phase]()}
        </div>

        {/* Legend */}
        <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 14, flexWrap: "wrap" }}>
          {[
            { color: "#fef3c7", border: "#f59e0b", label: "Decision Check" },
            { color: "#d1fae5", border: "#10b981", label: "Proceed / Pass" },
            { color: "#fee2e2", border: "#ef4444", label: "Block / Action Required" },
            { color: "#f3e8ff", border: "#a855f7", label: "Pending Rule" },
            { color: "#dbeafe", border: "#3b82f6", label: "Closure Complete" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#475569" }}>
              <div style={{ width: 14, height: 14, borderRadius: 3, background: item.color, border: `2px solid ${item.border}` }} />
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}