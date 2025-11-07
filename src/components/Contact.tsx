import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export default function Contact() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    tipo: 'evento',
    mensagem: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    setFormData({
      nome: '',
      email: '',
      telefone: '',
      tipo: 'evento',
      mensagem: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contato" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4" style={{ color: '#991a1e' }}>Contato</h2>
          <h3 className="mb-4" style={{ color: '#21110c' }}>Fale Conosco</h3>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Estamos prontos para atender você. Entre em contato e solicite um orçamento 
            sem compromisso.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nome" className="block text-neutral-700 mb-2">
                  Nome Completo *
                </label>
                <Input
                  id="nome"
                  name="nome"
                  type="text"
                  required
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Seu nome"
                  className="w-full"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-neutral-700 mb-2">
                    E-mail *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="telefone" className="block text-neutral-700 mb-2">
                    Telefone *
                  </label>
                  <Input
                    id="telefone"
                    name="telefone"
                    type="tel"
                    required
                    value={formData.telefone}
                    onChange={handleChange}
                    placeholder="(XX) XXXXX-XXXX"
                    className="w-full"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="tipo" className="block text-neutral-700 mb-2">
                  Tipo de Serviço *
                </label>
                <select
                  id="tipo"
                  name="tipo"
                  value={formData.tipo}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2"
                  style={{ '--tw-ring-color': '#991a1e' } as any}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#991a1e'}
                  onBlur={(e) => e.currentTarget.style.borderColor = ''}
                >
                  <option value="evento">Evento</option>
                  <option value="executivo">Prato Executivo</option>
                  <option value="outro">Outro</option>
                </select>
              </div>

              <div>
                <label htmlFor="mensagem" className="block text-neutral-700 mb-2">
                  Mensagem *
                </label>
                <Textarea
                  id="mensagem"
                  name="mensagem"
                  required
                  value={formData.mensagem}
                  onChange={handleChange}
                  placeholder="Conte-nos mais sobre o que você precisa..."
                  rows={5}
                  className="w-full"
                />
              </div>

              <Button type="submit" className="w-full text-white" style={{ backgroundColor: '#991a1e' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#7a1518'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#991a1e'}>
                <Send className="w-4 h-4 mr-2" />
                Enviar Mensagem
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(153, 26, 30, 0.1)' }}>
                    <Phone className="w-6 h-6" style={{ color: '#991a1e' }} />
                  </div>
                  <div>
                    <h5 className="mb-2" style={{ color: '#21110c' }}>Telefone</h5>
                    <p className="text-neutral-600">(XX) XXXX-XXXX</p>
                    <p className="text-neutral-600">(XX) 9XXXX-XXXX</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(153, 26, 30, 0.1)' }}>
                    <Mail className="w-6 h-6" style={{ color: '#991a1e' }} />
                  </div>
                  <div>
                    <h5 className="mb-2" style={{ color: '#21110c' }}>E-mail</h5>
                    <p className="text-neutral-600">contato@fogoassadores.com.br</p>
                    <p className="text-neutral-600">eventos@fogoassadores.com.br</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(153, 26, 30, 0.1)' }}>
                    <MapPin className="w-6 h-6" style={{ color: '#991a1e' }} />
                  </div>
                  <div>
                    <h5 className="mb-2" style={{ color: '#21110c' }}>Endereço</h5>
                    <p className="text-neutral-600">Rua dos Assadores, 123</p>
                    <p className="text-neutral-600">Centro - Sua Cidade/Estado</p>
                    <p className="text-neutral-600">CEP: 00000-000</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(153, 26, 30, 0.1)' }}>
                    <Clock className="w-6 h-6" style={{ color: '#991a1e' }} />
                  </div>
                  <div>
                    <h5 className="mb-2" style={{ color: '#21110c' }}>Horário de Atendimento</h5>
                    <p className="text-neutral-600">Segunda a Sexta: 11h às 22h</p>
                    <p className="text-neutral-600">Sábado: 11h às 23h</p>
                    <p className="text-neutral-600">Domingo: 11h às 20h</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="rounded-lg p-6" style={{ backgroundColor: 'rgba(153, 26, 30, 0.05)', border: '1px solid rgba(153, 26, 30, 0.2)' }}>
              <h5 className="mb-3" style={{ color: '#21110c' }}>Atendimento WhatsApp</h5>
              <p className="text-neutral-600 mb-4">
                Precisa de atendimento rápido? Fale conosco pelo WhatsApp!
              </p>
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                <Phone className="w-4 h-4 mr-2" />
                Chamar no WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
