import Card from "@mui/material/Card"
import Badge from "@mui/material/Badge"
import Button from "@mui/material/Button"
import { BookOpen } from "lucide-react"
import Link from "@docusaurus/Link"

const docs = [
  {
    title: "API de Autenticación",
    description: "Sistema completo de autenticación con JWT, refresh tokens y gestión de sesiones.",
    tags: ["Node.js", "Express", "JWT", "PostgreSQL"],
    link: "/docs/intro",
  },
  {
    title: "Microservicios E-commerce",
    description: "Arquitectura de microservicios para plataforma de comercio electrónico escalable.",
    tags: ["Microservices", "Docker", "Redis", "RabbitMQ"],
    link: "/docs/intro",
  },
  {
    title: "Sistema de Pagos",
    description: "Integración de pasarelas de pago con manejo de webhooks y reconciliación.",
    tags: ["Stripe", "Webhooks", "Node.js", "MongoDB"],
    link: "#",
  },
  {
    title: "API GraphQL",
    description: "API GraphQL con subscripciones en tiempo real y optimización de queries.",
    tags: ["GraphQL", "Apollo", "WebSockets", "TypeScript"],
    link: "#",
  },
  {
    title: "Sistema de Caché",
    description: "Implementación de estrategias de caché distribuido para alta disponibilidad.",
    tags: ["Redis", "Memcached", "CDN", "Performance"],
    link: "#",
  },
  {
    title: "CI/CD Pipeline",
    description: "Pipeline automatizado de integración y despliegue continuo con testing.",
    tags: ["GitHub Actions", "Docker", "AWS", "Testing"],
    link: "#",
  },
]

export function Documentation() {
  return (
    <section id="documentation" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-accent" />
              <h2 className="text-3xl sm:text-4xl font-bold text-balance">Mis Proyectos como Backend</h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl text-pretty leading-relaxed">
              Documentación técnica detallada de proyectos backend. Cada documento incluye arquitectura, decisiones de
              diseño, guías de implementación y mejores prácticas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {docs.map((doc) => (
              <Card key={doc.title} className="p-6 space-y-4 hover:shadow-lg transition-shadow flex flex-col">
                <div className="space-y-3 flex-1">
                  <h3 className="font-semibold text-xl text-balance">{doc.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{doc.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {doc.tags.map((tag) => (
                      <Badge key={tag} variant="standard" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button sx={{
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 6,
                    textDecoration: 'unline'
                  }
                }} variant="outlined" className="w-full gap-2 bg-transparent">
                  <Link to={doc.link}>
                    Ver Documentación
                    {/* <ExternalLink className="h-4 w-4" /> */}
                  </Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
