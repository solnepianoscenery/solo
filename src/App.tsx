import ParticleBackground from './components/ParticleBackground';
import TikTokProfileEmbed from './components/TikTokProfileEmbed';
import heroPanoramaPc from './assets/images/solne_hero_panorama_pc_1797435531495.jpg';
import heroPanoramaMobile from './assets/images/solne_hero_panorama_mobile_1797435534067.jpg';
import togasumiBgPc from './assets/images/togasumi_bg_pc_1789603753279.jpg';
import togasumiBgMobile from './assets/images/togasumi_mobile_sky_1789702398089.jpg';
import solneLogoOnly from './assets/images/solne_logo_only.png';
import solneCharTop from './assets/images/solne_char_top.png';
import { Section } from './components/Section';
import { NewsSection } from './components/NewsSection';
import { StreamingSection } from './components/StreamingSection';
import { motion } from 'motion/react';
import { Instagram, Youtube, Music2, FileText, ArrowUp, ArrowDown, ExternalLink, Headphones, Play } from 'lucide-react';
import { ScrollCarousel } from './components/ScrollCarousel';
import { useEffect, useState } from 'react';
import ReactGA from 'react-ga4';

// Uploaded character & illustration constants
const ABOUT_ILLUST_URL = 'https://i.imgur.com/LqjTi4M.png';
const TUNECORE_ARTIST_URL = 'https://www.tunecore.co.jp/artists?id=1153501';

// New Song: 遠霞 (Togasumi)
const TOGASUMI_THUMBNAIL = 'https://img.youtube.com/vi/1u4YRlJjqGM/maxresdefault.jpg';
const TOGASUMI_YOUTUBE_URL = 'https://youtu.be/1u4YRlJjqGM';
const TOGASUMI_EMBED_URL = 'https://www.youtube.com/embed/1u4YRlJjqGM';

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const popInItem = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function App() {
  const [isPlayingTogasumi, setIsPlayingTogasumi] = useState(false);

  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
    if (measurementId) {
      ReactGA.initialize(measurementId);
      ReactGA.send({ hitType: 'pageview', page: window.location.pathname + window.location.search });
    }
  }, []);

  return (
    <div className="min-h-screen text-solne-dark font-serif selection:bg-solne-gold selection:text-white relative">
      <ParticleBackground />

      {/* Character - Fixed Bottom Left (Scroll to Top) */}
      <div className="fixed bottom-0 left-0 p-2 md:p-6 z-40">
        <motion.button
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="relative group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-solne-gold rounded-xl text-left"
          aria-label="ページトップへ戻る"
        >
          <div className="hidden md:flex absolute -top-11 left-1/2 -translate-x-1/2 flex-col items-center gap-1 opacity-45 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <ArrowUp className="w-3.5 h-3.5 text-solne-gold" strokeWidth={1.5} />
            <span className="text-[10px] tracking-[0.28em] text-solne-dark/70 font-light">TOP</span>
          </div>

          <img
            src={solneCharTop}
            alt="Solne Character"
            referrerPolicy="no-referrer"
            className="h-16 sm:h-20 md:h-40 lg:h-48 object-contain drop-shadow-xl opacity-85 transition-all duration-300 group-hover:opacity-100 group-hover:scale-[1.03] origin-bottom-left"
          />
        </motion.button>
      </div>

      {/* Unified Top Navigation Bar (Clean 3-Zone Editorial Contract) */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-[#18263C]/70 border-b border-white/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-13 sm:h-15 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-base sm:text-lg tracking-[0.22em] text-white hover:text-[#F6D8A8] transition-colors whitespace-nowrap shrink-0 font-medium cursor-pointer"
          >
            Solne
          </button>

          {/* Zone 2: Single-Line Navigation Links */}
          <nav aria-label="Primary Navigation" className="overflow-x-auto no-scrollbar">
            <ul className="flex items-center gap-3.5 sm:gap-6 md:gap-7 text-[11px] sm:text-xs tracking-[0.16em] font-light">
              {[
                { href: '#news', label: 'News' },
                { href: '#about', label: 'About' },
                { href: '#streaming', label: 'Streaming' },
                { href: '#music-latest', label: 'Music' },
                { href: '#sheet-latest', label: 'Sheet' },
                { href: '#link', label: 'Link' },
              ].map((item) => (
                <li key={item.href} className="shrink-0">
                  <a
                    href={item.href}
                    className="text-white/85 hover:text-[#F6D8A8] transition-colors duration-200 whitespace-nowrap py-1 border-b border-transparent hover:border-[#F6D8A8]/70"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden sm:flex items-center shrink-0">
            <a
              href={TUNECORE_ARTIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 rounded-full border border-[#F3CE8E]/50 text-[#F9E3BE] hover:bg-[#D49B54] hover:text-[#162133] hover:border-[#D49B54] text-xs tracking-[0.16em] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Listen
            </a>
          </div>
        </div>
      </header>

      <main className="pt-0 pb-20 flex flex-col items-center relative z-10">
        {/* Opening First-Fold Worldview Hero (100vh) */}
        <section className="w-full min-h-[92vh] sm:min-h-screen flex flex-col items-center justify-between relative px-4 sm:px-6 pt-24 sm:pt-28 pb-10 overflow-hidden bg-[#2E496E]">
          {/* Expansive Painterly Cerulean & Golden Horizon Background */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <div
              className="md:hidden w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${heroPanoramaMobile})` }}
            ></div>
            <div
              className="hidden md:block w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${heroPanoramaPc})` }}
            ></div>
            {/* Measured luminous atmospheric scrim — preserves painterly sky & sun glow while ensuring crisp contrast */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#162338]/35 via-[#1C2E49]/25 to-[#162235]/88"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,33,54,0.38)_0%,transparent_65%)]"></div>
          </div>

          {/* Subtle ambient spacer */}
          <div className="h-2 sm:h-4" aria-hidden="true"></div>

          {/* Hero Centerpiece: Transparent Solne Logo + Title */}
          <div className="relative z-10 w-full max-w-4xl flex flex-col items-center text-center my-auto py-4">
            {/* Luminous Transparent Logo seamlessly blended into the painterly sky */}
            <div className="relative flex items-center justify-center mb-5 sm:mb-7">
              {/* Expanding Golden Sun Halo on Reveal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: [0, 0.7, 0.42], scale: [0.72, 1.06, 1] }}
                transition={{ duration: 2.2, ease: 'easeOut' }}
                className="absolute inset-0 bg-[radial-gradient(circle,rgba(244,211,155,0.34)_0%,rgba(124,160,202,0.12)_45%,transparent_72%)] blur-2xl pointer-events-none"
              ></motion.div>

              {/* Celestial Opening Reveal + Gentle Starlight Breathing */}
              <motion.div
                initial={{ opacity: 0, scale: 0.93, y: 14, filter: 'blur(8px)' }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <motion.img
                  src={solneLogoOnly}
                  alt="Solne — PIANO —"
                  referrerPolicy="no-referrer"
                  animate={{
                    filter: [
                      'drop-shadow(0 0 14px rgba(255,244,220,0.35)) drop-shadow(0 6px 24px rgba(15,28,48,0.4))',
                      'drop-shadow(0 0 28px rgba(244,211,155,0.7)) drop-shadow(0 6px 24px rgba(15,28,48,0.4))',
                      'drop-shadow(0 0 14px rgba(255,244,220,0.35)) drop-shadow(0 6px 24px rgba(15,28,48,0.4))',
                    ],
                  }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
                  className="w-[82vw] max-w-[330px] sm:max-w-[430px] md:max-w-[510px] lg:max-w-[550px] h-auto object-contain select-none"
                />
              </motion.div>
            </div>

            {/* Title & Single Role: 情景ピアノ作家 (No paragraph below) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: 'easeOut' }}
              className="flex flex-col items-center text-white"
            >
              <p className="text-xs sm:text-sm tracking-[0.34em] text-[#F9E3BE] font-medium mb-2 drop-shadow">
                情景ピアノ作家
              </p>
              <h1 className="text-2xl sm:text-4xl md:text-5xl tracking-[0.16em] font-medium text-white mb-7 sm:mb-8 drop-shadow-[0_4px_22px_rgba(10,18,32,0.55)]">
                Solne Piano Scenery
              </h1>

              {/* Immediate Engagement CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
                <a
                  href="#featured-release"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#E9BA77] hover:bg-[#f2ca8f] text-[#162133] text-xs sm:text-sm tracking-[0.18em] font-medium shadow-[0_10px_30px_rgba(233,186,119,0.4)] transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>最新作「遠霞」を聴く</span>
                </a>
                <a
                  href="#streaming"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/14 hover:bg-white/24 backdrop-blur-md text-white border border-white/35 text-xs sm:text-sm tracking-[0.18em] font-light transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Headphones className="w-4 h-4 text-[#F9E3BE]" />
                  <span>サブスク配信一覧</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Scroll Invitation Cue at Bottom of First Fold */}
          <motion.a
            href="#featured-release"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative z-10 flex flex-col items-center gap-2 text-white/80 hover:text-[#F9E3BE] transition-colors group mt-6"
          >
            <span className="text-[10px] sm:text-[11px] tracking-[0.32em] font-light">
              SCROLL TO EXPLORE
            </span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center"
            >
              <span className="w-[1px] h-6 bg-gradient-to-b from-[#F5DAA8]/80 to-transparent"></span>
              <ArrowDown className="w-3.5 h-3.5 text-[#F5DAA8] -mt-1" strokeWidth={1.5} />
            </motion.div>
          </motion.a>
        </section>

        {/* Featured Release & Recent Works Twilight Band */}
        <section
          id="featured-release"
          className="w-full flex flex-col items-center justify-start relative px-4 sm:px-6 pt-16 sm:pt-24 pb-24 overflow-hidden bg-[#162235]"
        >
          {/* Twilight Background Atmosphere for 遠霞 */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <div
              className="md:hidden w-full h-full opacity-40 bg-cover bg-top"
              style={{ backgroundImage: `url(${togasumiBgMobile})` }}
            ></div>
            <div
              className="hidden md:block w-full h-full opacity-40 bg-cover bg-center"
              style={{ backgroundImage: `url(${togasumiBgPc})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-b from-[#162235] via-[#1B273B]/75 to-[#1B273B]"></div>
          </div>

          {/* Featured New Release Showcase: 遠霞 (Togasumi) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="w-full max-w-5xl relative z-10 rounded-3xl overflow-hidden shadow-[0_32px_70px_-15px_rgba(0,0,0,0.65)] bg-[#141E2E]/88 backdrop-blur-md border border-[#E9BA77]/25"
          >
            <div
              className="absolute inset-0 opacity-20 mix-blend-overlay bg-cover bg-center filter blur-sm scale-105"
              style={{ backgroundImage: `url(${TOGASUMI_THUMBNAIL})` }}
            ></div>

            <div className="relative z-20 flex flex-col items-center justify-center gap-6 md:gap-7 p-6 sm:p-10 md:p-14 text-center text-white">
              {/* Quiet Unboxed Release Metadata */}
              <div className="flex flex-col items-center">
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm tracking-[0.22em] text-[#E9BA77] font-light tabular-nums mb-3">
                  <span>4th Original Piano Solo</span>
                  <span aria-hidden="true">·</span>
                  <span>2026.09.12 Release</span>
                </div>

                <h2 className="text-4xl sm:text-6xl md:text-7xl tracking-[0.2em] text-white font-medium mb-3 drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
                  「遠霞」
                </h2>
                <p className="text-xs sm:text-sm md:text-base tracking-[0.26em] text-[#F5DFC0]/85 font-light italic">
                  遠く離れたあなたを想う夜 — Distant Haze
                </p>
              </div>

              {/* Featured Inline Video Player */}
              <div className="w-full max-w-[840px] relative">
                <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.75)] border border-white/15 bg-black aspect-video group">
                  {!isPlayingTogasumi ? (
                    <button
                      type="button"
                      onClick={() => setIsPlayingTogasumi(true)}
                      className="relative w-full h-full cursor-pointer overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9BA77]"
                      aria-label="遠霞の動画をサイト内で再生する"
                    >
                      <img
                        src={TOGASUMI_THUMBNAIL}
                        alt="遠霞 - 4th Original Piano Solo"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30 group-hover:via-black/15 transition-colors duration-300"></div>

                      <div className="absolute top-4 left-5 pointer-events-none">
                        <span className="text-[11px] sm:text-xs text-white/80 tracking-[0.2em] font-light">
                          YouTube Official MV
                        </span>
                      </div>

                      {/* Center Gilded Play Control */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-solne-gold/95 group-hover:bg-[#E9BA77] text-[#162133] flex items-center justify-center shadow-[0_10px_35px_rgba(212,155,84,0.55)] transition-transform duration-200 group-hover:scale-105 border border-white/40">
                          <div className="w-0 h-0 border-y-[10px] sm:border-y-[12px] border-y-transparent border-l-[18px] sm:border-l-[22px] border-l-[#162133] ml-1"></div>
                        </div>
                        <span className="text-xs sm:text-sm tracking-[0.2em] text-white/90 font-light drop-shadow">
                          クリックでサイト内再生
                        </span>
                      </div>

                      <div className="absolute bottom-3.5 inset-x-4 sm:bottom-4 sm:inset-x-6 flex items-center justify-between gap-4 pointer-events-none">
                        <span className="text-[11px] sm:text-xs tracking-widest text-white/80 font-light truncate">
                          遠く離れたあなたを想う夜｜遠霞【Original Piano】
                        </span>
                        <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] tracking-widest text-[#E9BA77]">
                          <Youtube className="w-3.5 h-3.5" /> Solne Piano Scenery
                        </span>
                      </div>
                    </button>
                  ) : (
                    <div className="relative w-full h-full bg-black">
                      <iframe
                        src={`${TOGASUMI_EMBED_URL}?autoplay=1`}
                        title="遠霞【Original Piano】"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full"
                      ></iframe>
                    </div>
                  )}
                </div>
              </div>

              <p className="max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed tracking-[0.16em] text-white/75 font-light">
                遠く離れた大切な人を静かに想う夜の切なさと温もりを描いた、Solne待望の4thオリジナルピアノソロ作品。
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 w-full justify-center items-center mt-1">
                <a
                  href={TOGASUMI_YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-solne-gold hover:bg-[#e5ad68] text-[#162133] tracking-[0.18em] font-medium transition-colors duration-200 shadow-[0_8px_28px_rgba(212,155,84,0.35)] flex items-center justify-center gap-2 text-sm whitespace-nowrap"
                >
                  <Youtube className="w-4 h-4" />
                  <span>YouTubeで視聴する</span>
                  <ExternalLink className="w-4 h-4 opacity-80" />
                </a>
                <a
                  href="#music"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/8 hover:bg-white/15 text-white border border-white/25 tracking-[0.18em] text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Music2 className="w-4 h-4 text-[#E9BA77]" />
                  <span>楽曲一覧を見る</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Recent Works Dual Section */}
          <div className="w-full max-w-5xl mt-14 relative z-10">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="w-8 h-[1px] bg-white/20"></span>
              <span className="text-xs tracking-[0.26em] text-white/60 font-light">RECENT WORKS</span>
              <span className="w-8 h-[1px] bg-white/20"></span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              {/* Card 1: 夏灯花火 */}
              <div className="rounded-2xl overflow-hidden bg-[#152031]/85 backdrop-blur-md border border-white/12 p-5 sm:p-6 text-white flex flex-col justify-between group hover:border-[#E9BA77]/40 transition-colors duration-300 shadow-lg">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 text-[11px] tracking-[0.18em]">
                    <span className="text-[#E9BA77] font-light">3rd Original · 好評公開中</span>
                    <span className="text-white/50 font-light">Original MV</span>
                  </div>
                  <h3 className="text-lg sm:text-xl tracking-[0.15em] font-medium text-white mb-1">
                    「夏灯花火」
                  </h3>
                  <p className="text-xs tracking-wider text-white/55 mb-4 font-light italic">
                    Summer Lantern Fireworks
                  </p>

                  <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-black mb-4">
                    <iframe
                      src="https://www.youtube.com/embed/uo7kyZqZD0k"
                      title="「夏灯花火」MV"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    ></iframe>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-3 border-t border-white/10">
                  <a
                    href="https://mucome.net/work?id=164509"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[140px] px-4 py-2.5 rounded-full bg-solne-gold hover:bg-[#e5ad68] text-[#162133] text-xs tracking-wider font-medium transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <FileText className="w-3.5 h-3.5" /> 楽譜を購入 (mucome)
                  </a>
                  <a
                    href="https://youtu.be/uo7kyZqZD0k"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-full bg-white/8 hover:bg-white/16 text-white text-xs tracking-wider font-medium transition-colors flex items-center justify-center gap-1.5 border border-white/15 whitespace-nowrap"
                  >
                    <Youtube className="w-3.5 h-3.5 text-[#E9BA77]" /> YouTube
                  </a>
                </div>
              </div>

              {/* Card 2: 星に願いを (ピアノ演奏動画) */}
              <div className="rounded-2xl overflow-hidden bg-[#152031]/85 backdrop-blur-md border border-white/12 p-5 sm:p-6 text-white flex flex-col justify-between group hover:border-[#8AB4E1]/45 transition-colors duration-300 shadow-lg">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 text-[11px] tracking-[0.18em]">
                    <span className="text-[#9EC5ED] font-light">Piano Cover · ピアノ演奏動画</span>
                    <span className="text-white/50 font-light">Performance</span>
                  </div>
                  <h3 className="text-lg sm:text-xl tracking-[0.15em] font-medium text-white mb-1">
                    「星に願いを」ピアノ演奏
                  </h3>
                  <p className="text-xs tracking-wider text-white/65 mb-2 font-light">
                    When You Wish Upon a Star（西村由紀江アレンジ）
                  </p>
                  <p className="text-xs leading-relaxed tracking-wider text-white/60 mb-4 font-light">
                    星降る夜にそっと寄り添う、優しく澄み渡るピアノの音色でお届けするカバー演奏です。
                  </p>

                  <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-black mb-4">
                    <iframe
                      src="https://www.youtube.com/embed/YQvfDuU1MFk"
                      title="星に願いを / When You Wish Upon a Star【ピアノ演奏】西村由紀江アレンジ"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    ></iframe>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-3 border-t border-white/10">
                  <a
                    href="https://www.youtube.com/watch?v=YQvfDuU1MFk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[140px] px-4 py-2.5 rounded-full bg-[#4E6E96] hover:bg-[#5F81AD] text-white text-xs tracking-wider font-medium transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <Youtube className="w-4 h-4" /> YouTubeで視聴
                  </a>
                  <a
                    href="https://www.youtube.com/@SolnePianoScenery"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-full bg-white/8 hover:bg-white/16 text-white text-xs tracking-wider font-medium transition-colors flex items-center justify-center gap-1.5 border border-white/15 whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#E9BA77]" /> チャンネル
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Soft atmospheric transition into warm ivory gallery canvas */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#FAF8F4] pointer-events-none z-10"></div>
        </section>

        {/* TikTok Section */}
        <Section id="tiktok" className="w-full max-w-none pt-16 pb-8">
          <div className="max-w-3xl mx-auto w-full px-6 flex flex-col items-center">
            <div className="w-full bg-white/75 backdrop-blur-md border border-solne-dark/8 rounded-3xl p-5 sm:p-7 shadow-[0_12px_36px_rgba(27,39,59,0.05)]">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="w-6 h-[1px] bg-solne-gold/45"></span>
                <span className="text-xs tracking-[0.22em] text-solne-dark/65 font-medium">LATEST SHORTS</span>
                <span className="w-6 h-[1px] bg-solne-gold/45"></span>
              </div>
              <TikTokProfileEmbed />
            </div>
          </div>
        </Section>

        {/* News Section */}
        <NewsSection staggerContainer={staggerContainer} popInItem={popInItem} />

        {/* About Section */}
        <Section id="about" className="relative group w-full max-w-5xl mx-auto">
          <div className="w-full bg-white/75 backdrop-blur-md rounded-3xl border border-solne-dark/8 shadow-[0_16px_45px_rgba(27,39,59,0.05)] py-12 md:py-20 px-6 md:px-14 flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl mb-12 md:mb-16 tracking-[0.2em] text-solne-dark flex items-center gap-6">
              <span className="w-8 md:w-16 h-[1px] bg-solne-gold/50"></span>
              About
              <span className="w-8 md:w-16 h-[1px] bg-solne-gold/50"></span>
            </h2>

            <div className="w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              {/* Illustration Side */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="w-full lg:w-5/12 flex justify-center lg:justify-end relative"
              >
                <div className="absolute inset-0 bg-solne-blue/10 rounded-full blur-[70px] scale-95 -z-10"></div>
                <img
                  src={ABOUT_ILLUST_URL}
                  alt="Solne Illustration"
                  referrerPolicy="no-referrer"
                  className="w-56 sm:w-68 md:w-76 max-w-full object-contain relative z-10 drop-shadow-xl transition-transform duration-500 hover:scale-[1.02]"
                />
              </motion.div>

              {/* Editorial Bio Side */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
                className="w-full lg:w-7/12 space-y-7 text-sm md:text-base leading-[2.1] tracking-[0.14em] text-solne-dark flex flex-col items-center lg:items-start text-center lg:text-left"
              >
                <div className="space-y-2.5">
                  <p className="text-2xl md:text-3xl font-serif text-solne-dark tracking-[0.18em]">Solne</p>
                  <p className="text-solne-gold-text font-medium tracking-[0.24em] text-xs md:text-sm">
                    情景ピアノ作家
                  </p>
                </div>

                <div className="w-12 h-[1px] bg-solne-gold/40"></div>

                <div className="space-y-5 font-light text-solne-dark/80 w-full max-w-lg">
                  <p className="text-sm md:text-base leading-loose tracking-[0.16em]">
                    作曲や楽譜制作、ピアノの演奏に至るまで、音楽活動はすべて独学で行っています。
                    <br className="hidden sm:block" />
                    情景が浮かぶオリジナルピアノソロ曲や、様々な曲の「弾いてみた」を投稿しています。
                  </p>

                  <p className="text-xs md:text-sm text-solne-dark/65 font-light pt-5 border-t border-solne-gold/20 leading-[1.95] tracking-[0.14em]">
                    このサイトでは、活動紹介や新曲のご案内、各種音楽配信や楽譜など、Solneの音楽の世界への入り口をお届けします。
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </Section>

        {/* Streaming / Digital Release Section */}
        <StreamingSection />

        {/* Music Section */}
        <Section id="music">
          <h2 className="text-3xl md:text-4xl mb-14 tracking-[0.2em] text-solne-dark flex items-center gap-6">
            <span className="w-12 h-[1px] bg-solne-gold/50"></span>
            Music
            <span className="w-12 h-[1px] bg-solne-gold/50"></span>
          </h2>

          <ScrollCarousel>
            {/* Song Card: 遠霞 */}
            <a
              id="music-latest"
              href={TOGASUMI_YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group shrink-0 w-[78vw] sm:w-[300px] md:w-auto snap-start flex flex-col bg-white/75 backdrop-blur-md border border-solne-dark/8 rounded-[24px] overflow-hidden shadow-[0_12px_36px_rgba(27,39,59,0.05)] transition-all duration-300 hover:shadow-[0_18px_44px_rgba(78,110,150,0.16)] hover:-translate-y-1.5"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-solne-dark/5">
                <img
                  src={TOGASUMI_THUMBNAIL}
                  alt="遠霞"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-solne-dark/15 group-hover:bg-solne-dark/5 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 bg-solne-gold/95 rounded-full flex items-center justify-center text-[#162133] shadow-lg transform group-hover:scale-105 transition-transform duration-200">
                    <Youtube className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-7 flex flex-col items-center text-center">
                <span className="text-[11px] tracking-[0.18em] text-solne-gold-text font-medium mb-2">
                  4th Original · New Release
                </span>
                <h3 className="text-base md:text-lg tracking-[0.15em] text-solne-dark font-medium">遠霞</h3>
                <p className="text-xs tracking-widest text-solne-dark/55 mt-1.5 font-light italic">
                  Togasumi - Night of Longing
                </p>
                <div className="w-6 h-[1px] bg-solne-gold/35 my-4"></div>
                <span className="text-xs tracking-widest text-solne-dark/65 group-hover:text-solne-gold-text transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
                  <Youtube className="w-4 h-4" /> Watch on YouTube
                </span>
              </div>
            </a>

            {/* Song Card: 夏灯花火 */}
            <a
              href="https://youtu.be/uo7kyZqZD0k"
              target="_blank"
              rel="noopener noreferrer"
              className="group shrink-0 w-[78vw] sm:w-[300px] md:w-auto snap-start flex flex-col bg-white/75 backdrop-blur-md border border-solne-dark/8 rounded-[24px] overflow-hidden shadow-[0_12px_36px_rgba(27,39,59,0.05)] transition-all duration-300 hover:shadow-[0_18px_44px_rgba(78,110,150,0.16)] hover:-translate-y-1.5"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-solne-dark/5">
                <img
                  src="https://i.imgur.com/Wo5A8FC.jpeg"
                  alt="夏灯花火"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-solne-dark/15 group-hover:bg-solne-dark/5 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 bg-solne-dark/85 rounded-full flex items-center justify-center text-white shadow-lg transform group-hover:scale-105 transition-transform duration-200">
                    <Youtube className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-7 flex flex-col items-center text-center">
                <span className="text-[11px] tracking-[0.18em] text-solne-gold-text font-medium mb-2">
                  3rd Original
                </span>
                <h3 className="text-base md:text-lg tracking-[0.15em] text-solne-dark font-medium">夏灯花火</h3>
                <p className="text-xs tracking-widest text-solne-dark/55 mt-1.5 font-light italic">
                  Summer Lantern Fireworks
                </p>
                <div className="w-6 h-[1px] bg-solne-gold/35 my-4"></div>
                <span className="text-xs tracking-widest text-solne-dark/65 group-hover:text-solne-gold-text transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
                  <Youtube className="w-4 h-4" /> Watch on YouTube
                </span>
              </div>
            </a>

            {/* Song Card: 碧に包まれて */}
            <a
              href="https://youtu.be/_WpV5B3S9dI"
              target="_blank"
              rel="noopener noreferrer"
              className="group shrink-0 w-[78vw] sm:w-[300px] md:w-auto snap-start flex flex-col bg-white/75 backdrop-blur-md border border-solne-dark/8 rounded-[24px] overflow-hidden shadow-[0_12px_36px_rgba(27,39,59,0.05)] transition-all duration-300 hover:shadow-[0_18px_44px_rgba(78,110,150,0.16)] hover:-translate-y-1.5"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-solne-dark/5">
                <img
                  src="https://img.youtube.com/vi/_WpV5B3S9dI/maxresdefault.jpg"
                  alt="碧に包まれて"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-solne-dark/15 group-hover:bg-solne-dark/5 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 bg-solne-dark/85 rounded-full flex items-center justify-center text-white shadow-lg transform group-hover:scale-105 transition-transform duration-200">
                    <Youtube className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-7 flex flex-col items-center text-center">
                <span className="text-[11px] tracking-[0.18em] text-solne-gold-text font-medium mb-2">
                  2nd Original
                </span>
                <h3 className="text-base md:text-lg tracking-[0.15em] text-solne-dark font-medium">碧に包まれて</h3>
                <p className="text-xs tracking-widest text-solne-dark/55 mt-1.5 font-light italic">
                  Wrapped in Azure
                </p>
                <div className="w-6 h-[1px] bg-solne-gold/35 my-4"></div>
                <span className="text-xs tracking-widest text-solne-dark/65 group-hover:text-solne-gold-text transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
                  <Youtube className="w-4 h-4" /> Watch on YouTube
                </span>
              </div>
            </a>

            {/* Song Card: 桜色の夢 */}
            <a
              href="https://youtu.be/Zrr9Yxb_VXc"
              target="_blank"
              rel="noopener noreferrer"
              className="group shrink-0 w-[78vw] sm:w-[300px] md:w-auto snap-start flex flex-col bg-white/75 backdrop-blur-md border border-solne-dark/8 rounded-[24px] overflow-hidden shadow-[0_12px_36px_rgba(27,39,59,0.05)] transition-all duration-300 hover:shadow-[0_18px_44px_rgba(78,110,150,0.16)] hover:-translate-y-1.5"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-solne-dark/5">
                <img
                  src="https://i.imgur.com/3dYK3s9.jpeg"
                  alt="桜色の夢"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-solne-dark/15 group-hover:bg-solne-dark/5 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 bg-solne-dark/85 rounded-full flex items-center justify-center text-white shadow-lg transform group-hover:scale-105 transition-transform duration-200">
                    <Youtube className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-7 flex flex-col items-center text-center">
                <span className="text-[11px] tracking-[0.18em] text-solne-gold-text font-medium mb-2">
                  1st Original
                </span>
                <h3 className="text-base md:text-lg tracking-[0.15em] text-solne-dark font-medium">桜色の夢</h3>
                <p className="text-xs tracking-widest text-solne-dark/55 mt-1.5 font-light">
                  Dream in Cherry Blossom
                </p>
                <div className="w-6 h-[1px] bg-solne-gold/35 my-4"></div>
                <span className="text-xs tracking-widest text-solne-dark/65 group-hover:text-solne-gold-text transition-colors flex items-center gap-2 whitespace-nowrap">
                  <Youtube className="w-4 h-4" /> Watch on YouTube
                </span>
              </div>
            </a>

            {/* Placeholder for future songs */}
            <div className="hidden md:flex shrink-0 w-[78vw] sm:w-[300px] md:w-auto snap-start flex-col bg-white/35 backdrop-blur-sm border border-solne-dark/10 rounded-[24px] overflow-hidden border-dashed items-center justify-center aspect-[16/10] md:aspect-auto opacity-65">
              <Music2 className="w-7 h-7 text-solne-gold-text/50 mb-3" strokeWidth={1.25} />
              <p className="text-xs tracking-[0.2em] text-solne-dark/50 font-light">Coming Soon</p>
            </div>
          </ScrollCarousel>
        </Section>

        {/* Sheet Section */}
        <Section id="sheet" className="bg-white/45 backdrop-blur-md w-full max-w-none py-28">
          <div className="max-w-5xl mx-auto w-full px-4 flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl mb-14 tracking-[0.2em] text-solne-dark flex items-center gap-6">
              <span className="w-12 h-[1px] bg-solne-gold/50"></span>
              Sheet
              <span className="w-12 h-[1px] bg-solne-gold/50"></span>
            </h2>

            <ScrollCarousel>
              {/* Sheet Music Card: 遠霞 */}
              <a
                id="sheet-latest"
                href="https://mucome.net/work?id=167336"
                target="_blank"
                rel="noopener noreferrer"
                className="group shrink-0 w-[78vw] sm:w-[300px] md:w-auto snap-start flex flex-col bg-white/80 backdrop-blur-md border border-solne-dark/8 rounded-[24px] overflow-hidden shadow-[0_12px_36px_rgba(27,39,59,0.05)] transition-all duration-300 hover:shadow-[0_18px_44px_rgba(78,110,150,0.16)] hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-solne-dark/5">
                  <img
                    src={TOGASUMI_THUMBNAIL}
                    alt="遠霞 楽譜"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-solne-dark/10 group-hover:bg-solne-dark/25 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/95 rounded-full flex items-center justify-center text-solne-dark shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200">
                      <FileText className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-7 flex flex-col items-center text-center">
                  <span className="text-[11px] tracking-[0.16em] text-solne-gold-text font-medium mb-2">
                    Piano Solo Sheet · 好評発売中
                  </span>
                  <h3 className="text-base md:text-lg tracking-[0.15em] text-solne-dark font-medium">遠霞</h3>
                  <p className="text-xs tracking-widest text-solne-dark/55 mt-1.5 mb-4 font-light italic">
                    Togasumi - Night of Longing
                  </p>
                  <div className="w-6 h-[1px] bg-solne-gold/35 mb-4 hidden md:block"></div>
                  <span className="text-xs tracking-widest text-solne-dark/65 group-hover:text-solne-gold-text transition-colors flex items-center gap-2 whitespace-nowrap">
                    <FileText className="w-3.5 h-3.5" /> mucomeで購入 <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>

              {/* Sheet Music Card: 夏灯花火 */}
              <a
                href="https://mucome.net/work?id=164509"
                target="_blank"
                rel="noopener noreferrer"
                className="group shrink-0 w-[78vw] sm:w-[300px] md:w-auto snap-start flex flex-col bg-white/80 backdrop-blur-md border border-solne-dark/8 rounded-[24px] overflow-hidden shadow-[0_12px_36px_rgba(27,39,59,0.05)] transition-all duration-300 hover:shadow-[0_18px_44px_rgba(78,110,150,0.16)] hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-solne-dark/5">
                  <img
                    src="https://i.imgur.com/Wo5A8FC.jpeg"
                    alt="夏灯花火 楽譜"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-solne-dark/10 group-hover:bg-solne-dark/25 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/95 rounded-full flex items-center justify-center text-solne-dark shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200">
                      <FileText className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-7 flex flex-col items-center text-center">
                  <span className="text-[11px] tracking-[0.16em] text-solne-gold-text font-medium mb-2">
                    Piano Solo Sheet
                  </span>
                  <h3 className="text-base md:text-lg tracking-[0.15em] text-solne-dark font-medium">夏灯花火</h3>
                  <p className="text-xs tracking-widest text-solne-dark/55 mt-1.5 mb-4 font-light italic">
                    Summer Lantern Fireworks
                  </p>
                  <div className="w-6 h-[1px] bg-solne-gold/35 mb-4 hidden md:block"></div>
                  <span className="text-xs tracking-widest text-solne-dark/65 group-hover:text-solne-gold-text transition-colors flex items-center gap-2 whitespace-nowrap">
                    <FileText className="w-3.5 h-3.5" /> mucomeで購入 <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>

              {/* Sheet Music Card: 碧に包まれて */}
              <a
                href="https://mucome.net/work?id=163660"
                target="_blank"
                rel="noopener noreferrer"
                className="group shrink-0 w-[78vw] sm:w-[300px] md:w-auto snap-start flex flex-col bg-white/80 backdrop-blur-md border border-solne-dark/8 rounded-[24px] overflow-hidden shadow-[0_12px_36px_rgba(27,39,59,0.05)] transition-all duration-300 hover:shadow-[0_18px_44px_rgba(78,110,150,0.16)] hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-solne-dark/5">
                  <img
                    src="https://img.youtube.com/vi/_WpV5B3S9dI/maxresdefault.jpg"
                    alt="碧に包まれて 楽譜"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-solne-dark/10 group-hover:bg-solne-dark/25 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/95 rounded-full flex items-center justify-center text-solne-dark shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200">
                      <FileText className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-7 flex flex-col items-center text-center">
                  <span className="text-[11px] tracking-[0.16em] text-solne-gold-text font-medium mb-2">
                    Piano Solo Sheet
                  </span>
                  <h3 className="text-base md:text-lg tracking-[0.15em] text-solne-dark font-medium">碧に包まれて</h3>
                  <p className="text-xs tracking-widest text-solne-dark/55 mt-1.5 mb-4 font-light italic">
                    Wrapped in Azure
                  </p>
                  <div className="w-6 h-[1px] bg-solne-gold/35 mb-4 hidden md:block"></div>
                  <span className="text-xs tracking-widest text-solne-dark/65 group-hover:text-solne-gold-text transition-colors flex items-center gap-2 whitespace-nowrap">
                    <FileText className="w-3.5 h-3.5" /> mucomeで購入 <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>

              {/* Sheet Music Card: 桜色の夢 */}
              <a
                href="https://mucome.net/work?id=163659"
                target="_blank"
                rel="noopener noreferrer"
                className="group shrink-0 w-[78vw] sm:w-[300px] md:w-auto snap-start flex flex-col bg-white/80 backdrop-blur-md border border-solne-dark/8 rounded-[24px] overflow-hidden shadow-[0_12px_36px_rgba(27,39,59,0.05)] transition-all duration-300 hover:shadow-[0_18px_44px_rgba(78,110,150,0.16)] hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-solne-dark/5">
                  <img
                    src="https://i.imgur.com/3dYK3s9.jpeg"
                    alt="桜色の夢 楽譜"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-solne-dark/10 group-hover:bg-solne-dark/25 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/95 rounded-full flex items-center justify-center text-solne-dark shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200">
                      <FileText className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-7 flex flex-col items-center text-center">
                  <span className="text-[11px] tracking-[0.16em] text-solne-gold-text font-medium mb-2">
                    Piano Solo Sheet
                  </span>
                  <h3 className="text-base md:text-lg tracking-[0.15em] text-solne-dark font-medium">桜色の夢</h3>
                  <p className="text-xs tracking-widest text-solne-dark/55 mt-1.5 mb-4 font-light">
                    Dream in Cherry Blossom
                  </p>
                  <div className="w-6 h-[1px] bg-solne-gold/35 mb-4 hidden md:block"></div>
                  <span className="text-xs tracking-widest text-solne-dark/65 group-hover:text-solne-gold-text transition-colors flex items-center gap-2 whitespace-nowrap">
                    <FileText className="w-3.5 h-3.5" /> mucomeで購入 <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>

              {/* Placeholder for future sheets */}
              <div className="flex shrink-0 w-[78vw] sm:w-[300px] md:w-auto snap-start flex-col bg-white/35 backdrop-blur-sm border border-solne-dark/10 rounded-[24px] overflow-hidden border-dashed items-center justify-center aspect-[16/10] sm:aspect-auto opacity-65 p-8 text-center">
                <FileText className="w-7 h-7 text-solne-gold-text/50 mb-3" strokeWidth={1.25} />
                <p className="text-xs tracking-[0.2em] text-solne-dark/50 font-light">Coming Soon</p>
              </div>
            </ScrollCarousel>
          </div>
        </Section>

        {/* Link Section */}
        <Section id="link" className="pb-32">
          <h2 className="text-3xl md:text-4xl mb-16 tracking-[0.2em] text-solne-dark flex items-center gap-6">
            <span className="w-12 h-[1px] bg-solne-gold/50"></span>
            Link
            <span className="w-12 h-[1px] bg-solne-gold/50"></span>
          </h2>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-2 md:flex md:flex-wrap justify-center gap-x-6 gap-y-10 md:gap-16 max-w-sm md:max-w-none mx-auto"
          >
            <motion.a
              variants={popInItem}
              href="https://www.youtube.com/@SolnePianoScenery"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-20 h-20 rounded-full bg-white border border-solne-dark/8 shadow-[0_10px_28px_rgba(27,39,59,0.05)] flex items-center justify-center text-solne-dark/70 group-hover:text-solne-gold-text group-hover:border-solne-gold/45 group-hover:-translate-y-2 transition-all duration-200">
                <Youtube className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <span className="tracking-[0.2em] text-xs text-solne-dark/65 group-hover:text-solne-dark transition-colors">
                YouTube
              </span>
            </motion.a>

            <motion.a
              variants={popInItem}
              href="https://www.instagram.com/solne_piano_scenery/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-20 h-20 rounded-full bg-white border border-solne-dark/8 shadow-[0_10px_28px_rgba(27,39,59,0.05)] flex items-center justify-center text-solne-dark/70 group-hover:text-solne-gold-text group-hover:border-solne-gold/45 group-hover:-translate-y-2 transition-all duration-200">
                <Instagram className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <span className="tracking-[0.2em] text-xs text-solne-dark/65 group-hover:text-solne-dark transition-colors">
                Instagram
              </span>
            </motion.a>

            <motion.a
              variants={popInItem}
              href="https://www.tiktok.com/@solne.piano.scenery?_r=1&_t=ZS-95R4K7BwjHs"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-20 h-20 rounded-full bg-white border border-solne-dark/8 shadow-[0_10px_28px_rgba(27,39,59,0.05)] flex items-center justify-center text-solne-dark/70 group-hover:text-solne-gold-text group-hover:border-solne-gold/45 group-hover:-translate-y-2 transition-all duration-200">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </div>
              <span className="tracking-[0.2em] text-xs text-solne-dark/65 group-hover:text-solne-dark transition-colors">
                TikTok
              </span>
            </motion.a>

            <motion.a
              variants={popInItem}
              href={TUNECORE_ARTIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-20 h-20 rounded-full bg-white border border-solne-dark/8 shadow-[0_10px_28px_rgba(27,39,59,0.05)] flex items-center justify-center text-solne-dark/70 group-hover:text-solne-gold-text group-hover:border-solne-gold/45 group-hover:-translate-y-2 transition-all duration-200">
                <Headphones className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <span className="tracking-[0.2em] text-xs text-solne-dark/65 group-hover:text-solne-dark transition-colors">
                Streaming
              </span>
            </motion.a>
          </motion.div>
        </Section>
      </main>

      <footer className="py-12 text-center text-solne-dark/45 text-xs tracking-[0.2em] relative z-10 font-light">
        <p>&copy; {new Date().getFullYear()} Solne Piano Scenery. All rights reserved.</p>
      </footer>
    </div>
  );
}
