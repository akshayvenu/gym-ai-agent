import { SignUp } from "@clerk/nextjs"

const SignInPage = () => {
  return (
    <main className="flex h-screen w-full justify-center items-center">
        <SignUp />
    </main>
  )
}

export default SignInPage