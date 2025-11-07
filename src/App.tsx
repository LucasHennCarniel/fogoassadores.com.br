import { useState } from 'react';
import { Flame, Users, Utensils, Phone, Mail, MapPin, Clock, ChefHat, Menu as MenuIcon, X } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './components/ui/sheet';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Menu from './components/Menu';
import Contact from './components/Contact';
import img1 from 'figma:asset/48f57b716147e4ad11e4a69e42d18098e9916148.png';
import img2 from 'figma:asset/30c539f10527f76dd87d080a9d33e1414b07414e.png';
import img3 from 'figma:asset/9bcc3929caa0b860c5ee334add52f17160419ca7.png';
import logo from 'figma:asset/3bfa5ead497e21d43d5ecc861a0630fea6b3ea13.png';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-sm z-50 border-b" style={{ backgroundColor: '#21110c', borderColor: 'rgba(153, 26, 30, 0.3)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Fogo Assadores" className="h-14 w-auto" />
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-neutral-300 transition-colors" style={{ '--hover-color': '#991a1e' } as any} onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} onMouseLeave={(e) => e.currentTarget.style.color = ''}>Início</a>
              <a href="#sobre" className="text-neutral-300 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} onMouseLeave={(e) => e.currentTarget.style.color = ''}>Sobre</a>
              <a href="#servicos" className="text-neutral-300 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} onMouseLeave={(e) => e.currentTarget.style.color = ''}>Serviços</a>
              <a href="#galeria" className="text-neutral-300 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} onMouseLeave={(e) => e.currentTarget.style.color = ''}>Galeria</a>
              <a href="#cardapio" className="text-neutral-300 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} onMouseLeave={(e) => e.currentTarget.style.color = ''}>Cardápio</a>
              <a href="#contato" className="text-neutral-300 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} onMouseLeave={(e) => e.currentTarget.style.color = ''}>Contato</a>
            </div>

            {/* Mobile Menu Button */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <button className="md:hidden text-neutral-300 p-2">
                  <MenuIcon className="w-6 h-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]" style={{ backgroundColor: '#21110c', borderColor: 'rgba(153, 26, 30, 0.3)' }}>
                <SheetTitle className="sr-only">Menu de Navegação</SheetTitle>
                <SheetDescription className="sr-only">Navegue pelas seções do site Fogo Assadores</SheetDescription>
                <div className="flex flex-col gap-6 mt-8 ml-8">
                  <a 
                    href="#home" 
                    className="text-neutral-300 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} 
                    onMouseLeave={(e) => e.currentTarget.style.color = ''}
                  >
                    Início
                  </a>
                  <a 
                    href="#sobre" 
                    className="text-neutral-300 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} 
                    onMouseLeave={(e) => e.currentTarget.style.color = ''}
                  >
                    Sobre
                  </a>
                  <a 
                    href="#servicos" 
                    className="text-neutral-300 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} 
                    onMouseLeave={(e) => e.currentTarget.style.color = ''}
                  >
                    Serviços
                  </a>
                  <a 
                    href="#galeria" 
                    className="text-neutral-300 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} 
                    onMouseLeave={(e) => e.currentTarget.style.color = ''}
                  >
                    Galeria
                  </a>
                  <a 
                    href="#cardapio" 
                    className="text-neutral-300 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} 
                    onMouseLeave={(e) => e.currentTarget.style.color = ''}
                  >
                    Cardápio
                  </a>
                  <a 
                    href="#contato" 
                    className="text-neutral-300 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} 
                    onMouseLeave={(e) => e.currentTarget.style.color = ''}
                  >
                    Contato
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section id="sobre" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-4" style={{ color: '#991a1e' }}>Sobre Nós</h2>
              <h3 className="mb-6" style={{ color: '#21110c' }}>Tradição e Sabor em Cada Prato</h3>
              <p className="text-neutral-600 mb-6">
                O <strong>Fogo Assadores</strong> nasceu da paixão pela arte do churrasco e pelo prazer de 
                reunir pessoas em torno de uma boa mesa. Especializados em eventos e pratos executivos, 
                levamos até você a autêntica experiência da carne grelhada na brasa.
              </p>
              <p className="text-neutral-600 mb-6">
                Com anos de experiência no mercado, nossa equipe de mestres assadores utiliza técnicas 
                tradicionais aliadas a ingredientes selecionados para garantir sabor incomparável em cada 
                preparo.
              </p>
              <div className="grid grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-3xl mb-2" style={{ color: '#991a1e' }}>500+</div>
                  <div className="text-neutral-600">Eventos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2" style={{ color: '#991a1e' }}>10k+</div>
                  <div className="text-neutral-600">Clientes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2" style={{ color: '#991a1e' }}>5+</div>
                  <div className="text-neutral-600">Anos</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 rounded-lg transform rotate-3" style={{ backgroundColor: '#991a1e' }}></div>
              <img 
                src={img1} 
                alt="Especialidade Fogo Assadores" 
                className="relative rounded-lg shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <Services />

      {/* Gallery Section */}
      <Gallery images={[img1, img2, img3]} />

      {/* Menu Section */}
      <Menu />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <footer className="text-white py-12" style={{ backgroundColor: '#21110c' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={logo} alt="Fogo Assadores" className="h-16 w-auto" />
              </div>
              <p className="text-neutral-400">
                Tradição e sabor em eventos de carnes e pratos executivos.
              </p>
            </div>
            <div>
              <h4 className="mb-4">Links Rápidos</h4>
              <div className="space-y-2">
                <a href="#home" className="block text-neutral-400 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} onMouseLeave={(e) => e.currentTarget.style.color = ''}>Início</a>
                <a href="#sobre" className="block text-neutral-400 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} onMouseLeave={(e) => e.currentTarget.style.color = ''}>Sobre</a>
                <a href="#servicos" className="block text-neutral-400 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} onMouseLeave={(e) => e.currentTarget.style.color = ''}>Serviços</a>
                <a href="#cardapio" className="block text-neutral-400 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#991a1e'} onMouseLeave={(e) => e.currentTarget.style.color = ''}>Cardápio</a>
              </div>
            </div>
            <div>
              <h4 className="mb-4">Horário</h4>
              <div className="space-y-2 text-neutral-400">
                <p>Segunda - Sexta: 11h - 22h</p>
                <p>Sábado: 11h - 23h</p>
                <p>Domingo: 11h - 20h</p>
              </div>
            </div>
            <div>
              <h4 className="mb-4">Contato</h4>
              <div className="space-y-2 text-neutral-400">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>(XX) XXXX-XXXX</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>contato@fogoassadores.com.br</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Sua Cidade, Estado</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 text-center text-neutral-400" style={{ borderTop: '1px solid rgba(153, 26, 30, 0.3)' }}>
            <p>&copy; 2025 Fogo Assadores. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
