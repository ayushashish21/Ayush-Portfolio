import { useEffect, useState } from 'react';

export type Platform = 'mac' | 'windows' | 'ios' | 'android' | 'other';

function detectPlatform(): Platform {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return 'mac';
  }

  const ua = navigator.userAgent.toLowerCase();
  const navPlatform = (
    (navigator as Navigator & { userAgentData?: { platform?: string } })
      .userAgentData?.platform ||
    navigator.platform ||
    ''
  ).toLowerCase();

  // iOS (including iPadOS reporting as MacIntel with touch points)
  if (
    /iphone|ipad|ipod/.test(ua) ||
    (navPlatform.includes('mac') && navigator.maxTouchPoints > 1)
  ) {
    return 'ios';
  }

  if (/android/.test(ua)) {
    return 'android';
  }

  if (navPlatform.includes('win') || ua.includes('windows')) {
    return 'windows';
  }

  if (navPlatform.includes('mac') || ua.includes('macintosh')) {
    return 'mac';
  }

  return 'other';
}

export function usePlatform(): Platform {
  const [platform, setPlatform] = useState<Platform>('mac');

  useEffect(() => {
    setPlatform(detectPlatform());
  }, []);

  return platform;
}
