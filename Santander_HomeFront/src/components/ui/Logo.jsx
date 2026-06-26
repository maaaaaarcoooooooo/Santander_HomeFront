/**
 * Logo de marca de BanBif.
 * Imagen del isotipo desde /public/gaaaasa.png
 *
 * @param {Object} props
 * @param {number}  [props.size=44]          Tamaño del isotipo en px.
 * @param {boolean} [props.wordmark=true]    Mostrar el texto "BanBif".
 * @param {'dark'|'light'} [props.variant='dark'] Color del texto.
 * @param {string}  [props.subtitle='BANCA POR INTERNET] Texto secundario bajo el nombre.
 */

export default function Logo({
  size = 44,
  wordmark = true,
  variant = 'dark',
  subtitle = 'BANCA POR INTERNET',
}) {
  const textColor = variant === 'light' ? '#ffffff' : 'var(--hb-red)'
  const subColor = variant === 'light' ? 'rgba(255,255,255,.85)' : 'var(--hb-muted)'
  const nameSize = Math.round(size * 0.5)
  const subSize = Math.max(9, Math.round(size * 0.23))

  return (
    <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.04 }}>
      <span
        style={{
          fontWeight: 800,
          fontSize: nameSize,
          color: textColor,
          letterSpacing: '-0.5px',
        }}
      >
        BanBif
      </span>
      {subtitle && (
        <span
          style={{
            fontSize: subSize,
            fontWeight: 700,
            color: subColor,
            letterSpacing: '1.2px',
          }}
        >
          {subtitle}
        </span>
      )}
    </span>
  )
}
