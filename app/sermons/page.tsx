import type { Metadata } from "next"
import { getSermons } from "@/lib/sermons"
import { User, Calendar, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Sermons",
  description:
    "Listen to sermons from Crossview Church. Hear Bible-based teaching from Pastor Matt Bernsdorff.",
}

export default function SermonsPage() {
  const sermons = getSermons()

  return (
    <>
      {/* Page Header */}
      <section className="pt-12 md:pt-16 pb-4 md:pb-6 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1E3D42] mb-3">Sermons</h1>
            <div className="h-1 w-16 bg-[#F1802C] mx-auto mb-4"></div>
            <p className="text-base text-muted-foreground leading-7">
              Listen to Bible-based teaching from Crossview Church.
            </p>
          </div>
        </div>
      </section>

      {/* Sermons List */}
      <section className="pt-4 md:pt-6 pb-12 md:pb-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {sermons.map((sermon) => (
              <div
                key={sermon.id}
                className="p-5 md:p-6 rounded-lg bg-slate-50/50 border border-slate-200/60 hover:shadow-md transition-shadow"
              >
                <h2 className="font-serif text-xl md:text-2xl font-semibold text-[#1E3D42] mb-3">
                  {sermon.title}
                </h2>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1.5">
                    <User className="h-4 w-4 text-[#378AA4]" aria-hidden="true" />
                    {sermon.speaker}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-[#378AA4]" aria-hidden="true" />
                    {sermon.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#378AA4]" aria-hidden="true" />
                    {sermon.duration}
                  </span>
                </div>
                <audio
                  controls
                  preload="metadata"
                  className="w-full h-10"
                  aria-label={`Audio: ${sermon.title}`}
                >
                  <source src={sermon.audioUrl} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
