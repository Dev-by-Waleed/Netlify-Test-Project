import Image from "next/image";
export default function Home() {
  return (
    <>
      <div className="text-amber-200 border-amber-700 border-4 bg-blue-600">
        App
      </div>
      <Image src={"https://img.freepik.com/free-photo/fantasy-bird-illustration_23-2151496165.jpg?semt=ais_hybrid&w=740&q=80"}
        alt="Picture of the author"
        width={1500}
        height={1500} />
    </>
  );
}
