"use client"

import Script from 'next/script'

export function Chatbot() {
  return (
    <>
      <Script
        src="https://cdn.botpress.cloud/webchat/v2.2/inject.js"
        strategy="afterInteractive"
      />
      <Script
        src="https://files.bpcontent.cloud/2026/01/27/15/20260127153529-4T8SJUHK.json"
        strategy="afterInteractive"
      />
    </>
  )
}
