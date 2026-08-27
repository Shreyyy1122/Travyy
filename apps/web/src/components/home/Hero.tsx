import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-100">

      <div className="mx-auto flex min-h-[90vh] max-w-7xl items-center px-6">

        <div className="max-w-2xl">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6 }}
          >

            <div className="mb-6 flex w-fit items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-blue-700">

              <Sparkles size={18} />

              AI Powered Travel Planning

            </div>

            <h1 className="text-6xl font-black leading-tight text-slate-900">

              Plan Your Perfect Trip

              <span className="block text-blue-600">
                with Travyy AI
              </span>

            </h1>

            <p className="mt-6 text-xl leading-9 text-slate-600">

              Tell Travyy where you want to go.

              Our AI creates complete itineraries,
              budgets, hotels, attractions,
              restaurants and transport in seconds.

            </p>

            <div className="mt-10 flex gap-5">

              <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold text-white hover:bg-blue-700">

                Start Planning

                <ArrowRight size={20} />

              </button>

              <button className="rounded-xl border border-slate-300 px-8 py-4 font-semibold">

                Explore

              </button>

            </div>

          </motion.div>

        </div>

        <div className="flex-1">

          <motion.img

            initial={{ opacity:0,x:80 }}
            animate={{ opacity:1,x:0 }}

            transition={{ duration:.8 }}

            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200"

            className="rounded-3xl shadow-2xl"

          />

        </div>

      </div>

    </section>
  );
}