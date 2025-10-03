import Image from "next/image";
import { GalleryVerticalEnd } from "lucide-react"
export default function Home() {
  return (
    <div className="mt-56">
      <div className="flex flex-col justify-between items-center">
        <GalleryVerticalEnd size={200} />
        <h1 className="font-bold text-4xl">Manger Manage</h1>
        <p className="text-2xl text-muted-foreground">Mange your project and task efficiently</p>
      </div>
    </div>
  );
}
