import Card from "@mui/material/card"
import Button from "@mui/material/Button"
import { Mail, Github, Linkedin, Download } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <Card className="p-8 sm:p-12">
          <div className="space-y-8 text-center">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-balance">¿Interesado en trabajar juntos?</h2>
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                Estoy disponible para oportunidades de desarrollo backend. Descarga mi CV o contáctame directamente.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Button  className="gap-2">
                <Download className="h-4 w-4" />
                Descargar CV
              </Button>
              <Button variant="outlined" className="gap-2 bg-transparent" >
                <a href="mailto:tu@email.com">
                  <Mail className="h-4 w-4" />
                  Enviar Email
                </a>
              </Button>
            </div>

            <div className="flex justify-center gap-4 pt-4">
              <Button variant="contained">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="contained">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
