import { useCallback, useMemo, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function buildCyberAvatarFallback(initials = 'JK') {
  const safeInitials = String(initials).slice(0, 3).toUpperCase();
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
      <defs>
        <radialGradient id="bg" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stop-color="#29040d"/>
          <stop offset="62%" stop-color="#0b0306"/>
          <stop offset="100%" stop-color="#040407"/>
        </radialGradient>
        <linearGradient id="ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff85a1"/>
          <stop offset="50%" stop-color="#ff003c"/>
          <stop offset="100%" stop-color="#8b0000"/>
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <rect width="240" height="240" rx="120" fill="url(#bg)"/>
      <circle cx="120" cy="120" r="108" fill="none" stroke="url(#ring)" stroke-width="4" filter="url(#glow)"/>
      <circle cx="120" cy="120" r="94" fill="none" stroke="rgba(255,42,95,0.45)" stroke-width="1.5" stroke-dasharray="10 8"/>
      <line x1="120" y1="8" x2="120" y2="30" stroke="#ff2a5f" stroke-width="2.5"/>
      <line x1="120" y1="210" x2="120" y2="232" stroke="#ff2a5f" stroke-width="2.5"/>
      <line x1="8" y1="120" x2="30" y2="120" stroke="#ff2a5f" stroke-width="2.5"/>
      <line x1="210" y1="120" x2="232" y2="120" stroke="#ff2a5f" stroke-width="2.5"/>
      <text x="120" y="138" font-family="Orbitron, Arial Black, sans-serif" font-size="72" font-weight="900" fill="#ffffff" text-anchor="middle" filter="url(#glow)">${safeInitials}</text>
      <text x="120" y="176" font-family="JetBrains Mono, monospace" font-size="14" letter-spacing="4" fill="#ff85a1" text-anchor="middle">12 RPL // DEV</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

export function useInstagramProfile(username = PROFILE.instagramUsername) {
  const [cacheNonce, setCacheNonce] = useState(0);
  const [attemptIndex, setAttemptIndex] = useState(0);

  const fallbackAvatar = useMemo(() => buildCyberAvatarFallback('JK'), []);

  const resolverChain = useMemo(() => {
    const hourBucket = Math.floor(Date.now() / 3600000);
    const cacheBust = cacheNonce > 0 ? `${hourBucket}_${cacheNonce}` : `${hourBucket}`;
    const chain = [
      {
        url: `https://unavatar.io/instagram/${encodeURIComponent(username)}?ttl=1h&_cb=${cacheBust}`,
        status: 'LIVE SYNC',
      },
    ];

    const proxyUrl = import.meta.env.VITE_IG_PROXY_URL;
    if (proxyUrl && typeof proxyUrl === 'string' && proxyUrl.trim().length > 0) {
      const separator = proxyUrl.includes('?') ? '&' : '?';
      chain.push({
        url: `${proxyUrl.trim()}${separator}username=${encodeURIComponent(username)}&_cb=${cacheBust}`,
        status: 'PROXY SYNC',
      });
    }

    chain.push({
      url: fallbackAvatar,
      status: 'CYBER FALLBACK',
    });

    return chain;
  }, [username, cacheNonce, fallbackAvatar]);

  const clampedIndex = Math.min(attemptIndex, resolverChain.length - 1);
  const current = resolverChain[clampedIndex];

  const handleImageError = useCallback(() => {
    setAttemptIndex((prev) => (prev < resolverChain.length - 1 ? prev + 1 : prev));
  }, [resolverChain.length]);

  const refreshSync = useCallback(() => {
    setAttemptIndex(0);
    setCacheNonce((n) => n + 1);
  }, []);

  return {
    avatarUrl: current.url,
    sourceStatus: current.status,
    isLiveSync: clampedIndex < resolverChain.length - 1,
    isFallback: clampedIndex === resolverChain.length - 1,
    handleImageError,
    refreshSync,
    profileUrl: PROFILE.instagramProfileUrl,
    username,
    handle: `@${username}`,
  };
}

export function useInstagramPostSlide1(postId = PROFILE.instagramPostId) {
  const [attemptIndex, setAttemptIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const resolverChain = useMemo(() => {
    const chain = [
      {
        url: `https://www.instagram.com/p/${encodeURIComponent(postId)}/media/?size=l`,
        source: 'IG DIRECT SLIDE 01',
      },
    ];

    const proxyUrl = import.meta.env.VITE_IG_PROXY_URL;
    if (proxyUrl && typeof proxyUrl === 'string' && proxyUrl.trim().length > 0) {
      const separator = proxyUrl.includes('?') ? '&' : '?';
      chain.push({
        url: `${proxyUrl.trim()}${separator}post=${encodeURIComponent(postId)}&slide=1`,
        source: 'IG PROXY SLIDE 01',
      });
    }

    return chain;
  }, [postId]);

  const isFallback = attemptIndex >= resolverChain.length;
  const current = isFallback ? null : resolverChain[attemptIndex];

  const handleImageError = useCallback(() => {
    setIsLoaded(false);
    setAttemptIndex((prev) => prev + 1);
  }, []);

  const handleImageLoad = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const retryLoad = useCallback(() => {
    setIsLoaded(false);
    setAttemptIndex(0);
  }, []);

  return {
    imageUrl: current ? current.url : null,
    sourceLabel: current ? current.source : 'HOLO VISUAL CORE',
    isFallback,
    isLoaded,
    handleImageError,
    handleImageLoad,
    retryLoad,
    postUrl: PROFILE.instagramPostUrl,
    postId,
  };
}
