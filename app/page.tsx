import Button from "@/componets/ui/Button";



export default function Home() {
  return (
    <main className=" items-center justify-center flex h-screen w-screen gap-6" >

      <Button label="sign up"/>
      <Button label="sign in" variant="secondary"/>

    </main>
  );
}
