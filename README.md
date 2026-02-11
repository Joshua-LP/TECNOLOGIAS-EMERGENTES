<p align="center">
  <img src="https://img.icons8.com/fluency/96/security-checked.png" alt="SecureHotel Logo"/>
</p>

<h1 align="center">🏨 SecureHotel</h1>

<p align="center">
  <strong>Sistema Integral de Gestión de Seguridad de la Información para el Sector Hotelero</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Versión-1.0.0-blue?style=for-the-badge" alt="Version"/>
  <img src="https://img.shields.io/badge/Tecnologías-Emergentes%202026-purple?style=for-the-badge" alt="Curso"/>
  <img src="https://img.shields.io/badge/Caso-Hotel%20Hyatt-orange?style=for-the-badge" alt="Caso"/>
  <img src="https://img.shields.io/badge/Estado-Funcional-success?style=for-the-badge" alt="Estado"/>
</p>

<p align="center">
  <a href="#-demo-en-vivo">Demo</a> •
  <a href="#-características">Características</a> •
  <a href="#-instalación">Instalación</a> •
  <a href="#-uso">Uso</a> •
  <a href="#-arquitectura">Arquitectura</a>
</p>

---

## 🌐 Demo en Vivo

🔗 **[Ver SecureHotel en GitHub Pages](https://joshua-lp.github.io/TECNOLOGIAS-EMERGENTES/)**

### Credenciales de Acceso
| Usuario | Contraseña | Rol |
|---------|------------|-----|
| `admin` | `admin123` | Administrador de Seguridad |
| `recepcion` | `recepcion123` | Recepcionista |
| `gerente` | `gerente123` | Gerente de Hotel |

---

## 📋 Descripción del Proyecto

SecureHotel es un **sistema de gestión de seguridad de la información** diseñado específicamente para el sector hotelero, desarrollado como solución al caso de estudio **Hotel Hyatt** para la asignatura de **Tecnologías Emergentes**.

El sistema aborda las principales problemáticas de seguridad en hoteles:
- 🔐 Protección de datos personales de huéspedes
- 🛡️ Control de accesos y autenticación
- ⚠️ Gestión de incidentes de seguridad
- 📊 Análisis y mitigación de riesgos
- 📝 Auditoría y trazabilidad completa
- ✅ Cumplimiento normativo (GDPR, PCI-DSS, ISO 27001)

---

## ✨ Características

### 📊 Dashboard de Seguridad
- Indicadores clave de rendimiento (KPIs)
- Nivel de seguridad en tiempo real
- Alertas y notificaciones
- Actividad reciente del sistema

### 👥 Gestión de Huéspedes
- Registro con cifrado AES-256
- Enmascaramiento de datos sensibles
- Consentimiento GDPR integrado
- Historial completo de estadías

### 🚪 Control de Accesos
- Registro de todos los accesos al sistema
- Detección de intentos no autorizados
- Bloqueo automático por IP sospechosa
- Estadísticas de acceso por período

### ⚠️ Gestión de Incidentes
- Reporte de brechas de seguridad
- Clasificación por severidad (Crítico/Alto/Medio/Bajo)
- Seguimiento de estado
- Documentación de sistemas afectados

### 📁 Documentos Seguros
- Almacenamiento cifrado
- Clasificación por confidencialidad
- Control de acceso por roles
- Registro de descargas

### 👔 Gestión de Empleados
- Permisos por nivel de acceso
- Historial de actividad
- Revocación de credenciales
- Auditoría de acciones

### 📈 Análisis de Riesgos
- Matriz de amenazas y vulnerabilidades
- Evaluación de impacto
- Clasificación de activos de información
- Plan de mitigación

### 📋 Auditoría
- Logs completos de todas las operaciones
- Filtrado por fecha y usuario
- Exportación de reportes
- Cumplimiento de trazabilidad

### ⚙️ Configuración
- Políticas de seguridad personalizables
- Gestión de backups
- Estado de cumplimiento normativo
- Configuración de alertas

---

## 🛠️ Tecnologías Utilizadas

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/Font_Awesome-339AF0?style=for-the-badge&logo=fontawesome&logoColor=white" alt="Font Awesome"/>
</p>

| Tecnología | Uso |
|------------|-----|
| **HTML5** | Estructura semántica de la aplicación |
| **CSS3** | Diseño responsive con variables CSS y Flexbox/Grid |
| **JavaScript ES6+** | Lógica de negocio y manipulación del DOM |
| **Font Awesome 6** | Iconografía profesional |
| **Google Fonts** | Tipografía Inter |

---

## 📦 Instalación

### Opción 1: GitHub Pages (Recomendado)
Simplemente accede a: **[https://joshua-lp.github.io/TECNOLOGIAS-EMERGENTES/](https://joshua-lp.github.io/TECNOLOGIAS-EMERGENTES/)**

### Opción 2: Ejecución Local

```bash
# Clonar el repositorio
git clone https://github.com/Joshua-LP/TECNOLOGIAS-EMERGENTES.git

# Navegar al directorio
cd TECNOLOGIAS-EMERGENTES

# Opción A: Abrir directamente en navegador
start index.html

# Opción B: Servidor local con Python
python -m http.server 8080

# Acceder en: http://localhost:8080
```

---

## 🚀 Uso

1. **Iniciar sesión** con las credenciales proporcionadas
2. **Dashboard**: Visualiza el estado general de seguridad
3. **Huéspedes**: Gestiona datos de huéspedes con cifrado
4. **Accesos**: Monitorea quién accede al sistema
5. **Incidentes**: Reporta y da seguimiento a brechas de seguridad
6. **Documentos**: Administra archivos confidenciales
7. **Empleados**: Controla permisos del personal
8. **Riesgos**: Analiza amenazas y vulnerabilidades
9. **Auditoría**: Revisa el historial completo de operaciones
10. **Configuración**: Personaliza políticas de seguridad

---

## 🏗️ Arquitectura

```
SecureHotel/
├── 📄 index.html      # Aplicación principal (SPA)
├── 🎨 styles.css      # Estilos y diseño responsive
├── ⚡ app.js          # Lógica de negocio y estado
└── 📖 README.md       # Documentación
```

### Patrón de Diseño
- **Single Page Application (SPA)**: Navegación sin recargas
- **Estado Centralizado**: Objeto `AppState` gestiona toda la aplicación
- **Componentes Modulares**: Secciones independientes y reutilizables

---

## 🔒 Características de Seguridad Implementadas

| Requisito | Implementación | Estado |
|-----------|---------------|--------|
| Cifrado de datos | AES-256 (simulado) | ✅ |
| Autenticación | Login con roles | ✅ |
| Control de accesos | Registro completo | ✅ |
| Auditoría | Logs de todas las acciones | ✅ |
| GDPR | Consentimiento y cifrado | ✅ |
| PCI-DSS | Protección de tarjetas | ✅ |
| ISO 27001 | Gestión de riesgos | ✅ |

---

## 📊 Cumplimiento Normativo

<p align="center">
  <img src="https://img.shields.io/badge/GDPR-Cumple-success?style=flat-square" alt="GDPR"/>
  <img src="https://img.shields.io/badge/PCI--DSS-Cumple-success?style=flat-square" alt="PCI-DSS"/>
  <img src="https://img.shields.io/badge/ISO%2027001-En%20Proceso-yellow?style=flat-square" alt="ISO 27001"/>
  <img src="https://img.shields.io/badge/LOPD-Cumple-success?style=flat-square" alt="LOPD"/>
</p>

---

## 📸 Capturas de Pantalla

### 🔐 Login
> Pantalla de inicio de sesión con branding profesional y características del sistema

### 📊 Dashboard
> Panel principal con métricas de seguridad, alertas activas y actividad reciente

### 👥 Gestión de Huéspedes
> Tabla de huéspedes con datos cifrados y enmascarados automáticamente

### 📈 Análisis de Riesgos
> Matriz completa de amenazas, vulnerabilidades y activos de información

---

## 👨‍💻 Autor

**Joshua LP**
- GitHub: [@Joshua-LP](https://github.com/Joshua-LP)

---

## 📄 Licencia

Este proyecto fue desarrollado con fines académicos para la asignatura de **Tecnologías Emergentes 2026**.

---

<p align="center">
  <strong>🏨 SecureHotel - Protegiendo la información de tu hotel</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Hecho%20con-❤️-red?style=for-the-badge" alt="Hecho con amor"/>
</p>
