import { useState, type FormEvent } from 'react';
import {
  Award,
  CheckCircle2,
  Expand,
  HeartHandshake,
  Mail,
  MapPin,
  Palette,
  Phone,
  Trophy,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { ImageWithFallback } from '../components/ImageWithFallback';
import type { LightboxAsset } from '../components/LightboxModal';
import {
  ACHIEVEMENTS,
  CREATIVE_WORKS,
  PROFILE_INFO,
  SPORTS_CATEGORIES,
  VOLUNTEERING,
  type SportCategory,
} from '../data/portfolioData';

interface ActivityPageProps {
  openSingleLightbox: (asset: LightboxAsset) => void;
  openGalleryLightbox: (items: LightboxAsset[], startIndex: number) => void;
}

export function AchievementsPage({ openGalleryLightbox }: ActivityPageProps) {
  return (
    <section className="animate-page-enter max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#1D4ED8] mb-1.5">
          08. Achievements & Competitions
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2557]">
          Awards, Essay Writing & Technical Presentations
        </h1>
        <p className="text-sm sm:text-base text-[#334E7B] mt-2 max-w-2xl">
          Honest record of verified 1st Place fine arts recognition alongside college and national
          essay writing, presentation, and cultural participation certificates.
        </p>
      </div>

      <div className="space-y-6">
        {ACHIEVEMENTS.map((item) => {
          const assets: LightboxAsset[] = [
            {
              src: item.image,
              title: item.title,
              subtitle: `${item.recognitionType} · ${item.organizer}`,
              alt: item.imageAlt,
            },
          ];
          if (item.secondaryImage) {
            assets.push({
              src: item.secondaryImage,
              title: `${item.title} — ${item.secondaryLabel || 'Supporting Photo'}`,
              subtitle: item.organizer,
              alt: item.secondaryAlt || item.title,
            });
          }

          return (
            <article
              key={item.id}
              className="p-6 sm:p-8 rounded-3xl bg-white/85 backdrop-blur-md border border-blue-200/80 shadow-[0_14px_38px_-14px_rgba(15,37,87,0.12)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1D4ED8]">
                    <Award className="w-4 h-4" />
                    <span>{item.recognitionType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[#4A6491]">{item.dateOrPeriod}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-[#0F2557]">{item.title}</h2>
                  <p className="text-sm font-semibold text-[#1E3A8A]">{item.organizer}</p>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#334E7B]">
                    {item.summary}
                  </p>
                </div>

                <div
                  className={`lg:col-span-6 grid gap-4 ${
                    item.secondaryImage ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {assets.map((asset, idx) => (
                    <button
                      key={asset.src}
                      type="button"
                      onClick={() => openGalleryLightbox(assets, idx)}
                      className="group relative rounded-2xl overflow-hidden border border-blue-200 bg-sky-50 aspect-[4/3] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <ImageWithFallback
                        src={asset.src}
                        alt={asset.alt}
                        title={asset.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-2.5 left-2.5 right-2.5 px-2.5 py-1.5 text-[11px] font-semibold text-[#0F2557] bg-white/95 rounded-lg border border-blue-200 flex items-center justify-between gap-2">
                        <span className="truncate">
                          {idx === 0 ? 'Certificate / Award' : item.secondaryLabel}
                        </span>
                        <Expand className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function SportsPage({ openGalleryLightbox }: ActivityPageProps) {
  const [selectedSportId, setSelectedSportId] =
    useState<SportCategory['id']>('box-cricket');

  const activeSport =
    SPORTS_CATEGORIES.find((sport) => sport.id === selectedSportId) || SPORTS_CATEGORIES[0];

  const activeAssets: LightboxAsset[] = activeSport.photos.map((photo) => ({
    src: photo.image,
    title: `${activeSport.name} — ${photo.caption}`,
    subtitle: activeSport.traits,
    alt: photo.alt,
  }));

  return (
    <section className="animate-page-enter max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#1D4ED8] mb-1.5">
            09. Interactive Sports Gallery
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2557]">
            Collegiate Sports & Multi-Year Winning Record
          </h1>
          <p className="text-sm sm:text-base text-[#334E7B] mt-2 leading-relaxed">
            Select a sport below to view its dedicated competition photographs and achievements.
            Also actively participated in school extracurricular competitions, earning certificates,
            trophies, and medals.
          </p>
        </div>

        {/* 4 Selectable Sports Categories */}
        <div
          role="tablist"
          aria-label="Select sport category"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white/85 backdrop-blur-md rounded-2xl border border-blue-200 shadow-xs self-start lg:self-auto"
        >
          {SPORTS_CATEGORIES.map((sport) => {
            const isActive = sport.id === selectedSportId;
            return (
              <button
                key={sport.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedSportId(sport.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0F2557] via-[#1D4ED8] to-[#0891B2] text-white shadow-sm'
                    : 'text-[#334E7B] hover:text-[#0F2557] hover:bg-blue-50'
                }`}
              >
                {sport.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Sport Display Only */}
      <div
        key={activeSport.id}
        className="animate-page-enter p-6 sm:p-9 rounded-3xl bg-white/85 backdrop-blur-md border border-blue-200/80 shadow-[0_14px_38px_-14px_rgba(15,37,87,0.12)] space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-blue-100 pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] mb-1">
              <Trophy className="w-4 h-4 text-[#0891B2]" />
              <span>{activeSport.traits}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2557]">{activeSport.name}</h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#334E7B] max-w-xl leading-relaxed">
            {activeSport.summary}
          </p>
        </div>

        <div
          className={`grid gap-6 ${
            activeSport.photos.length === 1 ? 'grid-cols-1 max-w-xl' : 'grid-cols-1 sm:grid-cols-2'
          }`}
        >
          {activeSport.photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => openGalleryLightbox(activeAssets, idx)}
              className="group relative text-left rounded-2xl overflow-hidden border border-blue-200 bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 shadow-xs hover:shadow-md transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden bg-sky-50">
                <ImageWithFallback
                  src={photo.image}
                  alt={photo.alt}
                  title={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 bg-white flex items-center justify-between gap-3 border-t border-blue-100">
                <span className="text-xs sm:text-sm font-semibold text-[#0F2557]">
                  {photo.caption}
                </span>
                <Expand className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CreativeActivitiesPage({ openGalleryLightbox }: ActivityPageProps) {
  const lightboxAssets: LightboxAsset[] = CREATIVE_WORKS.map((work) => ({
    src: work.image,
    title: work.title,
    subtitle: `${work.medium} · ${work.recognition}`,
    alt: work.alt,
  }));

  return (
    <section className="animate-page-enter max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#1D4ED8] mb-1.5">
          10. Creative Interests & Artistic Activities
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2557]">
          Fine Arts, Portrait Rangoli & Technical Concept Posters
        </h1>
        <p className="text-sm sm:text-base text-[#334E7B] mt-2 max-w-2xl">
          Visual creativity separate from sports—featuring 1st Place Save Water drawing recognition,
          Global Art Contest appreciation, hand-crafted portrait rangoli, and awareness posters.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CREATIVE_WORKS.map((work, idx) => (
          <article
            key={work.id}
            className="group rounded-3xl bg-white/85 backdrop-blur-md border border-blue-200/80 shadow-[0_12px_32px_-12px_rgba(15,37,87,0.12)] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <button
              type="button"
              onClick={() => openGalleryLightbox(lightboxAssets, idx)}
              className="relative aspect-[4/3] w-full bg-sky-50 border-b border-blue-100 overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ImageWithFallback
                src={work.image}
                alt={work.alt}
                title={work.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/95 border border-blue-200 flex items-center justify-center text-[#1D4ED8] shadow-xs">
                <Expand className="w-4 h-4" />
              </span>
            </button>

            <div className="p-6 space-y-2.5 flex-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8]">
                <Palette className="w-3.5 h-3.5 shrink-0" />
                <span>{work.medium}</span>
              </div>
              <h2 className="text-lg font-bold text-[#0F2557] leading-snug">{work.title}</h2>
              <p className="text-xs font-semibold text-[#0891B2]">{work.recognition}</p>
              <p className="text-xs sm:text-sm text-[#334E7B] leading-relaxed">
                {work.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function VolunteeringPage({ openSingleLightbox }: ActivityPageProps) {
  return (
    <section className="animate-page-enter max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#1D4ED8] mb-1.5">
          11. NSS & Community Engagement
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2557]">
          Volunteering & Social Responsibility
        </h1>
        <p className="text-sm sm:text-base text-[#334E7B] mt-2 max-w-2xl">
          Active community service through the National Service Scheme (NSS) at VIVA Institute of
          Technology, including visits to Vruddhashram and special-needs schools, alongside campus
          technical fest volunteering.
        </p>
      </div>

      <div className="space-y-6">
        {VOLUNTEERING.map((vol) => (
          <div
            key={vol.id}
            className="p-6 sm:p-8 rounded-3xl bg-white/85 backdrop-blur-md border border-blue-200/80 shadow-[0_14px_38px_-14px_rgba(15,37,87,0.12)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className={vol.image ? 'lg:col-span-7 space-y-4' : 'lg:col-span-12 space-y-4'}>
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] mb-1">
                    <HeartHandshake className="w-4 h-4 text-[#0891B2]" />
                    <span>{vol.duration}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0F2557]">{vol.role}</h2>
                  <p className="text-sm font-semibold text-[#1E3A8A] mt-0.5">{vol.organization}</p>
                </div>

                <ul className="space-y-2.5">
                  {vol.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="text-sm text-[#334E7B] leading-relaxed flex items-start gap-2.5"
                    >
                      <span aria-hidden="true" className="text-[#1D4ED8] font-bold">
                        —
                      </span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                {vol.note && (
                  <p className="text-xs font-mono text-[#334E7B] bg-sky-50 border border-blue-200 rounded-xl px-3.5 py-2.5">
                    {vol.note}
                  </p>
                )}
              </div>

              {vol.image && (
                <div className="lg:col-span-5">
                  <button
                    type="button"
                    onClick={() =>
                      openSingleLightbox({
                        src: vol.image!,
                        title: vol.organization,
                        subtitle: vol.imageCaption || vol.role,
                        alt: vol.imageAlt || vol.role,
                      })
                    }
                    className="group relative block w-full aspect-square rounded-2xl overflow-hidden border border-blue-200 bg-sky-50 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <ImageWithFallback
                      src={vol.image}
                      alt={vol.imageAlt || vol.role}
                      title={vol.role}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 left-3 right-3 px-3 py-2 text-xs font-semibold text-[#0F2557] bg-white/95 rounded-xl border border-blue-200 flex items-center justify-between gap-2">
                      <span className="truncate">{vol.imageCaption}</span>
                      <Expand className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ContactPage() {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setContactError('Please fill in your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError('Please provide a valid email address.');
      return;
    }
    setContactError('');
    setContactSent(true);
  };

  const handleResetForm = () => {
    setContactName('');
    setContactEmail('');
    setContactSubject('');
    setContactMessage('');
    setContactError('');
    setContactSent(false);
  };

  return (
    <section className="animate-page-enter max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16">
      <div className="p-7 sm:p-10 rounded-3xl bg-white/85 backdrop-blur-md border border-blue-200/80 shadow-[0_14px_38px_-14px_rgba(15,37,87,0.12)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold text-[#1D4ED8]">12. Contact</p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2557] [text-wrap:balance]">
              Let’s connect on internships, roles, and software projects.
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#334E7B]">
              Reach out directly via email, phone, or LinkedIn—or compose a quick inquiry to start a
              conversation.
            </p>

            <div className="space-y-3 pt-2 text-sm text-[#0F2557]">
              <a
                href={`mailto:${PROFILE_INFO.email}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F4F8FF] border border-blue-100 hover:border-blue-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                <span className="truncate font-medium">{PROFILE_INFO.email}</span>
              </a>

              <a
                href={`tel:${PROFILE_INFO.phone}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F4F8FF] border border-blue-100 hover:border-blue-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                <span className="font-mono font-medium">{PROFILE_INFO.phone}</span>
              </a>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F4F8FF] border border-blue-100">
                <MapPin className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                <span className="font-medium">
                  {PROFILE_INFO.location} · {PROFILE_INFO.campusLocation}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PROFILE_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F2557] bg-sky-50 border border-blue-200 rounded-xl hover:bg-blue-100/70 transition-colors"
              >
                <LinkedInIcon className="w-4 h-4 text-[#1D4ED8]" />
                LinkedIn Profile
              </a>
              <a
                href={PROFILE_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F2557] bg-white border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                GitHub Profile
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {contactSent ? (
              <div className="h-full min-h-[320px] rounded-2xl border border-blue-200 bg-gradient-to-br from-[#EEF4FF] via-white to-sky-50 p-8 flex flex-col justify-center items-start space-y-4">
                <div className="w-11 h-11 rounded-xl bg-blue-100 text-[#1D4ED8] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-[#0F2557]">
                  Message ready for {PROFILE_INFO.shortName}
                </h2>
                <p className="text-sm text-[#334E7B] leading-relaxed">
                  Thank you, <span className="font-semibold text-[#0F2557]">{contactName}</span>.
                  Click below to open your email client pre-addressed to{' '}
                  <span className="font-mono text-[#1D4ED8]">{PROFILE_INFO.email}</span>, or reset
                  the form.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`mailto:${PROFILE_INFO.email}?subject=${encodeURIComponent(
                      contactSubject || `Portfolio Inquiry from ${contactName}`
                    )}&body=${encodeURIComponent(
                      `${contactMessage}\n\nFrom: ${contactName} (${contactEmail})`
                    )}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-[#0F2557] via-[#1D4ED8] to-[#0891B2] rounded-xl hover:opacity-95 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email Client
                  </a>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="px-4 py-2.5 text-xs font-semibold text-[#0F2557] bg-white border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#0F2557] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-blue-200 text-[#0F2557] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#0F2557] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-blue-200 text-[#0F2557] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#0F2557] mb-1.5"
                  >
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    placeholder="Internship opportunity / Project collaboration"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-blue-200 text-[#0F2557] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#0F2557] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-blue-200 text-[#0F2557] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                  />
                </div>

                {contactError && (
                  <p className="text-xs font-medium text-rose-600" role="alert">
                    {contactError}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0F2557] via-[#1D4ED8] to-[#0891B2] rounded-xl hover:opacity-95 shadow-xs transition-all"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
