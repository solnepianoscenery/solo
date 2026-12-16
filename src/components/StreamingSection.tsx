import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Music2, Disc3 } from 'lucide-react';
import solneArtistMain from '../assets/images/solne_artist_main.jpg';

const TUNECORE_ARTIST_URL = 'https://www.tunecore.co.jp/artists?id=1153501';

interface ArtistPlatformLink {
  name: string;
  subtitle: string;
  url: string;
  badgeClass: string;
  icon: 'apple' | 'spotify' | 'youtube';
}

const ARTIST_PLATFORMS: ArtistPlatformLink[] = [
  {
    name: 'Apple Music',
    subtitle: 'アーティストページ',
    url: 'https://music.apple.com/jp/artist/6803320855',
    badgeClass: 'bg-gradient-to-br from-[#FC3C44] to-[#F9243C] text-white',
    icon: 'apple',
  },
  {
    name: 'Spotify',
    subtitle: 'アーティストページ',
    url: 'https://open.spotify.com/artist/09AZELLk6NECYxeDGMvRjE',
    badgeClass: 'bg-[#1DB954] text-black',
    icon: 'spotify',
  },
  {
    name: 'YouTube',
    subtitle: '公式チャンネル',
    url: 'https://www.youtube.com/channel/UCTjjQvDPIMjPzFeTUBu7RFg',
    badgeClass: 'bg-[#FF0000] text-white',
    icon: 'youtube',
  },
];

interface ReleaseItem {
  id: number;
  titleJa: string;
  titleEn: string;
  releaseDate: string;
  duration: string;
  type: string;
  linkcoreUrl: string;
  artworkUrl: string;
}

const RELEASES: ReleaseItem[] = [
  {
    id: 1982511,
    titleJa: '遠霞',
    titleEn: 'Distant Haze',
    releaseDate: '2026.10.10',
    duration: '04:00',
    type: 'Single',
    linkcoreUrl: 'https://linkco.re/sG5n1aPz',
    artworkUrl: 'https://img.youtube.com/vi/1u4YRlJjqGM/maxresdefault.jpg',
  },
  {
    id: 1918349,
    titleJa: '夏灯花火',
    titleEn: 'Summer Lantern Fireworks',
    releaseDate: '2026.08.29',
    duration: '03:35',
    type: 'Single',
    linkcoreUrl: 'https://linkco.re/UXzDZTf1',
    artworkUrl: 'https://i.imgur.com/Wo5A8FC.jpeg',
  },
  {
    id: 1905590,
    titleJa: '碧に包まれて',
    titleEn: 'Wrapped in Azure',
    releaseDate: '2026.08.29',
    duration: '03:10',
    type: 'Single',
    linkcoreUrl: 'https://linkco.re/P5Aq0N0b',
    artworkUrl: 'https://img.youtube.com/vi/_WpV5B3S9dI/maxresdefault.jpg',
  },
  {
    id: 1890832,
    titleJa: '桜色の夢',
    titleEn: 'Dream in Cherry Blossom',
    releaseDate: '2026.08.29',
    duration: '02:33',
    type: 'Single',
    linkcoreUrl: 'https://linkco.re/07Pp0aez',
    artworkUrl: 'https://i.imgur.com/3dYK3s9.jpeg',
  },
];

function PlatformIcon({ icon }: { icon: ArtistPlatformLink['icon'] }) {
  if (icon === 'apple') {
    return (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
      </svg>
    );
  }
  if (icon === 'spotify') {
    return (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 5.524 4.477 10 10 10s10-4.476 10-10c0-5.523-4.477-10-10-10zm4.586 14.424c-.18.295-.563.387-.857.207-2.348-1.435-5.304-1.76-8.785-.963-.335.077-.67-.133-.746-.469-.077-.334.132-.67.467-.746 3.808-.87 7.076-.496 9.714 1.115.295.18.387.563.207.856zm1.223-2.724c-.227.368-.711.484-1.08.257-2.688-1.652-6.785-2.131-9.965-1.166-.413.127-.85-.107-.977-.52-.127-.414.107-.851.52-.978 3.632-1.102 8.147-.568 11.245 1.327.369.227.484.712.257 1.08zm.105-2.835C14.692 8.95 9.375 8.775 6.297 9.71c-.494.15-1.018-.13-1.168-.624-.15-.494.13-1.018.624-1.168 3.532-1.072 9.404-.866 13.115 1.337.445.264.59.838.327 1.282-.264.443-.838.59-1.281.326z" />
      </svg>
    );
  }
  return (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function ReleaseArtwork({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-solne-dark/90 flex items-center justify-center text-solne-gold shrink-0">
        <Music2 className="w-6 h-6" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 shadow-sm"
    />
  );
}

export function StreamingSection() {
  const [artistImgFailed, setArtistImgFailed] = useState(false);

  return (
    <section id="streaming" className="w-full py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col items-center">
        {/* Section Header */}
        <h2 className="text-3xl md:text-4xl mb-5 tracking-[0.2em] text-solne-dark flex items-center gap-4 md:gap-6">
          <span className="w-8 md:w-16 h-[1px] bg-solne-gold/50"></span>
          Streaming
          <span className="w-8 md:w-16 h-[1px] bg-solne-gold/50"></span>
        </h2>

        <p className="text-xs md:text-sm tracking-[0.22em] text-solne-dark/65 mb-12 md:mb-16 font-light text-center">
          TuneCore Artist Page · 音楽配信サービス一覧
        </p>

        {/* Main Editorial Surface */}
        <div className="w-full bg-white/75 backdrop-blur-md rounded-3xl border border-solne-dark/8 shadow-[0_20px_50px_rgba(27,39,59,0.06)] p-6 sm:p-10 md:p-14 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Artist Profile Summary & Direct Artist Page Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              {/* Artist Identity */}
              <div className="flex flex-col sm:flex-row lg:flex-col items-center lg:items-start gap-5 mb-6 w-full">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-solne-blue/10 border border-solne-gold/35 shadow-md shrink-0 flex items-center justify-center">
                  {artistImgFailed ? (
                    <Disc3 className="w-10 h-10 text-solne-gold" strokeWidth={1.5} />
                  ) : (
                    <img
                      src={solneArtistMain}
                      alt="Solne Piano Scenery"
                      referrerPolicy="no-referrer"
                      onError={() => setArtistImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <div>
                  <p className="text-xs tracking-[0.2em] text-solne-gold-text font-medium mb-1.5">
                    Solne Piano Scenery · Digital Streaming
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-[0.12em] text-solne-dark leading-snug">
                    Solne Piano Scenery
                  </h3>
                  <p className="text-xs tracking-[0.18em] text-solne-dark/60 mt-1 font-light">
                    ソルネピアノシーナリー · 4 Singles Released
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed tracking-wider text-solne-dark/75 font-light mb-8 max-w-md">
                最新作「遠霞」をはじめとするオリジナルピアノソロ楽曲を、Apple Music・Spotify・LINE MUSIC・YouTube Music・Amazon Musicなど主要音楽配信サービスにて配信しています。
              </p>

              {/* Primary CTA: TuneCore Artist Page */}
              <a
                href={TUNECORE_ARTIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-solne-dark text-white text-xs sm:text-sm tracking-[0.16em] font-medium hover:bg-solne-gold transition-colors duration-200 shadow-[0_8px_24px_rgba(32,45,70,0.18)] flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 mb-8"
              >
                <span>TuneCore アーティストページを開く</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>

              {/* Direct Artist Profiles from TuneCore */}
              <div className="w-full pt-6 border-t border-solne-gold/20">
                <p className="text-xs tracking-[0.18em] text-solne-dark/60 font-medium mb-4">
                  公式アーティストページで聴く
                </p>
                <div className="flex flex-col gap-2.5">
                  {ARTIST_PLATFORMS.map((platform) => (
                    <a
                      key={platform.name}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/75 hover:bg-white border border-solne-dark/8 hover:border-solne-gold/40 transition-all duration-200 group min-h-[44px]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 shadow-sm ${platform.badgeClass}`}>
                          <PlatformIcon icon={platform.icon} />
                        </div>
                        <div className="text-left min-w-0">
                          <p className="text-sm font-medium tracking-wider text-solne-dark truncate">
                            {platform.name}
                          </p>
                          <p className="text-[11px] tracking-wider text-solne-dark/55 truncate">
                            {platform.subtitle}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-solne-dark/35 group-hover:text-solne-gold transition-colors shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column: Full Discography from TuneCore Artist Page */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
              className="lg:col-span-7 w-full lg:border-l lg:border-solne-gold/20 lg:pl-12"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-solne-gold/20 mb-2">
                <h4 className="text-lg sm:text-xl tracking-[0.16em] text-solne-dark font-medium">
                  配信リリース一覧
                </h4>
                <span className="text-xs tracking-[0.15em] text-solne-dark/55 tabular-nums">
                  全 {RELEASES.length} 作品 · 楽曲ごとの配信先を選択
                </span>
              </div>

              <div className="divide-y divide-solne-gold/15">
                {RELEASES.map((release, idx) => (
                  <a
                    key={release.id}
                    href={release.linkcoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 group hover:bg-white/50 -mx-3 px-3 rounded-2xl transition-colors duration-200"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <ReleaseArtwork src={release.artworkUrl} alt={release.titleJa} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] tracking-[0.14em] text-solne-dark/55 tabular-nums mb-1">
                          {idx === 0 && (
                            <>
                              <span className="text-solne-gold font-medium">最新リリース</span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <span>{release.releaseDate}</span>
                          <span aria-hidden="true">·</span>
                          <span>{release.type}</span>
                          <span aria-hidden="true">·</span>
                          <span>{release.duration}</span>
                        </div>
                        <p className="text-base sm:text-lg font-medium tracking-[0.14em] text-solne-dark group-hover:text-solne-gold transition-colors truncate">
                          {release.titleJa}
                        </p>
                        <p className="text-xs tracking-widest text-solne-dark/55 font-light truncate">
                          {release.titleEn}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-solne-gold/35 bg-white/80 group-hover:bg-solne-gold group-hover:text-white group-hover:border-solne-gold text-xs tracking-[0.14em] text-solne-dark transition-all duration-200 whitespace-nowrap shrink-0 self-start sm:self-center min-h-[40px]">
                      <span>聴く (LinkCore)</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </a>
                ))}
              </div>

              <p className="mt-6 text-xs leading-relaxed tracking-wider text-solne-dark/55 font-light">
                ※ 各作品を選択すると、Apple Music・Spotify・LINE MUSIC・YouTube Music・Amazon Music・AWA・レコチョク・mora などの配信先ストア一覧が開きます。
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
