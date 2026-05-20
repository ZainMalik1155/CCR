import { Play } from "lucide-react";
import kitchen from "@/assets/hero-kitchen.jpg";
import bath from "@/assets/bathroom.jpg";
import plumber from "@/assets/plumber.jpg";

const VIDEOS = [
  { img: kitchen, title: "Kitchen Remodel Timelapse", duration: "2:14" },
  { img: plumber, title: "Plumbing Repair Demo", duration: "3:42" },
  { img: bath, title: "Bathroom Renovation Showcase", duration: "4:08" },
];

export function VideoSection() {
  return (
    <section className="bg-gradient-dark py-20 text-white md:py-28">
      <div className="container-x">
        <div className="mb-12 text-center">
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Watch Our Work</span>
          <h2 className="mt-3 text-4xl font-bold uppercase md:text-5xl">See the craft <span className="text-primary">in motion.</span></h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {VIDEOS.map((v) => (
            <button key={v.title} className="group relative overflow-hidden rounded-2xl">
              <img src={v.img} alt={v.title} loading="lazy" className="h-72 w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-secondary/40 transition group-hover:bg-secondary/20" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-primary text-white shadow-orange transition group-hover:scale-110">
                  <Play className="ml-1 h-9 w-9 fill-current" />
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-secondary to-transparent p-5 text-left">
                <h3 className="font-display text-lg font-bold uppercase">{v.title}</h3>
                <span className="rounded bg-black/60 px-2 py-0.5 text-xs">{v.duration}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
