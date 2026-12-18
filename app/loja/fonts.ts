import { Bowlby_One, Caveat_Brush, Familjen_Grotesk, Martian_Mono } from "next/font/google";

const display = Bowlby_One({ weight: "400", subsets: ["latin"], variable: "--f-display" });
const body = Familjen_Grotesk({ subsets: ["latin"], variable: "--f-body" });
const mono = Martian_Mono({ subsets: ["latin"], variable: "--f-mono" });
const chalk = Caveat_Brush({ weight: "400", subsets: ["latin"], variable: "--f-chalk" });

export const shopFonts = `${display.variable} ${body.variable} ${mono.variable} ${chalk.variable}`;
