import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, ArrowLeft, CheckCircle, Euro, Zap, Star } from 'lucide-react';
import Header from './Header';

interface ContactPageProps {
  onBack: () => void;
  currentPage?: 'home' | 'contact' | 'services';
  onNavigate?: (page: 'home' | 'contact' | 'services') => void;
}

function ContactPage({ onBack, currentPage = 'contact', onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">

      {/* Header Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ota yhteyttä
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Vastaamme yleensä jo saman päivän aikana! Kerro projektistasi tai kysy neuvoa sähköasioissa.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">
              Lähetä tarjouspyyntö
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                  Nimi *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Nimesi"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                  Sähköposti *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="sahkoposti@esimerkki.com"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                  Puhelinnumero
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Puhelinnumerosi"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                  Viesti *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Kerro projektistasi tai tarpeestasi..."
                  rows={6}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors resize-vertical"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Lähetä tarjouspyyntö
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8">
              Yhteystiedot
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <Phone className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">Puhelin</h3>
                  <a 
                    href="tel:045 124 2704" 
                    className="text-orange-600 hover:text-orange-700 font-medium"
                  >
                    045 124 2704
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <Mail className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">Sähköposti</h3>
                  <a 
                    href="mailto:siidoroff@gmail.com" 
                    className="text-orange-600 hover:text-orange-700 font-medium"
                  >
                    siidoroff@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <MapPin className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">Osoite</h3>
                  <div className="text-slate-600">
                    <div>Salosaarentie 6</div>
                    <div>50190 Mikkeli</div>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">Aukioloajat</h3>
                  <div className="text-slate-600">
                    Ma - Pe: 8:00 - 17:00
                  </div>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="mt-8 bg-slate-200 rounded-xl h-64 flex items-center justify-center">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Salosaarentie+6%2C+50190+Mikkeli"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
              >
                <MapPin className="w-12 h-12 mx-auto mb-2" />
                <p className="font-medium">Salosaarentie 6</p>
                <p className="text-sm">Näytä suurempi kartta</p>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Lupauksemme sinulle */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Lupauksemme sinulle
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 text-orange-600 rounded-full mb-6">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Nopea vastaus</h3>
              <p className="text-gray-600 leading-relaxed">
                Vastaamme yleensä jo saman päivän aikana
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 text-orange-600 rounded-full mb-6">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Ilmainen tarjous</h3>
              <p className="text-gray-600 leading-relaxed">
                Tarjoukset ovat aina ilmaisia, eivätkä sido mihinkään
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 text-orange-600 rounded-full mb-6">
                <Euro className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Ei piilokuluja</h3>
              <p className="text-gray-600 leading-relaxed">
                Hinnoittelu on läpinäkyvää ja reilua
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center mr-3">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">Asenne Sähkö Oy</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Luotettava kumppani kaikissa sähkötöissä. Palvelemme Mikkelin ja lähialueiden asiakkaita ammattitaidolla ja luotettavuudella.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6">Yhteystiedot</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-orange-500 mr-3" />
                  <span className="text-gray-300">045 124 2704</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-orange-500 mr-3" />
                  <span className="text-gray-300">siidoroff@gmail.com</span>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-orange-500 mr-3 mt-1" />
                  <div className="text-gray-300">
                    <div>Salosaarentie 6</div>
                    <div>50190 Mikkeli</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6">Palvelut</h3>
              <ul className="space-y-3 text-gray-300">
                <li>Sähköasennukset</li>
                <li>Latauspisteet</li>
                <li>Älykotiratkaisut</li>
                <li>24/7 Päivystys</li>
                <li>Uudisrakentaminen</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 Asenne Sähkö Oy. Kaikki oikeudet pidätetään.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ContactPage;