"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/ui/form"
import { Input } from "@/ui/input"
import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"

const formSchema = z.object({
    email: z.string().email("Please enter a valid dispatch address"),
    password: z.string().min(1, "Access key is required"),
})

export function LoginForm() {
    const router = useRouter()
    const [error, setError] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true)
        setError(null)
        const result = await signIn("credentials", {
            email: values.email,
            password: values.password,
            redirect: false,
        })

        if (result?.error) {
            setError("The credentials provided do not match our records.")
            setIsLoading(false)
        } else {
            router.push("/admin")
            router.refresh()
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[400px] space-y-12 p-8"
        >
            <div className="space-y-4 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary text-primary-foreground mb-4">
                    <span className="font-serif text-xl font-black">A</span>
                </div>
                <h1 className="text-3xl font-bold tracking-tight">Studio Access</h1>
                <p className="text-muted-foreground text-sm font-serif italic">
                    Enter your credentials to manage the Antigravity dispatch.
                </p>
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-4">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <div className="relative group">
                                            <Input
                                                placeholder="email@antigravity.studio"
                                                {...field}
                                                className="h-12 bg-secondary/50 border-none rounded-2xl px-4 focus-visible:ring-1 focus-visible:ring-primary/20 transition-all placeholder:text-muted-foreground/30"
                                            />
                                            <div className="absolute inset-0 rounded-2xl border border-border/40 pointer-events-none group-focus-within:border-primary/20 transition-colors" />
                                        </div>
                                    </FormControl>
                                    <FormMessage className="text-[10px] uppercase tracking-widest font-bold mt-2 px-2" />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <div className="relative group">
                                            <Input
                                                type="password"
                                                placeholder="Access Key"
                                                {...field}
                                                className="h-12 bg-secondary/50 border-none rounded-2xl px-4 focus-visible:ring-1 focus-visible:ring-primary/20 transition-all placeholder:text-muted-foreground/30"
                                            />
                                            <div className="absolute inset-0 rounded-2xl border border-border/40 pointer-events-none group-focus-within:border-primary/20 transition-colors" />
                                        </div>
                                    </FormControl>
                                    <FormMessage className="text-[10px] uppercase tracking-widest font-bold mt-2 px-2" />
                                </FormItem>
                            )}
                        />
                    </div>

                    {error && (
                        <motion.p
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-[10px] font-bold text-destructive uppercase tracking-widest text-center px-4"
                        >
                            {error}
                        </motion.p>
                    )}

                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-bold text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-primary/10 hover:shadow-primary/20 active:scale-[0.98] transition-all"
                    >
                        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Request Access"}
                    </Button>
                </form>
            </Form>

            <div className="pt-8 text-center">
                <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-[0.3em] opacity-40">
                    Proprietary Interface &copy; Antigravity
                </p>
            </div>
        </motion.div>
    )
}

