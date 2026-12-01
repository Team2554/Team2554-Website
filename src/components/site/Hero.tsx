import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { RobotStage } from "@/components/site/RobotStage"

/**
 * Hero: the Warhawks wordmark and two actions, over a line drawing of
 * the robot that visitors can turn. Scrolling raises its elevator.
 */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b">
      {/* The backglow the closing CTAs use, here behind the robot. */}
      <div
        aria-hidden
        className="cta-glow pointer-events-none absolute bottom-0 left-1/2 h-[26rem] w-[min(52rem,95%)] -translate-x-1/2 sm:h-[32rem]"
      />
      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-14 text-center sm:pt-20">
        <div className="hero-rise flex w-full flex-col items-center">
          {/* The wordmark is the page heading; its alt text is what
              screen readers and crawlers read as the h1. */}
          <h1 className="w-full max-w-2xl">
            <img
              src="/warhawks-logo-2-smol_orig.png"
              alt="The Warhawks, FRC Team 2554"
              width={1509}
              height={234}
              className="w-full"
            />
          </h1>

          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10">
            <Button
              size="lg"
              className="btn-green"
              nativeButton={false}
              render={<Link to="/#about" />}
            >
              Learn More
              <ArrowRight className="opacity-50" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<Link to="/gallery" />}
            >
              Outreach
              <ArrowRight className="opacity-50" />
            </Button>
          </div>
        </div>

        {/* Outside .hero-rise so the stage is not part of the stagger;
            its height is fixed here so nothing shifts when it loads. */}
        <RobotStage className="mt-4 h-[20rem] w-full sm:mt-6 sm:h-[26rem] lg:h-[30rem]" />
        <p className="text-muted-foreground pt-2 pb-8 text-xs sm:pb-10">
          Our 2025 robot, drawn from photos. Drag to turn it, scroll to raise the elevator.
        </p>
      </div>
    </section>
  )
}
