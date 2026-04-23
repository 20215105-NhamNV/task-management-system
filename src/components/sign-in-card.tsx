import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod/v3";
import { useForm } from "react-hook-form";
import Link from "next/link";

const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Required"),
});

type FormData = z.infer<typeof formSchema>;

export const SignInCard = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(formSchema),
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });
  const onSubmit = (values: FormData) => console.log(values);

  return (
    <Card className="w-full h-full md:w-[487px] border-none shadow-none">
      <CardHeader className="flex items-center justify-center text-center p-7">
        <CardTitle className="text-2xl">Welcome back!</CardTitle>
      </CardHeader>
      <div className="px-7 mb-2">
        <Separator className="border-t border-dashed bg-transparent" />
      </div>
      <CardContent className="p-7">
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Input
            {...register("email")}
            type="email"
            placeholder={"Enter email address"}
            disabled={false}
          ></Input>
          <p className="text-sm font-medium text-destructive">
            {errors.email?.message}
          </p>
          <Input
            {...register("password")}
            type="password"
            placeholder="Enter email password"
            disabled={false}
          ></Input>
          <p className="text-sm font-medium text-destructive">
            {errors.password?.message}
          </p>
          <Button className="w-full" disabled={false} size="lg">
            Login
          </Button>
        </form>
      </CardContent>
      <div className="px-7">
        <Separator className="border-t border-dashed bg-transparent" />
      </div>
      <CardContent className="p-7 flex flex-col gap-y-4">
        <Button
          className="w-full"
          variant="secondary"
          disabled={false}
          size="lg"
        >
          <FcGoogle className="mr-2 size-5" />
          Login with Google
        </Button>
        <Button
          className="w-full"
          variant="secondary"
          disabled={false}
          size="lg"
        >
          <FaGithub className="mr-2 size-5" />
          Login with Github
        </Button>
      </CardContent>
      <div className="px-7">
        <Separator className="border-t border-dashed bg-transparent" />
      </div>
      <CardContent className="p-7 flex items-center justify-center">
        <p>
          Don&apos; have an account?&nbsp;
          <Link href="/sign-up">
            <span className="text-blue-700">Sign Up</span>
          </Link>
        </p>
      </CardContent>
    </Card>
  );
};
