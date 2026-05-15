"use client";

import { useState } from "react";

import {
    Home,
    Table2,
    CalendarDays,
} from "lucide-react";

import Installations from "../../components/Installations";
import RendezVous from "../../components/RendezVous";

export default function Page() {

    const [activeMenu, setActiveMenu] =
        useState("installations");

    return (
        <main
            className="
        min-h-screen
        bg-gradient-to-br
        from-violet-700
        via-purple-500
        to-white
        p-4
        md:p-8
      "
        >

            {/* TOPBAR */}
            <div
                className="
          flex
          flex-col
          lg:flex-row
          lg:items-center
          lg:justify-between
          gap-5
          mb-8
        "
            >

                {/* TITRE */}
                <div>
                    <h1
                        className="
              text-4xl
              font-black
              text-white
            "
                    >
                        Dashboard
                    </h1>

                    <p className="text-white/80 mt-2">
                        Gestion des installations clients
                    </p>
                </div>

                {/* MENU */}
                <div
                    className="
            flex
            items-center
            gap-3
            bg-white/15
            backdrop-blur-xl
            border
            border-white/20
            p-2
            rounded-3xl
            shadow-2xl
          "
                >

                    {/* INSTALLATIONS */}
                    <button
                        onClick={() =>
                            setActiveMenu("installations")
                        }
                        className={`
              flex
              items-center
              gap-2
              px-5
              py-3
              rounded-2xl
              transition-all
              duration-300
              font-semibold
              ${
                            activeMenu === "installations"
                                ? "bg-white text-violet-700 shadow-lg"
                                : "text-white hover:bg-white/10"
                        }
            `}
                    >
                        <Table2 size={22} />

                        <span className="hidden md:block">
              Installations
            </span>
                    </button>

                    {/* RDV */}
                    <button
                        onClick={() =>
                            setActiveMenu("rendezvous")
                        }
                        className={`
              flex
              items-center
              gap-2
              px-5
              py-3
              rounded-2xl
              transition-all
              duration-300
              font-semibold
              ${
                            activeMenu === "rendezvous"
                                ? "bg-white text-violet-700 shadow-lg"
                                : "text-white hover:bg-white/10"
                        }
            `}
                    >
                        <CalendarDays size={22} />

                        <span className="hidden md:block">
              Rendez-vous
            </span>
                    </button>
                </div>
            </div>

            {/* PAGES */}
            {activeMenu === "installations" && (
                <Installations />
            )}

            {activeMenu === "rendezvous" && (
                <RendezVous />
            )}
        </main>
    );
}