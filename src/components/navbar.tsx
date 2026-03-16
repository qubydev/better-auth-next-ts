import Image from "next/image";
import Link from "next/link";
import { auth } from "@/auth";
import { headers } from "next/headers";
import { DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { LogoutButton } from "./auth-components";
import { FaArrowRight } from "react-icons/fa";


export async function Navbar() {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    const user = session?.user;
    const { name, email, image } = user || {};

    return (
        <div className="fixed top-0 left-0 w-full bg-card">
            <nav className="h-14 shadow-md flex items-center px-4 gap-2">
                <Link href="/">
                    <Image
                        src="/logo.png"
                        alt="Logo"
                        width={100}
                        height={100}
                        className="size-10"
                    />
                </Link>

                <div className="flex-1" />

                {user ? (
                    <DropdownMenu>
                        <DropdownMenuTrigger className="rounded-full border-2 border-primary">
                            <Avatar size="lg">
                                <AvatarImage src={image || undefined} alt={name || undefined} />
                                <AvatarFallback>{name ? name[0] : "U"}</AvatarFallback>
                            </Avatar>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-60">
                            <DropdownMenuLabel>
                                <h2 className="font-semibold text-sm">{name}</h2>
                                <p className="text-xs opacity-70">{email}</p>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <LogoutButton className="w-full" />
                        </DropdownMenuContent>
                    </DropdownMenu>
                ) : (
                    <Link href="/login">
                        <Button>
                            Login
                            <FaArrowRight className="size-3" />
                        </Button>
                    </Link>
                )}
            </nav>
        </div>
    )
}