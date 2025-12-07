interface WelcomeSectionProps {
  studentName: string
}

export default function WelcomeSection({ studentName }: WelcomeSectionProps) {
  return (
    <div className="mb-10">
      <h1 className="text-4xl font-bold text-foreground mb-2">Panel del Estudiante</h1>
      <p className="text-xl text-muted-foreground">Hola, {studentName}</p>
    </div>
  )
}
