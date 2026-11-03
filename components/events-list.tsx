import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getFeaturedEvent } from "@/lib/events"

export function FeaturedEventCard() {
  const event = getFeaturedEvent()
  if (!event) return null

  if (event.image) {
    return (
      <div className="relative w-full overflow-hidden rounded-lg border border-slate-200 bg-[#f7f3eb] shadow-lg">
        <Image
          src={event.image}
          alt={event.title}
          width={1200}
          height={1500}
          className="h-auto w-full"
          sizes="(max-width: 768px) 100vw, 768px"
          priority
        />
      </div>
    )
  }

  return (
    <div className="relative h-full rounded-lg overflow-hidden bg-gradient-to-br from-[#378AA4] via-[#2a6b7f] to-[#1E3D42] p-6 shadow-lg">
      <div className="relative z-10 h-full flex flex-col">
        <div className="mb-3">
          <p className="text-xs font-medium text-[#F1802C] uppercase tracking-wide mb-2">Featured Event</p>
          <h3 className="font-serif text-xl md:text-2xl font-bold text-white mb-3">{event.title}</h3>
        </div>
        
        <div className="flex flex-wrap gap-3 mb-3 text-xs md:text-sm text-white/90">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#F1802C]" />
            {event.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#F1802C]" />
            {event.time}
          </span>
        </div>
        
        <p className="text-sm md:text-base text-white/90 leading-relaxed mb-4 flex-1 line-clamp-4">{event.description}</p>
        
        {event.cta && (
          <div>
            <Button asChild className="h-10 px-5 text-sm font-medium bg-white text-[#1E3D42] hover:bg-white/90">
              <Link href={event.cta.href}>
                {event.cta.label}
                <ArrowRight className="ml-2 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
