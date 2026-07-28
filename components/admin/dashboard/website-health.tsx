import {
  ShieldCheck,
  Database,
  HardDrive,
  Globe,
  Mail,
  CreditCard,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "Authentication",
    status: "Connected",
  },
  {
    icon: Database,
    title: "Database",
    status: "Connected",
  },
  {
    icon: HardDrive,
    title: "Storage",
    status: "Connected",
  },
  {
    icon: Globe,
    title: "Website",
    status: "Online",
  },
  {
    icon: Mail,
    title: "Newsletter",
    status: "Ready",
  },
  {
    icon: CreditCard,
    title: "Payments",
    status: "Pending",
  },
];

export default function WebsiteHealth() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="mb-6">

        <h2 className="text-2xl font-bold text-slate-900">
          Website Health
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Current status of all platform services.
        </p>

      </div>

      <div className="space-y-4">

        {services.map((service) => {
          const Icon = service.icon;

          return (
            <div
              key={service.title}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-orange-300 hover:bg-white"
            >
              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                  <Icon size={20} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {service.status}
                  </p>
                </div>

              </div>

              <CheckCircle2
                className="text-green-600"
                size={22}
              />

            </div>
          );
        })}

      </div>

    </section>
  );
}