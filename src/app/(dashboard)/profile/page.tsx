"use client";

import { User, Building2, MapPin, Mail, CreditCard, Landmark, Mic, Shield, Edit3 } from "lucide-react";
import { useOnboarding } from "../../context/OnboardingContext";
import LogOutButton from "../../components/auth/LogOutButton";
import { CardHeader, PageHeader } from "../../components/CardHeader";
import { ConnectedAppsSection } from "../../components/apps/YourApps";

/* Same edit button as before (it has no action yet), now placed in the card header. */
function EditButton() {
  return (
    <button
      className="pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:opacity-80"
      style={{ background: "var(--bg-pill)", color: "var(--text-dimmed)" }}
      title="Edit"
      aria-label="Edit"
    >
      <Edit3 className="w-3.5 h-3.5" />
    </button>
  );
}

const toneLabels: Record<string, string> = {
  corporate: "🏢 Professional Corporate",
  friendly: "🤝 Warm & Friendly",
  pidgin: "🔥 Street / Pidgin",
};

export default function ProfilePage() {
  const { data } = useOnboarding();

  const initials = data.userName
    ? data.userName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "BA";

  const maskedAccount = data.accountNumber
    ? "****" + data.accountNumber.slice(-4)
    : null;

  return (
    <div className="space-y-5">
      <PageHeader icon={User} title="Vendor Profile" subtitle="Your complete business configuration" />

      {/* Avatar + Name Hero */}
      <div className="animate-fade-up delay-1 flex flex-col items-center gap-3 py-4">
        <div
          className="w-[72px] h-[72px] rounded-full flex items-center justify-center text-2xl font-bold tracking-wide"
          style={{
            background: "linear-gradient(135deg, #01C4FA 0%, #0E7FC0 50%, #233067 100%)",
            color: "white",
            boxShadow: "0 0 30px rgba(1, 196, 250, 0.25), 0 0 60px rgba(35, 48, 103, 0.15)",
          }}
        >
          {initials}
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
            {data.userName || "Bombin Vendor"}
          </h2>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            {data.businessName || "Business not configured"}
          </p>
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 items-stretch">
        {/* Business Info Card */}
        <div className="glass-card dash-card animate-fade-up delay-2">
          <CardHeader icon={Building2} title="Business Info" action={<EditButton />} />
          <div className="space-y-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-dimmed)" }}>
                Industry Type
              </p>
              <p className="text-sm font-medium" style={{ color: data.industryType ? "var(--text-secondary)" : "var(--text-dimmed)" }}>
                {data.industryType || "Not configured"}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-dimmed)" }}>
                City Location
              </p>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" style={{ color: "var(--text-muted)" }} />
                <p className="text-sm font-medium" style={{ color: data.city ? "var(--text-secondary)" : "var(--text-dimmed)" }}>
                  {data.city || "Not configured"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Voice Settings Card */}
        <div className="glass-card dash-card animate-fade-up delay-3">
          <CardHeader icon={Mic} title="Voice Settings" action={<EditButton />} />
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-dimmed)" }}>
              Tone Preference
            </p>
            <p className="text-sm font-medium" style={{ color: data.tonePreference ? "var(--text-secondary)" : "var(--text-dimmed)" }}>
              {data.tonePreference ? toneLabels[data.tonePreference] || data.tonePreference : "Not configured"}
            </p>
          </div>
        </div>

        {/* Financial Details Card */}
        <div className="glass-card dash-card animate-fade-up delay-4">
          <CardHeader icon={Landmark} title="Financial Details" action={<EditButton />} />
          <div className="space-y-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-dimmed)" }}>
                Bank Name
              </p>
              <p className="text-sm font-medium" style={{ color: data.bankName ? "var(--text-secondary)" : "var(--text-dimmed)" }}>
                {data.bankName || "Not configured"}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-dimmed)" }}>
                Account Name
              </p>
              <p className="text-sm font-medium" style={{ color: data.accountName ? "var(--text-secondary)" : "var(--text-dimmed)" }}>
                {data.accountName || "Not configured"}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-dimmed)" }}>
                Account Number
              </p>
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" style={{ color: "var(--text-muted)" }} />
                <p className="text-sm font-medium font-mono" style={{ color: maskedAccount ? "var(--text-secondary)" : "var(--text-dimmed)" }}>
                  {maskedAccount || "Not configured"}
                </p>
              </div>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-dimmed)" }}>
                Payment Methods
              </p>
              {data.paymentMethods.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {data.paymentMethods.map((method) => (
                    <span
                      key={method}
                      className="glass-pill px-3 py-1 text-[11px] font-medium"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {method}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm" style={{ color: "var(--text-dimmed)" }}>Not configured</p>
              )}
            </div>
          </div>
        </div>

        {/* Contact Card */}
        <div className="glass-card dash-card animate-fade-up delay-5">
          <CardHeader icon={Mail} title="Contact" action={<EditButton />} />
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-dimmed)" }}>
              Email Address
            </p>
            <div className="flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5" style={{ color: "var(--text-muted)" }} />
              <p className="text-sm font-medium" style={{ color: data.email ? "var(--text-secondary)" : "var(--text-dimmed)" }}>
                {data.email || "Not configured"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Connected apps (Step 5D-2) */}
      <ConnectedAppsSection />

      {/* Log out (Step 3E): asks first, then logs out safely */}
      {/* The dashboard layout leaves room for the bottom bar and dove button */}
      <div className="pt-1 animate-fade-up">
        <LogOutButton variant="profile" />
      </div>
    </div>
  );
}
