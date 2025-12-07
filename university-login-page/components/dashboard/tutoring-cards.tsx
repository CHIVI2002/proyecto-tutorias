"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User } from "lucide-react"

interface TutoringSession {
  id: string
  tutorName: string
  subject: string
  day: string
  time: string
}

const availableTutoring: TutoringSession[] = [
  {
    id: "1",
    tutorName: "Dr. Carlos Mendez",
    subject: "Matemáticas Avanzadas",
    day: "Lunes",
    time: "14:00 - 15:30",
  },
  {
    id: "2",
    tutorName: "Dra. María López",
    subject: "Física General",
    day: "Miércoles",
    time: "15:00 - 16:30",
  },
  {
    id: "3",
    tutorName: "Prof. Juan Rodríguez",
    subject: "Programación I",
    day: "Martes y Jueves",
    time: "16:00 - 17:00",
  },
  {
    id: "4",
    tutorName: "Dra. Ana Gutiérrez",
    subject: "Química Orgánica",
    day: "Lunes y Viernes",
    time: "13:00 - 14:00",
  },
  {
    id: "5",
    tutorName: "Prof. Miguel Torres",
    subject: "Inglés Académico",
    day: "Martes",
    time: "17:00 - 18:00",
  },
  {
    id: "6",
    tutorName: "Dr. Roberto Silva",
    subject: "Economía Política",
    day: "Miércoles y Viernes",
    time: "10:00 - 11:30",
  },
]

export default function TutoringCards() {
  const [scheduled, setScheduled] = useState<string[]>([])

  const handleSchedule = (tutoringId: string) => {
    setScheduled((prev) => (prev.includes(tutoringId) ? prev.filter((id) => id !== tutoringId) : [...prev, tutoringId]))
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-6">Tutorías disponibles</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {availableTutoring.map((tutoring) => (
          <Card key={tutoring.id} className="border-border hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                {tutoring.tutorName}
              </CardTitle>
              <CardDescription className="text-sm">{tutoring.subject}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-foreground">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>{tutoring.day}</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-foreground">
                <Clock className="w-4 h-4 text-blue-600" />
                <span>{tutoring.time}</span>
              </div>

              <Button
                onClick={() => handleSchedule(tutoring.id)}
                className={`w-full transition-colors ${
                  scheduled.includes(tutoring.id)
                    ? "bg-red-600 hover:bg-red-700 text-white"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                {scheduled.includes(tutoring.id) ? "Cancelar" : "Agendar tutoría"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
