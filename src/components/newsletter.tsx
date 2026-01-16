"use client"

import { Button } from "@/ui/button"
import { motion } from "framer-motion"

export function Newsletter() {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden"
        >
            <div className="border border-border/20 rounded-xl px-6 py-12 md:p-16 flex flex-col items-center text-center space-y-6 max-w-2xl mx-auto bg-secondary/5">
                <div className="space-y-2">
                    <h3 className="text-2xl md:text-3xl font-medium tracking-tight">Stay updated</h3>
                    <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto leading-relaxed">
                        Get notified when new articles are published
                    </p>
                </div>

                <form className="w-full max-w-sm flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
                    <input
                        type="email"
                        placeholder="your@email.com"
                        className="flex-1 bg-background border border-border/30 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/5 focus:border-border transition-all"
                    />
                    <Button className="rounded-lg px-6 py-2.5 h-auto font-medium bg-foreground text-background hover:bg-foreground/90">
                        Subscribe
                    </Button>
                </form>
            </div>
        </motion.section>
    )
}
