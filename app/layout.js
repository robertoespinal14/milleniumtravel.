export const metadata = {
  title: "Millenium Travel Tours",
  description: "Agencia de viajes: vuelos, hoteles, autos, paquetes y más."
};
import "./globals.css";
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
