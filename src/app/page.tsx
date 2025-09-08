import Banner from "./banner";
import Fotinhos from "./fotinhos";
import ClawMachineGame from "./jogo";
import Lista from "./lista";


export default function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-emerald-700 relative overflow-hidden">
      <nav className="bg-emerald-950 flex justify-center items-center p-3 w-full">
        <h2 className="text-white text-2xl">Para o meu irmãozinho!</h2>
      </nav>
      <div className="pt-8">
        <Banner />
      </div>

      <section className="bg-emerald-800 w-full max-w-4xl mt-8 p-4">
        <Lista />
      </section>

      <Fotinhos />

      <section className="bg-emerald-800 w-full max-w-4xl mt-8 p-4 mb-8">
        <ClawMachineGame/>
      </section>
    </div>
  );
}
