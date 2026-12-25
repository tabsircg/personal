"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@zyncat/ui/button";
import { TextField } from "@zyncat/ui/text-field";
import { logInAction } from "@/actions/authActions";
import { routes } from "@/config/routes";
import { PenMark, PenNote } from "@/components/pen/pen-mark";

export default function LogIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    const response = await logInAction(new FormData(e.currentTarget));
    if (response.status === "success") {
      router.push(routes.analytics);
      return;
    }
    setError(response.message);
    setIsLoading(false);
  };

  return (
    <main className="grid min-h-svh md:grid-cols-2">
      <section className="flex flex-col justify-between gap-10 bg-panel px-6 py-8 md:px-14 md:py-12">
        <p className="head text-heading">tabsircg</p>
        <div className="flex flex-col gap-5">
          <div className="w-fit">
            <p className="login-word head">Studio</p>
            <PenMark shape="under" stretched width="100%" delay={0.25} />
          </div>
          <PenNote delay={0.7}>drafts, posts and who reads them</PenNote>
        </div>
        <p className="hidden text-caption text-muted md:block">tabsircg.com</p>
      </section>

      <section className="flex items-start px-6 py-10 md:items-center md:px-14">
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-sm flex-col gap-6"
          autoComplete="on"
        >
          <h1 className="head text-title-lg">Sign in</h1>
          <TextField
            id="username"
            label="Username"
            size="lg"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isLoading}
            htmlProps={{ name: "username", autoComplete: "username" }}
          />
          <TextField
            type="password"
            id="password"
            label="Password"
            size="lg"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
            error={error || undefined}
            htmlProps={{ name: "password", autoComplete: "current-password" }}
          />
          <Button
            type="submit"
            size="lg"
            fullWidth
            disabled={!username || !password}
            loading={isLoading}
          >
            Sign in
          </Button>
        </form>
      </section>
    </main>
  );
}
