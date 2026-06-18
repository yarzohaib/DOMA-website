import Image from "next/image";
import Link from "next/link";
import { LoginForm } from "@/components/login-form"
import type { UserRole } from "@/contexts/auth-context"
export const dynamic = 'force-dynamic'
export default async function LoginPage({ 
    params 
}: { 
    params: Promise<{ role: string }> 
}) {
    const { role: roleParam } = await params;
    const role = (roleParam as UserRole) === "vendor" ? "vendor" : "customer"

    return (
        <div className="min-h-screen flex flex-col lg:flex-row">
            {/* Mobile-Only Logo */}
            <div className="p-6 bg-background lg:hidden flex justify-center">
                <Link href="/">
                    <div className="w-60 h-16 relative">
                        <Image
                            src="/DomaG.png"
                            alt="Company Logo"
                            fill
                            sizes="50vw"
                            className="object-contain"
                        />
                    </div>
                </Link>
            </div>

            {/* Left side */}
            <div className="hidden lg:flex lg:w-1/2 bg-foreground items-center justify-center p-8">
                <div className="w-full h-full relative">
                    <Image
                        src="/DomaW.png"
                        alt="Company Logo"
                        fill
                        sizes="40vw"
                        className="object-contain"
                    />
                </div>
            </div>

            {/* Right side - Form */}
            <div className="w-full lg:w-1/2 bg-background flex items-center justify-center p-8 min-h-screen">
                <LoginForm role={role} />
            </div>
        </div>
    )
}