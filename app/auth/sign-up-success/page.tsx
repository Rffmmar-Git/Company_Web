import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Mail, ArrowLeft } from "lucide-react"

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
          <Mail className="h-8 w-8 text-accent" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold text-foreground">
          Check Your Email
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          We have sent you an email confirmation link. Please check your inbox and
          click the link to verify your account before logging in.
        </p>
        <div className="mt-8">
          <Link href="/auth/login">
            <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              <ArrowLeft className="h-4 w-4" />
              Back to Login
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
