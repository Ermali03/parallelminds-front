import { ImageResponse } from 'next/og'
import { company } from '@/config/site'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = `${company.name} — Digital Product Agency`

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0b0b0b',
          color: '#ffffff',
          padding: 72,
          fontFamily: 'sans-serif'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#8a8a8a' }}>
          <span>DIGITAL PRODUCT AGENCY</span>
          <span>{company.address.locality.toUpperCase()}, KOSOVO</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 68, lineHeight: 1.05, letterSpacing: -2, maxWidth: 900 }}>
            We Build Digital Products That Move Businesses Forward.
          </div>
          <div style={{ marginTop: 28, fontSize: 26, color: '#9a9a9a', maxWidth: 820 }}>
            Websites · Applications · AI · Automation
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', fontSize: 34, letterSpacing: -1 }}>
            <span>PARALLEL</span>
            <span style={{ color: '#03b3b1' }}>MINDS</span>
          </div>
          <div style={{ fontSize: 22, color: '#8a8a8a' }}>{company.url.replace('https://', '')}</div>
        </div>
      </div>
    ),
    size
  )
}
