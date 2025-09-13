import { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Phone, 
  Mail, 
  Linkedin, 
  MapPin,
  Brain,
  GitMerge,
  LineChart,
  FileText,
  Calendar,
  Briefcase,
  HeartHandshake,
  PenTool,
  Users,
  Trophy,
  Star,
  Award,
  Mic,
  Clipboard,
  Globe,
  Flag,
  Map,
  MapPinned
} from 'lucide-react';
import '../styles/cvTokens.css';
import profilePhoto from '../assets/matheus-profile.jpg';

// Complete data from JSON file
const cvData = {
  personal: {
    name: "Matheus Machado Rech",
    subtitle: "M.D.",
    avatar: profilePhoto,
    contact: [
      { text: "+55 54 9 96921904", icon: Phone },
      { text: "mmrech.md@gmail.com", icon: Mail },
      { text: "/in/mmrech/", icon: Linkedin },
      { text: "Caxias do Sul, RS, Brazil", icon: MapPin }
    ],
    languages: [
      { name: "English", level: "Proficient", flag: "flag-us" },
      { name: "Spanish", level: "Proficient", flag: "flag-es" },
      { name: "Portuguese", level: "Native", flag: "flag-br" }
    ],
    professionalIds: [
      { name: "ORCID", badge: "iD", value: "0000-0002-2961-9443", color: "green" },
      { name: "CRM-RS", badge: "RS", value: "52672", color: "darkgray" }
    ]
  },
  academicBackground: {
    education: {
      degree: "Doctor of Medicine (M.D.)",
      institution: "University of Caxias do Sul, Brazil",
      years: "2018 – 2024"
    },
    research: {
      position: "Scientific Initiation Scholarship Program",
      sponsor: "National Council for Scientific and Technological Development",
      institution: "University of Caxias do Sul, RS - Brazil",
      mentor: "Leandro Corso, PhD (Department of Bioengineering and Artificial Intelligence Applied to Healthcare)",
      period: "April 2020 – March 2023"
    }
  },
  researchAchievements: {
    subtitle: "A federally funded national research fellowship focused on healthcare innovation and clinical outcomes prediction.",
    achievements: [
      { icon: Brain, title: "AI/ML Models", description: "Engineered and validated AI/ML models to predict patient outcomes in complex clinical scenarios." },
      { icon: GitMerge, title: "Data Pipelines", description: "Constructed robust Python/Matlab data pipelines to simulate uncertainty in healthcare systems." },
      { icon: LineChart, title: "Novel Approaches", description: "Investigated novel machine learning approaches for predicting patient-specific variability." },
      { icon: FileText, title: "Technical Reports", description: "Authored technical reports and presented findings to faculty and the national funding agency (CNPq)." }
    ]
  },
  teaching: [
    { 
      title: "Neurology / Neuropsychiatry", 
      year: 2022, 
      hours: 60, 
      supervisor: "Marcelo Mattana, MD", 
      description: "Delivered lectures and assistance to junior medical students under faculty supervision.",
      status: "Funded",
      examType: "Theoretical & Hands-on"
    },
    { 
      title: "Surgical Technique & Anesthesia", 
      year: 2020, 
      hours: 60, 
      supervisor: "Marcos Dalponte, MD", 
      description: "Assisted with skills-focused teaching and supplemental lectures for health-sciences students.",
      status: "Voluntary",
      examType: "Theoretical"
    },
    { 
      title: "Human Anatomy (Morphology)", 
      year: 2020, 
      hours: 60, 
      supervisor: "Fabio Pasqualoto, MD, PhD", 
      description: "Delivered lectures and assistance to junior medical and other health-sciences students.",
      status: "Funded",
      examType: "Theoretical"
    },
    { 
      title: "Biophysiology", 
      year: 2020, 
      hours: 30, 
      supervisor: "Rafael Colombo, PhD", 
      description: "Delivered lectures and assistance to health-sciences students.",
      status: "Funded",
      examType: "Theoretical"
    },
    { 
      title: "Neuroanatomy", 
      year: "2019-2020", 
      hours: 60, 
      supervisor: "Asdrubal Falavigna, MD, PhD", 
      description: "Provided assistance to junior medical and other health-sciences students.",
      status: "Funded",
      examType: "Theoretical & Hands-on"
    },
    { 
      title: "Neurophysiology", 
      year: 2019, 
      hours: 30, 
      supervisor: "Asdrubal Falavigna, MD, PhD", 
      description: "Delivered lectures and assistance to junior medical students.",
      status: "Funded",
      examType: "Theoretical"
    }
  ],
  continuingEd: [
    {
      year: "2024",
      style: "dark",
      title: "Principles and Practice of Clinical Research (PPCR)",
      institution: "Harvard T.H. Chan School of Public Health • Boston, MA",
      description: "9-month postgraduate program providing expertise in biostatistics, epidemiology, and clinical trial design."
    },
    {
      year: "2019",
      style: "light",
      title: "Continuing Education Program in Research",
      institution: "AO Spine Latin America",
      description: "Intensive training in evidence-based practice, literature search, database management, and manuscript writing."
    }
  ],
  leadership: {
    roles: [
      { scope: "GLOBAL", color: "blue", title: "Community Builder, Campus Director, Co-lead Impact Summit", organization: "Hult Prize Foundation • 2020–2023" },
      { scope: "NATIONAL", color: "green", title: "Director of Medical Education Affairs", organization: "Brazilian Association of Medical Students • 2022-2023" },
      { scope: "REGIONAL", color: "yellow", title: "President & Founding Member", organization: "Assoc. of Medical Students of Rio Grande do Sul • 2021–2022" },
      { scope: "LOCAL", color: "purple", title: "President / Vice President / Scientific Director", organization: "Medical Student Union, Univ. of Caxias do Sul • 2019-2022" }
    ],
    activities: [
      { icon: Briefcase, title: "Course Organization", description: "Mayo Clinic — Rhoton-de-Oliveira Skull Base Lab • 2023" },
      { icon: HeartHandshake, title: "Volunteer Work", description: "Vine Trust \"Amazon Hope\" — Peru Medical Program • 2023" },
      { icon: PenTool, title: "Editorial Activities", description: "Regional Editor — J. Brazilian Medical Association • 2020-Present" },
      { icon: Users, title: "Committee Service", description: "3 Positions — Medical School, History Assoc., ABEM" }
    ]
  },
  honors: [
    { title: "First Place, Secondary Research: Gynecology", organization: "Brazilian Congress of Gynecology and Obstetrics", location: "Rio de Janeiro, Brazil", year: 2025, color: "blue", type: "first" },
    { title: "Honorable Mention, Machine Learning Algorithm", organization: "UCS Young Researchers Meeting", location: "Caxias do Sul, Brazil", year: 2021, color: "gray", type: "mention" },
    { title: "Special Prize (Honorable Mention), BRICS International School", organization: "Contest for BRICS Young Leaders", location: "Moscow, Russia", year: 2020, color: "blue", type: "mention" }
  ],
  publications: [
    { 
      title: "Machine learning models to forecast outcomes of pituitary surgery: systematic review",
      journal: "Brain Sciences",
      year: 2023,
      authors: "Rech MM, de Macedo Filho L, White AJ, et al. Machine learning models to forecast outcomes of pituitary surgery: systematic review. Brain Sciences. 2023;13(3):495.",
      categories: ["Machine Learning", "Neurosurgery"]
    },
    { 
      title: "Publication trends of intrathecal baclofen therapy: bibliometric analysis",
      journal: "World Neurosurgery",
      year: 2024,
      authors: "Rech MM, Ramos MB, Piva FE, et al. Publication trends of intrathecal baclofen therapy: bibliometric analysis. World Neurosurgery. 2024;181:e94-e106.",
      categories: ["Neurosurgery"]
    },
    { 
      title: "Development and validation of a machine learning model to predict mortality in cirrhosis with esophageal variceal bleeding",
      journal: "World Journal of Hepatology",
      year: "Accepted 2025",
      authors: "Rech MM, Corso LL, Dal Bô EF, et al. Development and validation of a machine learning model to predict mortality in cirrhosis with esophageal variceal bleeding. World Journal of Hepatology. Accepted 2025.",
      categories: ["Machine Learning"]
    },
    { 
      title: "Author Impact Factor as a metric in neurosurgery",
      journal: "World Neurosurgery",
      year: 2022,
      authors: "Ramos MB, Rech MM, Dagostini CM, Britz JPE, Teixeira MJ, Figueiredo EG. Author Impact Factor as a metric in neurosurgery. 2022;165:e74-e82.",
      categories: ["Neurosurgery"]
    },
    { 
      title: "Predicting major adverse cardiovascular events after liver transplantation using supervised machine learning",
      journal: "World Journal of Hepatology",
      year: 2024,
      authors: "Soldera J, Corso LL, Rech MM, et. al. Predicting major adverse cardiovascular events after liver transplantation using supervised machine learning. World Journal of Hepatology. 2024;16(2):193-210.",
      categories: ["Machine Learning"]
    },
    { 
      title: "Emergency neurological life support in literature: bibliometric study",
      journal: "Arquivos de Neuro-Psiquiatria",
      year: 2024,
      authors: "Ramos MB, Rech MM, Telles JPM, Moraes WM, Teixeira MJ, Figueiredo EG. Emergency neurological life support in literature: bibliometric study. Arquivos de Neuro-Psiquiatria. 2024;82(01):001-010.",
      categories: ["Neurosurgery"]
    }
  ],
  presentations: [
    {
      title: "Interpretable Machine Learning Algorithms Applied to Outcome Prediction in Spine Surgery",
      organization: "XXXI Young Researchers Meeting",
      location: "Caxias do Sul, Brazil",
      year: "2023",
      type: "oral",
      typeDisplay: "Oral Presentation",
      categories: ["Machine Learning", "Neurosurgery"]
    },
    {
      title: "Publication Trends of Research on Intrathecal Baclofen Therapy",
      organization: "XXXIV Brazilian Congress of Neurosurgery",
      location: "São Paulo, Brazil",
      year: "2023",
      type: "poster",
      typeDisplay: "Poster",
      categories: ["Neurosurgery"]
    },
    {
      title: "Prospective Validation of a Neural Network Model for the Prediction of 1-Year Mortality in Cirrhotic Patients",
      organization: "Digestive Disease Week (AASLD/AGA)",
      location: "Chicago, IL",
      year: "2023",
      type: "oral",
      typeDisplay: "Oral Presentation",
      categories: ["Machine Learning"]
    },
    {
      title: "Predicting Post-Liver Transplantation Major Adverse Cardiovascular Events Using a Machine Learning Algorithm",
      organization: "Digestive Disease Week (AASLD/AGA)",
      location: "Chicago, IL",
      year: "2023",
      type: "oral",
      typeDisplay: "Oral Presentation",
      categories: ["Machine Learning"]
    },
    {
      title: "Knowledge, Attitudes and Behaviors Regarding the Use of Clinical Practice Guidelines Among Spine Surgeons in Latin America",
      organization: "XXXIII Brazilian Congress of Neurosurgery",
      location: "João Pessoa, Brazil",
      year: "2022",
      type: "oral",
      typeDisplay: "Oral Presentation",
      categories: ["Neurosurgery", "Medical Education"]
    },
    {
      title: "Use of a Machine Learning Algorithm to Predict Rebleeding and Mortality for Esophageal Variceal Bleeding in Cirrhotic Patients",
      organization: "XXIX Young Researchers Meeting",
      location: "Caxias do Sul, Brazil",
      year: "2021",
      type: "oral",
      typeDisplay: "Oral Presentation",
      categories: ["Machine Learning"]
    },
    {
      title: "Aerospace Medicine: History and Contemporary Relevance",
      organization: "VII Gaucho Meeting of History of Medicine",
      location: "Online",
      year: "2020",
      type: "oral",
      typeDisplay: "Oral Presentation",
      categories: ["Medical Education"]
    },
    {
      title: "Innovation in the Academic Path: Medical Students' Scientific Initiation in Artificial Intelligence Projects",
      organization: "58th Brazilian Congress of Medical Education",
      location: "Online",
      year: "2020",
      type: "poster",
      typeDisplay: "Poster",
      categories: ["Medical Education", "Innovation"]
    },
    {
      title: "Mathematical Model to Predict Mortality Rate Variations in Southeast Brazil Due to COVID-19",
      organization: "XXVIII Young Researchers Meeting",
      location: "Caxias do Sul, Brazil",
      year: "2020",
      type: "oral",
      typeDisplay: "Oral Presentation",
      categories: ["Machine Learning"]
    }
  ]
};

export default function CVPresentation() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const totalSlides = 9;

  const nextSlide = () => {
    if (currentSlide < totalSlides) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 1) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSlide]);

  const renderSlide = () => {
    switch (currentSlide) {
      case 1:
        return <Slide1 data={cvData} />;
      case 2:
        return <Slide2 data={cvData} />;
      case 3:
        return <Slide3 data={cvData} />;
      case 4:
        return <Slide4 data={cvData} />;
      case 5:
        return <Slide5 data={cvData} />;
      case 6:
        return <Slide6 data={cvData} />;
      case 7:
        return <Slide7 data={cvData} />;
      case 8:
        return <Slide8 data={cvData} />;
      case 9:
        return <Slide9 data={cvData} />;
      default:
        return <Slide1 data={cvData} />;
    }
  };

  return (
    <div className="cv-viewport">
      <div className="cv-frame">
        <div className={currentSlide === 1 ? "cv-stage-1" : "cv-stage-n"}>
          {renderSlide()}
        </div>
      </div>
      
      {/* Navigation */}
      <div className="cv-nav">
        <button onClick={prevSlide} disabled={currentSlide === 1} data-testid="button-prev-slide">
          <ChevronLeft size={18} />
        </button>
        <div className="count">{currentSlide} / {totalSlides}</div>
        <button onClick={nextSlide} disabled={currentSlide === totalSlides} data-testid="button-next-slide">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

// Slide 1: Introduction - Personal Information
function Slide1({ data }: { data: typeof cvData }) {
  return (
    <section className="slide" style={{ padding: '50px' }}>
      <div style={{ display: 'flex', gap: 'var(--cv-gap-lg)' }}>
        <div style={{ 
          width: '240px', 
          height: '240px', 
          borderRadius: '50%',
          background: `url(${data.personal.avatar}) center/cover no-repeat`,
          boxShadow: '0 10px 34px rgba(0,0,0,.22)',
          border: '6px solid rgba(0,0,0,.08)',
          flex: '0 0 240px'
        }} />
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div>
            <h1 style={{ 
              font: '800 var(--cv-h0)/1.08 var(--cv-font-ui)', 
              color: 'var(--cv-ink-900)', 
              letterSpacing: '-0.2px' 
            }}>
              {data.personal.name}
            </h1>
            <div style={{ 
              font: '300 var(--cv-h2)/1.2 var(--cv-font-ui)', 
              color: '#666', 
              marginTop: '8px' 
            }}>
              {data.personal.subtitle}
            </div>
          </div>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr 1fr', 
            gap: 'var(--cv-gap-xl)', 
            marginTop: '40px' 
          }}>
            {/* Contact Information */}
            <div>
              <h3 style={{ font: '600 var(--cv-h3)/1.2 var(--cv-font-ui)', color: '#333', marginBottom: '12px' }}>
                Contact Information
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {data.personal.contact.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#555', font: '400 var(--cv-base)/1.45 var(--cv-font-ui)' }}>
                      <Icon size={18} />
                      <span>{item.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Languages */}
            <div>
              <h3 style={{ font: '600 var(--cv-h3)/1.2 var(--cv-font-ui)', color: '#333', marginBottom: '12px' }}>
                Languages
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {data.personal.languages.map((lang, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className={`cv-flag cv-${lang.flag}`} />
                    <div>
                      <div style={{ fontWeight: 700, color: '#333', fontFamily: 'var(--cv-font-ui)' }}>{lang.name}</div>
                      <div style={{ fontSize: 'var(--cv-tiny)', color: '#666' }}>{lang.level}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Professional IDs */}
            <div>
              <h3 style={{ font: '600 var(--cv-h3)/1.2 var(--cv-font-ui)', color: '#333', marginBottom: '12px' }}>
                Professional ID
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {data.personal.professionalIds.map((id, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className={id.name === 'ORCID' ? 'orcid-mark' : 'crm-badge'}>{id.badge}</span>
                    <div>
                      <div style={{ fontWeight: 700, color: '#333' }}>{id.name}</div>
                      <div style={{ 
                        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace', 
                        fontSize: 'var(--cv-tiny)', 
                        color: '#666' 
                      }}>
                        {id.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Slide 2: Academic Background
function Slide2({ data }: { data: typeof cvData }) {
  return (
    <section className="slide" style={{ padding: '60px' }}>
      <h1 className="cv-section-title">Academic Background</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div className="cv-card">
          <h3 style={{ font: '600 var(--cv-h3)/1.2 var(--cv-font-ui)', color: '#333', marginBottom: '10px' }}>
            Education
          </h3>
          <div style={{ fontWeight: 800, fontFamily: 'var(--cv-font-ui)' }}>{data.academicBackground.education.degree}</div>
          <div style={{ color: '#666', font: '400 14px/1.4 var(--cv-font-ui)' }}>
            {data.academicBackground.education.institution} • <strong>{data.academicBackground.education.years}</strong>
          </div>
        </div>
        
        <div className="cv-card" style={{ background: 'linear-gradient(180deg, #50555b, #474d54 70%)', color: '#fff' }}>
          <h3 style={{ font: '600 var(--cv-h3)/1.2 var(--cv-font-ui)', marginBottom: '10px' }}>
            Research Experience
          </h3>
          <div style={{ fontWeight: 800, fontFamily: 'var(--cv-font-ui)' }}>{data.academicBackground.research.position}</div>
          <div style={{ font: '400 13px/1.4 var(--cv-font-ui)', opacity: 0.95, marginTop: '8px' }}>
            <div><strong>Sponsor:</strong> {data.academicBackground.research.sponsor}</div>
            <div><strong>Institution:</strong> {data.academicBackground.research.institution}</div>
            <div><strong>Mentor:</strong> {data.academicBackground.research.mentor}</div>
            <div style={{ marginTop: '4px' }}><strong>Period:</strong> {data.academicBackground.research.period}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Slide 3: Research Achievements
function Slide3({ data }: { data: typeof cvData }) {
  return (
    <section className="slide" style={{ padding: '60px' }}>
      <h1 className="cv-section-title">Research Achievements</h1>
      
      <div className="cv-focus" style={{ marginTop: '24px' }}>
        <div style={{ textAlign: 'center', color: '#ced4da', font: '400 16px/1.5 var(--cv-font-ui)', marginBottom: '32px' }}>
          {data.researchAchievements.subtitle}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
          {data.researchAchievements.achievements.map((achievement, idx) => {
            const Icon = achievement.icon;
            return (
              <div key={idx} style={{ 
                background: 'rgba(255,255,255,.08)', 
                borderRadius: 'var(--cv-r-lg)', 
                padding: '20px',
                display: 'flex',
                gap: '16px',
                alignItems: 'flex-start'
              }}>
                <div style={{ flex: '0 0 48px', display: 'flex', justifyContent: 'center' }}>
                  <Icon size={32} color="#fff" />
                </div>
                <div>
                  <h4 style={{ color: '#fff', font: '700 18px/1.2 var(--cv-font-ui)', marginBottom: '8px' }}>
                    {achievement.title}
                  </h4>
                  <p style={{ color: '#e3e6ea', font: '400 14px/1.4 var(--cv-font-ui)' }}>
                    {achievement.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Slide 4: Teaching Experience
function Slide4({ data }: { data: typeof cvData }) {
  return (
    <section className="slide" style={{ padding: '60px' }}>
      <h1 className="cv-section-title">Teaching Experience</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {data.teaching.map((item, idx) => (
          <div key={idx} className="cv-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ fontWeight: 800, fontFamily: 'var(--cv-font-ui)' }}>{item.title}</div>
              <span style={{ 
                background: item.status === 'Funded' ? '#34a853' : '#6c757d',
                color: '#fff',
                padding: '2px 8px',
                borderRadius: '4px',
                fontSize: '11px',
                fontWeight: 600
              }}>{item.status}</span>
            </div>
            <div style={{ color: 'var(--cv-ink-500)', marginTop: '4px' }}>
              {typeof item.year === 'string' ? item.year : `${item.year}`} • {item.hours} hours • {item.examType}
            </div>
            <div style={{ font: '400 13px/1.4 var(--cv-font-ui)', color: '#666', marginTop: '4px' }}>
              Supervisor: {item.supervisor}
            </div>
            <div style={{ font: '400 12px/1.35 var(--cv-font-ui)', color: '#555', marginTop: '6px' }}>
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Slide 5: Continuing Education
function Slide5({ data }: { data: typeof cvData }) {
  return (
    <section className="slide" style={{ padding: '60px' }}>
      <h1 className="cv-section-title">Continuing Education</h1>
      
      {data.continuingEd.map((item, idx) => (
        <div key={idx} style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start',
          padding: '28px',
          borderRadius: 'var(--cv-r-lg)',
          marginBottom: '16px',
          ...(item.style === 'dark' ? {
            background: 'linear-gradient(180deg, #50555b, #474d54 70%)',
            color: '#fff',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.06)'
          } : {
            background: 'linear-gradient(180deg, var(--cv-surface-muted), var(--cv-surface) 90%)',
            border: '1px solid var(--cv-ink-300)',
            borderLeft: '4px solid var(--cv-ink-700)'
          })
        }}>
          <div style={{ minWidth: '100px', font: '700 16px/1.1 var(--cv-font-ui)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={16} /> {item.year}
          </div>
          <div>
            <h3 style={{ font: '700 20px/1.2 var(--cv-font-ui)' }}>{item.title}</h3>
            <h4 style={{ font: '600 14px/1.3 var(--cv-font-ui)', opacity: 0.9, margin: '4px 0 8px' }}>
              {item.institution}
            </h4>
            <p style={{ font: '400 13px/1.35 var(--cv-font-ui)', opacity: 0.92 }}>
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}

// Slide 6: Leadership, Service & Innovation
function Slide6({ data }: { data: typeof cvData }) {
  const getScopeIcon = (scope: string) => {
    switch(scope) {
      case 'GLOBAL': return <Globe size={14} />;
      case 'NATIONAL': return <Flag size={14} />;
      case 'REGIONAL': return <Map size={14} />;
      case 'LOCAL': return <MapPinned size={14} />;
      default: return null;
    }
  };

  const getScopeColor = (color: string) => {
    switch(color) {
      case 'blue': return '#4285f4';
      case 'green': return '#34a853';
      case 'yellow': return '#fbbc04';
      case 'purple': return '#9b51e0';
      default: return '#6c757d';
    }
  };

  return (
    <section className="slide" style={{ padding: '60px' }}>
      <h1 className="cv-section-title">Leadership, Service & Innovation</h1>
      
      <div style={{
        background: 'linear-gradient(180deg, #51565d, #495057 65%)',
        color: '#fff',
        borderRadius: 'var(--cv-r-lg)',
        padding: '28px',
        marginBottom: '18px',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.06)'
      }}>
        <h3 style={{ font: '700 20px/1.2 var(--cv-font-ui)', paddingBottom: '10px', borderBottom: '1px solid #6c757d', marginBottom: '10px' }}>
          Leadership Roles
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {data.leadership.roles.map((item, idx) => (
            <div key={idx} style={{ 
              background: 'rgba(255,255,255,.12)', 
              borderRadius: 'var(--cv-r-sm)', 
              padding: '14px',
              borderLeft: `4px solid ${getScopeColor(item.color)}`
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                {getScopeIcon(item.scope)}
                <span style={{ 
                  fontSize: '11px', 
                  fontWeight: 700, 
                  color: getScopeColor(item.color),
                  letterSpacing: '0.5px'
                }}>{item.scope}</span>
              </div>
              <div style={{ font: '700 14px/1.25 var(--cv-font-ui)' }}>{item.title}</div>
              <div style={{ font: '400 12px/1.3 var(--cv-font-ui)', opacity: 0.88 }}>{item.organization}</div>
            </div>
          ))}
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '6px' }}>
        {data.leadership.activities.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} style={{
              background: 'linear-gradient(180deg, var(--cv-surface-muted), var(--cv-surface) 90%)',
              border: '1px solid var(--cv-ink-300)',
              borderRadius: 'var(--cv-r-lg)',
              padding: '16px'
            }}>
              <h4 style={{ font: '700 16px/1.2 var(--cv-font-ui)', color: '#333', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Icon size={16} /> {item.title}
              </h4>
              <div style={{ font: '400 13px/1.3 var(--cv-font-ui)', color: '#666' }}>{item.description}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// Slide 7: Honors & Awards
function Slide7({ data }: { data: typeof cvData }) {
  const getAwardIcon = (type: string) => {
    switch(type) {
      case 'first': return <Trophy size={24} color="rgba(255,255,255,0.9)" />;
      case 'mention': return <Star size={24} color="rgba(255,255,255,0.9)" />;
      default: return <Award size={24} color="rgba(255,255,255,0.9)" />;
    }
  };

  return (
    <section className="slide" style={{ padding: '60px' }}>
      <h1 className="cv-section-title">Honors & Awards</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {data.honors.map((honor, idx) => (
          <div key={idx} className={`cv-honor ${honor.color === 'gray' ? 'dark' : ''}`}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '50%', 
                background: 'rgba(255,255,255,.25)', 
                display: 'grid', 
                placeItems: 'center',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.2)'
              }}>
                {getAwardIcon(honor.type)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800 }}>{honor.title}</div>
                <div style={{ opacity: 0.8, fontSize: '14px' }}>{honor.organization}</div>
                <div style={{ opacity: 0.7, fontSize: '13px' }}>{honor.location}</div>
              </div>
            </div>
            <div className="cv-year-pill">{honor.year}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Slide 8: Selected Peer-Reviewed Articles
function Slide8({ data }: { data: typeof cvData }) {
  return (
    <section className="slide" style={{ padding: '60px' }}>
      <h1 className="cv-section-title">Selected Peer-Reviewed Articles</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {data.publications.map((pub, idx) => (
          <div key={idx} style={{
            background: 'linear-gradient(180deg, var(--cv-surface-muted), var(--cv-surface) 85%)',
            border: '1px solid var(--cv-ink-300)',
            borderLeft: '4px solid var(--cv-ink-700)',
            borderRadius: '8px',
            padding: '16px'
          }}>
            <h4 style={{ font: '800 13px/1.35 var(--cv-font-ui)', color: '#333' }}>{pub.title}</h4>
            <div style={{ font: '400 11px/1.3 var(--cv-font-ui)', color: '#666', marginTop: '6px' }}>
              {pub.journal} • <span style={{ font: '700 12px/1.2 var(--cv-font-ui)', color: '#495057' }}>{pub.year}</span>
            </div>
            <div style={{ font: '400 10.5px/1.3 var(--cv-font-ui)', color: '#888', marginTop: '4px' }}>
              {pub.authors}
            </div>
            <div style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
              {pub.categories.map((cat, catIdx) => (
                <span key={catIdx} style={{
                  background: '#e9ecef',
                  color: '#495057',
                  padding: '2px 6px',
                  borderRadius: '3px',
                  fontSize: '10px',
                  fontWeight: 600
                }}>{cat}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Slide 9: Selected Abstracts and Presentations
function Slide9({ data }: { data: typeof cvData }) {
  return (
    <section className="slide" style={{ padding: '60px' }}>
      <h1 className="cv-section-title">Selected Abstracts and Presentations</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '480px', overflowY: 'auto' }}>
        {data.presentations.map((pres, idx) => (
          <div key={idx} style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'flex-start',
            padding: '14px',
            background: 'linear-gradient(180deg, var(--cv-surface-muted), var(--cv-surface) 90%)',
            border: '1px solid var(--cv-ink-300)',
            borderRadius: 'var(--cv-r-sm)'
          }}>
            <div style={{ 
              minWidth: '60px', 
              font: '700 14px/1.2 var(--cv-font-ui)', 
              color: '#495057' 
            }}>
              {pres.year}
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ font: '700 14px/1.3 var(--cv-font-ui)', color: '#333', marginBottom: '4px' }}>
                {pres.title}
              </h4>
              <div style={{ font: '400 12px/1.3 var(--cv-font-ui)', color: '#666' }}>
                {pres.organization} • {pres.location}
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '6px', alignItems: 'center' }}>
                <span style={{
                  background: pres.type === 'oral' ? '#4285f4' : '#6c757d',
                  color: '#fff',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  {pres.type === 'oral' ? <Mic size={10} /> : <Clipboard size={10} />}
                  {pres.typeDisplay}
                </span>
                {pres.categories.map((cat, catIdx) => (
                  <span key={catIdx} style={{
                    background: '#e9ecef',
                    color: '#495057',
                    padding: '2px 6px',
                    borderRadius: '3px',
                    fontSize: '10px',
                    fontWeight: 600
                  }}>{cat}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}