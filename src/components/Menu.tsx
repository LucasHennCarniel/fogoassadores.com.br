import { Flame, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useEffect } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from './ui/carousel';

export default function Menu() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  const entradas = [
    {
      nome: 'CHORIPAN TRADICIONAL',
      descricao: 'Mini pão francês de alho com linguiça de pernil defumada coberta com mix de ervas frescas no azeite extra virgem.',
      imagem: 'https://images.unsplash.com/photo-1756137949459-8aad8455d040?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9yaXBhbiUyMHNhdXNhZ2UlMjBicmVhZHxlbnwxfHx8fDE3NjA3MDk2MzN8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      nome: 'CHORIPAN C/ QUEIJO & CHIMICHURRI',
      descricao: 'Pão baguete recheado com queijo, linguiça temperada e mix de ervas frescas no azeite.',
      imagem: 'https://images.unsplash.com/photo-1756137949459-8aad8455d040?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9yaXBhbiUyMHNhdXNhZ2UlMjBicmVhZHxlbnwxfHx8fDE3NjA3MDk2MzN8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      nome: 'PROVOLETA',
      descricao: 'Fatia generosa de queijo provolone selada na brasa, servida com chimichurri.',
      imagem: 'https://images.unsplash.com/photo-1723473620176-8d26dc6314cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm92b2xvbmUlMjBjaGVlc2UlMjBncmlsbGVkfGVufDF8fHx8MTc2MDcwOTYzNnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      nome: 'CORAÇÃOZINHO CROCANTE',
      descricao: 'Coração de frango marinado, empanado com farofa crocante e assado na brasa.',
      imagem: 'https://images.unsplash.com/photo-1718421670841-19501b4a9e03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwaGVhcnRzJTIwZ3JpbGxlZHxlbnwxfHx8fDE3NjA3MDk2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const carnes = [
    { 
      nome: 'ENTRECOT', 
      destaque: false,
      imagem: 'https://images.unsplash.com/photo-1587016164135-258b9d6ebdef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc3RlYWslMjBiZWVmfGVufDF8fHx8MTc2MDcwOTYzNnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      nome: 'BIFE DO VAZIO', 
      destaque: false,
      imagem: 'https://images.unsplash.com/photo-1587016164135-258b9d6ebdef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc3RlYWslMjBiZWVmfGVufDF8fHx8MTc2MDcwOTYzNnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      nome: 'MAMINHA', 
      destaque: false,
      imagem: 'https://images.unsplash.com/photo-1587016164135-258b9d6ebdef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc3RlYWslMjBiZWVmfGVufDF8fHx8MTc2MDcwOTYzNnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      nome: 'CONTRA FILÉ', 
      destaque: false,
      imagem: 'https://images.unsplash.com/photo-1587016164135-258b9d6ebdef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc3RlYWslMjBiZWVmfGVufDF8fHx8MTc2MDcwOTYzNnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      nome: 'SOBRECOXA DEFUMADA',
      destaque: true,
      descricao: 'Sobrecoxa desossada, temperada com dry rub e defumada no estilo texano, finalizada na parrilla.',
      imagem: 'https://images.unsplash.com/photo-1588221319591-c6a2189ee29b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbW9rZWQlMjBjaGlja2VuJTIwYmJxfGVufDF8fHx8MTc2MDcwOTYzNnww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const sanduiches = [
    {
      nome: 'HAMBÚRGUER DEFUMADO',
      descricao: 'Hambúrguer 180g defumado no estilo texano, servido no pão brioche com queijo cheddar e maionese Foggo Assadores.',
      imagem: 'https://images.unsplash.com/photo-1760533535707-3450990d41ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwYnVyZ2VyJTIwYnJpb2NoZXxlbnwxfHx8fDE3NjA3MDk2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const acompanhamentos = [
    {
      nome: 'ARROZ CALDOSO',
      descricao: 'Arroz com carne defumada no estilo texano, preparado no próprio caldo da carne com tomate cereja, cenoura, bacon e temperos frescos.',
      imagem: 'https://images.unsplash.com/photo-1560750133-ca2dcd3801f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwZGlzaCUyMG1lYXR8ZW58MXx8fHwxNzYwNzA5NjM3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      nome: 'MILHO CREMOSO',
      descricao: 'Milho verde servido com molho de queijo e bacon.',
      imagem: 'https://images.unsplash.com/photo-1575921813892-45744beb775f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3JuJTIwY2hlZXNlJTIwYmFjb258ZW58MXx8fHwxNzYwNzA5NjM3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const pages = ['Entradas', 'Carnes', 'Sanduíches', 'Acompanhamentos'];

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section id="cardapio" className="py-20 relative overflow-hidden" style={{ backgroundColor: '#f5f1ed' }}>
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-5" style={{ 
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23000000" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
      }}></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Menu Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-16" style={{ backgroundColor: '#991a1e' }}></div>
            <Flame className="w-8 h-8" style={{ color: '#991a1e' }} />
            <div className="h-px w-16" style={{ backgroundColor: '#991a1e' }}></div>
          </div>
          <h2 className="mb-2" style={{ color: '#21110c', letterSpacing: '0.15em' }}>CARDÁPIO</h2>
          <p className="italic" style={{ color: '#991a1e' }}>Sabores Autênticos da Parrilla</p>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mb-8 max-w-5xl mx-auto">
          <button
            onClick={() => api?.scrollPrev()}
            className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-2 z-10"
            style={{ borderColor: '#991a1e', color: '#991a1e' }}
            aria-label="Página anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="text-center">
            <p className="text-sm mb-1" style={{ color: '#21110c', letterSpacing: '0.1em' }}>NAVEGUE PELAS PÁGINAS</p>
            <p className="italic" style={{ color: '#991a1e' }}>{pages[current]}</p>
          </div>

          <button
            onClick={() => api?.scrollNext()}
            className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-2 z-10"
            style={{ borderColor: '#991a1e', color: '#991a1e' }}
            aria-label="Próxima página"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Carousel Container */}
        <div className="max-w-5xl mx-auto">
          <Carousel
            setApi={setApi}
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              
              {/* Página 1 - ENTRADAS */}
              <CarouselItem>
                <div className="bg-white rounded-lg shadow-2xl p-8 md:p-12 border-4 mx-2" style={{ borderColor: '#21110c' }}>
                  <div className="flex items-center justify-center gap-2 mb-8 pb-6 border-b-2" style={{ borderColor: '#991a1e' }}>
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                  </div>

                  <div className="text-center mb-10">
                    <h3 className="mb-1" style={{ color: '#991a1e', letterSpacing: '0.1em' }}>ENTRADAS</h3>
                    <p className="italic text-neutral-600">Clássicas & Crocantes</p>
                    <div className="h-0.5 w-24 mx-auto mt-3" style={{ backgroundColor: '#21110c' }}></div>
                  </div>
                  
                  <div className="space-y-6 min-h-[400px]">
                    {entradas.map((item, index) => (
                      <div key={index} className="border-b border-neutral-200 pb-5 flex gap-4">
                        <div className="flex-1">
                          <h4 className="mb-2" style={{ color: '#21110c', letterSpacing: '0.05em' }}>{item.nome}</h4>
                          <p className="text-neutral-600 leading-relaxed">{item.descricao}</p>
                        </div>
                        <ImageWithFallback 
                          src={item.imagem} 
                          alt={item.nome}
                          className="w-24 h-24 object-cover rounded-lg border-2 flex-shrink-0"
                          style={{ borderColor: '#991a1e' }}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-center gap-2 mt-8 pt-6 border-t-2" style={{ borderColor: '#991a1e' }}>
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                  </div>
                </div>
              </CarouselItem>

              {/* Página 2 - CARNES PRINCIPAIS */}
              <CarouselItem>
                <div className="bg-white rounded-lg shadow-2xl p-8 md:p-12 border-4 mx-2" style={{ borderColor: '#21110c' }}>
                  <div className="flex items-center justify-center gap-2 mb-8 pb-6 border-b-2" style={{ borderColor: '#991a1e' }}>
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                  </div>

                  <div className="text-center mb-8">
                    <h3 className="mb-1" style={{ color: '#991a1e', letterSpacing: '0.1em' }}>CARNES PRINCIPAIS</h3>
                    <p className="italic text-neutral-600">Cortes Nobres e Defumados</p>
                    <div className="h-0.5 w-24 mx-auto mt-3" style={{ backgroundColor: '#21110c' }}></div>
                  </div>

                  <div className="mb-6 p-4 rounded" style={{ backgroundColor: 'rgba(153, 26, 30, 0.05)' }}>
                    <p className="text-center text-neutral-700 italic">
                      Todas as nossas carnes são servidas no ponto do assador e temperadas com sal de parrillero.
                    </p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6 min-h-[400px]">
                    {carnes.map((item, index) => (
                      <div key={index} className="border-b border-neutral-200 pb-4 flex gap-3">
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <h4 style={{ color: '#21110c', letterSpacing: '0.05em' }}>{item.nome}</h4>
                            {item.destaque && (
                              <span className="text-xs px-2 py-1 rounded whitespace-nowrap ml-2" style={{ backgroundColor: '#991a1e', color: 'white' }}>DESTAQUE</span>
                            )}
                          </div>
                          {item.descricao && (
                            <p className="text-neutral-600 leading-relaxed">{item.descricao}</p>
                          )}
                        </div>
                        <ImageWithFallback 
                          src={item.imagem} 
                          alt={item.nome}
                          className="w-20 h-20 object-cover rounded-lg border-2 flex-shrink-0"
                          style={{ borderColor: '#991a1e' }}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-center gap-2 mt-8 pt-6 border-t-2" style={{ borderColor: '#991a1e' }}>
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                  </div>
                </div>
              </CarouselItem>

              {/* Página 3 - SANDUÍCHES */}
              <CarouselItem>
                <div className="bg-white rounded-lg shadow-2xl p-8 md:p-12 border-4 mx-2" style={{ borderColor: '#21110c' }}>
                  <div className="flex items-center justify-center gap-2 mb-8 pb-6 border-b-2" style={{ borderColor: '#991a1e' }}>
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                  </div>

                  <div className="text-center mb-10">
                    <h3 className="mb-1" style={{ color: '#991a1e', letterSpacing: '0.1em' }}>DA PARRILLA & DEFUMADOS</h3>
                    <p className="italic text-neutral-600">Sanduíches Especiais</p>
                    <div className="h-0.5 w-24 mx-auto mt-3" style={{ backgroundColor: '#21110c' }}></div>
                  </div>
                  
                  <div className="space-y-6 min-h-[400px]">
                    {sanduiches.map((item, index) => (
                      <div key={index} className="border-b border-neutral-200 pb-5 flex gap-4">
                        <div className="flex-1">
                          <h4 className="mb-2" style={{ color: '#21110c', letterSpacing: '0.05em' }}>{item.nome}</h4>
                          <p className="text-neutral-600 leading-relaxed">{item.descricao}</p>
                        </div>
                        <ImageWithFallback 
                          src={item.imagem} 
                          alt={item.nome}
                          className="w-24 h-24 object-cover rounded-lg border-2 flex-shrink-0"
                          style={{ borderColor: '#991a1e' }}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-center gap-2 mt-8 pt-6 border-t-2" style={{ borderColor: '#991a1e' }}>
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                  </div>
                </div>
              </CarouselItem>

              {/* Página 4 - ACOMPANHAMENTOS */}
              <CarouselItem>
                <div className="bg-white rounded-lg shadow-2xl p-8 md:p-12 border-4 mx-2" style={{ borderColor: '#21110c' }}>
                  <div className="flex items-center justify-center gap-2 mb-8 pb-6 border-b-2" style={{ borderColor: '#991a1e' }}>
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                  </div>

                  <div className="text-center mb-10">
                    <h3 className="mb-1" style={{ color: '#991a1e', letterSpacing: '0.1em' }}>ACOMPANHAMENTOS</h3>
                    <p className="italic text-neutral-600">Para Compartilhar</p>
                    <div className="h-0.5 w-24 mx-auto mt-3" style={{ backgroundColor: '#21110c' }}></div>
                  </div>
                  
                  <div className="space-y-6 min-h-[400px]">
                    {acompanhamentos.map((item, index) => (
                      <div key={index} className="border-b border-neutral-200 pb-5 last:border-0 flex gap-4">
                        <div className="flex-1">
                          <h4 className="mb-2" style={{ color: '#21110c', letterSpacing: '0.05em' }}>{item.nome}</h4>
                          <p className="text-neutral-600 leading-relaxed">{item.descricao}</p>
                        </div>
                        <ImageWithFallback 
                          src={item.imagem} 
                          alt={item.nome}
                          className="w-24 h-24 object-cover rounded-lg border-2 flex-shrink-0"
                          style={{ borderColor: '#991a1e' }}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-center gap-2 mt-8 pt-6 border-t-2" style={{ borderColor: '#991a1e' }}>
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                    <Flame className="w-5 h-5" style={{ color: '#991a1e' }} />
                  </div>

                  <div className="mt-8 text-center">
                    <p className="text-neutral-500 italic text-sm">
                      Montamos pacotes personalizados para eventos. Entre em contato para um orçamento!
                    </p>
                  </div>
                </div>
              </CarouselItem>

            </CarouselContent>
          </Carousel>

          {/* Page Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {pages.map((page, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className="transition-all duration-300"
                aria-label={`Ir para ${page}`}
              >
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${current === index ? 'w-8' : 'w-2'}`}
                  style={{ backgroundColor: current === index ? '#991a1e' : '#d1d5db' }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
