import { Truck } from 'lucide-react'

export function AnnouncementBar() {
  return (
    <div className="bg-band text-white">
      <p className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-8 py-2 text-label-md">
        <Truck aria-hidden className="size-4 text-electric-cyan" />
        Free delivery on every order · Arrives in 2 to 5 business days
      </p>
    </div>
  )
}