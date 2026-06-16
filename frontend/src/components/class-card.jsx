import { Link } from "react-router-dom";
import { Calendar, Clock, MapPin, Users } from "lucide-react";
import { Button } from "./ui/button";

const sportGradients = {
  yoga: "from-emerald-200 to-mint-soft",
  basketball: "from-amber-200 to-orange-200",
  running: "from-lime-200 to-emerald-200",
  swimming: "from-sky-200 to-cyan-200",
  pilates: "from-pink-200 to-rose-200",
};

export function ClassCard({ cls, action }) {
  const date = new Date(cls.start_time);
  const grad =
    sportGradients[cls.sport?.toLowerCase()] ?? "from-mint-soft to-emerald-100";

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition hover:-translate-y-1 hover:shadow-lg">
      <div className={`relative h-36 bg-linear-to-br ${grad}`}>
        <span className="absolute left-4 top-4 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-foreground backdrop-blur">
          {cls.sport}
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-foreground px-3 py-1 text-xs font-semibold text-background">
          Open
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-xl font-bold leading-tight">
          {cls.name}
        </h3>
        {cls.description && (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {cls.description}
          </p>
        )}
        <div className="mt-1 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-primary" />
            {date.toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
            })}
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary" />
            {date.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            {cls.location ?? "TBA"}
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-primary" />
            {cls.capacity} spots
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          {action ?? (
            <Link to="/classes" className="w-full">
              <Button className="w-full rounded-full bg-foreground text-background hover:bg-foreground/90">
                Reserve
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
