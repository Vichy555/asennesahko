import React from 'react';
import { 
  Home, 
  Car, 
  Lightbulb, 
  Clock, 
  Building,
  Phone,
  CheckCircle,
  Shield,
  Zap,
  Settings,
  Wrench,
  Battery,
  Mail,
  MapPin
} from 'lucide-react';

interface ServicesPageProps {
  onBack: () => void;
}

function ServicesPage({ onBack }: ServicesPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Palvelumme
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Kattavat sähköasennuspalvelut kotitalouksille ja yrityksille. 
            Ammattitaitoa, turvallisuutta ja luotettavuutta jo vuosien ajan.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Sähköasennukset ja -korjaukset */}
            <div id="sahkoasennukset-korjaukset" className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop" 
                  alt="Sähköasennukset ja -korjaukset"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mr-4">
                    <Home className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Sähköasennukset ja -korjaukset
                  </h2>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Ammattitaitoista sähköasennusta ja -korjausta koteihin ja yrityksiin. 
                </p>
                <div className="space-y-3 mb-6 flex-grow">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Pistorasioiden ja kytkimien asennus</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Sähkötaulujen uusinta ja päivitys</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Vianetsintä ja korjaukset</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Maadoitustyöt</span>
                  </div>
                </div>
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <Shield className="w-5 h-5 text-orange-600 mr-2" />
                    <span className="font-semibold text-orange-800">Turvallisuuslupaus:</span>
                  </div>
                  <p className="text-orange-700 text-sm mt-1">
                    Kaikki asennukset tehdään SFS 6000 -standardin mukaisesti
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    onClick={() => {
                      onBack();
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="w-3/4 mx-auto block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
                  >
                    Pyydä tarjous
                  </button>
                </div>
              </div>
            </div>

            {/* Sähköauton latauspisteet */}
            <div id="sahkoauton-latauspisteet" className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/20236_82128.png" 
                  alt="Sähköauton latauspisteet"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mr-4">
                    <Car className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Sähköauton latauspisteet
                  </h2>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Asennettavat kotilaturit ja yrityskäyttöön soveltuvat latauspisteet. 
                </p>
                <div className="space-y-3 mb-6 flex-grow">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Kotilaturit (3,7kW - 22kW)</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Yrityksen latauspisteet</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Älykkäät latausratkaisut</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Kuormanhallinta</span>
                  </div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <Battery className="w-5 h-5 text-green-600 mr-2" />
                    <span className="font-semibold text-green-800">Energiatehokkuus:</span>
                  </div>
                  <p className="text-green-700 text-sm mt-1">
                    Optimoidut latausratkaisut säästävät energiaa ja rahaa
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    onClick={() => {
                      onBack();
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="w-3/4 mx-auto block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
                  >
                    Pyydä tarjous
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Älykotiratkaisut ja valaistus */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div id="alykotiratkaisut-valaistus" className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            <div className="h-48 overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop" 
                alt="Älykotiratkaisut ja valaistus"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mr-4">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  Älykotiratkaisut ja valaistus
                </h2>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Moderneja älykotiratkaisuja ja energiatehokasta valaistusta. 
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-6 flex-grow">
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">LED-valaistusratkaisut</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Älykkäät kytkimet ja himmetimet</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Automaatiojärjestelmät</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Mobiilisovelluksen ohjaus</span>
                  </div>
                </div>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center">
                  <Settings className="w-5 h-5 text-purple-600 mr-2" />
                  <span className="font-semibold text-purple-800">Älykkyys:</span>
                </div>
                <p className="text-purple-700 text-sm mt-1">
                  Ohjaa kotisi sähkölaitteita mistä tahansa käsin
                </p>
              </div>
              <div className="mt-6">
                <button
                  onClick={() => {
                    onBack();
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 100);
                  }}
                  className="w-3/4 mx-auto block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
                >
                  Pyydä tarjous
                </button>
              </div>
            </div>
          </div>
          
          {/* Uudisrakennus ja remonttikohteet */}
          <div id="uudisrakennus-remontit" className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            <div className="h-48 overflow-hidden">
              <img 
                src="/two_builders_2.PNG" 
                alt="Uudisrakennus ja remonttikohteet"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mr-4">
                  <Building className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  Uudisrakennus ja remonttikohteet
                </h2>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Kattava sähköurakointi uudisrakennuksiin ja remonttikohteisiin. 
                Suunnittelusta toteutukseen - kaikki saman katon alta.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-6 flex-grow">
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Sähkösuunnittelu</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Kokonaisvaltainen urakointi</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Projektinhallinta</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Aikataulujen noudattaminen</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Laadunvarmistus</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Takuupalvelu</span>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="flex items-center">
                  <Wrench className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="font-semibold text-gray-800">Kokonaispalvelu:</span>
                </div>
                <p className="text-gray-700 text-sm mt-1">
                  Yksi yhteyshenkilö koko projektin ajan - ei välikäsiä
                </p>
              </div>
              <div className="mt-6">
                <button
                  onClick={() => {
                    onBack();
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 100);
                  }}
                  className="w-3/4 mx-auto block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
                >
                  Pyydä tarjous
                </button>
              </div>
            </div>
          </div>
          </div>

          {/* Sähkösuunnittelu */}
          <div id="sahkosuunnittelu" className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden max-w-2xl mx-auto flex flex-col">
            <div className="h-48 overflow-hidden">
              <img 
                src="/electric_design.PNG" 
                alt="Sähkösuunnittelu"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mr-4">
                  <Settings className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  Sähkösuunnittelu
                </h2>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Ammattitaitoista sähkösuunnittelua uudis- ja saneerauskohteisiin. 
                Suunnittelemme turvalliset ja tehokkaat sähköratkaisut.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-6 flex-grow">
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Sähköpiirustukset</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Kuormituslaskelmat</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Valaistussuunnittelu</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Energiatehokkuusarviot</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Lupahakemukset</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Tekninen konsultointi</span>
                  </div>
                </div>
              </div>
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                <div className="flex items-center">
                  <Lightbulb className="w-5 h-5 text-indigo-600 mr-2" />
                  <span className="font-semibold text-indigo-800">Asiantuntijuus:</span>
                </div>
                <p className="text-indigo-700 text-sm mt-1">
                  Suunnittelemme ratkaisut, jotka täyttävät kaikki turvallisuusvaatimukset
                </p>
              </div>
              <div className="mt-6">
                <button
                  onClick={() => {
                    onBack();
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 100);
                  }}
                  className="w-3/4 mx-auto block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
                >
                  Pyydä tarjous
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Tarvitsetko apua sähkötöissä?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Ota yhteyttä ja kerro projektistasi. Saat aina ilmaisen arvion ja asiantuntevan neuvon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                onBack();
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-slate-900 font-semibold rounded-lg transform hover:scale-105 transition-all duration-200"
            >
              Ota yhteyttä
            </button>
            <a 
              href="tel:045 124 2704"
              className="inline-flex items-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Phone className="w-5 h-5 mr-2" />
              Soita: 045 124 2704
            </a>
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

export default ServicesPage;