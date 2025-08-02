import Button from "../components/Button";

export default function Contact() {
  /*return (
    <div className="p-8 text-center">
      <h1 className="text-4xl font-bold">Inicio</h1>
      <p className="mt-4">¡Bienvenida a tu página Home!</p>
    </div>
  );*/
  return (
    <div className="p-8 text-center">
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
            <h1 className="text-5xl font-bold">Contact</h1>
        </div>
        <Button onClick={() => alert('Hola! Soy un test')}>Haz click aquí</Button>
    </div>
  )
}
