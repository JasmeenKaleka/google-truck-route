interface Props {
  status: "Draft" | "Published" | "Archived";
}

const styles = {
  Draft:
    "bg-yellow-100 text-yellow-700",

  Published:
    "bg-green-100 text-green-700",

  Archived:
    "bg-slate-200 text-slate-700",
};

export default function StatusBadge({
  status,
}: Props) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}