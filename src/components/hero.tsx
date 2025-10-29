import Button from "@mui/material/Button"
import { ArrowRight } from "lucide-react"
import Heading from '@theme/Heading';

export function Hero() {
  return (
    <section id="hero" className="pt-40 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-6">
          <Heading as="h1" className="hero__title">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance">Backend Developer</h1>
          </Heading>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl text-pretty leading-relaxed">
            Construyo sistemas escalables y APIs robustas. Especializado en arquitecturas backend modernas y
            documentación técnica de calidad.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Button className="gap-2">
              Ver Documentación
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outlined">
              Contactar
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}