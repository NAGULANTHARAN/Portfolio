/**
 * Centralized portrait, animation, and CV/resume configuration.
 * Replace image or CV paths here without modifying component logic.
 */

export const portraitAssets = {
  // Supports PNG, JPG, JPEG, WebP, and AVIF (prefer transparent PNG/WebP when available)
  hero: '/images/home-portrait.webp',
  heroFallback: '/images/developer-portrait.webp',
  about: '/images/about-portrait.jpg',
  aboutFallback: '/images/developer-portrait.webp',
};

export const portraitAnimationConfig = {
  fragmentCount: 16,
  mobileFragmentCount: 9,
  initialDelay: 2000,
  assemblyDuration: 1500,
  staggerDelay: 35,
  playOnce: true,
  enabled: true,
};

export const resumeConfig = {
  // Set enabled: true after placing your actual CV file in public/resume/
  enabled: false,
  fileUrl: '/resume/Nagulantharan-G-CV.pdf',
  fileName: 'Nagulantharan-G-CV.pdf',
  fileType: 'application/pdf',
};

export const experienceDocuments = {
  episodeTechnologies: {
    label: 'Experience Letter (PDF)',
    fileUrl: '/documents/Episode-Technologies-Experience-Letter.pdf',
    fileName: 'Episode-Technologies-Experience-Letter.pdf',
  },
};

export async function isPdfAvailable(fileUrl: string): Promise<boolean> {
  try {
    const res = await fetch(fileUrl, { method: 'HEAD' });
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    return res.ok && !contentType.includes('text/html');
  } catch {
    return false;
  }
}

export async function openVerifiedPdf(fileUrl: string): Promise<boolean> {
  const available = await isPdfAvailable(fileUrl);
  if (!available) return false;
  window.open(fileUrl, '_blank', 'noopener,noreferrer');
  return true;
}

export async function downloadVerifiedPdf(fileUrl: string, fileName: string): Promise<boolean> {
  const available = await isPdfAvailable(fileUrl);
  if (!available) return false;
  const link = document.createElement('a');
  link.href = fileUrl;
  link.download = fileName;
  link.type = 'application/pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
