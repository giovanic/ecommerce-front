// src/components/layout/Footer.tsx

import { Link } from 'react-router-dom'
import { Container } from './Container'
import { Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <Container>
        <div className="py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* About */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Eiche</h3>
              <p className="text-sm text-muted-foreground">
                Sua loja online de confiança. Produtos de qualidade com os melhores preços.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Links Úteis</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/sobre" className="text-muted-foreground hover:text-primary">
                    Sobre nós
                  </Link>
                </li>
                <li>
                  <Link to="/contato" className="text-muted-foreground hover:text-primary">
                    Contato
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-muted-foreground hover:text-primary">
                    Perguntas Frequentes
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="text-muted-foreground hover:text-primary">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Service */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Atendimento</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/politica-de-privacidade" className="text-muted-foreground hover:text-primary">
                    Política de Privacidade
                  </Link>
                </li>
                <li>
                  <Link to="/termos-de-uso" className="text-muted-foreground hover:text-primary">
                    Termos de Uso
                  </Link>
                </li>
                <li>
                  <Link to="/trocas-e-devolucoes" className="text-muted-foreground hover:text-primary">
                    Trocas e Devoluções
                  </Link>
                </li>
                <li>
                  <Link to="/rastrear-pedido" className="text-muted-foreground hover:text-primary">
                    Rastrear Pedido
                  </Link>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Newsletter</h3>
              <p className="text-sm text-muted-foreground">
                Receba ofertas exclusivas e novidades em primeira mão.
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Seu e-mail"
                  className="flex-1"
                />
                <Button>Assinar</Button>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>(11) 99999-9999</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span>contato@eiche.com.br</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t py-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Eiche. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-4">
              <img src="/payment/visa.svg" alt="Visa" className="h-6" />
              <img src="/payment/mastercard.svg" alt="Mastercard" className="h-6" />
              <img src="/payment/pix.svg" alt="PIX" className="h-6" />
              <img src="/payment/boleto.svg" alt="Boleto" className="h-6" />
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
