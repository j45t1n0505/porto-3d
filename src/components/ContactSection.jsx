import React, { useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  RefreshCw,
  Send,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useInstagramProfile } from '../hooks/useInstagramSync';
import AnimatedSplitHeading from './AnimatedSplitHeading';
import CyberCard3D from './CyberCard3D';
import MagneticNeonButton from './MagneticNeonButton';
import { InstagramIcon } from './CyberIcons';
import { soundEngine } from '../utils/soundEffects';

export default function ContactSection({ onNavigate }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('IDLE'); // IDLE | SENDING | SENT
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const { avatarUrl, sourceStatus, handleImageError, refreshSync, profileUrl, handle } =
    useInstagramProfile(PROFILE.instagramUsername);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('ERROR: Lengkapi Callsign/Nama, Email, dan Isi Pesan sebelum transmisi.');
      return;
    }
    setErrorMsg('');
    setStatus('SENDING');
    soundEngine.playClick();

    setTimeout(() => {
      setStatus('SENT');
      soundEngine.playTransmit();
    }, 950);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setStatus('IDLE');
    setErrorMsg('');
  };

  const handleCopyCallsign = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.callsign).catch(() => {});
    }
    setCopied(true);
    soundEngine.playClick();
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="contact"
      className="relative z-10 pt-20 sm:pt-28 pb-10 px-5 sm:px-8 md:px-10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Heading */}
        <div className="hero-text-scrim max-w-3xl space-y-3">
          <p className="font-mono text-xs tracking-[0.28em] text-[#FF85A1] uppercase">
            // 05. SECURE UPLINK &amp; SOCIAL HUB
          </p>
          <AnimatedSplitHeading
            text="UPLINK TERMINAL // TRANSMIT MESSAGE"
            glitch
            sheen
            className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl neon-text-ultra tracking-wide uppercase"
          />
        </div>

        {/* Split Layout: Terminal Form + Instagram Social Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Cyber Terminal */}
          <div className="lg:col-span-7 cyber-glass-plate rounded-2xl p-6 sm:p-8 flex flex-col justify-between velocity-warp-target">
            <div>
              <div className="flex items-center justify-between border-b border-[#FF003C]/30 pb-4 mb-6">
                <div className="flex items-center gap-2.5">
                  <Terminal className="w-5 h-5 text-[#FF2A5F]" />
                  <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.18em] text-white">
                    &gt; TRANSMIT_MESSAGE
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF003C]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF85A1]/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                </div>
              </div>

              {status === 'SENT' ? (
                <div className="py-10 space-y-5 font-mono text-xs sm:text-sm">
                  <div className="p-5 rounded-xl bg-[#0b0408] border border-[#FF2A5F]/65 space-y-2 shadow-[0_0_24px_rgba(255,0,60,0.3)]">
                    <p className="text-[#FF85A1]">&gt; PACKET_ENCRYPTION: AES-256 [VERIFIED]</p>
                    <p className="text-[#FF85A1]">&gt; TARGET_NODE: {PROFILE.displayName}</p>
                    <p className="text-white font-bold neon-text-ultra">
                      &gt; STATUS: MESSAGE DISPATCHED [200 OK]
                    </p>
                    <p className="font-jakarta text-sm text-[#F8FAFC]/85 pt-2">
                      Terima kasih, <strong className="text-white">{formData.name}</strong>! Pesan
                      kamu telah tercatat di simulasi terminal ini. Untuk respons tercepat, kamu
                      juga bisa langsung menghubungi Instagram{' '}
                      <a
                        href={profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#FF85A1] underline hover:text-white"
                      >
                        {handle}
                      </a>
                      .
                    </p>
                  </div>
                  <MagneticNeonButton onClick={handleReset}>
                    <span>NEW TRANSMISSION</span>
                  </MagneticNeonButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[10px] tracking-[0.2em] text-[#FF85A1] uppercase mb-1.5"
                      >
                        CALLSIGN / NAMA *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Mis: Alex Pratama"
                        className="w-full px-4 py-3 rounded-lg bg-[#080408]/90 border border-[#FF003C]/35 text-white placeholder:text-white/35 font-jakarta text-sm focus:outline-none focus:border-[#FF2A5F] focus:shadow-[0_0_16px_rgba(255,0,60,0.4)] transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[10px] tracking-[0.2em] text-[#FF85A1] uppercase mb-1.5"
                      >
                        EMAIL / CHANNEL *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="nama@domain.com"
                        className="w-full px-4 py-3 rounded-lg bg-[#080408]/90 border border-[#FF003C]/35 text-white placeholder:text-white/35 font-jakarta text-sm focus:outline-none focus:border-[#FF2A5F] focus:shadow-[0_0_16px_rgba(255,0,60,0.4)] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-[10px] tracking-[0.2em] text-[#FF85A1] uppercase mb-1.5"
                    >
                      SUBJECT PROTOCOL
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Kolaborasi Web 3D / Enterprise System / IT Consulting"
                      className="w-full px-4 py-3 rounded-lg bg-[#080408]/90 border border-[#FF003C]/35 text-white placeholder:text-white/35 font-jakarta text-sm focus:outline-none focus:border-[#FF2A5F] focus:shadow-[0_0_16px_rgba(255,0,60,0.4)] transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[10px] tracking-[0.2em] text-[#FF85A1] uppercase mb-1.5"
                    >
                      ENCRYPTED PAYLOAD *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tulis detail proyek, kebutuhan sistem, atau pesan kolaborasi..."
                      className="w-full px-4 py-3 rounded-lg bg-[#080408]/90 border border-[#FF003C]/35 text-white placeholder:text-white/35 font-jakarta text-sm focus:outline-none focus:border-[#FF2A5F] focus:shadow-[0_0_16px_rgba(255,0,60,0.4)] transition-all resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="font-mono text-xs text-[#FF85A1] bg-[#FF003C]/18 border border-[#FF003C]/55 rounded-lg px-3.5 py-2">
                      {errorMsg}
                    </p>
                  )}

                  <div className="pt-2">
                    <MagneticNeonButton
                      type="submit"
                      disabled={status === 'SENDING'}
                      className="w-full sm:w-auto"
                    >
                      <Send className="w-4 h-4 text-[#FF85A1]" />
                      <span>
                        {status === 'SENDING' ? 'TRANSMITTING...' : 'TRANSMIT MESSAGE'}
                      </span>
                    </MagneticNeonButton>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right: Social Hub & Auto-Sync Instagram Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <CyberCard3D className="p-6 flex-1 flex flex-col justify-between velocity-warp-target" maxTilt={10}>
              <div className="z-layer-bg flex items-center justify-between border-b border-[#FF003C]/25 pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#FF85A1]">
                  <span className="w-2 h-2 rounded-full bg-[#FF003C] animate-pulse" />
                  {sourceStatus}
                </span>
                <button
                  type="button"
                  onClick={refreshSync}
                  aria-label="Refresh avatar Instagram"
                  className="p-1.5 rounded-lg border border-[#FF003C]/40 text-[#FF85A1] hover:text-white hover:bg-[#FF003C]/20 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="z-layer-mid flex items-center gap-4 my-5">
                <div className="relative w-18 h-18 shrink-0">
                  <img
                    src={avatarUrl}
                    alt={`${PROFILE.fullName} Instagram Avatar`}
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#FF2A5F] shadow-[0_0_20px_rgba(255,0,60,0.5)]"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-orbitron font-bold text-lg neon-text-ultra truncate">
                    {PROFILE.displayName}
                  </h3>
                  <p className="font-mono text-xs text-[#FF85A1] tracking-[0.16em]">{handle}</p>
                  <p className="font-jakarta text-xs text-[#F8FAFC]/75 mt-1">
                    DM langsung untuk diskusi proyek, kolaborasi IT, atau konsultasi sistem.
                  </p>
                </div>
              </div>

              <div className="z-layer-top space-y-2.5">
                <MagneticNeonButton
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <InstagramIcon className="w-4 h-4 text-[#FF85A1]" />
                  <span>FOLLOW &amp; DM {handle}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#FF85A1]" />
                </MagneticNeonButton>
              </div>
            </CyberCard3D>

            {/* Quick Copy Callsign & Campus Info */}
            <div className="cyber-glass-plate rounded-2xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FF2A5F] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#FF85A1] uppercase">
                    BASE STATION
                  </p>
                  <p className="font-orbitron font-bold text-sm text-white mt-0.5">
                    {PROFILE.school}
                  </p>
                  <p className="font-jakarta text-xs text-[#F8FAFC]/75 mt-0.5">
                    {PROFILE.grade} • {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#FF003C]/25 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#FF85A1]">
                    OPERATOR CALLSIGN
                  </p>
                  <p className="font-mono font-bold text-sm text-white">{PROFILE.callsign}</p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCallsign}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#FF003C]/45 bg-[#0c0408] font-mono text-[10px] tracking-widest text-white hover:bg-[#FF003C]/25 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#FF85A1]" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#FF85A1]" />
                      <span>COPY ID</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Cybernetic Footer */}
        <footer className="mt-16 pt-8 border-t border-[#FF003C]/30 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] sm:text-xs text-[#F8FAFC]/75">
          <div className="text-center sm:text-left space-y-1">
            <p className="text-white font-semibold tracking-[0.14em]">
              {PROFILE.displayName} // {PROFILE.callsign} // {PROFILE.school}
            </p>
            <p className="text-[#FF85A1]/80 tracking-[0.16em]">
              BUILT WITH REACT + THREE.JS R3F + GSAP SCROLLTRIGGER + LENIS
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              if (onNavigate) onNavigate('hero');
              else window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#FF003C]/50 bg-[#080408] text-white font-orbitron text-[10px] font-bold tracking-[0.18em] hover:bg-[#FF003C]/25 hover:shadow-[0_0_16px_rgba(255,0,60,0.45)] transition-all"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#FF85A1]" />
            <span>BACK TO TOP</span>
          </button>
        </footer>
      </div>
    </section>
  );
}
