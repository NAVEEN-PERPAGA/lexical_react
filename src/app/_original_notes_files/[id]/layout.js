import { Inter } from "next/font/google";
import '../../globals.css'

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "Notes",
    description: "create notes",
};

export default function Layout({ children }) {
    return (
        <html lang="en">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
