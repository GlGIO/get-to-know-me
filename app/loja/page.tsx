import type { Metadata } from "next";
import { getProfile } from "@/lib/profile";
import Shop, { type ShopProject } from "./Shop";
import { shopFonts } from "./fonts";
import "./loja.css";

export const metadata: Metadata = {
  title: "Sandrini & Cia. — software made by hand",
  description:
    "Giovanni Sandrini's shop of shipped software. Pick a product off the shelf, chat with Bip the AI clerk, or print the receipt.",
};

export default function LojaPage() {
  const { profile } = getProfile();
  const projects: ShopProject[] = (profile.projects ?? []).map((p) => ({
    name: p.name,
    url: p.url ?? null,
    description: p.description ?? "",
    stack: p.stack ?? [],
  }));

  return (
    <div className={shopFonts}>
      <Shop projects={projects} openToWork={profile.availability?.status === "open"} />
    </div>
  );
}
