import {
  FileText,
  Video,
  FolderOpen,
  ArrowRight,
} from "lucide-react";

const latestBlogs = [
  {
    title: "No blogs published yet",
    date: "--",
  },
];

const latestVideos = [
  {
    title: "No videos uploaded yet",
    date: "--",
  },
];

const latestResources = [
  {
    title: "No resources uploaded yet",
    date: "--",
  },
];

export default function LatestContent() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="mb-8 flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Latest Content
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Recently published content across the platform.
          </p>
        </div>

      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        {/* Blogs */}

        <div>

          <div className="mb-5 flex items-center gap-3">

            <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
              <FileText size={20} />
            </div>

            <h3 className="text-lg font-bold text-slate-900">
              Blogs
            </h3>

          </div>

          <div className="space-y-4">

            {latestBlogs.map((item) => (
              <ContentCard
                key={item.title}
                title={item.title}
                date={item.date}
              />
            ))}

          </div>

        </div>

        {/* Videos */}

        <div>

          <div className="mb-5 flex items-center gap-3">

            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <Video size={20} />
            </div>

            <h3 className="text-lg font-bold text-slate-900">
              Videos
            </h3>

          </div>

          <div className="space-y-4">

            {latestVideos.map((item) => (
              <ContentCard
                key={item.title}
                title={item.title}
                date={item.date}
              />
            ))}

          </div>

        </div>

        {/* Resources */}

        <div>

          <div className="mb-5 flex items-center gap-3">

            <div className="rounded-xl bg-emerald-100 p-3 text-emerald-600">
              <FolderOpen size={20} />
            </div>

            <h3 className="text-lg font-bold text-slate-900">
              Resources
            </h3>

          </div>

          <div className="space-y-4">

            {latestResources.map((item) => (
              <ContentCard
                key={item.title}
                title={item.title}
                date={item.date}
              />
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

function ContentCard({
  title,
  date,
}: {
  title: string;
  date: string;
}) {
  return (
    <div className="group rounded-2xl border border-slate-200 p-4 transition hover:border-orange-300 hover:bg-orange-50">

      <div className="flex items-center justify-between">

        <div>

          <h4 className="font-semibold text-slate-800">
            {title}
          </h4>

          <p className="mt-1 text-sm text-slate-500">
            {date}
          </p>

        </div>

        <ArrowRight
          size={18}
          className="text-slate-400 transition group-hover:text-orange-500"
        />

      </div>

    </div>
  );
}