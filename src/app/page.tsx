"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Building, Crown, Gauge, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="large"
        background="noiseDiagonalGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Chi Siamo",
          id: "#about",
        },
        {
          name: "Servizi",
          id: "#services",
        },
        {
          name: "Vantaggi",
          id: "#features",
        },
        {
          name: "Casi Studio",
          id: "#testimonials",
        },
        {
          name: "Contatti",
          id: "#contact",
        },
      ]}
      brandName="Aerometrics"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Dal Reale al Modello Digitale Tecnico"
      description="Aerometrics trasforma la realtà fisica in modelli 3D millimetrici, nuvole di punti ad alta densità e file BIMready certificati."
      buttons={[
        {
          text: "Scopri i Servizi",
          href: "#services",
        },
        {
          text: "Richiedi un Preventivo",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/teens-doing-experiments-robotics-laboratory-boy-protective-glasses-girl-vr-headset_1268-23728.jpg"
      imageAlt="Drone che crea un modello digitale 3D di un paesaggio sardo"
      showDimOverlay={true}
      showBlur={true}
      textPosition="bottom"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-african-american-businessman-wearing-formal-suit-glasses_273609-13577.jpg",
          alt: "Portrait of African American businessman",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-businessman-with-tie_1098-2867.jpg",
          alt: "Close-up of businessman with tie",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-confident-asian-man-with-arms-crossed_1262-884.jpg",
          alt: "Closeup of Confident Asian Man with Arms Crossed",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-designer-with-musical-earphones-standing-office-holding-folder_1303-32105.jpg",
          alt: "Woman designer with musical earphones standing in office holding folder",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smily-woman-with-red-helmet_1298-593.jpg",
          alt: "Smily woman with red helmet",
        },
      ]}
      avatarText="Unisciti ai nostri 100+ clienti soddisfatti"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Chi Siamo"
      tagAnimation="slide-up"
      title="Precisione e Innovazione nel Rilievo Digitale"
      description="Aerometrics è una startup tecnologica sarda specializzata in servizi avanzati di digital surveying, fotogrammetria aerea e terrestre, e creazione di Digital Twin 3D."
      subdescription="Offriamo soluzioni millimetriche per settori B2B e B2G, garantendo dati certificati e conformi agli standard più elevati per ingegneri, architetti e pubbliche amministrazioni."
      icon={Gauge}
      imageSrc="http://img.b2bpic.net/free-photo/european-union-using-radar-system-detect-missiles-attacking-member-states_482257-89727.jpg"
      imageAlt="Ingegnere che analizza un modello 3D olografico"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      negativeCard={{
        items: [
          "Lentezza di esecuzione e costi elevati",
          "Dati frammentati e meno dettagliati",
          "Rischio errori umani",
          "Difficoltà di accesso a zone complesse",
          "Limitazioni nella raccolta di dati 3D",
          "Tempi lunghi per l'elaborazione",
        ],
      }}
      positiveCard={{
        items: [
          "Rapidità e costi ottimizzati",
          "Dati millimetrici e modelli 3D ad alta densità",
          "Precisione certificata e ridotto margine di errore",
          "Accesso sicuro a qualsiasi area, anche impervia",
          "Digital Twin, nuvole di punti e file BIM-ready",
          "Elaborazione rapida e consegna immediata",
        ],
      }}
      title="Rilievi Avanzati vs. Metodi Tradizionali"
      description="Scopri come le soluzioni Aerometrics superano le limitazioni dei rilievi convenzionali, offrendo velocità, precisione e dati più completi per i tuoi progetti."
      tag="I Nostri Vantaggi"
      tagAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Digital Twin 3D",
          price: "Su Richiesta",
          imageSrc: "http://img.b2bpic.net/free-photo/computer-display-with-3d-render-software-architectural-building-complex-architect-modern-office-desktop-screen-desk-showing-urban-planning-architecture-construction-plans_482257-37745.jpg",
          imageAlt: "Modello 3D di città su tablet",
        },
        {
          id: "2",
          name: "Fotogrammetria Aerea & Terrestre",
          price: "Su Richiesta",
          imageSrc: "http://img.b2bpic.net/free-photo/anime-style-house-structure_23-2151064796.jpg",
          imageAlt: "Rilievo fotogrammetrico di rovine",
        },
        {
          id: "3",
          name: "Modellazione BIM-Ready",
          price: "Su Richiesta",
          imageSrc: "http://img.b2bpic.net/free-photo/pc-desk-empty-photovoltaics-factory-monitoring-system-performance-closeup_482257-118100.jpg",
          imageAlt: "Interfaccia software BIM",
        },
        {
          id: "4",
          name: "Laser Scanning Terrestre",
          price: "Su Richiesta",
          imageSrc: "http://img.b2bpic.net/free-photo/architect-working-house-project-light-table_23-2147953426.jpg",
          imageAlt: "Scanner laser in ambiente interno",
        },
        {
          id: "5",
          name: "Termografia per Diagnostica",
          price: "Su Richiesta",
          imageSrc: "http://img.b2bpic.net/free-photo/aerial-overhead-shot-urban-modern-business-architecture_181624-1563.jpg",
          imageAlt: "Drone con termocamera",
        },
        {
          id: "6",
          name: "Integrazione Dati GIS",
          price: "Su Richiesta",
          imageSrc: "http://img.b2bpic.net/free-photo/sleepy-frustrated-woman-monitoring-locating-couriers-traffic_482257-89108.jpg",
          imageAlt: "Mappa GIS con dati sovrapposti",
        },
      ]}
      title="Dalla Realtà al Modello Digitale, Soluzioni per Ogni Esigenza"
      description="Offriamo una gamma completa di servizi di rilievo digitale, dalla fotogrammetria alla creazione di Digital Twin, per supportare i tuoi progetti con dati accurati e innovativi."
      tag="I Nostri Servizi"
      tagAnimation="slide-up"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "1",
          value: "±1 mm",
          title: "Precisione Rilievo",
          items: [
            "Dettaglio millimetrico per ogni progetto",
            "Massima affidabilità dei dati",
          ],
        },
        {
          id: "2",
          value: "40%",
          title: "Riduzione Tempi",
          items: [
            "Progetti completati più velocemente",
            "Ottimizzazione dei processi operativi",
          ],
        },
        {
          id: "3",
          value: ">1 Miliardo",
          title: "Punti Acquisiti",
          items: [
            "Nuvole di punti ad altissima densità",
            "Ricchezza di informazioni 3D",
          ],
        },
        {
          id: "4",
          value: "100%",
          title: "Conformità",
          items: [
            "Standard ENAC, ISO, STS certificati",
            "Documentazione auditable e trasparente",
          ],
        },
      ]}
      title="Dati che Parlano Chiaro: La Tua Garanzia di Eccellenza"
      description="Aerometrics si impegna a fornire risultati tangibili e misurabili, supportati da standard di qualità e certificazioni riconosciute a livello nazionale e internazionale."
      tag="I Nostri Risultati"
      tagAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Comune di Cagliari",
        "Regione Sardegna",
        "Anas S.p.A.",
        "Consorzio Industriale Provinciale",
        "Studio Ing. Rossi",
        "Arch. Bianchi & Associati",
        "Impresa Edile Sarda",
        "Università di Cagliari",
        "Porto di Cagliari",
      ]}
      title="La Fiducia dei Nostri Clienti e Partner"
      description="Collaboriamo con enti pubblici e aziende private per offrire soluzioni di rilievo digitale di altissimo livello. La nostra reputazione è costruita sulla qualità e l'affidabilità."
      tag="Partnership e Collaborazioni"
      tagAnimation="slide-up"
      speed={60}
      showCard={false}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      carouselMode="buttons"
      testimonials={[
        {
          id: "1",
          name: "Giovanni Serra",
          handle: "Direttore Tecnico, Impresa Edile Nuovi Orizzonti",
          testimonial: "Aerometrics ha rivoluzionato il nostro approccio ai rilievi. La precisione millimetrica e la velocità di consegna dei modelli 3D ci hanno permesso di ottimizzare i tempi e i costi di progetto, superando le aspettative. Un partner indispensabile per la nostra ingegneria.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/successful-businessman-imagines-great-career_1163-5478.jpg",
        },
        {
          id: "2",
          name: "Elena Piras",
          handle: "Architetto Restauratore, Studio Arch. Piras",
          testimonial: "Per il restauro di edifici storici, la precisione è fondamentale. Aerometrics ci ha fornito nuvole di punti e file CAD-native di una qualità ineguagliabile, preservando l'integrità delle strutture senza interventi invasivi. Un servizio eccezionale.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-stylish-sexy-woman-pink-luxury-dress-summer-trend-chic-style-fashion-designer-working-office-computer_285396-2964.jpg",
        },
        {
          id: "3",
          name: "Marco Melis",
          handle: "Dirigente Settore Urbanistica, Comune di Sassari",
          testimonial: "La collaborazione con Aerometrics per la digitalizzazione del nostro patrimonio infrastrutturale è stata esemplare. Documentazione certificata, trasparenza e un supporto tecnico impeccabile hanno reso il processo efficiente e conforme alle normative vigenti.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/groom-portrait-wedding-day_8353-5896.jpg",
        },
        {
          id: "4",
          name: "Laura Sanna",
          handle: "Project Manager, Società di Ingegneria",
          testimonial: "Affidarsi ad Aerometrics significa scegliere l'affidabilità. Hanno gestito un rilievo complesso di un'area industriale con un'accuratezza impressionante, fornendoci dati pronti per l'integrazione BIM in tempi record. Professionalità e competenza ai massimi livelli.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-business-woman-wearing-hard-hat-building-object_1303-27938.jpg",
        },
        {
          id: "5",
          name: "Davide Conti",
          handle: "Responsabile Progettazione, Azienda Costruzioni",
          testimonial: "I servizi di Aerometrics sono un game-changer per il nostro settore. I digital twin 3D sono di una qualità incredibile e ci hanno permesso di prendere decisioni più informate, riducendo gli imprevisti in cantiere. Consiglio vivamente a chi cerca l'eccellenza.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-business-leader-learning-good-news_1262-15192.jpg",
        },
      ]}
      showRating={true}
      title="L'Eccellenza Aerometrics: Voci dei Nostri Clienti"
      description="Ascolta cosa dicono ingegneri, architetti e funzionari pubblici delle loro esperienze con Aerometrics e della qualità dei nostri servizi."
      tag="Casi Studio"
      tagAnimation="slide-up"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Standard",
          badgeIcon: Star,
          price: "Su Preventivo",
          subtitle: "Ideale per rilievi specifici",
          features: [
            "Fotogrammetria aerea base",
            "Nuvola di punti 3D standard",
            "Rapporto tecnico",
          ],
        },
        {
          id: "premium",
          badge: "Avanzato",
          badgeIcon: Crown,
          price: "Su Preventivo",
          subtitle: "Per progetti complessi e dettaglio",
          features: [
            "Fotogrammetria aerea e terrestre avanzata",
            "Digital Twin 3D dettagliato",
            "Modellazione BIM-ready",
            "Termografia inclusa",
            "Consulenza dedicata",
          ],
        },
        {
          id: "enterprise",
          badge: "Aziendale",
          badgeIcon: Building,
          price: "Contattaci",
          subtitle: "Partner ideale per grandi opere e PA",
          features: [
            "Servizi completi e personalizzabili",
            "Integrazione dati GIS",
            "Supporto tecnico prioritario 24/7",
            "Formazione on-site",
            "Contratto di lungo termine",
          ],
        },
      ]}
      title="Soluzioni Personalizzate per Ogni Budget"
      description="Aerometrics offre piani flessibili e soluzioni personalizzate per rispondere alle specifiche esigenze di ogni cliente, dai piccoli progetti alle grandi infrastrutture."
      tag="Investimento"
      tagAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Quali settori servite con i vostri rilievi digitali?",
          content: "Serviamo principalmente i settori B2B e B2G, inclusi ingegneria civile, architettura, edilizia, infrastrutture, beni culturali, pubblica amministrazione e agricoltura di precisione.",
        },
        {
          id: "q2",
          title: "Qual è il livello di precisione che potete garantire?",
          content: "Garantiamo una precisione millimetrica (fino a ±1 mm) per la maggior parte dei nostri rilievi, grazie all'uso di tecnologie avanzate e metodologie certificate.",
        },
        {
          id: "q3",
          title: "I vostri servizi sono certificati?",
          content: "Sì, operiamo in conformità con le normative ENAC per le operazioni con droni, standard ISO per la qualità e disponiamo delle certificazioni STS necessarie per la pubblica amministrazione.",
        },
        {
          id: "q4",
          title: "Quanto tempo occorre per un rilievo e la consegna dei dati?",
          content: "I tempi variano a seconda della complessità e della dimensione del progetto, ma la nostra tecnologia ci consente di essere significativamente più rapidi dei metodi tradizionali. Forniamo stime dettagliate in fase di preventivo.",
        },
        {
          id: "q5",
          title: "Cosa include un Digital Twin 3D completo?",
          content: "Un Digital Twin 3D include modelli 3D navigabili, nuvole di punti ad alta densità, file compatibili BIM e CAD, ortofoto georeferenziate e, su richiesta, dati termografici e di analisi strutturale.",
        },
        {
          id: "q6",
          title: "Come posso richiedere un preventivo o una consulenza?",
          content: "Puoi compilare il modulo di contatto presente sul nostro sito, chiamarci direttamente o inviare una mail. Il nostro team ti risponderà entro 24 ore per discutere le tue esigenze.",
        },
      ]}
      title="Risposte Immediate alle Tue Domande"
      description="Trova rapidamente le informazioni che cerchi sui nostri servizi, processi, certificazioni e modalità di collaborazione."
      tag="Domande Frequenti"
      tagAnimation="slide-up"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Contattaci"
      title="Inizia la Tua Trasformazione Digitale"
      description="Compila il modulo sottostante per richiedere un preventivo personalizzato o una consulenza gratuita. Il nostro team ti contatterà al più presto."
      tagAnimation="slide-up"
      inputPlaceholder="La tua email professionale"
      buttonText="Richiedi Informazioni"
      termsText="Cliccando 'Richiedi Informazioni' accetti i nostri Termini e Condizioni."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Aerometrics"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Termini e Condizioni",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
