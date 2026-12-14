import {LuArrowRightLeft, LuBan, LuBanknote, LuCloudUpload, LuDatabase, LuDock, LuLayoutDashboard, LuMessageSquareMore, LuMonitorSmartphone, LuScrollText, LuServer, LuSettings, LuShield, LuShieldCheck, LuSmartphone, LuUsersRound} from "react-icons/lu";
import { MdGroups, MdHourglassTop, MdKey, MdMemory, MdPayments } from "react-icons/md";
import { PiBookOpenTextBold } from "react-icons/pi";

export const navItems = [
    {id: 1, title: "Overview & KPIs", mobileTitle: "Overview", icon: LuLayoutDashboard, href: "/", section: "core", end: true},
    {id: 2, title: "Users & Access", mobileTitle: "Users", icon: LuUsersRound, href: "/users", section: "core",},
    {id: 3, title: "Infrastructure", mobileTitle:"infra", icon: LuServer, href: "/infrastructure", section: "core",},
    {id: 4, title: "Billing & Plans", mobileTitle: "Billing", icon: LuDock, href: "/billing", section: "core",},
    {id: 5, title: "Documentation", icon: PiBookOpenTextBold, href: "/documentation", section: "secondary",},
    {id: 6, title: "Settings", icon: LuSettings, href: "/settings", section: "secondary",}
];

export const overViewCard = [
    {id: 1, title: "Monthly Recurring Rev", icon: MdPayments, figure:" $184,920", percent: "+14.2%", description: "vs. $161,890 prior 30-day baseline", style: {w: "40", bg: "chart.accent"}, tagColor: {bg: "success.light", color: "success.dark"}},
    {id: 2, title: "Active Complete Nodes", icon: LuServer, figure: "1,420", percent: "99.98% SLA", description: "1,418 online • 2 cold reserves standby", style: { w: "52", bg: "success.default"}, tagColor: {bg: "success.soft", color: "brand.primary"}},
    {id: 3, title: "Total Managed Users", icon: LuUsersRound, figure: "48,210", percent: "+8.4%", description: "3,420 federated enterprise SAML IDs", style: {w: "32", bg: "brand.secondary"}, tagColor: {bg: "success.light", color: "success.dark"}},
    {id: 4, title: "Incident Status", icon: LuShieldCheck, figure: "0 Active", percent: "3 Mitigated (7d)", description: "All boundary nodes operational", style: {w: "64", bg: "success.default"}, tagColor: {bg: "bg.muted", color: "text.muted"}}
];

export const chartData = [
    { id: 1, date: "Oct 01", throughput: 3.2, revenue: 2.1 },
    { id: 3, date: "Oct 07", throughput: 3.3, revenue: 2.8 },
    { id: 5, date: "Oct 14", throughput: 3.1, revenue: 3.0 },
    { id: 7, date: "Oct 21", throughput: 5.1, revenue: 4.0 },
    { id: 9, date: "Oct 28", throughput: 3.8, revenue: 4.1 },
    { id: 10, date: "Oct 31", throughput: 5.3, revenue: 4.8 },
];

export const regionalDistribution = [
    {id: 1, region: "us-east-1", location: "N. Virginia", nodes: "596", percent: "42", avgLatency: "18", style: {bg: "brand.primary", w: "40"}},
    {id: 2, region: "eu-central-1", location: "Frankfurt", nodes: "440", percent: "31", avgLatency: "24", style: {bg: "chart.primary", w: "32"} },
    {id: 3, region: "ap-east-1", location: "Hong Kong", nodes: "384", percent: "27", avgLatency: "38", style: {bg: "chart.accent", w: "24"}},
];

export const auditField = [
    {id: 1, name: "Marcus Chen", email: "m.chen@aura.sys", event: "API Key Rotated", target: "key_sec_99a8", status: "Success", style: {color: "success.dark", bg: "success.light"} },
    {id: 2, name: "Elena Vance", email: "e.vance@aura.sys", event: "Tier Upgraded", target: "org_fin_4188", status: "Applied",  style: {color: "brand.primary", bg: "success.soft"}}, 
    {id: 3, name: "Aura Daemon", email: "auto-policy-daemon", event: "SSO Policy Enforced", target: "sec_grp_009", status: "Automated", style: {color: "text.muted", bg: "success.soft"} }, /* "text.muted" */
    {id: 4, name: "Julian Barnes", email: "j.barnes@aura.sys", event: "Firewall Rule Added", target: "fw_rule_881", status: "Enforced", style: {color: "success.dark", bg: "success.light"}},
];

export const usersCard = [
    {id: 1, title: "Total Accounts", icon: MdGroups, figure:" 48,210", percent: "+3.8%", description: "Across 12 global regions", text:"99.4% Verified", tagColor: {bg: "success.light", color: "success.dark"}, textColor: "success.default"},
    {id: 2, title: "Active Live Sessions", icon: LuMonitorSmartphone, figure:"3,842", percent: "", description: "OIDC SSO Sessions", text:"Peak 4,120", tagColor: {bg: "transparent"}, textColor: "text.muted"},
    {id: 3, title: "Super Admins", icon: LuShieldCheck, figure:"14", percent: "Hard-Capped", description: "Hardware FIDO2 Required", text:"100% Compliant", tagColor: {bg: "chart.grid", color: "text.muted"}, textColor: "success.default"},
    {id: 4, title: "Pending Approvals", icon: MdHourglassTop, figure:"6", percent: "Awaiting IAM Lead", description: "Oldest invite: 14h ago", text:"Review (6)", tagColor: {bg: "error.light", color: "error.dark"}, textColor: "brand.primary"},
];

export const usersTable = [
    {id: 1, avatar:"/public/images/avatar-marcus.png",  name: "Dr. Marcus Brody", email: "brody.m@aura-systems.internal", dept: " SecOps Core · SFO", role: "Super Admin", MFAstatus: "FIDO2 Enforced", icon: LuShield, activeTime: "3 mins ago", ipAddress: "192.88.99.14", country: "US", activeStatus: "Active", badgeStyle: {color: "success.default", bg: "success.soft"}, avatarStyle: {color: "brand.primary", bg: "chart.grid"}},

    {id: 2, avatar: "/public/images/avatar-astrid.png", name: "Astrid Lindholm", email: "astrid.l@aura-systems.internal", dept: "Cluster Infrastructure · ARN", role: "Devops Engineer", MFAstatus: "Hardware Enforced", icon: MdKey, activeTime: "18 mins ago", ipAddress: "84.22.10.4", country: "EU", activeStatus: "Active", badgeStyle: {color: "success.default", bg: "success.soft"}, avatarStyle: {color: "brand.secondary", bg: "bg.hover"}},

    {id: 3, avatar: "KS", name: "Karan Sharma", email: "sharma.k@aura-systems.internal", dept: "Compliance & Risk · DEL", role: "Security Auditor", MFAstatus: "TOTP Authenticated", icon: LuSmartphone, activeTime: "2 hours ago", ipAddress: "49.207.51.1", country: "IN", activeStatus: "Active", badgeStyle: {color: "success.default", bg: "success.soft"}, avatarStyle: {color: "brand.primary", bg: "chart.grid"}, roleStyle: {color: "success.default", bg: "success.soft"}},

    {id: 4, avatar: "/public/images/avatar-theresa.png", name: "Theresa Mayhew", email: "t.mayhew@aura-systems.internal", dept: "Data Analytics · LHRL", role: "Read-only", MFAstatus: "SMS Verified", icon: LuMessageSquareMore, activeTime: "5 hours ago", ipAddress: "185.12.33.91", country: "UK", activeStatus: "Active", badgeStyle: {color: "brand.secondary", bg: "chart.grid"}, avatarStyle: {color: "brand.primary", bg: "chart.grid"}, roleStyle: {bg: "bg.hover", color: "text.muted"}},  /* color: chart.accent bg: chart.secondary */

    {id: 5, avatar:"GB", name: "Gavin Belson", email: "g.belson@aura-systems.internal", dept: "Dept: Core Platform · JFK", role: "Devops Engineer", MFAstatus: "Revoked", icon: LuBan, activeTime: "14 days ago", ipAddress: "Flagged Anomaly", country: "", activeStatus: "Inactive", badgeStyle: {color: "error.dark", bg: "error.light"}, avatarStyle: {color: "bg.surface", bg: "error.default"}, roleStyle: {bg: "bg.hover", color: "text.subtle"}},  
];

export const matrixdata = [
    {id: 1, icon: LuCloudUpload, title: "Cloud Deployments", description: "K8s Clusters & Mesh Pods", badgeText: "Full (Read/Write)", iconColor: "chart.accent"},
    {id: 2, icon: LuBanknote, title: "Billing & Invoicing", description: "Cost Allocations & Budgets", badgeText: "Full Manage", iconColor: "text.secondary"},
    {id: 3, icon: LuScrollText, title: "Audit Logs & SIEM", description: "Realtime Ingest & Forensics", badgeText: "Global Read", iconColor: "success.default"},
    {id: 4, icon: MdKey, title: "IAM Policies & OIDC", description: "IAM Policies & OIDC", badgeText: "Admin Author", iconColor: "brand.secondary"},
];

export const metricsCard = [
  {
    id: "cpu", title: "CPU UTILIZATION", value: "42.8%", badge: "+1.2%", subtitle: "1,420 nodes", type: "line", chartData: [ { value: 11 }, { value: 15 }, { value: 10 }, { value: 17 }, { value: 18 }, { value: 13 }, { value: 21 }, { value: 26 }, { value: 22 }, { value: 30 }, { value: 27 },  { value: 29 }], footer: ["Load 0.42", "Peak 68.1%"],
  },

  { 
    id: "memory", title: "MEMORY ALLOCATION", value: "68.4%", badge: "Optimal", badgeColor: "blue", subtitle: "87.5 / 128 TB", type: "progress", progress: 68.4, segments: [
      {label: "Resident 66.5T", value: 51.95, color: "#00a6df"},
      {label: "Cache 21.0T", value: 16.4, color: "#bcb5ff"}], footer: ["Free: 40.5 TB", "Swap: 0.0%"],
  },

  {
    id: "network",  title: "NETWORK IOPS", value: "14.2 / 28.5", badge: "42.7 Gbps", subtitle: "in / out Gbps", type: "network", chartData: [ { incoming: 4, outgoing: 0 }, { incoming: 2, outgoing: 0 }, { incoming: 10, outgoing: 7 }, { incoming: 5, outgoing: 2 }, { incoming: 17, outgoing: 8 }, { incoming: 12, outgoing: 9 }, { incoming: 26, outgoing: 19 }, { incoming: 22, outgoing: 15 }, { incoming: 29, outgoing: 22 }, { incoming: 31, outgoing: 28 }],footer: ["Packet Loss 0.00%", "TCP Conns 182k"],
  },

  {
    id: "errors", title: "ERROR RATE (5XX)", value: "0.002%", badge: "-0.004%", subtitle: "SLA: <0.05%", type: "bar", chartColor: {default: "success.light", active: "success.default"}, chartData: [{ value: 32 }, { value: 24 }, { value: 36 }, { value: 20 }, { value: 28 }, { value: 16 }, { value: 40 }, { value: 24 }, { value: 20 }, { value: 16 }, { value: 24 }, { value: 12 },], footer: ["0 incidents open", "Avg 18 errors/h"],
  },
];

export const metricTable = [
    {id: 1, regionProduction: "us-east-prod-01", status: "Primary", VPCId: "10.240.0.0/16",  region: "AWS us-east-1 (N. Virginia)", engine: "Kubernetes v1.29.3-eks", nodes: "480 / 480 Nodes", unit: "100% capacity ready", CPUPercent: "41%", memory: "43%", badgeColor: "green", memColor: "brand.secondary"},
    {id: 2, regionProduction: "eu-west-prod-02", status: "Replica", VPCId: "10.244.0.0/16",  region: "GCP europe-west3 (Frankfurt)", engine: "Kubernetes v1.29.1-gke", nodes: "360 / 360 Nodes", unit: "Zero throttled pods", CPUPercent: "38%", memory: "58%", badgeColor: "gray", memColor: "chart.accent"},
    {id: 3, regionProduction: "ap-southeast-01", status: "Autoscaling", VPCId: "10.248.0.0/16",  region: "AWS ap-southeast-1 (Singapore)", engine: "Kubernetes v1.28.8-eks", nodes: "280 / 320 Nodes", unit: "+40 provisioning", CPUPercent: "86%", memory: "79%", badgeColor: "blue", memColor: "brand.primary"},
];

export const liveStreamData = [
    {id: 1, status: "Warning", time: "2m", title: "HPA Scale Trigger Executed", description: "Deployment ap-southeast-ingress-mesh  expanded from 18 to 28 pods following a traffic burst of 48k req/sec.", version: "Cluster: ap-southeast-01", action: "View Trace →", badgeColor: "chart.accent"},
    {id: 2, status: "Resolved", time: "14m", title: "OOMKilled Container Recovered", description: "Pod  auth-session-worker-7c9ff restarted via backoff-limit on node node-089-east. RSS stabilized at 3.2GB.", version: "Cluster: us-east-prod-01", action: "Auto-healed", badgeColor: "success.default"},
    {id: 3, status: "Info", time: "32m", title: "Automated Security Audit Passed", description: "Trivy vulnerability daemon verified 84 image digests. 0 CVEs classified Critical or High across the running namespaces.", version: "Scanner: v2.44", action: "All passes verified", badgeColor: "text.secondary"}, 
    {id: 4, status: "Resolved", time: "1h", title: "BGP Peer Anycast Reconvergence", description: "Frankfurt transit router failover completed in 180ms. Inter-DC tunnels operational on backup link.", version: "Edge: FRA-02", action: "Latency Normal", badgeColor: "success.default"},
];

export const latencyData = [
    {id: 1, text: "North America (N. Virginia & Oregon)", time: "12ms", width: "40.69px", color: "success.default"},
    {id: 2, text: "Europe (Frankfurt & London)", time: "24ms", width: "81.38px", color: "chart.secondary"},
    {id: 3, text: "Asia-Pacific (Singapore & Tokyo)", time: "64ms", width: "197.66px", color: "brand.primary"},
];

export const infraCards = [
    {id: 1, icon: MdMemory, name: "Compute Hours", percentUsed: "71%", figure: "42,500", outOf: "60,000 hrs", remaining: "17,500 hrs", type: "Tier: Ultra-HPC", color: "brand.secondary"},/* chart.secondary */
    {id: 2, icon: LuDatabase, name: "High-Speed Storage", percentUsed: "68%", figure: "8.2 TB", outOf: "12.0 TB NVMe", remaining: "3.8 TB", type: "Multi-AZ Replicated", color: "chart.accent"},
    {id: 3, icon: LuArrowRightLeft, name: "Dedicated API Calls", percentUsed: "82%", figure: "82.0 M", outOf: "100.0 M reqs", remaining: "18.0 M", type: "Throttle Protected", color: "success.default"}
];

export const billingTable = [
    {id: "#INV-2025-09", period: "Sep 01, 2025 - Sep 30, 2025", amount: "$14,500.00", status: "Paid"},
    {id: "#INV-2025-08", period: "Aug 01, 2025 - Aug 31, 2025", amount: "$14,500.00", status: "Paid"},
    {id: "#INV-2025-07", period: "Jul 01, 2025 - Jul 31, 2025", amount: "$14,840.12", status: "Paid"},
    {id: "#INV-2025-06", period: "Jun 01, 2025 - Jun 30, 2025", amount: "$14,500.00", status: "Paid"},
    {id: "#ADJ-2025-05", period: "May Cluster Rebalancing", amount: "-$320.00", status: "Credit Refund"}
]