export default function About() {
  return (
    <div className="min-h-screen flex items-center justify-center p-3 sm:p-4 mandala-bg">
      <div className="max-w-4xl w-full">
        <div className="bg-gradient-to-br from-astro-purple/40 to-astro-deep/40 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-2xl border border-astro-gold/30 p-6 sm:p-8 md:p-12">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-10">
            <div className="inline-block w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-astro-gold via-astro-orange to-astro-gold rounded-2xl flex items-center justify-center text-white font-bold text-4xl sm:text-5xl shadow-2xl mb-3 sm:mb-4 transform hover:scale-105 transition-transform">
              D
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-astro-gold mb-3 sm:mb-4 px-2">
              About Divine Astrology
            </h1>
            <div className="h-1 w-24 sm:w-32 bg-gradient-to-r from-transparent via-astro-gold to-transparent mx-auto"></div>
          </div>

          {/* Content */}
          <div className="space-y-6 sm:space-y-8 text-gray-200">
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-astro-gold mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
                <span>🔮</span> Our Mission
              </h2>
              <p className="leading-relaxed text-base sm:text-lg">
                Welcome to Divine Astrology, where ancient Vedic wisdom meets modern communication. 
                We are dedicated to providing spiritual guidance and astrological insights to help 
                you navigate life's journey with clarity and confidence.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-astro-gold mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
                <span>✨</span> Our Heritage
              </h2>
              <p className="leading-relaxed text-base sm:text-lg">
                Rooted in thousands of years of Indian astrological tradition, our practice combines 
                the sacred knowledge of Jyotish (Vedic Astrology) with compassionate counseling. 
                We honor the ancient sages who mapped the celestial influences on human life and 
                bring their wisdom to you in a modern, accessible format.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-astro-gold mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
                <span>🪔</span> Our Services
              </h2>
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-astro-deep/40 border border-astro-gold/20 rounded-xl p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-astro-orange mb-2">Personal Consultation</h3>
                  <p className="text-sm sm:text-base">One-on-one guidance for your life's questions and concerns</p>
                </div>
                <div className="bg-astro-deep/40 border border-astro-gold/20 rounded-xl p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-astro-orange mb-2">Birth Chart Analysis</h3>
                  <p className="text-sm sm:text-base">Deep insights into your natal chart and planetary positions</p>
                </div>
                <div className="bg-astro-deep/40 border border-astro-gold/20 rounded-xl p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-astro-orange mb-2">Life Path Guidance</h3>
                  <p className="text-sm sm:text-base">Understanding your karma and dharma through astrological wisdom</p>
                </div>
                <div className="bg-astro-deep/40 border border-astro-gold/20 rounded-xl p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-astro-orange mb-2">Spiritual Counseling</h3>
                  <p className="text-sm sm:text-base">Holistic support for your spiritual growth and wellbeing</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-astro-gold mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
                <span>🌙</span> Our Approach
              </h2>
              <p className="leading-relaxed text-base sm:text-lg">
                We believe that astrology is not about predicting a fixed future, but about 
                understanding the energies at play and making empowered choices. Through our 
                chat-based consultation, we provide personalized insights that respect your 
                free will while illuminating the cosmic influences in your life.
              </p>
            </section>

            <section className="text-center pt-6 sm:pt-8">
              <div className="inline-block bg-gradient-to-r from-astro-gold/20 to-astro-orange/20 border border-astro-gold/40 rounded-2xl px-6 sm:px-8 py-4 sm:py-6">
                <p className="text-lg sm:text-xl text-astro-gold font-semibold mb-2">
                  "The stars incline, they do not bind"
                </p>
                <p className="text-xs sm:text-sm text-gray-400">- Ancient Astrological Wisdom</p>
              </div>
            </section>

            <section className="text-center pt-4">
              <p className="text-base sm:text-lg text-gray-300 mb-4 sm:mb-6">
                Ready to begin your spiritual journey?
              </p>
              <a 
                href="/" 
                className="inline-block bg-gradient-to-r from-astro-gold to-astro-orange hover:from-astro-orange hover:to-astro-gold text-white font-semibold px-8 sm:px-10 py-3 sm:py-4 rounded-full text-sm sm:text-base transition-all duration-300 shadow-lg hover:shadow-astro-gold/50"
              >
                Start Consultation 🙏
              </a>
            </section>
          </div>
        </div>

        {/* Footer Decoration */}
        <div className="text-center mt-6 sm:mt-8 text-gray-400 px-2">
          <p className="flex items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm">
            <span>🌟</span>
            <span>May divine light guide your path</span>
            <span>🌟</span>
          </p>
        </div>
      </div>
    </div>
  )
}
