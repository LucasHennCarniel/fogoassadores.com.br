import { Users, Utensils, ChefHat, Clock } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import img2 from 'figma:asset/30c539f10527f76dd87d080a9d33e1414b07414e.png';
import img3 from 'figma:asset/9bcc3929caa0b860c5ee334add52f17160419ca7.png';

export default function Services() {
  return (
    <section id="servicos" className="py-20 bg-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4" style={{ color: '#991a1e' }}>Nossos Serviços</h2>
          <h3 className="mb-4" style={{ color: '#21110c' }}>O Que Oferecemos</h3>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Seja para eventos corporativos, festas ou sua refeição diária, 
            temos a solução perfeita para você.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Eventos */}
          <Card className="overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative h-64">
              <img 
                src={img2} 
                alt="Eventos Corporativos" 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 text-white px-4 py-2 rounded-full" style={{ backgroundColor: '#991a1e' }}>
                Eventos
              </div>
            </div>
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(153, 26, 30, 0.1)' }}>
                  <Users className="w-6 h-6" style={{ color: '#991a1e' }} />
                </div>
                <h4 style={{ color: '#21110c' }}>Eventos Corporativos e Sociais</h4>
              </div>
              <p className="text-neutral-600 mb-6">
                Transformamos seu evento em uma experiência gastronômica memorável. 
                Oferecemos serviço completo de churrasco com assadores profissionais, 
                equipamentos de última geração e estrutura completa.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-neutral-700">
                  <div className="w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: '#991a1e' }}></div>
                  <span>Equipe profissional de assadores</span>
                </li>
                <li className="flex items-start gap-2 text-neutral-700">
                  <div className="w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: '#991a1e' }}></div>
                  <span>Equipamentos e estrutura completa</span>
                </li>
                <li className="flex items-start gap-2 text-neutral-700">
                  <div className="w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: '#991a1e' }}></div>
                  <span>Cortes nobres e carnes selecionadas</span>
                </li>
                <li className="flex items-start gap-2 text-neutral-700">
                  <div className="w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: '#991a1e' }}></div>
                  <span>Acompanhamentos e buffet completo</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Pratos Executivos */}
          <Card className="overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative h-64">
              <img 
                src={img3} 
                alt="Pratos Executivos" 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 text-white px-4 py-2 rounded-full" style={{ backgroundColor: '#991a1e' }}>
                Delivery
              </div>
            </div>
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(153, 26, 30, 0.1)' }}>
                  <Utensils className="w-6 h-6" style={{ color: '#991a1e' }} />
                </div>
                <h4 style={{ color: '#21110c' }}>Pratos Executivos</h4>
              </div>
              <p className="text-neutral-600 mb-6">
                Refeições completas e balanceadas para o seu dia a dia. 
                Nossos pratos executivos combinam carnes grelhadas de qualidade 
                com acompanhamentos frescos e saborosos.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-neutral-700">
                  <div className="w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: '#991a1e' }}></div>
                  <span>Entrega rápida e pontual</span>
                </li>
                <li className="flex items-start gap-2 text-neutral-700">
                  <div className="w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: '#991a1e' }}></div>
                  <span>Embalagens sustentáveis e práticas</span>
                </li>
                <li className="flex items-start gap-2 text-neutral-700">
                  <div className="w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: '#991a1e' }}></div>
                  <span>Porções generosas e nutritivas</span>
                </li>
                <li className="flex items-start gap-2 text-neutral-700">
                  <div className="w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: '#991a1e' }}></div>
                  <span>Cardápio variado diariamente</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Additional Features */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(153, 26, 30, 0.1)' }}>
              <ChefHat className="w-8 h-8" style={{ color: '#991a1e' }} />
            </div>
            <h5 className="mb-2" style={{ color: '#21110c' }}>Mestres Assadores</h5>
            <p className="text-neutral-600">Profissionais experientes e qualificados</p>
          </Card>

          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(153, 26, 30, 0.1)' }}>
              <Clock className="w-8 h-8" style={{ color: '#991a1e' }} />
            </div>
            <h5 className="mb-2" style={{ color: '#21110c' }}>Pontualidade</h5>
            <p className="text-neutral-600">Sempre no horário combinado</p>
          </Card>

          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(153, 26, 30, 0.1)' }}>
              <Users className="w-8 h-8" style={{ color: '#991a1e' }} />
            </div>
            <h5 className="mb-2" style={{ color: '#21110c' }}>Atendimento</h5>
            <p className="text-neutral-600">Personalizado e exclusivo</p>
          </Card>

          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(153, 26, 30, 0.1)' }}>
              <Utensils className="w-8 h-8" style={{ color: '#991a1e' }} />
            </div>
            <h5 className="mb-2" style={{ color: '#21110c' }}>Qualidade</h5>
            <p className="text-neutral-600">Ingredientes premium selecionados</p>
          </Card>
        </div>
      </div>
    </section>
  );
}
