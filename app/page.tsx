import Homepage from "@/componets/Homepage";
import Navbar from "@/componets/Navbar";
import Button from "@/componets/ui/Button";



export default function Home() {
  return (
    <main className="h-full flex flex-col w-full " >
      <Navbar />
      <Homepage />
    </main>
  );
}

// /quiz/contacts/page.tsx