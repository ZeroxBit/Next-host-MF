import SafeNavigation from "@/components/SafeNavigation";

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Next.js Microfrontend Host</h1>
        <p className="text-gray-600 mb-4">Este proyecto está configurado para cargar microfrontends remotos usando Module Federation.</p>
        <SafeNavigation href="/microfrontend" className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer">
          Ver Microfrontend
        </SafeNavigation>
      </div>
    </main>
  );
}
