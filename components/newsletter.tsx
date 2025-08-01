import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  return (
    <section className="py-16 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Connected to the Movement</h2>
        <p className="text-lg text-gray-300 mb-8">
          Get exclusive access to new drops, faith-inspired content, and special offers.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <Input type="email" placeholder="Enter your email" className="bg-white text-gray-900 border-0" />
          <Button className="bg-amber-600 hover:bg-amber-700 whitespace-nowrap">Join Now</Button>
        </div>

        <p className="text-sm text-gray-400 mt-4">No spam, just righteous updates. Unsubscribe anytime.</p>
      </div>
    </section>
  )
}
