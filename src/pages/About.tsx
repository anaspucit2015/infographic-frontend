import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { NavBar } from "@/components/NavBar";
import FooterPage from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <NavBar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-amber-50 flex flex-col items-center px-4">
        <main className="flex-1 flex flex-col items-center w-full">
          <section className="w-full max-w-2xl bg-white/80 rounded-3xl shadow-xl mt-10 mb-8 px-8 py-10 border border-blue-100">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-blue-950 tracking-tight text-center">
              About <span className="text-green-600">Li Pro</span>
            </h1>

            <div className="space-y-6 text-lg text-neutral-700 leading-relaxed">
              <p>
                I used to spend hours trying to make one LinkedIn post look
                good.
              </p>

              <div>
                <p>I had the ideas.</p>
                <p>I had the message.</p>
              </div>

              <p>
                But I didn’t have the time (or the design skills) to turn those
                ideas into something that would actually{" "}
                <span className="italic font-semibold text-green-700">
                  stop the scroll.
                </span>
              </p>

              <div>
                <p>I tried templates.</p>
                <p>I tried Canva.</p>
              </div>

              <p>But nothing looked quite right.</p>
              <p>And everything took longer than it should.</p>

              <p>
                That’s why I built{" "}
                <span className="font-bold text-blue-800">Li Pro</span> — the
                design tool I wish I had when I started building my brand on
                LinkedIn.
              </p>

              <p>
                A tool for creators, coaches, founders, and ghostwriters who:
              </p>

              <ul className="list-disc pl-6 text-base text-neutral-700 space-y-1">
                <li>
                  Don’t want to waste time formatting boxes and aligning fonts
                </li>
                <li>Don’t want their content to look generic</li>
                <li>
                  Just want beautiful, clean graphics that{" "}
                  <span className="italic font-semibold text-green-700">
                    work
                  </span>
                </li>
              </ul>

              <div>
                <p>
                  With <span className="font-bold text-blue-800">Li Pro</span>,
                  you don’t need to be a designer.
                </p>
                <p>
                  You just need your idea — and we’ll take care of the rest.
                </p>
              </div>

              <p>
                From scroll-stopping carousels to polished infographics to
                save-worthy cheatsheets, Li Pro gives you:
              </p>

              <ul className="list-disc pl-6 text-base text-neutral-700 space-y-1">
                <li>30+ professionally designed templates</li>
                <li>Custom color + content controls</li>
                <li>
                  A smart system that even recommends the best layout for your
                  message
                </li>
              </ul>

              <p>You get 5 graphics for free — no credit card needed.</p>

              <p>
                If you love it (and I think you will), you can upgrade anytime.
              </p>

              <div>
                <p className="italic font-medium text-blue-900">
                  This isn’t just another graphic tool.
                  <br />
                  This is your new favorite LinkedIn growth partner.
                </p>
              </div>
            </div>
          </section>
          <Link to="/">
            <Button
              size="lg"
              className="bg-blue-800 text-white hover:bg-blue-900 font-bold px-8 py-4 mb-12 shadow-lg"
            >
              Back to Home
            </Button>
          </Link>
        </main>
        <FooterPage />
      </div>
    </>
  );
}
