"use client";
import dynamic from "next/dynamic";
import SafeNavigation from "@/components/SafeNavigation";
import Link from "next/link";

// Carga dinámica de la aplicación completa del remoto
const RemoteApp = dynamic(
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  () => import("remoteApp/App"),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando microfrontend...</p>
        </div>
      </div>
    ),
  },
);

export default function MicrofrontendPage() {
  return (
    <div>
      <div className="fixed top-4 left-4 z-50">
        <SafeNavigation href="/" className="bg-white shadow-lg px-4 py-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer">
          ← Volver al Host
        </SafeNavigation>
        {/* // Hay un problema con el Link de Next.js que genera un error por conflicto de contexto */}
        {/* <Link href="/microfrontend" className="ml-4 bg-white shadow-lg px-4 py-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors">
          Recargar Microfrontend
        </Link> */}
      </div>
      <h1>Microfrontend Abajo</h1>
      {/* Aplicación completa cargada desde el microfrontend remoto */}
      <RemoteApp />
    </div>
  );
}
