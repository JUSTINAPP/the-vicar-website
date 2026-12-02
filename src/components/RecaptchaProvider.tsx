'use client'

import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3'

// Only loads reCAPTCHA when a site key is configured.
export default function RecaptchaProvider({ children }: { children: React.ReactNode }) {
  const key = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
  if (!key) return <>{children}</>
  return <GoogleReCaptchaProvider reCaptchaKey={key}>{children}</GoogleReCaptchaProvider>
}
