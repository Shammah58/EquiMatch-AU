import { SignUp } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";

export default function SignUpScreen() {
  const router = useRouter();
  return (
    <SignUp
      afterSignUpUrl="/(tabs)/profile"
      signInUrl="/sign-in"
    />
  );
}
