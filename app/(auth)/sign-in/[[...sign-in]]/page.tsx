import { SignIn } from "@clerk/nextjs";

// rendering sign-in page
export default function Page() {
  return <SignIn forceRedirectUrl={"/"} />;
}
