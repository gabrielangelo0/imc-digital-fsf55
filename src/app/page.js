import Button from "@/components/Button";
import Card from "@/components/Card";
import Category from "@/components/Category";
import CircularGraphic from "@/components/CircularGraphic";
import Input from "@/components/Input";
import Subtitle from "@/components/Subtitle";
import {
  ArrowClockwiseIcon,
  CalculatorIcon,
} from "@phosphor-icons/react/dist/ssr";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#1C181C] text-white">
      {/* Card */}
      <Card>
        {/* Esquerda */}
        <section className="flex flex-col items-center p-10 w-1/2">
          {/* Titulo */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white flex gap-3">
              Calculadora{" "}
              <span className="text-3xl font-bold text-[#D4944C]">IMC</span>
            </h1>

            <Subtitle>
              Índice de Massa Corporal
            </Subtitle>

          </div>

          {/* Circulo IMC */}
          <CircularGraphic></CircularGraphic>

          {/* Status */}
          <p className="text-gray-500 mb-8">—</p>

          {/* Legenda */}
          <div className="w-full space-y-4 mt-auto">
            <Category color="bg-sky-400" label="Abaixo do peso" range="< 18.5"></Category>
            <Category color="bg-green-500" label="Peso normal" range="18.5 — 24.9"></Category>
            <Category color="bg-yellow-400" label="Sobrepeso" range="25.0 — 29.9"></Category>
            <Category color="bg-red-500" label="Obesidade" range="≥ 30.0"></Category>
          </div>
        </section>

        {/* Direita */}
        <section className="flex flex-col justify-center p-10 w-1/2">
          <h2 className="text-xl font-bold mb-1">Seus dados</h2>
          <Subtitle>
            Informe peso e altura para calcular
          </Subtitle>

          {/* Peso */}
          <Input label="Peso (kg)" placeholder="Ex: 70" />

          {/* Altura */}
          <Input label="Altura (cm)" placeholder="Ex: 175" />


          {/* Botoes */}
          <div className="flex items-center gap-3">
            <Button>
              <CalculatorIcon size={24} color="#fcfcfc" />
              Calcular
            </Button>

            <Button>
              <ArrowClockwiseIcon size={24} color="#fcfcfc" />
            </Button>
          </div>
        </section>
      </Card>
    </div>
  );
}
