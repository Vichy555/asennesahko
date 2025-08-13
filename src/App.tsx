import React, { useState } from 'react';
import { 
  Zap, 
  Shield, 
  Euro, 
  MapPin, 
  Home, 
  Car, 
  Lightbulb, 
  Clock, 
  Building,
  Phone,
  Mail,
  Star,
  CheckCircle,
  Settings
} from 'lucide-react';
import ContactPage from './components/ContactPage';
import ServicesPage from './components/ServicesPage';
import Header from './components/Header';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'contact' | 'services'>('home');

  if (currentPage === 'contact') {
    return (
      <>
        <Header currentPage="contact" onNavigate={setCurrentPage} />
        <ContactPage onBack={() => setCurrentPage('home')} />
      </>
    );
  }

  if (currentPage === 'services') {
    return (
      <>
        <Header currentPage="services" onNavigate={setCurrentPage} />
        <ServicesPage onBack={() => setCurrentPage('contact')} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="home" onNavigate={setCurrentPage} />
      
      {/* Mobile Contact Button */}
      <div className="fixed bottom-4 right-4 z-50 md:hidden">
        <a 
          href="tel:045 124 2704"
          className="flex items-center bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        >
          <Phone className="w-5 h-5 mr-2" />
          <div className="flex flex-col">
            <span className="text-xs font-medium">Tarvitsetko sähköapua?</span>
            <span className="text-xs">045 124 2704</span>
          </div>
        </a>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden pt-16">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Sähkötyöt{' '}
              <span className="text-orange-500">Mikkelissä</span><br />
              - Nopeasti ja luotettavasti
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 mb-10 max-w-4xl mx-auto leading-relaxed">
              Turvalliset ja laadukkaat sähkötyöt kotitalouksille ja yrityksille.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:045 124 2704"
                className="inline-flex items-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Phone className="w-5 h-5 mr-2" />
                Soita: 045 124 2704
              </a>
              <button 
                onClick={() => setCurrentPage('contact')}
                className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-slate-900 font-semibold rounded-lg transform hover:scale-105 transition-all duration-200"
              >
                <Mail className="w-5 h-5 mr-2" />
                Ota yhteyttä
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Miksi valita Asenne Sähkö Oy?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ammattitaitoista sähkötyötä Mikkelissä jo vuodesta 2022
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Turvallisuus</h3>
              <p className="text-gray-600">
                Kaikki työt tehdään sähköturvallisuusmääräysten mukaisesti ja takuulla.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Nopeus</h3>
              <p className="text-gray-600">
                Reagoimme nopeasti ja pyrimme aloittamaan työt mahdollisimman pian.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <Euro className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Kilpailukykyiset hinnat</h3>
              <p className="text-gray-600">
                Tarjoamme laadukasta työtä kohtuulliseen hintaan ilman piilokustannuksia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Palvelumme
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tarjoamme kattavat sähköpalvelut kotitalouksille ja yrityksille
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="bg-gray-50 p-8 rounded-xl hover:bg-orange-50 transition-colors duration-300">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-orange-200 transition-colors duration-300">
                  <Home className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Kotitaloudet</h3>
                <p className="text-gray-600">
                  Sähköasennukset, vianetsintä, pistorasiat, valaistusjärjestelmät
                </p>
              </div>
            </div>
            
            <div className="group cursor-pointer">
              <div className="bg-gray-50 p-8 rounded-xl hover:bg-orange-50 transition-colors duration-300">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-orange-200 transition-colors duration-300">
                  <Building className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Yritykset</h3>
                <p className="text-gray-600">
                  Teollisuussähkötyöt, kiinteistöjen sähköjärjestelmät, huoltotyöt
                </p>
              </div>
            </div>
            
            <div className="group cursor-pointer">
              <div className="bg-gray-50 p-8 rounded-xl hover:bg-orange-50 transition-colors duration-300">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-orange-200 transition-colors duration-300">
                  <Car className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Sähköautojen lataus</h3>
                <p className="text-gray-600">
                  Latausasemien asennus ja huolto koteihin ja yrityksiin
                </p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <button 
              onClick={() => {
                setCurrentPage('services');
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className="inline-flex items-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Settings className="w-5 h-5 mr-2" />
              Katso kaikki palvelut
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Mitä asiakkaamme sanovat
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6">
                "Nopea ja ammattitaitoinen palvelu. Sähkötyöt tehtiin ajallaan ja siististi."
              </p>
              <div className="font-semibold text-gray-900">Matti K.</div>
              <div className="text-sm text-gray-500">Mikkeli</div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6">
                "Kilpailukykyiset hinnat ja laadukas työ. Suosittelen lämpimästi!"
              </p>
              <div className="font-semibold text-gray-900">Anna L.</div>
              <div className="text-sm text-gray-500">Mikkeli</div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6">
                "Asiantunteva ja ystävällinen palvelu. Työt tehtiin sovitussa aikataulussa."
              </p>
              <div className="font-semibold text-gray-900">Jukka M.</div>
              <div className="text-sm text-gray-500">Mikkeli</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Tarvitsetko sähköasentajaa Mikkelissä?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Ota yhteyttä jo tänään ja saat asiantuntevan arvion työstäsi
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:045 124 2704"
              className="inline-flex items-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Phone className="w-5 h-5 mr-2" />
              Soita: 045 124 2704
            </a>
            <button 
              onClick={() => {
                setCurrentPage('contact');
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-slate-900 font-semibold rounded-lg transform hover:scale-105 transition-all duration-200"
            >
              <Mail className="w-5 h-5 mr-2" />
              Lähetä viesti
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Zap className="w-8 h-8 text-orange-500 mr-2" />
                <span className="text-xl font-bold">Asenne Sähkö Oy</span>
              </div>
              <p className="text-gray-400 mb-4">
                Luotettava sähköalan ammattilainen Mikkelissä vuodesta 2022.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Yhteystiedot</h3>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <a href="tel:045 124 2704" className="hover:text-white transition-colors">
                    045 124 2704
                  </a>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  <a href="mailto:siidoroff@gmail.com" className="hover:text-white transition-colors">
                    siidoroff@gmail.com
                  </a>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>Salosaarentie 6, 50190 Mikkeli</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Palvelualue</h3>
              <p className="text-gray-400">
                Palvelemme Mikkelin seudulla nopeasti ja luotettavasti.
              </p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Asenne Sähkö Oy. Kaikki oikeudet pidätetään.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;