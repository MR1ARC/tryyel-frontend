'use client'

import {useRouter} from "next/navigation";


export default function Home() {
  const router = useRouter();



  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <button onClick={() => router.push("/auth")} className="rounded-full bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700">
        Get Started
      </button>
    </div>
  );
}
