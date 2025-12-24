"use client"
import { SignedIn, SignedOut, SignIn, SignInButton, SignOutButton, SignUpButton } from "@clerk/nextjs"

const HomePage = () => {
  return (
    <div>

      <SignedOut>
        <SignInButton />
      </SignedOut>

      <SignedIn>
        <SignOutButton />
      </SignedIn>


    </div>
  )
}

export default HomePage