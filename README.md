# Osos Blancos Taekwondo · App web

App para expedientes, solicitudes de examen (Forma AMMDK), certificados y equipo de combate.
Los datos viven en un Excel del OneDrive personal de la escuela: `OneDrive/Osos Blancos/OsosBlancos_Datos.xlsx`.

## Archivos
- `index.html` — la app completa.
- `vendor/msal-browser.min.js` — inicio de sesión de Microsoft (MSAL Browser 3.28.1).
- `vendor/xlsx.mini.min.js` — lectura y escritura de Excel (SheetJS 0.18.5).

## Publicar en GitHub Pages (gratis)
1. Sube estos archivos a un repositorio **público** (por ejemplo `osos-blancos`).
2. En el repositorio: **Settings › Pages › Build and deployment › Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`, **Save**.
3. En 1–2 minutos queda en `https://TU-USUARIO.github.io/osos-blancos/`.

## Registrar la app en Microsoft (gratis, una sola vez)
1. Entra a https://entra.microsoft.com con la cuenta de la escuela. Microsoft exige que la app quede dentro de un directorio; si la cuenta no tiene uno, se crea al dar de alta una cuenta gratuita de Azure.
2. **Identidad › Aplicaciones › Registros de aplicaciones › Nuevo registro**.
   - Nombre: `Osos Blancos`
   - Tipos de cuenta: **Solo cuentas personales de Microsoft** (o "Cualquier directorio y cuentas personales").
   - URI de redirección: plataforma **Aplicación de página única (SPA)** → `https://TU-USUARIO.github.io/osos-blancos/`
3. Copia el **Id. de aplicación (cliente)**.
4. **Permisos de API**: Microsoft Graph › Delegados › `Files.ReadWrite` y `User.Read` (no requieren aprobación de administrador).
5. En la app: **Configuración › Almacenamiento en OneDrive › Configuración técnica**, pega el ID y pulsa **Guardar ID**. (Si se lo das a Claude, queda fijo en el código para todos los dispositivos.)

## Uso
- Pulsa **Conectar con OneDrive** e inicia sesión con la cuenta de la escuela (todos usan la misma).
- La primera vez se crea el Excel con los datos del dispositivo.
- Cada cambio se guarda solo; cada minuto se revisa si otro dispositivo cambió algo.
- Sin internet se sigue trabajando y se sube todo al reconectar.
