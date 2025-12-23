import { Flame } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-muted/50 p-4">
       <div className="absolute top-8 left-8">
         <Link href="/" className="flex items-center gap-2 text-foreground">
            <Flame className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">TeamUp Hack</span>
          </Link>
       </div>
      {children}
    </div>
  );
}

    