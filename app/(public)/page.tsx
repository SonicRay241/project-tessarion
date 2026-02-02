import Link from "next/link";

export default function Home() {
  return (
    <div className="h-dvh flex justify-center items-center">
      <div className="">
        <h1 className="text-2xl font-bold">Work in progress!</h1>
        <p>Click <Link href="/damage-calculator" className="underline text-accent">here</Link> to visit the damage calculator!</p>
      </div>
    </div>
  );
}
