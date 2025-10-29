import  Card from "@mui/material/Card"
import { Code2, Database, Server, FileText } from "lucide-react"

const skills = [
  {
    icon: Server,
    title: "APIs RESTful",
    description: "Diseño e implementación de APIs escalables y bien documentadas",
  },
  {
    icon: Database,
    title: "Bases de Datos",
    description: "Experiencia con SQL, NoSQL y optimización de queries",
  },
  {
    icon: Code2,
    title: "Arquitectura",
    description: "Microservicios, patrones de diseño y mejores prácticas",
  },
  {
    icon: FileText,
    title: "Documentación",
    description: "Documentación técnica clara y completa para equipos",
  },
]

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-balance">Sobre mí</h2>
            <p className="text-lg text-muted-foreground max-w-3xl text-pretty leading-relaxed">
              Soy un desarrollador backend apasionado por crear soluciones técnicas elegantes y eficientes. Me
              especializo en construir sistemas robustos y mantener documentación de alta calidad que facilita la
              colaboración y el mantenimiento a largo plazo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill) => (
              <Card sx={{
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: 6,
                }
              }}  key={skill.title} className="p-6 space-y-4 hover:shadow-lg transition-shadow">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <skill.icon className="h-6 w-6 text-accent" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">{skill.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{skill.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}