import { useEffect, useRef } from 'react'
import './App.css'
import storyboardImg from './IMG_7126.jpeg'
import storyboardImg2 from './IMG_7127.jpeg'
import userFlowDiagram from './Untitled Diagram.drawio.png'
import wireframeImg from './Screenshot 2026-02-19 at 4.56.30 PM.jpeg'
import sarahImg from './Untitled.jpg'
import arthurImg from './Untitled.2.jpg'
import designIterationsImg from './Screenshot 2026-02-19 at 6.05.09 PM.jpeg'
import mockup1 from './image1.jpeg'
import mockup2 from './image2.jpeg'
import mockup3 from './image3.jpeg'
import mockup4 from './image4.jpeg'

/* ——— Intersection Observer hook for fade-in animations ——— */
function useScrollReveal() {
  const ref = useRef()
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )
    const elements = ref.current?.querySelectorAll('.fade-in')
    elements?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return ref
}

/* ═══════════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════════ */
function Navbar() {
  useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector('.navbar')
      if (window.scrollY > 50) nav?.classList.add('scrolled')
      else nav?.classList.remove('scrolled')
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="navbar">
      <div className="nav-logo">VitalSync</div>
      <ul className="nav-links">
        <li><a href="#introduction">Introduction</a></li>
        <li><a href="#research">Research</a></li>
        <li><a href="#personas">Personas</a></li>
        <li><a href="#strategy">Strategy</a></li>
        <li><a href="#design">Design</a></li>
        <li><a href="#reflection">Reflection</a></li>
      </ul>
    </nav>
  )
}

/* ═══════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════ */
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-badge">
          <span></span>
          SOEN 357 — Case Study
        </div>
        <h1>
          UX/UI Design of a<br />
          <span className="gradient-text">Health Companion</span>
        </h1>
        <p className="hero-subtitle">
          Designing VitalSync a comprehensive Super App that empowers individuals
          living with chronic health conditions through intuitive, user-centered design.
        </p>
        <div className="hero-meta">
          <div className="hero-meta-item">
            <div className="label">Author</div>
            <div className="value">Aninnda Kumar Datta</div>
          </div>
          <div className="hero-meta-item">
            <div className="label">Student ID</div>
            <div className="value">40298954</div>
          </div>
          <div className="hero-meta-item">
            <div className="label">Date</div>
            <div className="value">February 20, 2026</div>
          </div>
          <div className="hero-meta-item">
            <div className="label">University</div>
            <div className="value">Concordia University</div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   1. INTRODUCTION
   ═══════════════════════════════════════════════════ */
function Introduction() {
  return (
    <section id="introduction" className="section">
      <div className="container">
        <div className="section-header fade-in">
          <div className="section-number">01 — Introduction</div>
          <h2 className="section-title">Introduction &amp; Problem Statement</h2>
        </div>

        <div className="content-block fade-in">
          <h3>1.1 Project Overview</h3>
          <p>
            VitalSync is a comprehensive Health Companion Super App designed to empower
            individuals living with chronic health conditions. Moving beyond simple tracking,
            the app serves as a centralized hub where users can manage complex medication
            schedules, coordinate doctor appointments, and maintain a direct line of
            communication with their healthcare providers.
          </p>
          <br />
          <p>
            By integrating these critical health management pillars into a single, intuitive
            interface, VitalSync reduces the cognitive load on patients, ensuring they stay on
            track with their treatment plans and never miss a vital medical consultation. The
            startup's mission is to revolutionize patient autonomy and health outcomes through
            user-centered design.
          </p>
        </div>

        <div className="highlight-card coral fade-in">
          <h4>💡 Core Mission</h4>
          <p>
            Managing a chronic condition should not feel like a second full-time job. By bridging
            the gap between patients and healthcare professionals, VitalSync aims to provide a
            seamless, stress-free digital environment that fosters better adherence to medical
            advice and, ultimately, a higher quality of life.
          </p>
        </div>

        <div className="content-block fade-in">
          <h3>1.2 The Challenge</h3>
          <p>
            Managing a chronic health condition is a continuous and complex task that often
            overwhelms the individual. The primary challenge lies in the fragmentation of care
            and the high cognitive load required to maintain a treatment plan. Key friction
            points include medication adherence tracking, coordinating multiple doctor
            appointments, and the persistent communication gap between patients and care teams.
          </p>
          <br />
          <p>
            The goal of this project is to address these burdens by designing a Super App
            that integrates these disparate tasks into one intuitive user experience.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   2. RESEARCH
   ═══════════════════════════════════════════════════ */
function Research() {
  const insights = [
    {
      icon: '🧠',
      title: 'Cognitive Overload & "Health Burnout"',
      text: 'Users reported that the mental energy required to remember dosages, track symptoms, and manage appointments leads to significant stress and eventual burnout.',
    },
    {
      icon: '🔔',
      title: 'The "Notification Paradox"',
      text: 'While users need reminders, too many intrusive notifications lead to fatigue. Users often swipe away reminders without acting if the timing is inconvenient.',
    },
    {
      icon: '📝',
      title: 'Manual Workaround Dependency',
      text: 'Many users rely on analog systems sticky notes, paper planners, or physical pill organizers because existing digital tools feel too rigid or difficult to navigate.',
    },
    {
      icon: '💬',
      title: 'Communication Anxiety',
      text: 'Patients feel a disconnect between appointments. They frequently hesitate to call a doctor\'s office due to long wait times or feeling their concern isn\'t urgent enough.',
    },
    {
      icon: '✅',
      title: 'Visual Confirmation Need',
      text: 'Users expressed a desire for clear, visual confirmation that a task has been completed to avoid the anxiety of double-dosing or second-guessing their memory.',
    },
  ]

  return (
    <section id="research" className="section section-gradient">
      <div className="container">
        <div className="section-header fade-in">
          <div className="section-number">02 — Research</div>
          <h2 className="section-title">User Research &amp; Discovery</h2>
        </div>

        <div className="content-block fade-in">
          <h3>2.1 Research Methodology</h3>
          <p>
            To ground VitalSync in clinical reality, I utilized a singular, deep-dive research
            methodology focused on Secondary Clinical Analysis and Competitive Auditing. This
            approach ensured that every feature addresses validated medical needs rather than
            assumptions.
          </p>
          <br />
          <p>
            <strong>Literature Review of Clinical Studies:</strong> I analyzed peer-reviewed
            research on mHealth (mobile health) and patient adherence. This provided the
            rationale for reducing cognitive load a known barrier for patients with chronic
            conditions leading to the simplified, one tap logging interface.
          </p>
          <br />
          <p>
            <strong>Competitive Landscape Audit:</strong> A thorough audit of current
            health-tracking tools identified a systemic gap in secure, verified communication
            and "notification fatigue". This directly influenced the inclusion of the Secure
            Messaging Portal with verified doctor badges.
          </p>
          <br />
          <p>
            <strong>Evidence-Based Persona Synthesization:</strong> By mapping documented patient
            behaviors and pain points from medical literature onto specific user archetypes, I
            developed the personas of Sarah and Arthur. This ensured the app's navigation and
            accessibility features, such as large touch targets and high-contrast visuals, were
            tailored to documented user limitations.
          </p>
        </div>

        <div className="section-header fade-in">
          <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>2.2 Key Insights</h3>
        </div>

        <div className="insights-grid">
          {insights.map((item, i) => (
            <div key={i} className="insight-card fade-in">
              <div className="insight-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   3. PERSONAS & REQUIREMENTS
   ═══════════════════════════════════════════════════ */
function Personas() {
  const requirements = [
    { icon: '💊', title: 'Intelligent Medication Reminders', text: 'Customizable alerts that allow users to "snooze" or "confirm" dosage to prevent missed or double doses.' },
    { icon: '📅', title: 'Consolidated Appointment Hub', text: 'A centralized calendar for scheduling and tracking doctor visits, including automated preparation reminders.' },
    { icon: '📊', title: 'Medication Usage Tracker', text: 'A visual log where users can track their adherence history and view trends over time.' },
    { icon: '🔒', title: 'Secure Professional Messaging', text: 'An integrated communication portal for direct, asynchronous messaging with healthcare providers.' },
    { icon: '♿', title: 'Simplified UI Mode', text: 'Accessibility features such as high-contrast visuals and larger touch targets for users with physical or visual impairments.' },
  ]

  return (
    <section id="personas" className="section">
      <div className="container">
        <div className="section-header fade-in">
          <div className="section-number">03 — Personas</div>
          <h2 className="section-title">User Personas &amp; Requirements</h2>
        </div>

        <div className="persona-grid">
          {/* Persona 1 */}
          <div className="persona-card fade-in">
            <div className="persona-header">
              <div className="persona-avatar"><img src={sarahImg} alt="Sarah Stewart" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} /></div>
              <h3>Sarah Stewart, 34</h3>
              <div className="persona-condition">Type 1 Diabetes &amp; Hypertension</div>
            </div>
            <div className="persona-body">
              <p className="persona-bio">
                "A busy marketing manager who balances a high-stress job with complex health
                needs. She is tech-savvy but easily distracted by her professional workload."
              </p>
              <div className="persona-detail">
                <div className="persona-detail-label">Goals</div>
                <p>Integrate health management into her daily routine without it feeling like a burden. Never miss an insulin dose during back-to-back meetings.</p>
              </div>
              <div className="persona-detail">
                <div className="persona-detail-label">Pain Points</div>
                <p>Frequent "notification fatigue" from too many work-related pings. Forgetting if she took her medication during a particularly hectic morning.</p>
              </div>
              <div className="persona-detail">
                <div className="persona-detail-label">App Usage</div>
                <p>Uses the app primarily for automated medication reminders and quick logging of vitals.</p>
              </div>
            </div>
          </div>

          {/* Persona 2 */}
          <div className="persona-card fade-in">
            <div className="persona-header">
              <div className="persona-avatar"><img src={arthurImg} alt="Arthur Williams" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} /></div>
              <h3>Arthur Williams, 68</h3>
              <div className="persona-condition">Arthritis &amp; Early-stage Heart Failure</div>
            </div>
            <div className="persona-body">
              <p className="persona-bio">
                "A retiree who is comfortable with basic smartphone use but prefers simple,
                clear interfaces. He has multiple weekly appointments with different specialists."
              </p>
              <div className="persona-detail">
                <div className="persona-detail-label">Goals</div>
                <p>Keep all medical appointments organized in one place. Easily communicate questions about medication side effects to his doctor.</p>
              </div>
              <div className="persona-detail">
                <div className="persona-detail-label">Pain Points</div>
                <p>Difficulty navigating complex menus due to joint pain and declining vision. Feeling anxious about missed calls or forgotten instructions.</p>
              </div>
              <div className="persona-detail">
                <div className="persona-detail-label">App Usage</div>
                <p>Relies on the appointment scheduling feature and the direct secure messaging portal.</p>
              </div>
            </div>
          </div>
        </div>

        {/* System Requirements */}
        <div className="section-header fade-in" style={{ marginTop: '80px' }}>
          <h3 style={{ fontSize: '1.5rem' }}>3.2 System Requirements</h3>
        </div>

        <div className="requirements-list">
          {requirements.map((req, i) => (
            <div key={i} className="requirement-item fade-in">
              <div className="requirement-icon">{req.icon}</div>
              <div>
                <h4>{req.title}</h4>
                <p>{req.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   4. UX STRATEGY
   ═══════════════════════════════════════════════════ */
function Strategy() {
  return (
    <section id="strategy" className="section section-dark">
      <div className="container">
        <div className="section-header fade-in">
          <div className="section-number">04 — Strategy</div>
          <h2 className="section-title">User Experience Strategy</h2>
        </div>

        <div className="content-block fade-in">
          <h3>4.1 User Journey Mapping</h3>
          <p>
            The user journey for VitalSync was mapped to visualize the emotional and functional
            experience of a user managing their health regimen over time. It became clear that
            the app must transition from being an active instructor during the first week to a
            subtle, supportive background companion in the long term.
          </p>
        </div>

        <div className="journey-table fade-in" style={{ marginBottom: '60px' }}>
          <div className="journey-table-title">User Journey: Sarah's Health Management Experience</div>

          {/* Header row */}
          <div className="journey-header-row">
            <div className="journey-header-cell">Category</div>
            <div className="journey-header-cell">Initial Onboarding</div>
            <div className="journey-header-cell">Medication Setup</div>
            <div className="journey-header-cell">Workday Reminder</div>
            <div className="journey-header-cell">Logging the Dose</div>
            <div className="journey-header-cell">Care Coordination</div>
            <div className="journey-header-cell">Weekly Review</div>
          </div>

          {/* Think row */}
          <div className="journey-row-group">
            <div className="journey-row-label think">Think</div>
            <div className="journey-cell think-cell">{"\u201CI hope this helps me manage my insulin without adding more stress to my day.\u201D"}</div>
            <div className="journey-cell think-cell">{"\u201CInputting all these doses is tedious. I hope I don\u2019t miss anything.\u201D"}</div>
            <div className="journey-cell think-cell">{"\u201CAnother notification? I\u2019m in a meeting, I don\u2019t have time for a complex app!\u201D"}</div>
            <div className="journey-cell think-cell">{"\u201CThat \u2018one-tap\u2019 log was actually really fast. I\u2019m already back to my meeting.\u201D"}</div>
            <div className="journey-cell think-cell">{"\u201CI have a quick question for Dr. Aris glad I don\u2019t have to spend 20 minutes on hold.\u201D"}</div>
            <div className="journey-cell think-cell">{"\u201CI haven\u2019t missed a single dose this week. I finally feel in control.\u201D"}</div>
          </div>

          {/* Arrow row */}
          <div className="journey-arrow-row">
            <div className="spacer"></div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
          </div>

          {/* Does row */}
          <div className="journey-row-group">
            <div className="journey-row-label does">Does</div>
            <div className="journey-cell">Downloads VitalSync and creates her health profile.</div>
            <div className="journey-cell">Enters her prescriptions for Diabetes and Hypertension.</div>
            <div className="journey-cell">Receives a high-priority alert on her lock screen during work.</div>
            <div className="journey-cell">Uses the simplified one-tap confirmation to log the dose.</div>
            <div className="journey-cell">Sends a secure message to her doctor about a side effect.</div>
            <div className="journey-cell">Checks her adherence trends on the modular dashboard.</div>
          </div>

          {/* Arrow row */}
          <div className="journey-arrow-row">
            <div className="spacer"></div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
          </div>

          {/* Feels row */}
          <div className="journey-row-group" style={{ paddingBottom: '20px' }}>
            <div className="journey-row-label feels">Feels</div>
            <div className="journey-feel positive">Hopeful</div>
            <div className="journey-feel negative">Overwhelmed</div>
            <div className="journey-feel negative">Anxious</div>
            <div className="journey-feel positive">Relieved</div>
            <div className="journey-feel positive">Supported</div>
            <div className="journey-feel positive">Empowered</div>
          </div>
        </div>

        {/* ——— Arthur's Journey Table ——— */}
        <div className="journey-table fade-in" style={{ marginBottom: '60px' }}>
          <div className="journey-table-title">User Journey: Arthur's Health Management Experience</div>

          {/* Header row */}
          <div className="journey-header-row">
            <div className="journey-header-cell">Category</div>
            <div className="journey-header-cell">Initial Onboarding</div>
            <div className="journey-header-cell">Accessibility Setup</div>
            <div className="journey-header-cell">Appointment Prep</div>
            <div className="journey-header-cell">Managing a Flare-up</div>
            <div className="journey-header-cell">Care Communication</div>
            <div className="journey-header-cell">Monthly Review</div>
          </div>

          {/* Think row */}
          <div className="journey-row-group">
            <div className="journey-row-label think">Think</div>
            <div className="journey-cell think-cell">{"\u201CMy doctor wants me to track my heart failure, but I hope this isn\u2019t too complicated for me.\u201D"}</div>
            <div className="journey-cell think-cell">{"\u201CI need these buttons to be bigger. My hands are quite stiff this morning.\u201D"}</div>
            <div className="journey-cell think-cell">{"\u201CI have blood work tomorrow. Did the specialist say I needed to fast?\u201D"}</div>
            <div className="journey-cell think-cell">{"\u201CI\u2019m feeling a bit dizzy. Let me log my blood pressure quickly before I forget.\u201D"}</div>
            <div className="journey-cell think-cell">{"\u201CI have a question about this new side effect, but I don\u2019t want to wait on hold for an hour.\u201D"}</div>
            <div className="journey-cell think-cell">{"\u201CI have all my trends ready for my doctor. I finally feel like I\u2019m in the driver\u2019s seat.\u201D"}</div>
          </div>

          {/* Arrow row */}
          <div className="journey-arrow-row">
            <div className="spacer"></div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
          </div>

          {/* Does row */}
          <div className="journey-row-group">
            <div className="journey-row-label does">Does</div>
            <div className="journey-cell">Downloads VitalSync and begins the account creation process.</div>
            <div className="journey-cell">Toggles the Accessibility Overlay to enable high-contrast visuals and oversized touch targets.</div>
            <div className="journey-cell">Uses the Appointment Hub to check his automated &ldquo;Prep Checklist&rdquo; for tomorrow&rsquo;s visit.</div>
            <div className="journey-cell">Uses the high-contrast dashboard to log his vitals and confirm his morning medications.</div>
            <div className="journey-cell">Sends a secure asynchronous message to his care team via the Communication Portal.</div>
            <div className="journey-cell">Generates a comprehensive PDF Health Report to share during his specialist consultation.</div>
          </div>

          {/* Arrow row */}
          <div className="journey-arrow-row">
            <div className="spacer"></div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
            <div className="journey-arrow">{"\u2B07"}</div>
          </div>

          {/* Feels row */}
          <div className="journey-row-group" style={{ paddingBottom: '20px' }}>
            <div className="journey-row-label feels">Feels</div>
            <div className="journey-feel negative">Apprehensive</div>
            <div className="journey-feel positive">Relieved</div>
            <div className="journey-feel positive">Prepared</div>
            <div className="journey-feel positive">Supported</div>
            <div className="journey-feel positive">Heard</div>
            <div className="journey-feel positive">Independent</div>
          </div>
        </div>

        <div className="content-block fade-in">
          <h3>4.2 Task Analysis &amp; User Flow</h3>
          <p>
        
          </p>
          <br />
          <p>
            After brainstorming ideas of the application, a general purpose was observed and
            represented in the form of a user flow diagram. This allowed us to visualize the
            flow of our application.
          </p>
          <div className="fade-in" style={{ marginTop: '32px' }}>
            <img
              src={userFlowDiagram}
              alt="User flow diagram for VitalSync application"
              style={{
                width: '100%',
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            />
            <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--gray-300)', marginTop: '12px', fontStyle: 'italic' }}>
              User Flow Diagram — VitalSync Application
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   5. IDEATION & DESIGN ITERATION
   ═══════════════════════════════════════════════════ */
function Ideation() {
  return (
    <section className="section section-gradient">
      <div className="container">
        <div className="section-header fade-in">
          <div className="section-number">05 — Ideation</div>
          <h2 className="section-title">Ideation &amp; Design Iteration</h2>
        </div>

        <div className="content-block fade-in">
          <h3>5.1 Sketches &amp; Storyboards</h3>
          <p>
            The ideation phase began with rapid, low-stakes sketching to explore various ways
            a "Super App" could organize complex health data without overwhelming the user.
            Storyboarding was used to visualize the "critical path" of a user like Sarah 
            tracing her experience from the moment a notification wakes her phone
            to the final confirmation of a logged dose.
          </p>
          <div className="storyboard-image fade-in" style={{ marginTop: '32px' }}>
            <h4 style={{ marginBottom: '16px', fontSize: '1.15rem', fontWeight: 600 }}>Storyboards</h4>
            <img
              src={storyboardImg}
              alt="Storyboard sketch for Persona Sarah Stewart showing her health management journey with VitalSync"
              style={{
                width: '100%',
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid rgba(0,0,0,0.08)',
              }}
            />
          </div>
          <div className="storyboard-image fade-in" style={{ marginTop: '32px' }}>
            <h4 style={{ marginBottom: '16px', fontSize: '1.15rem', fontWeight: 600 }}>Sketches</h4>
            <img
              src={storyboardImg2}
              alt="Sketches for VitalSync"
              style={{
                width: '100%',
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid rgba(0,0,0,0.08)',
              }}
            />
          </div>
        </div>

        <div className="content-block fade-in">
          <h3>5.2 Low-Fidelity Wireframes</h3>
          <p>
            Low-fidelity wireframes were developed to establish the structural blueprint for
            key screens, including the dashboard, medication reminders, and doctor appointment
            scheduling. A modular layout was chosen to give priority to "next-up" tasks, while
            the medication reminder screen was designed with large, accessible touch targets.
          </p>
          <div className="fade-in" style={{ marginTop: '32px' }}>
            <img
              src={wireframeImg}
              alt="Low-fidelity wireframes for VitalSync"
              style={{
                width: '100%',
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid rgba(0,0,0,0.08)',
              }}
            />
            <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--gray-500)', marginTop: '12px', fontStyle: 'italic' }}>
              Low-Fidelity Wireframes — VitalSync Key Screens
            </p>
          </div>
        </div>

        <div className="highlight-card blue fade-in">
          <h4>🔄 5.3 Design Iterations</h4>
          <p>
            To clearly define the boundaries of what VitalSync should avoid, I created an extreme anti-pattern mockup. This version intentionally maximizes cognitive overload and visual friction elements identified in my research as primary causes for 'Health Burnout'. By visualizing the absolute worst-case scenario for accessibility and hierarchy, I was able to reverse-engineer the clean, high-contrast, one-tap system found in the final mockups".
          </p>
          <div style={{ marginTop: '24px' }}>
            <img
              src={designIterationsImg}
              alt="Design iterations showing failed designs #1 and #2 compared with successful design #3"
              style={{
                width: '100%',
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid rgba(0,0,0,0.08)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   6. VISUAL DESIGN & UI
   ═══════════════════════════════════════════════════ */
function VisualDesign() {
  return (
    <section id="design" className="section">
      <div className="container">
        <div className="section-header fade-in">
          <div className="section-number">06 — Visual Design</div>
          <h2 className="section-title">Visual Design &amp; UI</h2>
        </div>

        <div className="content-block fade-in">
          <h3>6.1 Design System</h3>
          <p>
            The visual identity of VitalSync was crafted to evoke a sense of professional
            reliability and calm — essential for a health-focused application.
          </p>
        </div>

        <div className="design-system-grid fade-in">
          {/* Color Palette */}
          <div className="design-system-card">
            <h4>🎨 Color Palette</h4>
            <div className="color-swatches">
              <div className="swatch">
                <div className="swatch-circle" style={{ background: '#4361EE' }}></div>
                <span className="swatch-label">Trust Blue</span>
              </div>
              <div className="swatch">
                <div className="swatch-circle" style={{ background: '#00C9A7' }}></div>
                <span className="swatch-label">Soft Teal</span>
              </div>
              <div className="swatch">
                <div className="swatch-circle" style={{ background: '#FF6B6B' }}></div>
                <span className="swatch-label">Alert Coral</span>
              </div>
              <div className="swatch">
                <div className="swatch-circle" style={{ background: '#1A1A2E' }}></div>
                <span className="swatch-label">Dark Base</span>
              </div>
            </div>
          </div>

          {/* Typography */}
          <div className="design-system-card">
            <h4>🔤 Typography</h4>
            <div className="typography-sample">
              <div className="type-name">Heading</div>
              <div className="display-heading">Space Grotesk</div>
            </div>
            <div className="typography-sample">
              <div className="type-name">Body</div>
              <div className="display-body">The interface utilizes Inter, a typeface engineered for digital screens that maximizes systemic legibility. Its clean, open apertures reduce the cognitive effort required for data consumption, particularly when viewing complex medication schedules on mobile-density displays</div>
            </div>
          </div>

          
        </div>

        {/* Mock-ups */}
        <div className="section-header fade-in" style={{ marginTop: '80px' }}>
          <h3 style={{ fontSize: '1.5rem' }}>6.2 Final High-Fidelity Mock-ups</h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', maxWidth: '800px', margin: '0 auto' }}>
          <div className="fade-in">
            <h4 style={{ marginBottom: '16px', fontSize: '1.15rem', fontWeight: 600 }}>Group 1: Onboarding &amp; Access Control</h4>
            <p style={{ marginBottom: '16px', color: 'var(--gray-600)', lineHeight: '1.7' }}>
              Establishes a high-trust, clinical environment through a streamlined login process and secure account creation. This foundational layer sets the tone for patient autonomy while showcasing a scalable architecture ready for future health-management modules, represented by integrated "Coming Soon" placeholders.
            </p>
            <img src={mockup1} alt="Onboarding & Access Control screens" style={{ width: '100%', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-lg)', border: '1px solid rgba(0,0,0,0.08)' }} />
          </div>
          <div className="fade-in">
            <h4 style={{ marginBottom: '16px', fontSize: '1.15rem', fontWeight: 600 }}>Group 2: Intelligent Medication Management</h4>
            <p style={{ marginBottom: '16px', color: 'var(--gray-600)', lineHeight: '1.7' }}>
              Directly addresses "Cognitive Overload" by replacing complex multi-step forms with a simplified "one-tap" logging system and intuitive hero cards. This module provides the immediate visual confirmation needed to prevent the anxiety of double-dosing, specifically tailored for the high-stress schedules of users like Sarah.
            </p>
            <img src={mockup2} alt="Intelligent Medication Management screens" style={{ width: '100%', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-lg)', border: '1px solid rgba(0,0,0,0.08)' }} />
          </div>
          <div className="fade-in">
            <h4 style={{ marginBottom: '16px', fontSize: '1.15rem', fontWeight: 600 }}>Group 3: Care Coordination &amp; Secure Communication</h4>
            <p style={{ marginBottom: '16px', color: 'var(--gray-600)', lineHeight: '1.7' }}>
              Alleviates "Communication Anxiety" by integrating a secure messaging portal with verified clinician badges and a centralized appointment hub. By providing automated prep checklists and direct specialist access, this category ensures that fragmented care is consolidated into a single, accessible interface for users like Arthur.
            </p>
            <img src={mockup3} alt="Care Coordination & Secure Communication screens" style={{ width: '100%', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-lg)', border: '1px solid rgba(0,0,0,0.08)' }} />
          </div>
          <div className="fade-in">
            <h4 style={{ marginBottom: '16px', fontSize: '1.15rem', fontWeight: 600 }}>Group 4: Biometric Tracking &amp; Clinical Insights</h4>
            <p style={{ marginBottom: '16px', color: 'var(--gray-600)', lineHeight: '1.7' }}>
              Transforms daily biometric tracking into actionable clinical insights through high-legibility trend visualizations and "Weekly vs. Monthly" views. Users can easily monitor health fluctuations and generate comprehensive PDF reports, bridging the data gap between home-based management and professional consultations.
            </p>
            <img src={mockup4} alt="Biometric Tracking & Clinical Insights screens" style={{ width: '100%', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-lg)', border: '1px solid rgba(0,0,0,0.08)' }} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   7. REFLECTION
   ═══════════════════════════════════════════════════ */
function Reflection() {
  return (
    <section id="reflection" className="section">
      <div className="container">
        <div className="section-header fade-in">
          <div className="section-number">07 — Reflection</div>
          <h2 className="section-title">Final Reflection</h2>
        </div>

        <div className="reflection-grid">
          <div className="reflection-card fade-in">
            <h3>9.1 Lessons Learned</h3>
            <p>
              The UX design process was instrumental in shifting this project from a collection
              of technical features to a solution grounded in human necessity. Initially, I
              approached the "Health Companion Super App" as a data-heavy management tool, but
              the user research phase revealed that the primary need for chronic patients is
              actually a reduction in cognitive load and emotional friction.
            </p>
            <br />
            <p>
              A successful design isn't about how much information an app can store, but how
              effectively it can surface the right information at the right moment.
            </p>
          </div>
          <div className="reflection-card fade-in">
            <h3>9.2 Challenges</h3>
            <p>
              One of the most significant challenges was the inherent tension between creating a
              "Super App" with diverse features and maintaining a simple, accessible interface for
              users with limited technical literacy or physical impairments.
            </p>
            <br />
            <p>
              I overcame this by prioritizing a modular UI centered on high-impact tasks and
              implementing accessibility-first design choices, such as increased touch targets
              and high-contrast color pairings. Working within a tight academic timeline forced
              focus on the "critical path" of the user journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">VitalSync</div>
      <div className="divider"></div>
      <p>SOEN 357 — UX/UI Design Case Study</p>
      <p>Aninnda Kumar Datta • Concordia University • 2026</p>
    </footer>
  )
}

/* ═══════════════════════════════════════════════════
   APP
   ═══════════════════════════════════════════════════ */
function App() {
  const appRef = useScrollReveal()

  return (
    <div className="app" ref={appRef}>
      <Navbar />
      <Hero />
      <Introduction />
      <Research />
      <Personas />
      <Strategy />
      <Ideation />
      <VisualDesign />
      <Reflection />
      <Footer />
    </div>
  )
}

export default App
