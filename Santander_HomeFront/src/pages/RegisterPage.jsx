import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Mail, User, Lock, ArrowLeft, UserPlus } from 'lucide-react'
import { useHBAuth } from '../hooks/useHBAuth.js'
import { extractError } from '../utils/format.js'
import Alert from '../components/ui/Alert.jsx'
import Logo from '../components/ui/Logo.jsx'

export default function RegisterPage() {
  const { register, isAuthenticated } = useHBAuth()
  const navigate = useNavigate()

  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')
  const [aperturarCuenta, setAperturarCuenta] = useState(false)
  const [pkagencia, setPkagencia] = useState('')
  const [pkmoneda, setPkmoneda] = useState('')
  const [initialDeposit, setInitialDeposit] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [loading, setLoading] = useState(false)

  // Si ya hay sesión, va directo a la banca.
  useEffect(() => {
    if (isAuthenticated) navigate('/inicio', { replace: true })
  }, [isAuthenticated, navigate])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    // Validaciones básicas
    if (!nombre.trim()) {
      setError('Ingresa tu nombre completo.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Ingresa un correo electrónico válido.')
      return
    }

    if (!/^[a-zA-Z0-9_]{3,50}$/.test(username.trim())) {
      setError('El usuario debe tener entre 3 y 50 caracteres (letras, números, guion bajo).')
      return
    }

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.')
      return
    }

    if (password !== passwordConfirm) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setLoading(true)
    try {
      const result = await register(
        nombre.trim(),
        email.trim(),
        username.trim(),
        password,
        passwordConfirm,
        aperturarCuenta,
        aperturarCuenta ? (pkagencia ? Number(pkagencia) : null) : null,
        aperturarCuenta ? (pkmoneda ? Number(pkmoneda) : null) : null,
        aperturarCuenta ? (initialDeposit ? Number(initialDeposit) : null) : null,
      )
      setSuccess(result.mensaje || 'Registro exitoso. Ahora puedes iniciar sesión.')
      
      // Limpiar formulario
      setNombre('')
      setEmail('')
      setUsername('')
      setPassword('')
      setPasswordConfirm('')
      setAperturarCuenta(false)
      setPkagencia('')
      setPkmoneda('')
      setInitialDeposit('')

      // Si backend creó una cuenta, mostrarla en el success
      if (result.codcuentaahorro) {
        setSuccess((prev) => `${prev} Cuenta creada: ${result.codcuentaahorro}`)
      }

      // Redirigir a login después de 2 segundos
      setTimeout(() => {
        navigate('/login')
      }, 2000)
    } catch (err) {
      setError(extractError(err, 'No se pudo completar el registro.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="hb-login-bg">
      <div className="hb-login-card">
        <div className="hb-login-franja" />
        <div className="hb-login-head" style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
          <Logo size={48} variant="dark" subtitle="BANCA POR INTERNET" />
        </div>
        <p style={{ textAlign: 'center', color: 'var(--hb-muted)', fontSize: 13, margin: '0 0 22px' }}>
          Crea tu cuenta en BanBif
        </p>

        <Alert tipo="error">{error}</Alert>
        <Alert tipo="success">{success}</Alert>

        <form onSubmit={onSubmit}>
          <div className="hb-field">
            <label htmlFor="nombre">Nombre completo</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={iconStyle} />
              <input
                id="nombre"
                className="hb-input"
                style={{ paddingLeft: 40 }}
                placeholder="Ej. Juan Pérez"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                autoFocus
                required
              />
            </div>
          </div>

          <div className="hb-field">
            <label htmlFor="email">Correo electrónico</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={iconStyle} />
              <input
                id="email"
                type="email"
                className="hb-input"
                style={{ paddingLeft: 40 }}
                placeholder="juan@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="hb-field">
            <label htmlFor="username">Nombre de usuario</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={iconStyle} />
              <input
                id="username"
                className="hb-input"
                style={{ paddingLeft: 40 }}
                placeholder="juan123"
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase())}
                required
              />
            </div>
            <small style={{ color: 'var(--hb-muted)', fontSize: 12, marginTop: 4, display: 'block' }}>
              3-50 caracteres (letras, números, guion bajo)
            </small>
          </div>

          <div className="hb-field">
            <label htmlFor="password">Clave de Internet</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={iconStyle} />
              <input
                id="password"
                type="password"
                className="hb-input"
                style={{ paddingLeft: 40 }}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <small style={{ color: 'var(--hb-muted)', fontSize: 12, marginTop: 4, display: 'block' }}>
              Mínimo 8 caracteres
            </small>
          </div>

          <div className="hb-field">
            <label htmlFor="passwordConfirm">Confirmar clave</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={iconStyle} />
              <input
                id="passwordConfirm"
                type="password"
                className="hb-input"
                style={{ paddingLeft: 40 }}
                placeholder="••••••••"
                value={passwordConfirm}
                onChange={(e) => setPasswordConfirm(e.target.value)}
                required
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" checked={aperturarCuenta} onChange={(e) => setAperturarCuenta(e.target.checked)} />
              <span style={{ color: 'var(--hb-muted)', fontSize: 13 }}>Aperturar cuenta de ahorro ahora</span>
            </label>
          </div>

          {aperturarCuenta && (
            <div style={{ border: '1px solid #eee', padding: 12, borderRadius: 6, marginBottom: 12 }}>
              <div className="hb-field">
                <label htmlFor="pkagencia">Código de agencia (opcional)</label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="pkagencia"
                    className="hb-input"
                    style={{ paddingLeft: 12 }}
                    placeholder="Ej. 1"
                    value={pkagencia}
                    onChange={(e) => setPkagencia(e.target.value.replace(/\D/g, ''))}
                  />
                </div>
              </div>

              <div className="hb-field">
                <label htmlFor="pkmoneda">Moneda (opcional)</label>
                <div style={{ position: 'relative' }}>
                  <select id="pkmoneda" className="hb-input" value={pkmoneda} onChange={(e) => setPkmoneda(e.target.value)}>
                    <option value="">Seleccione</option>
                    <option value="1">PEN</option>
                    <option value="2">USD</option>
                  </select>
                </div>
              </div>

              <div className="hb-field">
                <label htmlFor="initialDeposit">Depósito inicial (opcional)</label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="initialDeposit"
                    className="hb-input"
                    style={{ paddingLeft: 12 }}
                    placeholder="0.00"
                    value={initialDeposit}
                    onChange={(e) => setInitialDeposit(e.target.value.replace(/[^0-9.]/g, ''))}
                  />
                </div>
              </div>
            </div>
          )}

          <button type="submit" className="hb-btn" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
            <UserPlus size={18} />
            {loading ? 'Registrando…' : 'Crear cuenta'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <p style={{ color: 'var(--hb-muted)', fontSize: 13, marginBottom: 8 }}>
            ¿Ya tienes cuenta?
          </p>
          <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--hb-primary)', fontSize: 13, fontWeight: 500 }}>
            Inicia sesión aquí
          </Link>
        </div>

        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--hb-muted)', fontSize: 13 }}>
            <ArrowLeft size={15} /> Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  )
}

const iconStyle = {
  position: 'absolute',
  left: 12,
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#9ca3af',
  pointerEvents: 'none',
}
