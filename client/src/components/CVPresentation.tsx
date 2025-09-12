import { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Phone, 
  Mail, 
  Linkedin, 
  MapPin,
  Brain,
  Zap,
  BarChart,
  FileText,
  Calendar,
  Heart,
  Edit,
  Users,
  Trophy,
  Star,
  Award,
  Mic,
  Clipboard
} from 'lucide-react';
import '../styles/cvTokens.css';

// Data for the CV presentation
const cvData = {
  personal: {
    name: "Matheus Machado Rech",
    degree: "M.D.",
    avatar: "/profile.jpg",
    contact: {
      phone: "+55 54 9 96921904",
      email: "mmrech.md@gmail.com",
      linkedin: "LinkedIn: /in/mmrech/",
      location: "Caxias do Sul, RS, Brazil"
    },
    languages: [
      { flag: "flag-us", name: "English", level: "Proficient" },
      { flag: "flag-es", name: "Spanish", level: "Proficient" },
      { flag: "flag-br", name: "Portuguese", level: "Native" }
    ],
    orcid: "0000-0002-2961-9443"
  },
  education: {
    degree: "Doctor of Medicine (M.D.)",
    institution: "University of Caxias do Sul — Caxias do Sul, Brazil",
    years: "2018 – 2024"
  },
  research: {
    title: "Scientific Initiation Scholarship Program",
    institution: "University of Caxias do Sul — Funded by CNPq",
    period: "April 2020 – March 2023",
    focus: "A federally funded national research fellowship focused on healthcare innovation and clinical outcomes prediction.",
    achievements: [
      { icon: Brain, title: "AI/ML Models", description: "Engineered and validated AI/ML models to predict patient outcomes in complex clinical scenarios." },
      { icon: Zap, title: "Data Pipelines", description: "Constructed robust Python/Matlab pipelines to simulate uncertainty in healthcare systems." },
      { icon: BarChart, title: "Novel Approaches", description: "Investigated new ML approaches for predicting patient-specific variability." },
      { icon: FileText, title: "Technical Reports", description: "Authored reports and presented findings to faculty and the national funding agency (CNPq)." }
    ]
  },
  teaching: [
    { title: "Neurology / Neuropsychiatry (2022)", hours: "60 hours", supervisor: "Marcelo Mattana, MD", description: "Delivered additional lectures and assistance to junior medical students. Selection: Competitive exam." },
    { title: "Surgical Technique & Anesthesia (2020)", hours: "60 hours", supervisor: "Marcos Dalponte, MD", description: "Assisted with skills-focused teaching and supplemental lectures. Selection: Competitive exam." },
    { title: "Human Anatomy (Morphology) (2020)", hours: "60 hours", supervisor: "Fabio Pasqualoto, MD, PhD", description: "Assistance to health‑sciences students. Selection: Competitive exam." },
    { title: "Biophysiology (2020)", hours: "30 hours", supervisor: "Rafael Colombo, PhD", description: "Delivered additional lectures and assistance. Selection: Competitive exam." },
    { title: "Neuroanatomy (2019–2020)", hours: "—", supervisor: "Asdrubal Falavigna, MD, PhD", description: "Lectures and student assistance. Selection: Competitive exam." },
    { title: "Neurophysiology (2019)", hours: "30 hours", supervisor: "Asdrubal Falavigna, MD, PhD", description: "Assistance to junior medical students. Selection: Competitive exam." }
  ],
  continuingEd: [
    {
      year: "2024",
      title: "Principles and Practice of Clinical Research (PPCR)",
      institution: "Harvard T.H. Chan School of Public Health • Boston, MA",
      description: "9‑month postgraduate program providing expertise in biostatistics, epidemiology, and clinical trial design.",
      isDark: true
    },
    {
      year: "2019",
      title: "Continuing Education Program in Research",
      institution: "AO Spine Latin America",
      description: "Intensive training in evidence‑based practice, literature search, database management, and manuscript writing.",
      isDark: false
    }
  ],
  leadership: [
    { title: "Director of Medical Education Affairs", org: "Brazilian Association of Medical Students", date: "2022–2023" },
    { title: "President and Founding Member", org: "Association of Medical Students of Rio Grande do Sul", date: "2021–2022" },
    { title: "President / Vice President / Scientific Director", org: "Medical Student Union, University of Caxias do Sul", date: "2019–2022" },
    { title: "Community Builder, Campus Director, Co‑lead Impact Summit", org: "Hult Prize Foundation (Global)", date: "2020–2023" }
  ],
  service: [
    { icon: Calendar, title: "Course Organization", detail: "Mayo Clinic — Rhoton-de Oliveira Skull Base Lab • 2023" },
    { icon: Heart, title: "Volunteer Work", detail: "Vine Trust \"Amazon Hope\" — Peru Medical Program • 2023" },
    { icon: Edit, title: "Editorial Activities", detail: "Regional Editor — J. Brazilian Medical Association • 2020–Present" },
    { icon: Users, title: "Committee Service", detail: "3 Positions — Medical School, History Assoc., ABEM" }
  ],
  honors: [
    { year: "2025", title: "First Place, Secondary Research: Gynecology", org: "Brazilian Congress of Gynecology and Obstetrics — Rio de Janeiro, Brazil", type: "trophy", isDark: false },
    { year: "2021", title: "Honorable Mention, Machine Learning Algorithm", org: "UCS Young Researchers Meeting — Caxias do Sul, Brazil", type: "star", isDark: true },
    { year: "2020", title: "Special Prize (Honorable Mention), BRICS International School", org: "Contest for BRICS Young Leaders — Moscow, Russia", type: "award", isDark: false }
  ],
  publications: [
    { title: "Machine learning models to forecast outcomes of pituitary surgery: systematic review", journal: "Brain Sciences", year: "2023", authors: "Rech MM, de Macedo Filho L, White AJ, et al." },
    { title: "Publication trends of intrathecal baclofen therapy: bibliometric analysis", journal: "World Neurosurgery", year: "2024", authors: "Rech MM, Ramos MB, Piva FE, et al." },
    { title: "Development and validation of a machine learning model to predict mortality in cirrhosis with esophageal variceal bleeding", journal: "World Journal of Hepatology", year: "2025", authors: "Rech MM, Corso LL, Dal Bô EF, et al." },
    { title: "Author Impact Factor as a metric in neurosurgery", journal: "World Neurosurgery", year: "2022", authors: "Ramos MB, Rech MM, Dagostini CM, et al." },
    { title: "Predicting major adverse cardiovascular events after liver transplantation using supervised machine learning", journal: "World Journal of Hepatology", year: "2024", authors: "Soldera J, Corso LL, Rech MM, et al." },
    { title: "Emergency neurological life support in literature: bibliometric study", journal: "Arquivos de Neuro‑Psiquiatria", year: "2024", authors: "Ramos MB, Rech MM, Telles JPM, et al." }
  ],
  presentations: [
    { year: "2023", title: "Interpretable Machine Learning Algorithms Applied to Outcome Prediction in Spine Surgery", venue: "XXXVI Young Researchers Meeting • Caxias do Sul, Brazil", type: "Oral Presentation", icon: Mic },
    { year: "2023", title: "ML‑based Prediction of Post‑Cervical Arthrodesis Outcomes", venue: "Brazilian Society of Neurosurgery • São Paulo, Brazil", type: "Poster", icon: Clipboard },
    { year: "2021", title: "Algorithms for Prediction of Cervical Arthroplasty Complications", venue: "XXXIV Young Researchers Meeting • Caxias do Sul, Brazil", type: "Oral Presentation", icon: Mic },
    { year: "2021", title: "Machine Learning Approaches to Identify Long‑term Spine Surgery Outcomes", venue: "International Meeting on Spine & Neurosurgery • Brazil", type: "Poster", icon: Clipboard }
  ]
};

export default function CVPresentation() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const totalSlides = 8;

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

// Slide 1: Personal Information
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
              {data.personal.degree}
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
                <ContactItem icon={Phone} text={data.personal.contact.phone} />
                <ContactItem icon={Mail} text={data.personal.contact.email} />
                <ContactItem icon={Linkedin} text={data.personal.contact.linkedin} />
                <ContactItem icon={MapPin} text={data.personal.contact.location} />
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
                    <span className={`flag ${lang.flag}`} />
                    <div>
                      <div style={{ fontWeight: 700, color: '#333', fontFamily: 'var(--cv-font-ui)' }}>{lang.name}</div>
                      <div style={{ fontSize: 'var(--cv-tiny)', color: '#666' }}>{lang.level}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Professional ID */}
            <div>
              <h3 style={{ font: '600 var(--cv-h3)/1.2 var(--cv-font-ui)', color: '#333', marginBottom: '12px' }}>
                Professional ID
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="orcid-mark">iD</span>
                <div>
                  <div style={{ fontWeight: 700, color: '#333' }}>ORCID</div>
                  <div style={{ 
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace', 
                    fontSize: 'var(--cv-tiny)', 
                    color: '#666' 
                  }}>
                    ORCID: {data.personal.orcid}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Helper component for contact items
function ContactItem({ icon: Icon, text }: { icon: React.ComponentType<{ size?: number }>; text: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#555', font: '400 var(--cv-base)/1.45 var(--cv-font-ui)' }}>
      <Icon size={18} />
      <span>{text}</span>
    </div>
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
          <div style={{ fontWeight: 800, fontFamily: 'var(--cv-font-ui)' }}>{data.education.degree}</div>
          <div style={{ color: '#666', font: '400 14px/1.4 var(--cv-font-ui)' }}>
            {data.education.institution} • <strong>{data.education.years}</strong>
          </div>
        </div>
        
        <div className="cv-card">
          <h3 style={{ font: '600 var(--cv-h3)/1.2 var(--cv-font-ui)', color: '#333', marginBottom: '10px' }}>
            Research Experience
          </h3>
          <div style={{ fontWeight: 800, fontFamily: 'var(--cv-font-ui)' }}>{data.research.title}</div>
          <div style={{ color: '#666', font: '400 14px/1.4 var(--cv-font-ui)' }}>
            {data.research.institution} • <strong>{data.research.period}</strong>
          </div>
        </div>
      </div>
      
      <div className="cv-focus" style={{ marginTop: '24px' }}>
        <h3 style={{ textAlign: 'center', font: '700 22px/1.2 var(--cv-font-ui)', paddingBottom: '12px', borderBottom: '1px solid #6c757d', marginBottom: '10px' }}>
          Research Focus & Achievements
        </h3>
        <div style={{ textAlign: 'center', color: '#ced4da', font: '400 14px/1.5 var(--cv-font-ui)', marginBottom: '24px' }}>
          {data.research.focus}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px' }}>
          {data.research.achievements.map((achievement, idx) => {
            const Icon = achievement.icon;
            return (
            <div key={idx} style={{ textAlign: 'center' }}>
              <div style={{ marginBottom: '12px', display: 'flex', justifyContent: 'center' }}>
                <Icon size={32} color="#fff" />
              </div>
              <h4 style={{ color: '#fff', font: '700 16px/1.2 var(--cv-font-ui)', marginBottom: '6px' }}>
                {achievement.title}
              </h4>
              <p style={{ color: '#e3e6ea', font: '400 12px/1.35 var(--cv-font-ui)' }}>
                {achievement.description}
              </p>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Slide 3: Teaching Experience
function Slide3({ data }: { data: typeof cvData }) {
  return (
    <section className="slide" style={{ padding: '60px' }}>
      <h1 className="cv-section-title">Teaching Experience</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
        {data.teaching.map((item, idx) => (
          <div key={idx} className="cv-card">
            <div style={{ fontWeight: 800, fontFamily: 'var(--cv-font-ui)' }}>{item.title}</div>
            <div style={{ color: 'var(--cv-ink-500)' }}>{item.hours}</div>
            <div style={{ font: '400 13px/1.4 var(--cv-font-ui)', color: '#666' }}>Supervisor: {item.supervisor}</div>
            <div style={{ font: '400 12px/1.35 var(--cv-font-ui)', color: '#555', marginTop: '6px' }}>
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Slide 4: Continuing Education
function Slide4({ data }: { data: typeof cvData }) {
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
          ...(item.isDark ? {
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

// Slide 5: Leadership & Service
function Slide5({ data }: { data: typeof cvData }) {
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
          Leadership & Professional Activities
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {data.leadership.map((item, idx) => (
            <div key={idx} style={{ background: 'rgba(255,255,255,.12)', borderRadius: 'var(--cv-r-sm)', padding: '14px' }}>
              <div style={{ font: '700 14px/1.25 var(--cv-font-ui)' }}>{item.title}</div>
              <div style={{ font: '400 12px/1.3 var(--cv-font-ui)', opacity: 0.88 }}>{item.org}</div>
              <div style={{ font: '400 11px/1.2 var(--cv-font-ui)', opacity: 0.78 }}>{item.date}</div>
            </div>
          ))}
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '6px' }}>
        {data.service.map((item, idx) => {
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
            <div style={{ font: '400 13px/1.3 var(--cv-font-ui)', color: '#666' }}>{item.detail}</div>
          </div>
          );
        })}
      </div>
    </section>
  );
}

// Slide 6: Honors & Awards
function Slide6({ data }: { data: typeof cvData }) {
  return (
    <section className="slide" style={{ padding: '60px' }}>
      <h1 className="cv-section-title">Honors & Awards</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {data.honors.map((honor, idx) => (
          <div key={idx} className={`cv-honor ${honor.isDark ? 'dark' : ''}`}>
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
                {honor.type === 'trophy' ? <Trophy size={24} color="rgba(255,255,255,0.9)" /> : honor.type === 'star' ? <Star size={24} color="rgba(255,255,255,0.9)" /> : <Award size={24} color="rgba(255,255,255,0.9)" />}
              </div>
              <div>
                <div style={{ fontWeight: 800 }}>{honor.title}</div>
                <div style={{ opacity: 0.8, fontSize: '14px' }}>{honor.org}</div>
              </div>
            </div>
            <div className="cv-year-pill">{honor.year}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Slide 7: Publications
function Slide7({ data }: { data: typeof cvData }) {
  return (
    <section className="slide" style={{ padding: '60px' }}>
      <h1 className="cv-section-title">Peer‑Reviewed Articles</h1>
      
      <h3 style={{ font: '800 18px/1.2 var(--cv-font-ui)', marginBottom: '12px' }}>Peer‑Reviewed Articles</h3>
      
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
            <div style={{ font: '400 11px/1.3 var(--cv-font-ui)', color: '#666' }}>
              {pub.journal} • <span style={{ font: '700 12px/1.2 var(--cv-font-ui)', color: '#495057' }}>{pub.year}</span>
            </div>
            <div style={{ font: '400 10.5px/1.3 var(--cv-font-ui)', color: '#888', marginTop: '4px' }}>
              {pub.authors}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Slide 8: Presentations
function Slide8({ data }: { data: typeof cvData }) {
  return (
    <section className="slide" style={{ padding: '60px' }}>
      <h1 className="cv-section-title">Abstracts & Presentations</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {data.presentations.map((pres, idx) => (
          <div key={idx} style={{
            background: 'linear-gradient(180deg, var(--cv-surface-muted), var(--cv-surface) 88%)',
            border: '1px solid var(--cv-ink-300)',
            borderRadius: '10px',
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: '#495057',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                fontSize: '12px',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.2)'
              }}>
                <pres.icon size={14} color="#fff" />
              </div>
              <div>
                <div style={{ font: '800 15px/1.3 var(--cv-font-ui)', color: '#333' }}>{pres.title}</div>
                <div style={{ font: '400 12px/1.3 var(--cv-font-ui)', color: '#666' }}>{pres.venue}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{
                font: '500 12px/1.1 var(--cv-font-ui)',
                background: 'var(--cv-accent-50)',
                color: '#404c5c',
                border: '1px solid #d6dde8',
                padding: '6px 10px',
                borderRadius: '8px',
                boxShadow: '0 1px 0 rgba(0,0,0,.03)'
              }}>
                {pres.year}
              </span>
              <span style={{
                font: '500 12px/1.1 var(--cv-font-ui)',
                background: 'var(--cv-accent-50)',
                color: '#404c5c',
                border: '1px solid #d6dde8',
                padding: '6px 10px',
                borderRadius: '8px',
                boxShadow: '0 1px 0 rgba(0,0,0,.03)'
              }}>
                {pres.type}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}