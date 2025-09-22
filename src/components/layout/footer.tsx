import Link from "next/link"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Mountain } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 md:py-16">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 md:px-6">
        <div className="flex flex-col gap-4">
          <Link href="#" className="flex items-center gap-2" prefetch={false}>
            <Mountain className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold">CloudRise</span>
          </Link>
          <p className="text-muted-foreground">
            Providing the best cloud solutions to elevate your business.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              <TwitterIcon className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              <FacebookIcon className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              <LinkedinIcon className="h-5 w-5" />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 col-span-1 md:col-span-2">
          <div className="grid gap-2">
            <h4 className="font-semibold">Products</h4>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              Elastic Compute
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              Managed Databases
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              Cloud Firewall
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              Storage
            </Link>
          </div>
          <div className="grid gap-2">
            <h4 className="font-semibold">Company</h4>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              About Us
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              Careers
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              Press
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              Contact
            </Link>
          </div>
          <div className="grid gap-2">
            <h4 className="font-semibold">Resources</h4>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              Blog
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              Documentation
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              Support
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground" prefetch={false}>
              API Status
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-semibold">Newsletter</h4>
          <p className="text-muted-foreground">Subscribe to our newsletter for the latest updates.</p>
          <form className="flex gap-2">
            <Input type="email" placeholder="Enter your email" className="flex-1 bg-background" />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </div>
      <div className="container mx-auto mt-8 border-t border-muted pt-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} CloudRise. All rights reserved.</p>
      </div>
    </footer>
  )
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.4 3.3 4.4s-1.4 1.4-2.8 2.1c-1.2 1.1-2.2 2.1-3.1 3.2c-1.7 1.9-3.3 3.4-5.2 4.1c-1.9.7-3.8.9-5.7.8s-3.7-.4-5.4-.9c-1.7-.5-3.1-1.2-4.2-2.1c-1.1-.9-1.9-2-2.4-3.2c-.5-1.2-.7-2.5-.5-3.9c.2-1.4.7-2.8 1.5-4.1c.8-1.3 1.9-2.5 3.2-3.4c1.3-.9 2.8-1.6 4.4-2c1.6-.4 3.2-.5 4.8-.3c1.6.2 3.1.7 4.5 1.4s2.6 1.7 3.6 2.9c1 .7 1.8 1.4 2.5 2.1c.7.7 1.3 1.4 1.8 2.1c.5.7.9 1.4 1.2 2.1s.5 1.4.6 2.1c.1.7.1 1.4 0 2.1s-.2 1.4-.5 2.1c-.3.7-.7 1.4-1.2 2.1c-.5.7-1.1 1.4-1.8 2.1c-.7.7-1.5 1.4-2.5 2.1c-1 .7-2.1 1.2-3.3 1.6c-1.2.4-2.5.6-3.8.6c-1.3 0-2.6-.1-3.8-.4c-1.2-.3-2.4-.7-3.5-1.2c-1.1-.5-2.1-1.1-3-1.8c-.9-.7-1.7-1.5-2.4-2.4c-.7-.9-1.3-1.9-1.7-2.9s-.7-2.1-.7-3.2c0-1.1.2-2.2.5-3.3c.3-1.1.8-2.1 1.4-3.1c.6-1 1.3-1.9 2.1-2.7c.8-.8 1.7-1.5 2.7-2.1c1-.6 2-1.1 3.1-1.4s2.2-.5 3.3-.4c1.1.1 2.2.3 3.2.7c1 .4 1.9.9 2.8 1.5c.9.6 1.7 1.3 2.5 2.1" />
    </svg>
  )
}
