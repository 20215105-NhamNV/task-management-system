import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod/v3";
import { useForm } from "react-hook-form";

const formSchema = z.object({
  name: z.string().trim().min(1, "Required"),
  email: z.string().email(),
  password: z.string().min(8, "Minimum of 8 characters required"),
});

type FormData = z.infer<typeof formSchema>;

export const SignUpCard = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      name: "",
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
      <CardHeader className="flex flex-col items-center justify-center text-center p-7">
        <CardTitle className="text-2xl">Sign Up</CardTitle>

        <CardDescription>
          By signing up, you agree to our{" "}
          <Link href="/privacy">
            <span className="text-blue-700">Privacy Policy</span>
          </Link>{" "}
          and{" "}
          <Link href="/term">
            <span className="text-blue-700">Terms of Service</span>
          </Link>
        </CardDescription>
      </CardHeader>
      <div className="px-7 mb-2">
        <Separator className="border-t border-dashed bg-transparent" />
      </div>
      <CardContent className="p-7">
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Input
            {...register("name")}
            type="text"
            placeholder="Enter your name"
            disabled={false}
          ></Input>
          <p className="text-sm font-medium text-destructive">
            {errors.name?.message}
          </p>
          <Input
            {...register("email")}
            type="email"
            placeholder="Enter email address"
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
            Sign Up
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
          Already have an account?&nbsp;
          <Link href="/sign-in">
            <span className="text-blue-700">Sign In</span>
          </Link>
        </p>
      </CardContent>
    </Card>
  );
};
