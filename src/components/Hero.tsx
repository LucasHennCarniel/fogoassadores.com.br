import { Button } from './ui/button';
import { Flame } from 'lucide-react';
import logo from 'figma:asset/fcc4d3ccb46b2e9d017f3ffa9e13dd715db9a826.png';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1596995804697-27d11d43652e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmF6aWxpYW4lMjBiYnElMjBjaHVycmFzY28lMjBtZWF0fGVufDF8fHx8MTc2MDcwMDQ4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
          alt="Hero Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(33, 17, 12, 0.9), rgba(33, 17, 12, 0.7), transparent)' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-8">
            <img src={logo} alt="Fogo Assadores" className="h-52 w-auto" />
          </div>
          <h1 className="text-white mb-6">
            Carnes Premium para Seus Eventos
          </h1>
          <p className="text-xl text-neutral-300 mb-8">
            Transformamos seu evento em uma experiência gastronômica única. 
            Churrasco profissional e pratos executivos que encantam.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="text-white px-8 py-6" style={{ backgroundColor: '#991a1e' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#7a1518'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#991a1e'}>
              Solicite um Orçamento
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white px-8 py-6" style={{ borderColor: '#991a1e', color: 'white' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#991a1e'; e.currentTarget.style.color = 'white'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'white'; }}>
              Ver Cardápio
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-8" style={{ borderTop: '1px solid rgba(153, 26, 30, 0.5)' }}>
            <div>
              <div className="text-3xl mb-2" style={{ color: '#991a1e' }}>100%</div>
              <div className="text-neutral-300">Carnes Premium</div>
            </div>
            <div>
              <div className="text-3xl mb-2" style={{ color: '#991a1e' }}>24h</div>
              <div className="text-neutral-300">Atendimento</div>
            </div>
            <div>
              <div className="text-3xl mb-2" style={{ color: '#991a1e' }}>500+</div>
              <div className="text-neutral-300">Eventos Realizados</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
