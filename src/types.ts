// src/types.ts
// Types partagés et utilitaires pour le projet

export type IconType = any; // lucide-react icons (any to keep it simple)

/* Social / Personal info */
export interface Social {
  name: string;
  url: string;
  label?: string;
  icon?: IconType;
}

export interface PersonalInfo {
  name: string;
  title?: string;
  tagline?: string;
  email?: string;
  socials?: Social[];
}

/* Project gains (metrics displayed in ProjectGains) */
export interface ProjectGains {
  speed?: string;
  visibility?: string;
  ergonomics?: string;
  seo?: string;
  mobile?: string;
  [k: string]: any;
}

/* Project type used across components / constants */
export interface Project {
  id: number | string;
  title: string;
  description?: string;
  image?: string;
  tags?: string[];
  repoLink?: string;
  demoLink?: string;
  objectives?: string;
  results?: string;
  improvements?: string;
  // Additional properties used in your components:
  context?: string;
  gains?: ProjectGains;
  embedDemo?: boolean;
  [k: string]: any;
}

/* Auth / user profile types used by services and store */
export interface UserProfile {
  id: string;
  name?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  userName?: string;
  createdAt?: string;
  updatedAt?: string;
  [k: string]: any;
}

/* API response shapes used in src/services/api.ts */
export interface LoginResponse {
  status: number;
  message?: string;
  body: {
    token: string;
    [k: string]: any;
  };
}

export interface ProfileResponse {
  status: number;
  message?: string;
  body: UserProfile;
}

export interface ApiError {
  status?: number;
  message?: string;
  [k: string]: any;
}

/* Utilities exported for convenience (used by components) */

/**
 * hasLiveDemo(demoLink)
 * Returns true if demoLink looks like a live demo (heuristic).
 */
export function hasLiveDemo(demoLink?: string | null): boolean {
  if (!demoLink) return false;
  const trimmed = demoLink.trim();
  if (!trimmed) return false;
  if (/^\/[^/]/.test(trimmed)) return true; // relative path
  if (/^https?:\/\//i.test(trimmed)) return true;
  if (trimmed.includes("github.io") || trimmed.includes("vercel.app") || trimmed.includes("netlify.app")) return true;
  return false;
}

/**
 * isEmbeddable(demoLink)
 * Heuristic to detect if a demo may be embeddable in an iframe.
 * Adjust list as needed.
 */
export function isEmbeddable(demoLink?: string | null): boolean {
  if (!demoLink) return false;
  const url = demoLink.trim();
  if (!url) return false;
  if (url.startsWith("/")) return true; // local route
  if (/^https?:\/\//i.test(url)) {
    const allowHosts = ["codesandbox.io", "stackblitz.io", "vercel.app", "netlify.app", "glitch.me"];
    if (allowHosts.some((h) => url.includes(h))) return true;
    return false;
  }
  return false;
}