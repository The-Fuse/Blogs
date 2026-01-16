import { LoginForm } from "@/modules/auth/ui/login-form"

export default function LoginPage() {
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden">
            {/* Atmospheric Background Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/[0.02] rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/40 to-transparent" />

            <div className="z-10 w-full max-w-md">
                <LoginForm />
            </div>
        </div>
    )
}

