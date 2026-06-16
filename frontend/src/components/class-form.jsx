import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ClassForm({ trainerId, onDone, initial }) {
  const [name, setName] = useState(initial?.name ?? "");
  const [sport, setSport] = useState(initial?.sport ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [startTime, setStartTime] = useState(initial?.start_time ? new Date(initial.start_time).toISOString().slice(0, 16) : "");
  const [duration, setDuration] = useState(initial?.duration_minutes ?? 60);
  const [capacity, setCapacity] = useState(initial?.capacity ?? 10);
  const [location, setLocation] = useState(initial?.location ?? "");

  const mut = useMutation({
    mutationFn: async () => {
      const payload = { name, sport, description, start_time: new Date(startTime).toISOString(), duration_minutes: Number(duration), capacity: Number(capacity), location, trainer_id: trainerId };
      const { error } = initial
        ? await supabase.from("classes").update(payload).eq("id", initial.id)
        : await supabase.from("classes").insert(payload);
      if (error) throw error;
    },
    onSuccess: () => { toast.success(initial ? "Class updated" : "Class created"); onDone(); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <form onSubmit={(e) => { e.preventDefault(); mut.mutate(); }} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div><Label>Name</Label><Input required value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div><Label>Sport</Label><Input required value={sport} onChange={(e) => setSport(e.target.value)} placeholder="Yoga, Basketball…" /></div>
      </div>
      <div><Label>Description</Label><Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} /></div>
      <div className="grid grid-cols-2 gap-3">
        <div><Label>Start time</Label><Input type="datetime-local" required value={startTime} onChange={(e) => setStartTime(e.target.value)} /></div>
        <div><Label>Location</Label><Input value={location} onChange={(e) => setLocation(e.target.value)} /></div>
        <div><Label>Duration (min)</Label><Input type="number" min={15} value={duration} onChange={(e) => setDuration(Number(e.target.value))} /></div>
        <div><Label>Capacity</Label><Input type="number" min={1} value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} /></div>
      </div>
      <Button type="submit" disabled={mut.isPending} className="w-full rounded-full gradient-hero text-white shadow-glow">{mut.isPending ? "Saving…" : initial ? "Save changes" : "Create class"}</Button>
    </form>
  );
}
