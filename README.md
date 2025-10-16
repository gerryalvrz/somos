# SOMOS Frontend

**Sistema Organizado de Movilización Social** - Frontend de la aplicación web para el movimiento político SOMOS.

## 🚀 Descripción

SOMOS es un movimiento político innovador que combina la participación ciudadana tradicional con tecnologías descentralizadas. Esta aplicación frontend proporciona una interfaz moderna y accesible para que los ciudadanos se afilien al movimiento y reciban sus insignias digitales.

## ✨ Características

- **Autenticación con Privy**: Login por email sin terminología Web3
- **Diseño Glassmorphism**: Interfaz moderna con efectos de cristal
- **Gradiente de Bandera Mexicana**: Animaciones con colores patrios
- **Sistema de Insignias**: Reclamación de insignias digitales (ERC-1155)
- **Responsive Design**: Optimizado para todos los dispositivos
- **Animaciones Fluidas**: Transiciones suaves con Framer Motion

## 🛠️ Tecnologías

- **React 18** - Framework principal
- **Vite** - Build tool y dev server
- **React Router** - Navegación
- **Privy** - Autenticación
- **Framer Motion** - Animaciones
- **Tailwind CSS** - Estilos
- **Lucide React** - Iconos

## 📦 Instalación

### Prerrequisitos

- Node.js 18+ 
- npm o yarn

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd somos-frontend
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   ```
   
   Editar `.env` con tus valores:
   ```env
   VITE_PRIVY_APP_ID=tu_app_id_de_privy
   VITE_CELO_CONTRACT_ADDRESS=0x...
   VITE_ICP_CANISTER_ID=xxxxx-xxxxx
   ```

4. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:5173
   ```

## 🏗️ Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Navbar.jsx      # Barra de navegación
│   ├── Hero.jsx        # Sección hero con gradiente
│   ├── InsigniaCard.jsx # Tarjeta de insignia
│   └── LoginSuccess.jsx # Modal de éxito de login
├── pages/              # Páginas de la aplicación
│   ├── Inicio.jsx      # Página principal
│   ├── Conoce.jsx      # Página "Conoce Más"
│   └── Afiliate.jsx    # Página de afiliación
├── lib/                # Integración con backend
│   ├── canister.js     # Funciones ICP (TODO)
│   └── celo.js         # Funciones CELO (TODO)
├── hooks/              # Custom hooks
│   └── useInsignia.js  # Hook para insignias
├── App.jsx             # Componente principal
└── main.jsx           # Punto de entrada
```

## 🔧 Configuración para Desarrolladores Backend

### Integración ICP (Internet Computer)

El archivo `src/lib/canister.js` contiene funciones placeholder que deben ser reemplazadas:

```javascript
// TODO: Reemplazar con llamadas reales al canister
export async function storeAffiliation(email, nombre, telefono) {
  // Implementar llamada al canister ICP
}
```

**Pasos para integración:**
1. Instalar `@dfinity/agent` y `@dfinity/candid`
2. Configurar conexión al canister
3. Reemplazar funciones placeholder
4. Manejar errores y estados de carga

### Integración CELO (Blockchain)

El archivo `src/lib/celo.js` contiene funciones placeholder para el contrato ERC-1155:

```javascript
// TODO: Reemplazar con llamadas reales al contrato
export async function mintInsignia(userAddress) {
  // Implementar mint de insignia en CELO
}
```

**Pasos para integración:**
1. Instalar `@celo/contractkit` o `ethers.js`
2. Configurar conexión a CELO
3. Implementar funciones del contrato ERC-1155
4. Manejar transacciones y gas fees

### Variables de Entorno Requeridas

```env
# Privy (Autenticación)
VITE_PRIVY_APP_ID=clxxxxx...

# CELO (Blockchain)
VITE_CELO_CONTRACT_ADDRESS=0x1234...
VITE_CELO_RPC_URL=https://forno.celo.org

# ICP (Canister)
VITE_ICP_CANISTER_ID=rdmx6-jaaaa-aaaah-qcaiq-cai
```

## 🎨 Personalización

### Colores y Temas

Los colores están definidos en `tailwind.config.js`:

```javascript
colors: {
  'mexican-green': '#006847',
  'mexican-red': '#CE1126',
  'mexican-white': '#FFFFFF',
}
```

### Glassmorphism

Las clases CSS personalizadas están en `src/index.css`:

```css
.glass-card {
  @apply bg-white/30 backdrop-blur-lg border border-white/20 shadow-xl shadow-black/5;
}
```

## 🚀 Despliegue

### Build para Producción

```bash
npm run build
```

### Variables de Entorno de Producción

Asegúrate de configurar las variables de entorno en tu plataforma de despliegue:

- **Vercel**: Configurar en el dashboard
- **Netlify**: Configurar en Site Settings > Environment Variables
- **AWS**: Usar AWS Systems Manager Parameter Store

## 📱 Rutas

- `/` - Página principal (Inicio)
- `/conoce` - Información sobre SOMOS
- `/afiliate` - Formulario de afiliación

## 🔐 Autenticación

La aplicación usa Privy para autenticación por email:

- **Login automático**: Se activa en la página principal
- **Sin terminología Web3**: Interfaz amigable para usuarios no técnicos
- **Email como identificador**: No se requiere wallet

## 🎯 Funcionalidades Principales

### 1. Landing Page (`/`)
- Hero con gradiente de bandera mexicana
- Login automático con Privy
- Información sobre el movimiento

### 2. Conoce Más (`/conoce`)
- Misión, visión y valores
- Información detallada sobre SOMOS
- Beneficios de afiliarse

### 3. Afiliación (`/afiliate`)
- Formulario con campos opcionales
- Email auto-poblado desde Privy
- Reclamación de insignia digital
- Modal de confirmación

## 🐛 Solución de Problemas

### Error de Privy
```
Error: Invalid app ID
```
**Solución**: Verificar que `VITE_PRIVY_APP_ID` esté configurado correctamente.

### Error de CELO
```
Error: Contract not found
```
**Solución**: Verificar que `VITE_CELO_CONTRACT_ADDRESS` sea válido.

### Error de ICP
```
Error: Canister not found
```
**Solución**: Verificar que `VITE_ICP_CANISTER_ID` sea válido.

## 📄 Licencia

Este proyecto es parte del movimiento SOMOS. Todos los derechos reservados.

## 🤝 Contribución

Para contribuir al proyecto:

1. Fork el repositorio
2. Crear una rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit los cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear un Pull Request

## 📞 Soporte

Para soporte técnico o preguntas sobre el proyecto, contactar al equipo de desarrollo de SOMOS.

---

**SOMOS** - Transformando México a través de la tecnología y la participación ciudadana.
