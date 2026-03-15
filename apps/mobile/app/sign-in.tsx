import { SignIn } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";

export default function SignInScreen() {
  const router = useRouter();
  return (
    <SignIn
      afterSignInUrl="/(tabs)/matches"
      signUpUrl="/sign-up"
    />
  );
}
