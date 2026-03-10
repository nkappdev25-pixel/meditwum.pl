export type Language = 'en' | 'pl';

export const translations = {
  en: {
    nav: {
      mission: "Mission",
      projects: "Projects",
      tools: "Tools",
      manifesto: "Manifesto",
      joinUs: "Join Us"
    },
    hero: {
      initSequence: "INIT_SEQUENCE: MEDICAL_AI_AGENT",
      title1: "Where Medicine Meets",
      title2: "Agentic AI.",
      description: "We are excited to announce the launch of MedIT at the Medical University of Warsaw. A scientific circle bringing together students passionate about medicine, technology, and innovation. Join us to collaborate on research, digital health projects, and the future of medical education.",
      applyNow: "Apply Now",
      viewProjects: "View Projects"
    },
    projectsPage: {
      title: "Our Projects",
      backToHome: "Back to Home",
      visitWebsite: "Visit Website",
      status: {
        active: "Active",
        inDevelopment: "In Development"
      },
      items: [
        {
          title: "1. Wellness Coach Micro-SaaS",
          description: "A personalized wellness companion for students under high academic pressure. The app integrates an AI agent to generate adaptive daily health plans, mood check-ins, stress tracking, and evidence-based nudges — all tailored to a medical student's schedule and workload.",
          status: "active",
          link: "https://reminy.pl/"
        },
        {
          title: "2. Body Measurement Tool",
          description: "Students enter the data and receive automated BMI estimates with educational overlays on healthy ranges and clinical interpretations.",
          status: "active",
          link: "https://basicbodymetrics.com/"
        },
        {
          title: "3. Clinical Guideline AI Agent",
          description: "An autonomous agent for evidence-based clinical guideline retrieval — designed to support ward rounds by surfacing relevant, up-to-date protocols in natural language. Under active development.",
          status: "inDevelopment",
          link: "https://example.com/clinical-guideline"
        }
      ]
    },
    mission: {
      title: "About the Scientific Circle",
      p1: "Our Scientific Circle is an interdisciplinary student initiative focused on exploring the intersection of medicine, technology, and innovation. We aim to create an environment where students can collaborate on modern, high-impact research and development projects that address real challenges in healthcare, education, and digital medicine.",
      p2: "Unlike traditional academic groups that focus only on theoretical discussion, our circle emphasizes active project development, collaborative research, and practical implementation of ideas.",
      p3: "Members work in small, focused working groups, allowing participants to contribute meaningfully, develop their own initiatives, and gain hands-on experience in emerging fields of medicine and healthcare technology.",
      goalTitle: "Our goal is to create a space where motivated students can:",
      goals: [
        "collaborate on innovative projects",
        "contribute to scientific research and publications",
        "explore modern and rapidly developing areas of medicine",
        "develop practical solutions that may later evolve into real clinical or educational tools"
      ],
      howWeWorkTitle: "How We Work",
      howWeWorkSubtitle: "Small collaborative working groups",
      howWeWorkP1: "Each working group focuses on a specific theme or project and allows members to:",
      howWeWorkBullets: [
        "work closely with other motivated students",
        "develop research ideas and publications",
        "create innovative digital or clinical solutions",
        "gain experience in interdisciplinary collaboration"
      ],
      howWeWorkP2: "Students are not limited to predefined roles. Members are encouraged to propose their own ideas and projects, which can later become new working groups within the circle.",
      howWeWorkP3: "This flexible structure allows the community to continuously grow and explore new, modern, and still underexplored areas of medicine and health sciences."
    },
    projects: {
      title: "Current Projects",
      description: "We currently offer several active projects that new members can join. Each project welcomes students interested in research, development, and collaboration.",
      items: [
        {
          title: "Psychological Health & Digital Psychology",
          category: "Mental Health",
          desc: "Explores innovative approaches to psychological well-being and mental health support through digital technologies and AI-assisted tools.",
          bullets: [
            "digital mental health tools",
            "AI-assisted psychological support systems",
            "behavioral science and wellbeing research",
            "new approaches to psychological education"
          ]
        },
        {
          title: "Cardiology & Digital Monitoring",
          category: "Cardiovascular",
          desc: "Focuses on modern approaches to cardiovascular monitoring and analysis, including new digital tools that assist clinicians in evaluating cardiac data.",
          bullets: [
            "cardiac monitoring technologies",
            "data analysis from cardiovascular devices",
            "Holter monitoring and rhythm analysis",
            "digital cardiology solutions"
          ]
        },
        {
          title: "Educational Innovation in Medicine",
          category: "EdTech",
          desc: "Focuses on developing educational tools and resources for medical students, including digital platforms, learning assistants, and innovative study methods.",
          bullets: [
            "AI-assisted learning tools",
            "interactive educational resources",
            "automated note-generation systems",
            "digital platforms for medical knowledge"
          ]
        },
        {
          title: "Propose Your Own Project",
          category: "Student-Driven",
          desc: "One of the core principles of our Scientific Circle is openness to new ideas. Promising ideas can evolve into new working groups.",
          bullets: [
            "medicine & healthcare technology",
            "artificial intelligence in healthcare",
            "digital health & medical education",
            "interdisciplinary research"
          ]
        }
      ]
    },
    tools: {
      title: "Platforms & Tools",
      description: "Our projects rely on a modern ecosystem of tools that enable rapid prototyping, AI development, and deployment of experimental solutions. Members of the circle learn how to combine AI models, development platforms, and automation tools to build real digital healthcare and research projects.",
      usedFor: "Used for:",
      categories: [
        {
          title: "LLMs (Large Language Models)",
          desc: "These models allow us to develop intelligent systems capable of assisting with research, knowledge processing, and experimental medical tools.",
          uses: [
            "knowledge synthesis and research assistance",
            "experimental AI agents",
            "educational assistants for medical students",
            "natural language interfaces for digital health tools"
          ]
        },
        {
          title: "Vibe Coding Tools",
          desc: "These tools allow rapid prototyping of applications and AI-powered systems without requiring extensive traditional programming.",
          uses: [
            "quickly prototype applications",
            "build AI agents and experimental tools",
            "develop web platforms and micro-SaaS solutions",
            "collaborate on code and projects efficiently"
          ]
        },
        {
          title: "Deployment Tools",
          desc: "These platforms allow projects to be tested, deployed, and shared in real environments.",
          uses: [
            "rapid deployment of prototypes",
            "hosting experimental tools",
            "collaborative development environments"
          ]
        },
        {
          title: "AI Workflows & API Tools",
          desc: "These tools enable integration between AI systems, external services, and applications.",
          uses: [
            "connect AI models with applications",
            "build automated workflows",
            "test and integrate APIs",
            "create complex AI-powered systems"
          ]
        }
      ]
    },
    manifesto: {
      title: "Who Can Join",
      p1: "We welcome students who are:",
      bullets: [
        "curious about modern developments in medicine and healthcare",
        "interested in research and innovation",
        "motivated to collaborate on interdisciplinary projects",
        "eager to develop new ideas and practical solutions"
      ],
      quote: "\"No prior research experience is required — curiosity, initiative, and motivation are the most important qualities.\"",
      applyBtn: "Apply to MED IT WUM"
    },
    footer: {
      copyright: "Medical University of Warsaw Scientific Circle. All rights reserved.",
      status: "SYSTEM_STATUS: ONLINE | AGENTS_ACTIVE: TRUE"
    },
    application: {
      title: "MedIT Application Form",
      close: "Close",
      submit: "Submit",
      thankYou: "Thank you for your interest in MedIT. Selected applicants will be contacted with further information about projects, meetings, and working groups.",
      sections: {
        basicInfo: "1. Basic Information",
        motivation: "2. Motivation",
        skills: "3. Skills & Background",
        participation: "4. Project Participation",
        commitment: "5. Commitment",
        leadership: "6. Leadership & Organizational Roles",
        initiative: "7. Personal Initiative",
        additional: "8. Additional Information"
      },
      fields: {
        fullName: "Full Name",
        email: "Email Address",
        phone: "Phone Number (optional)",
        faculty: "Faculty / Program",
        year: "Year of Study",
        whyJoin: "Why would you like to join MedIT?",
        whyJoinPlaceholder: "(Short paragraph)",
        areasOfInterest: "Which areas interest you the most?",
        areasOfInterestSubtitle: "Select one or more",
        areas: {
          ai: "Artificial Intelligence in Medicine",
          digitalHealth: "Digital Health",
          cardiology: "Cardiology / Clinical Research",
          psychology: "Psychological Health / Mental Health Tools",
          education: "Medical Education & Educational Technology",
          research: "Research & Publications",
          other: "Other (please specify)"
        },
        hasExperience: "Do you have any experience with IT, Artificial Intelligence, or programming?",
        experienceDesc: "If yes, please briefly describe your experience.",
        experienceDescPlaceholder: "(Examples: programming languages, AI tools, projects, platforms, research, etc.)",
        hasResearch: "Have you previously participated in any research projects or scientific circles?",
        researchDesc: "If yes, please describe your role and experience.",
        contribution: "Which type of contribution interests you the most?",
        contributions: {
          research: "Research and scientific publications",
          projectDev: "Project development",
          techDev: "Technology / AI development",
          eduTools: "Educational tools for students",
          interdisciplinary: "Interdisciplinary collaboration",
          notSure: "Not sure yet, but interested in learning"
        },
        commitmentDesc: "Our projects require consistent collaboration and active participation. Are you ready to commit to regular participation and handle a significant workload if required by the project?",
        commitments: {
          yes: "Yes",
          no: "No",
          possibly: "Possibly, depending on the project"
        },
        leadershipDesc: "As the circle grows, we will need students willing to help organize and coordinate projects. Would you consider taking a leadership role within the circle (for example Vice-Chairman or project coordinator)?",
        leaderships: {
          yes: "Yes",
          no: "No",
          possibly: "Possibly in the future"
        },
        hasIdea: "Do you have your own idea for a project related to medicine, AI, digital health, or education?",
        ideaDesc: "If yes, please briefly describe your idea.",
        additionalInfo: "Anything else you would like us to know about you?",
        additionalInfoPlaceholder: "(Optional)",
        yes: "Yes",
        no: "No"
      }
    }
  },
  pl: {
    nav: {
      mission: "Misja",
      projects: "Projekty",
      tools: "Narzędzia",
      manifesto: "Manifest",
      joinUs: "Dołącz do nas"
    },
    hero: {
      initSequence: "INIT_SEQUENCE: MEDICAL_AI_AGENT",
      title1: "Gdzie Medycyna Spotyka",
      title2: "Agentową AI.",
      description: "Z radością ogłaszamy start MedIT na Warszawskim Uniwersytecie Medycznym. Koło naukowe zrzeszające studentów z pasją do medycyny, technologii i innowacji. Dołącz do nas, aby współpracować przy badaniach, projektach zdrowia cyfrowego i przyszłości edukacji medycznej.",
      applyNow: "Aplikuj Teraz",
      viewProjects: "Zobacz Projekty"
    },
    projectsPage: {
      title: "Nasze Projekty",
      backToHome: "Wróć do Strony Głównej",
      visitWebsite: "Odwiedź Stronę",
      status: {
        active: "Aktywny",
        inDevelopment: "W Rozwoju"
      },
      items: [
        {
          title: "1. Wellness Coach Micro-SaaS",
          description: "Spersonalizowany asystent dobrego samopoczucia dla studentów pod dużą presją akademicką. Aplikacja integruje agenta AI do generowania adaptacyjnych codziennych planów zdrowotnych, sprawdzania nastroju, śledzenia stresu i opartych na dowodach wskazówek — wszystko dostosowane do harmonogramu i obciążenia pracą studenta medycyny.",
          status: "active",
          link: "https://basicbodymetrics.com/"
        },
        {
          title: "2. Narzędzie do Pomiaru Ciała",
          description: "Studenci wprowadzają dane i otrzymują zautomatyzowane szacunki BMI z edukacyjnymi nakładkami na temat zdrowych zakresów i interpretacji klinicznych.",
          status: "active",
          link: "https://basicbodymetrics.com/"
        },
        {
          title: "3. Agent AI ds. Wytycznych Klinicznych",
          description: "Autonomiczny agent do wyszukiwania wytycznych klinicznych opartych na dowodach — zaprojektowany do wspierania obchodów lekarskich poprzez udostępnianie odpowiednich, aktualnych protokołów w języku naturalnym. W fazie aktywnego rozwoju.",
          status: "inDevelopment",
          link: "https://example.com/clinical-guideline"
        }
      ]
    },
    mission: {
      title: "O Kole Naukowym",
      p1: "Nasze Koło Naukowe to interdyscyplinarna inicjatywa studencka skupiona na badaniu punktu styku medycyny, technologii i innowacji. Naszym celem jest stworzenie środowiska, w którym studenci mogą współpracować nad nowoczesnymi, wpływowymi projektami badawczo-rozwojowymi, które odpowiadają na rzeczywiste wyzwania w opiece zdrowotnej, edukacji i medycynie cyfrowej.",
      p2: "W przeciwieństwie do tradycyjnych grup akademickich, które skupiają się tylko na teoretycznych dyskusjach, nasze koło kładzie nacisk na aktywny rozwój projektów, wspólne badania i praktyczne wdrażanie pomysłów.",
      p3: "Członkowie pracują w małych, wyspecjalizowanych grupach roboczych, co pozwala uczestnikom na wnoszenie znaczącego wkładu, rozwijanie własnych inicjatyw i zdobywanie praktycznego doświadczenia w nowo powstających dziedzinach medycyny i technologii opieki zdrowotnej.",
      goalTitle: "Naszym celem jest stworzenie przestrzeni, w której zmotywowani studenci mogą:",
      goals: [
        "współpracować nad innowacyjnymi projektami",
        "wnosić wkład w badania naukowe i publikacje",
        "odkrywać nowoczesne i szybko rozwijające się dziedziny medycyny",
        "rozwijać praktyczne rozwiązania, które mogą później przekształcić się w rzeczywiste narzędzia kliniczne lub edukacyjne"
      ],
      howWeWorkTitle: "Jak Pracujemy",
      howWeWorkSubtitle: "Małe, współpracujące grupy robocze",
      howWeWorkP1: "Każda grupa robocza skupia się na konkretnym temacie lub projekcie i pozwala członkom na:",
      howWeWorkBullets: [
        "bliską współpracę z innymi zmotywowanymi studentami",
        "rozwijanie pomysłów badawczych i publikacji",
        "tworzenie innowacyjnych rozwiązań cyfrowych lub klinicznych",
        "zdobywanie doświadczenia w interdyscyplinarnej współpracy"
      ],
      howWeWorkP2: "Studenci nie są ograniczeni do z góry określonych ról. Członkowie są zachęcani do proponowania własnych pomysłów i projektów, które mogą później stać się nowymi grupami roboczymi w ramach koła.",
      howWeWorkP3: "Ta elastyczna struktura pozwala społeczności stale rosnąć i odkrywać nowe, nowoczesne i wciąż mało zbadane obszary medycyny i nauk o zdrowiu."
    },
    projects: {
      title: "Obecne Projekty",
      description: "Obecnie oferujemy kilka aktywnych projektów, do których mogą dołączyć nowi członkowie. Każdy projekt zaprasza studentów zainteresowanych badaniami, rozwojem i współpracą.",
      items: [
        {
          title: "Zdrowie Psychiczne i Psychologia Cyfrowa",
          category: "Zdrowie Psychiczne",
          desc: "Bada innowacyjne podejścia do dobrostanu psychicznego i wsparcia zdrowia psychicznego poprzez technologie cyfrowe i narzędzia wspomagane przez AI.",
          bullets: [
            "cyfrowe narzędzia zdrowia psychicznego",
            "systemy wsparcia psychologicznego wspomagane przez AI",
            "badania nad naukami behawioralnymi i dobrostanem",
            "nowe podejścia do edukacji psychologicznej"
          ]
        },
        {
          title: "Kardiologia i Monitorowanie Cyfrowe",
          category: "Układ Sercowo-Naczyniowy",
          desc: "Skupia się na nowoczesnych podejściach do monitorowania i analizy układu sercowo-naczyniowego, w tym nowych narzędziach cyfrowych pomagających klinicystom w ocenie danych kardiologicznych.",
          bullets: [
            "technologie monitorowania pracy serca",
            "analiza danych z urządzeń sercowo-naczyniowych",
            "monitorowanie Holtera i analiza rytmu",
            "cyfrowe rozwiązania kardiologiczne"
          ]
        },
        {
          title: "Innowacje Edukacyjne w Medycynie",
          category: "EdTech",
          desc: "Skupia się na rozwijaniu narzędzi edukacyjnych i zasobów dla studentów medycyny, w tym platform cyfrowych, asystentów nauki i innowacyjnych metod nauczania.",
          bullets: [
            "narzędzia edukacyjne wspomagane przez AI",
            "interaktywne zasoby edukacyjne",
            "zautomatyzowane systemy generowania notatek",
            "platformy cyfrowe dla wiedzy medycznej"
          ]
        },
        {
          title: "Zaproponuj Własny Projekt",
          category: "Inicjatywa Studencka",
          desc: "Jedną z głównych zasad naszego Koła Naukowego jest otwartość na nowe pomysły. Obiecujące pomysły mogą przekształcić się w nowe grupy robocze.",
          bullets: [
            "medycyna i technologia opieki zdrowotnej",
            "sztuczna inteligencja w opiece zdrowotnej",
            "zdrowie cyfrowe i edukacja medyczna",
            "badania interdyscyplinarne"
          ]
        }
      ]
    },
    tools: {
      title: "Platformy i Narzędzia",
      description: "Nasze projekty opierają się na nowoczesnym ekosystemie narzędzi, które umożliwiają szybkie prototypowanie, rozwój AI i wdrażanie eksperymentalnych rozwiązań. Członkowie koła uczą się, jak łączyć modele AI, platformy programistyczne i narzędzia automatyzacji, aby budować rzeczywiste projekty z zakresu cyfrowej opieki zdrowotnej i badań.",
      usedFor: "Używane do:",
      categories: [
        {
          title: "LLM (Duże Modele Językowe)",
          desc: "Te modele pozwalają nam tworzyć inteligentne systemy zdolne do pomocy w badaniach, przetwarzaniu wiedzy i eksperymentalnych narzędziach medycznych.",
          uses: [
            "synteza wiedzy i pomoc w badaniach",
            "eksperymentalni agenci AI",
            "asystenci edukacyjni dla studentów medycyny",
            "interfejsy języka naturalnego dla narzędzi zdrowia cyfrowego"
          ]
        },
        {
          title: "Narzędzia Vibe Coding",
          desc: "Narzędzia te umożliwiają szybkie prototypowanie aplikacji i systemów opartych na AI bez konieczności obszernego tradycyjnego programowania.",
          uses: [
            "szybkie prototypowanie aplikacji",
            "budowanie agentów AI i narzędzi eksperymentalnych",
            "rozwój platform internetowych i rozwiązań micro-SaaS",
            "efektywna współpraca nad kodem i projektami"
          ]
        },
        {
          title: "Narzędzia Wdrożeniowe",
          desc: "Te platformy pozwalają na testowanie, wdrażanie i udostępnianie projektów w rzeczywistych środowiskach.",
          uses: [
            "szybkie wdrażanie prototypów",
            "hosting narzędzi eksperymentalnych",
            "środowiska wspólnego programowania"
          ]
        },
        {
          title: "Przepływy Pracy AI i Narzędzia API",
          desc: "Narzędzia te umożliwiają integrację między systemami AI, usługami zewnętrznymi i aplikacjami.",
          uses: [
            "łączenie modeli AI z aplikacjami",
            "budowanie zautomatyzowanych przepływów pracy",
            "testowanie i integracja API",
            "tworzenie złożonych systemów opartych na AI"
          ]
        }
      ]
    },
    manifesto: {
      title: "Kto Może Dołączyć",
      p1: "Zapraszamy studentów, którzy są:",
      bullets: [
        "ciekawi nowoczesnych osiągnięć w medycynie i opiece zdrowotnej",
        "zainteresowani badaniami i innowacjami",
        "zmotywowani do współpracy przy projektach interdyscyplinarnych",
        "chętni do rozwijania nowych pomysłów i praktycznych rozwiązań"
      ],
      quote: "\"Wcześniejsze doświadczenie badawcze nie jest wymagane — ciekawość, inicjatywa i motywacja to najważniejsze cechy.\"",
      applyBtn: "Aplikuj do MED IT WUM"
    },
    footer: {
      copyright: "Koło Naukowe Warszawskiego Uniwersytetu Medycznego. Wszelkie prawa zastrzeżone.",
      status: "SYSTEM_STATUS: ONLINE | AGENTS_ACTIVE: TRUE"
    },
    application: {
      title: "Formularz Aplikacyjny MedIT",
      close: "Zamknij",
      submit: "Wyślij",
      thankYou: "Dziękujemy za zainteresowanie MedIT. Z wybranymi kandydatami skontaktujemy się, aby przekazać więcej informacji o projektach, spotkaniach i grupach roboczych.",
      sections: {
        basicInfo: "1. Podstawowe Informacje",
        motivation: "2. Motywacja",
        skills: "3. Umiejętności i Doświadczenie",
        participation: "4. Udział w Projektach",
        commitment: "5. Zaangażowanie",
        leadership: "6. Role Liderskie i Organizacyjne",
        initiative: "7. Własna Inicjatywa",
        additional: "8. Dodatkowe Informacje"
      },
      fields: {
        fullName: "Imię i Nazwisko",
        email: "Adres Email",
        phone: "Numer Telefonu (opcjonalnie)",
        faculty: "Wydział / Kierunek",
        year: "Rok Studiów",
        whyJoin: "Dlaczego chciał(a)byś dołączyć do MedIT?",
        whyJoinPlaceholder: "(Krótki akapit)",
        areasOfInterest: "Które obszary interesują Cię najbardziej?",
        areasOfInterestSubtitle: "Wybierz jeden lub więcej",
        areas: {
          ai: "Sztuczna Inteligencja w Medycynie",
          digitalHealth: "Zdrowie Cyfrowe",
          cardiology: "Kardiologia / Badania Kliniczne",
          psychology: "Zdrowie Psychiczne / Narzędzia dla Zdrowia Psychicznego",
          education: "Edukacja Medyczna i Technologie Edukacyjne",
          research: "Badania i Publikacje",
          other: "Inne (proszę określić)"
        },
        hasExperience: "Czy masz doświadczenie w IT, Sztucznej Inteligencji lub programowaniu?",
        experienceDesc: "Jeśli tak, proszę krótko opisz swoje doświadczenie.",
        experienceDescPlaceholder: "(Przykłady: języki programowania, narzędzia AI, projekty, platformy, badania, itp.)",
        hasResearch: "Czy wcześniej brałeś/aś udział w projektach badawczych lub kołach naukowych?",
        researchDesc: "Jeśli tak, proszę opisz swoją rolę i doświadczenie.",
        contribution: "Jaki rodzaj wkładu interesuje Cię najbardziej?",
        contributions: {
          research: "Badania i publikacje naukowe",
          projectDev: "Rozwój projektów",
          techDev: "Rozwój technologii / AI",
          eduTools: "Narzędzia edukacyjne dla studentów",
          interdisciplinary: "Współpraca interdyscyplinarna",
          notSure: "Jeszcze nie wiem, ale chcę się uczyć"
        },
        commitmentDesc: "Nasze projekty wymagają stałej współpracy i aktywnego udziału. Czy jesteś gotowy/a zaangażować się w regularny udział i podjąć znaczny nakład pracy, jeśli wymaga tego projekt?",
        commitments: {
          yes: "Tak",
          no: "Nie",
          possibly: "Możliwe, w zależności od projektu"
        },
        leadershipDesc: "W miarę rozwoju koła będziemy potrzebować studentów chętnych do pomocy w organizacji i koordynacji projektów. Czy rozważył(a)byś objęcie roli liderskiej w kole (np. Wiceprzewodniczący lub koordynator projektu)?",
        leaderships: {
          yes: "Tak",
          no: "Nie",
          possibly: "Możliwe w przyszłości"
        },
        hasIdea: "Czy masz własny pomysł na projekt związany z medycyną, AI, zdrowiem cyfrowym lub edukacją?",
        ideaDesc: "Jeśli tak, proszę krótko opisz swój pomysł.",
        additionalInfo: "Czy jest coś jeszcze, co chciał(a)byś, abyśmy o Tobie wiedzieli?",
        additionalInfoPlaceholder: "(Opcjonalnie)",
        yes: "Tak",
        no: "Nie"
      }
    }
  }
};
