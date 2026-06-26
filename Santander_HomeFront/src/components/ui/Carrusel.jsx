import { useState, useEffect, useCallback, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * Componente Carrusel moderno y responsivo para el Hero de la Landing Page.
 * Soporta imágenes de fondo, textos animados, botones de acción y controles interactivos.
 *
 * @param {{
 *   slides: Array<{
 *     image: string,
 *     tag?: string,
 *     titulo: React.ReactNode,
 *     subtitulo: string,
 *     primaryBtn?: { text: string, action: () => void, icon?: React.ReactNode },
 *     secondaryBtn?: { text: string, action: () => void, icon?: React.ReactNode }
 *   }>,
 *   intervalo?: number
 * }} props
 */
export default function Carrusel({ slides, intervalo = 6000 }) {
  const [i, setI] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const n = slides.length
  const timerRef = useRef(null)

  const ir = useCallback((idx) => {
    if (isAnimating) return
    setIsAnimating(true)
    setI(((idx % n) + n) % n)
    // Dejar tiempo para que termine la transición de CSS
    setTimeout(() => setIsAnimating(false), 600)
  }, [n, isAnimating])

  const iniciarTimer = useCallback(() => {
    detenerTimer()
    if (n <= 1) return
    timerRef.current = setInterval(() => {
      ir(i + 1)
    }, intervalo)
  }, [n, i, ir, intervalo])

  const detenerTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  useEffect(() => {
    iniciarTimer()
    return () => detenerTimer()
  }, [iniciarTimer])

  if (!slides || n === 0) return null

  return (
    <div 
      className="main-carrusel"
      onMouseEnter={detenerTimer}
      onMouseLeave={iniciarTimer}
    >
      {/* Slides Track */}
      <div className="main-carrusel__track">
        {slides.map((s, idx) => {
          const isActive = idx === i
          return (
            <div 
              className={`main-carrusel__slide ${isActive ? 'active' : ''}`}
              key={idx}
              style={{ 
                opacity: isActive ? 1 : 0,
                visibility: isActive ? 'visible' : 'hidden',
                transition: 'opacity 0.6s ease-in-out, visibility 0.6s ease-in-out'
              }}
              aria-hidden={!isActive}
            >
              {/* Background Image with subtle animation */}
              <div 
                className="main-carrusel__bg"
                style={{ backgroundImage: `url(${s.image})` }}
              />
              {/* Dark Overlay for readability */}
              <div className="main-carrusel__overlay" />

              {/* Content Box */}
              <div className="main-carrusel__container">
                <div className="main-carrusel__content">
                  {s.tag && (
                    <span className="main-carrusel__tag animate-fade-in-up">
                      {s.tag}
                    </span>
                  )}
                  <h1 className="main-carrusel__title animate-fade-in-up-delay-1">
                    {s.titulo}
                  </h1>
                  <p className="main-carrusel__desc animate-fade-in-up-delay-2">
                    {s.subtitulo}
                  </p>
                  
                  {/* Action Buttons */}
                  {(s.primaryBtn || s.secondaryBtn) && (
                    <div className="main-carrusel__actions animate-fade-in-up-delay-3">
                      {s.primaryBtn && (
                        <button 
                          className="lp-btn lp-btn-light" 
                          onClick={s.primaryBtn.action}
                        >
                          {s.primaryBtn.icon} {s.primaryBtn.text}
                        </button>
                      )}
                      {s.secondaryBtn && (
                        <button 
                          className="lp-btn lp-btn-outline" 
                          onClick={s.secondaryBtn.action}
                        >
                          {s.secondaryBtn.text} {s.secondaryBtn.icon}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Manual Navigation Controls */}
      {n > 1 && (
        <>
          <button 
            className="main-carrusel__arrow main-carrusel__arrow--prev" 
            onClick={() => ir(i - 1)} 
            aria-label="Diapositiva anterior"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            className="main-carrusel__arrow main-carrusel__arrow--next" 
            onClick={() => ir(i + 1)} 
            aria-label="Siguiente diapositiva"
          >
            <ChevronRight size={24} />
          </button>

          {/* Pagination Indicators / Dots */}
          <div className="main-carrusel__dots">
            {slides.map((_, idx) => (
              <button
                key={idx}
                className={`main-carrusel__dot ${idx === i ? 'active' : ''}`}
                onClick={() => ir(idx)}
                aria-label={`Ir a diapositiva ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
