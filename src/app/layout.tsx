import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Source_Sans_3 } from "next/font/google";



export const metadata: Metadata = {
  title: 'Aerometrics - Rilievi Digitali 3D e Fotogrammetria | Sardegna',
  description: 'Aerometrics: Leader in Sardegna per rilievi digitali, fotogrammetria aerea e terrestre, modelli 3D millimetrici e Digital Twin per ingegneria, architettura e PA.',
  keywords: ["Aerometrics, Sardegna, rilievi digitali, fotogrammetria, 3D digital twin, BIM, ingegneria, architettura, pubblica amministrazione, droni, laser scanner, modellazione 3D"],
  openGraph: {
    "title": "Aerometrics - Rilievi Digitali 3D e Fotogrammetria | Sardegna",
    "description": "Aerometrics: Leader in Sardegna per rilievi digitali, fotogrammetria aerea e terrestre, modelli 3D millimetrici e Digital Twin per ingegneria, architettura e PA.",
    "url": "https://www.aerometrics.it",
    "siteName": "Aerometrics",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/teens-doing-experiments-robotics-laboratory-boy-protective-glasses-girl-vr-headset_1268-23728.jpg",
        "alt": "Drone che crea un modello digitale 3D di un paesaggio sardo"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Aerometrics - Rilievi Digitali 3D e Fotogrammetria | Sardegna",
    "description": "Aerometrics: Leader in Sardegna per rilievi digitali, fotogrammetria aerea e terrestre, modelli 3D millimetrici e Digital Twin per ingegneria, architettura e PA.",
    "images": [
      "http://img.b2bpic.net/free-photo/teens-doing-experiments-robotics-laboratory-boy-protective-glasses-girl-vr-headset_1268-23728.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${sourceSans3.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
