"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

type Tutor = {
  id: number;
  nombre: string;
};

const TUTORES: Tutor[] = [
  { id: 2, nombre: "Carlos López" },
  { id: 3, nombre: "María Gómez" },
  { id: 4, nombre: "Juan Pérez" },
  { id: 5, nombre: "Ana Martínez" },
];

export default function SolicitarTutoriaPage() {
  const [tutorId, setTutorId] = useState<string>("");
  const [fecha, setFecha] = useState<string>("");
  const [hora, setHora] = useState<string>("");
  const [tema, setTema] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validaciones básicas
    if (!tutorId || !fecha || !hora || !tema) {
      alert("Todos los campos son obligatorios.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/tutorias", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          estudiante_id: 1, // por ahora fijo
          tutor_id: Number(tutorId),
          fecha: `${fecha} ${hora}:00`, // ej. 2025-12-06 14:00:00
          estado: "pendiente",
        }),
      });

      if (!response.ok) {
        throw new Error("Error al crear la tutoría");
      }

      alert("Tutoría registrada con éxito");

      // Limpiar formulario
      setTutorId("");
      setFecha("");
      setHora("");
      setTema("");
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error al registrar la tutoría");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setTutorId("");
    setFecha("");
    setHora("");
    setTema("");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 py-8">
      <div className="w-full max-w-xl bg-white shadow-lg rounded-2xl p-6 space-y-6">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold text-slate-900">
            Solicitar tutoría
          </h1>
          <p className="text-sm text-slate-500">
            Completa el formulario para registrar una nueva sesión de tutoría
            académica.
          </p>
        </header>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Tutor */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Tutor <span className="text-red-500">*</span>
            </label>
            <select
              value={tutorId}
              onChange={(e) => setTutorId(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">Selecciona un tutor</option>
              {TUTORES.map((tutor) => (
                <option key={tutor.id} value={tutor.id}>
                  {tutor.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Fecha */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Fecha <span className="text-red-500">*</span>
            </label>
            <Input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              required
            />
          </div>

          {/* Hora */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Hora <span className="text-red-500">*</span>
            </label>
            <Input
              type="time"
              value={hora}
              onChange={(e) => setHora(e.target.value)}
              required
            />
          </div>

          {/* Tema / descripción */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Tema o descripción <span className="text-red-500">*</span>
            </label>
            <textarea
              value={tema}
              onChange={(e) => setTema(e.target.value)}
              className="w-full min-h-[80px] rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Ej. Dudas sobre integrales, preparación para el examen parcial..."
              required
            />
          </div>

          {/* Botones */}
          <div className="flex items-center justify-between pt-2 gap-3">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Guardando..." : "Guardar"}
            </Button>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
              >
                Cancelar
              </Button>

              <Link href="/dashboard">
                <Button type="button" variant="ghost">
                  Volver al panel
                </Button>
              </Link>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
