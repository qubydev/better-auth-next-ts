import { LoginButtons } from "@/components/auth-components";
import Image from "next/image";

export default function LogIn() {
    return (
        <main className="h-[calc(100vh-3.5rem)] w-full flex bg-background">
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                <Image
                    src="/logo.png"
                    alt="Abstract background"
                    fill
                    className="object-cover opacity-60"
                    priority
                />
            </div>

            <div className="flex-1 flex items-center justify-center px-6 py-12">
                <div className="w-full max-w-sm">

                    <div className="flex lg:hidden mb-4 justify-center">
                        <Image
                            src="/logo.png"
                            alt="Logo"
                            width={100}
                            height={100}
                            className="size-18"
                            priority
                        />
                    </div>

                    <div className="mb-8 text-center">
                        <h1 className="text-3xl font-semibold tracking-tight mb-2">
                            BetterAuth+Nextjs
                        </h1>
                        <p className="text-muted-foreground text-sm">
                            Sign in to continue to your workspace
                        </p>
                    </div>

                    <div className="space-y-3">
                        <LoginButtons />
                    </div>

                    <p className="text-center text-muted-foreground/60 text-xs leading-relaxed mt-2">
                        By continuing, you agree to our{" "}
                        <a
                            href="#"
                            className="text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors"
                        >
                            Terms of Service
                        </a>{" "}
                        <br />
                        and{" "}
                        <a
                            href="#"
                            className="text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors"
                        >
                            Privacy Policy
                        </a>
                    </p>
                </div>
            </div>
        </main>
    );
}