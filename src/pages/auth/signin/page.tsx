import { IMAGES } from "@/constants/images";
import { SigninForm } from "./signin-form";

export function SigninPage() {
  return (
    <section className="grid min-h-dvh lg:grid-cols-2">
      <img
        src={IMAGES.BackgroundLogin}
        alt="Image"
        className="hidden lg:block h-dvh w-full object-cover"
      />
      <main className="flex flex-col justify-center md:justify-start gap-10 md:gap-4 p-6 md:p-10">
        <img
          src={IMAGES.ItauLogo}
          alt="Itaú"
          className="w-14 mx-auto md:mx-0"
        />

        <div className="flex md:flex-1 items-center justify-center">
          <SigninForm />
        </div>
      </main>
    </section>
  );
}
