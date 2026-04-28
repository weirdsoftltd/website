"use client"
import Link from "next/link"
import { Button } from "./ui/button"
import { TextAnimate } from "./ui/text-animate"

const CTA = () => {
  return (
    <div className="border-b border-t bg-secondary/30">
      <div className="max-w-6xl mx-auto px-5 xl:px-0 py-20">
        <p className="flex items-center justify-center gap-5 text-muted-foreground">
          <span className="w-10 h-0.5 bg-muted" />
          <span>Lets Build Together</span>
          <span className="w-10 h-0.5 bg-muted" />
        </p>
        <div className="text-3xl sm:text-5xl md:text-8xl text-center font-black tracking-tight uppercase mt-5">
          <div className="max-w-3xl text-center mx-auto">
            <TextAnimate>Ready to build something weird?</TextAnimate>
          </div>
        </div>
        <p className="max-w-[45ch] mx-auto text-center text-muted-foreground mt-5 font-light">
          Tell us about your project. We'll respond within 24 hours with a clear
          plan, honest pricing, and zero fluff.
        </p>
        <div className="flex justify-center flex-wrap items-center gap-3 mt-10">
          <Button
            asChild
            variant={"outline"}
            className="px-8 py-7 w-full sm:w-max uppercase text-lg font-bold border-white! hover:bg-white! hover:text-black"
          >
            <Link href={"/contact"}>Start A Project</Link>
          </Button>
          <Button
            variant={"outline"}
            className="px-8 py-7 w-full sm:w-max uppercase text-lg font-bold border-white hover:bg-white! hover:text-black"
          >
            See Our Work
          </Button>
        </div>
      </div>
    </div>
  )
}

export default CTA
