import { FiBriefcase, FiUsers, FiClipboard, FiShield, FiCheck, FiTrendingUp } from "react-icons/fi";
import { HiScale } from "react-icons/hi";

const practiceAreas = {
  "corporate-law": {
    icon: <FiBriefcase size={24} />,
    title: "Corporate Law",
    slug: "corporate-law",
    subtitle: "Entity Formation, M&A, and Corporate Governance",
    seoTitle: "Corporate Law Attorney — Business Formation, M&A & Governance",
    seoDesc: "Expert corporate law services: entity formation and structuring, mergers and acquisitions, corporate governance, shareholder agreements, and ongoing compliance for businesses of all sizes. Miami Beach, FL.",
    seoKeywords: "corporate law attorney Miami, business formation lawyer Florida, mergers and acquisitions attorney, corporate governance counsel, LLC formation lawyer, shareholder agreement attorney",
    intro: "Corporate law forms the backbone of every business relationship. At Galagon Solutions LLC, we provide comprehensive corporate legal services designed to protect your interests at every stage of the business lifecycle — from initial entity formation through complex mergers and acquisitions.",
    imageDesc: "Corporate law services including entity formation, M&A, and governance",
    sections: [
      {
        heading: "Entity Formation & Structuring",
        body: "Choosing the right legal structure for your business is one of the most consequential decisions you will make. Our attorneys guide founders, entrepreneurs, and established companies through the formation process, analyzing tax implications, liability protection, governance requirements, and operational flexibility. We handle formations across all entity types: Limited Liability Companies (LLC), S-Corporations, C-Corporations, Professional Corporations (PC), Limited Partnerships (LP), and Limited Liability Partnerships (LLP).",
      },
      {
        heading: "Mergers & Acquisitions",
        body: "Our M&A practice represents buyers, sellers, and investors in transactions of all sizes. We manage every phase of the deal: conducting due diligence investigations, structuring the transaction for optimal tax and liability outcomes, negotiating and drafting definitive agreements (asset purchase agreements, stock purchase agreements, merger agreements), and guiding clients through post-closing integration and regulatory filings. We have particular experience with middle-market transactions in the $1 million to $100 million range.",
      },
      {
        heading: "Corporate Governance & Board Advisory",
        body: "Effective corporate governance protects stakeholders and reduces legal exposure. We advise boards of directors and senior management on fiduciary duties, board composition and committee structure, executive compensation, shareholder relations, and compliance with Sarbanes-Oxley, Dodd-Frank, and exchange listing standards. We also draft and review corporate charters, bylaws, committee charters, and governance policies tailored to your organization's needs.",
      },
      {
        heading: "Shareholder & Operating Agreements",
        body: "Well-drafted governing agreements prevent disputes before they arise. We draft buy-sell provisions, drag-along and tag-along rights, preemptive rights, transfer restrictions, voting agreements, and deadlock resolution mechanisms. When disputes do occur, we represent shareholders in derivative actions, oppression claims, and dissolution proceedings.",
      },
      {
        heading: "Joint Ventures & Strategic Alliances",
        body: "We structure and negotiate joint ventures and strategic alliances across industries, including technology, healthcare, real estate, and professional services. Our attorneys address governance, capital contributions, profit sharing, intellectual property ownership, exit strategies, and dispute resolution in every venture agreement.",
      },
      {
        heading: "Annual Compliance & Reporting",
        body: "Maintaining good standing requires ongoing attention to regulatory filings. We manage annual report preparation and filing, registered agent services, franchise tax compliance, business license renewals, and foreign qualification for companies operating across state lines. Our compliance calendar system ensures no deadline is missed.",
      },
    ],
    relatedServices: ["litigation-disputes", "contract-advisory", "regulatory-compliance"],
    faqs: [
      { q: "What is the best entity type for my business?", a: "The optimal entity type depends on your specific circumstances including ownership structure, tax situation, liability concerns, and growth plans. LLCs offer flexibility and liability protection, while C-Corporations may be preferable if you plan to seek venture capital. We analyze your situation individually and provide a clear recommendation with reasoning." },
      { q: "How long does a typical M&A transaction take?", a: "The timeline varies significantly based on the complexity of the deal. Smaller transactions may close in 60-90 days, while larger or more complex deals can take 6-12 months. Key factors include the scope of due diligence, regulatory approvals required, financing arrangements, and negotiation dynamics between parties." },
      { q: "Do I need a shareholder agreement for a single-owner LLC?", a: "While a single-member LLC does not require a shareholder agreement in the traditional sense, you should still have a comprehensive operating agreement that addresses management structure, succession planning, and what happens upon your death or incapacity. Without it, default state law provisions apply, which may not align with your intentions." },
    ],
  },

  "litigation-disputes": {
    icon: <HiScale size={24} />,
    title: "Litigation & Dispute Resolution",
    slug: "litigation-disputes",
    subtitle: "Commercial Litigation, Arbitration, and Mediation",
    seoTitle: "Business Litigation Attorney — Commercial Disputes & Arbitration",
    seoDesc: "Aggressive representation in commercial litigation, breach of contract, partnership disputes, fraud claims, and civil litigation in state and federal courts. Alternative dispute resolution including arbitration and mediation. Miami Beach, FL.",
    seoKeywords: "commercial litigation attorney Miami, business dispute lawyer Florida, breach of contract litigation, partnership dispute attorney, arbitration lawyer, civil litigation firm, federal court representation",
    intro: "When disputes threaten your business, you need counsel with courtroom experience and strategic judgment. Galagon Solutions LLC represents clients in complex commercial litigation before state and federal courts, arbitration panels, and mediation proceedings. We approach every dispute with a clear strategy — whether that means aggressive litigation or negotiated resolution — always focused on achieving your business objectives.",
    sections: [
      {
        heading: "Breach of Contract & Commercial Torts",
        body: "Contract disputes are the most common form of commercial litigation. We represent plaintiffs and defendants in claims involving breach of contract, breach of fiduciary duty, fraudulent misrepresentation, tortious interference with contract, conversion, and unjust enrichment. Our attorneys analyze the contract language, applicable law, and the factual record to build the strongest possible case for our clients.",
      },
      {
        heading: "Partnership & Shareholder Disputes",
        body: "Internal business disputes can paralyze operations and destroy value. We handle disputes between co-owners, including claims for breach of fiduciary duty, shareholder oppression, minority shareholder rights, partnership dissolution, and disputes over profit distribution. We are skilled at navigating both the legal and interpersonal dynamics that make these cases uniquely challenging.",
      },
      {
        heading: "Business Fraud & Misrepresentation",
        body: "Our litigation team has extensive experience with fraud claims, including securities fraud, wire fraud, consumer fraud, and fraudulent conveyance. We work closely with forensic accountants and investigators to trace assets, reconstruct financial records, and develop evidence for trial or settlement.",
      },
      {
        heading: "Real Estate & Construction Litigation",
        body: "We represent property owners, developers, contractors, and investors in disputes involving purchase and sale agreements, commercial leases, construction defects, mechanic's liens, zoning and land use appeals, and title disputes. Our familiarity with the real estate industry allows us to resolve disputes efficiently.",
      },
      {
        heading: "Alternative Dispute Resolution",
        body: "Not every dispute belongs in court. We are experienced advocates in arbitration and mediation proceedings before organizations including the American Arbitration Association (AAA), JAMS, and FINRA. We also draft arbitration clauses and dispute resolution provisions designed to minimize the cost and disruption of future conflicts.",
      },
      {
        heading: "Appellate Practice",
        body: "When trial outcomes require review, our appellate team provides rigorous analysis and persuasive advocacy before state appellate courts, federal circuit courts of appeal, and the United States Supreme Court. We handle appeals in civil and commercial matters, often taking over from trial counsel to provide a fresh perspective on the legal issues.",
      },
    ],
    relatedServices: ["corporate-law", "contract-advisory", "employment-law"],
    faqs: [
      { q: "How much does commercial litigation cost?", a: "Litigation costs vary widely depending on the complexity of the case, the amount in controversy, and the posture of the opposing party. We offer flexible fee arrangements including hourly billing, flat fees for specific phases, and contingency arrangements in appropriate cases. We provide a detailed budget estimate at the outset of every engagement and update it regularly." },
      { q: "Should I litigate or arbitrate my dispute?", a: "Arbitration can be faster and more confidential than court litigation, but it also limits discovery and appeal rights. The right choice depends on your contract terms, the nature of the dispute, the amount at stake, and your strategic priorities. We analyze these factors and advise on the optimal forum for your specific situation." },
      { q: "How long does a commercial lawsuit take?", a: "In Florida state courts, a typical commercial case takes 12-18 months from filing to trial. Federal cases may move somewhat faster. Cases resolved through arbitration often conclude in 6-12 months. However, every case is different, and early settlement can significantly shorten the timeline." },
    ],
  },

  "regulatory-compliance": {
    icon: <FiClipboard size={24} />,
    title: "Regulatory Compliance",
    slug: "regulatory-compliance",
    subtitle: "SEC, FTC, HIPAA, and Industry-Specific Regulations",
    seoTitle: "Regulatory Compliance Attorney — SEC, FTC, HIPAA & Federal Regulations",
    seoDesc: "Navigate complex federal and state regulations with confidence. SEC and securities compliance, FTC consumer protection, HIPAA healthcare regulations, environmental compliance, and government investigations defense. Miami Beach, FL.",
    seoKeywords: "SEC compliance attorney, FTC regulatory lawyer, HIPAA compliance counsel, securities regulation attorney, government investigation defense, federal regulatory compliance, healthcare law compliance Florida",
    intro: "The regulatory environment facing businesses today is more complex than ever. Galagon Solutions LLC helps clients navigate federal and state regulations with proactive compliance programs, strategic counseling, and vigorous defense when government investigations arise. We translate regulatory complexity into actionable business guidance.",
    sections: [
      {
        heading: "SEC & Securities Regulation",
        body: "We advise public companies, private issuers, investment advisers, and broker-dealers on compliance with the Securities Act of 1933, the Securities Exchange Act of 1934, the Investment Company Act, and the Investment Advisers Act. Our services include preparation and review of SEC filings (10-K, 10-Q, 8-K, proxy statements, registration statements), insider trading compliance programs, Regulation FD compliance, and SEC examination preparation.",
      },
      {
        heading: "FTC Consumer Protection",
        body: "The Federal Trade Commission enforces a broad range of consumer protection laws. We assist businesses with FTC compliance in areas including advertising and marketing substantiation, privacy and data security, telemarketing regulations (TSR), consumer financial protection, and influencer marketing disclosure. When FTC inquiries arise, we manage the response from initial Civil Investigative Demand (CID) through resolution.",
      },
      {
        heading: "HIPAA & Healthcare Compliance",
        body: "Healthcare organizations face unique regulatory challenges. We help covered entities and business associates comply with HIPAA Privacy, Security, and Breach Notification Rules, as well as the HITECH Act, Stark Law, Anti-Kickback Statute, and state healthcare regulations. We conduct compliance audits, draft policies and procedures, and represent clients in OCR investigations and enforcement actions.",
      },
      {
        heading: "Financial Services Regulation",
        body: "Banks, fintech companies, money services businesses, and other financial institutions operate under intensive regulatory scrutiny. We advise on compliance with FINRA rules, CFTC regulations, BSA/AML requirements, state money transmitter laws, and consumer financial protection regulations administered by the CFPB. Our experience includes regulatory examinations, enforcement defense, and licensing applications.",
      },
      {
        heading: "Government Investigations & Enforcement Defense",
        body: "When government agencies investigate, the response in the first 48 hours often determines the outcome. We represent companies and individuals in investigations by the SEC, FTC, DOJ, HHS-OIG, and state attorneys general. Our approach combines aggressive advocacy with strategic cooperation to achieve the best possible resolution — whether that means declination, settlement, or trial.",
      },
      {
        heading: "Compliance Program Development & Training",
        body: "An effective compliance program is your first line of defense. We design, implement, and assess compliance programs tailored to your industry, risk profile, and organizational culture. Services include risk assessments, policy drafting, internal controls design, compliance training for employees and leadership, whistleblower hotline implementation, and ongoing program monitoring and auditing.",
      },
    ],
    relatedServices: ["risk-management", "corporate-law", "litigation-disputes"],
    faqs: [
      { q: "What triggers an SEC investigation?", a: "SEC investigations can be triggered by whistleblower tips, trading surveillance systems, news reports, referrals from other regulators, or routine examinations. Many investigations begin informally with a request for voluntary production of documents. Early engagement of experienced counsel is critical to protecting your interests from the outset." },
      { q: "Does my small business need a compliance program?", a: "Yes. While the scope and complexity of your compliance program should be proportionate to your size and risk profile, every business benefits from having clear policies on key compliance areas such as data privacy, anti-corruption, employment practices, and record-keeping. An effective program can prevent violations and serve as a mitigating factor if issues arise." },
      { q: "What are the penalties for HIPAA violations?", a: "HIPAA penalties range from $100 to $50,000 per violation, with a calendar-year maximum of $1.5 million per violation category. Factors affecting the penalty include the level of culpability, the nature and extent of the violation, and the organization's history of prior compliance. Criminal penalties can also apply for knowing violations." },
    ],
  },

  "risk-management": {
    icon: <FiShield size={24} />,
    title: "Risk Management & Advisory",
    slug: "risk-management",
    subtitle: "Enterprise Risk Assessment, Crisis Planning, and Insurance Advisory",
    seoTitle: "Risk Management Legal Services — Enterprise Risk & Crisis Planning",
    seoDesc: "Proactive legal risk management for businesses: enterprise risk assessment, internal policy development, crisis management planning, cybersecurity risk advisory, and insurance coverage analysis. Protect your organization. Miami Beach, FL.",
    seoKeywords: "enterprise risk management attorney, crisis management legal services, business risk assessment, cybersecurity legal risk, insurance coverage lawyer, corporate policy development, business continuity planning attorney",
    intro: "Risk is inherent in every business decision. Galagon Solutions LLC helps organizations identify, assess, and mitigate legal and operational risks before they become crises. Our risk advisory practice combines legal expertise with enterprise risk management frameworks to protect your people, assets, and reputation.",
    sections: [
      {
        heading: "Enterprise Risk Assessment",
        body: "We conduct comprehensive risk assessments that identify legal, regulatory, operational, financial, and reputational risks across your organization. Our methodology draws on COSO and ISO 31000 frameworks, adapted to your industry and organizational structure. Deliverables include a risk register, heat maps, prioritized mitigation recommendations, and an implementation roadmap with measurable milestones.",
      },
      {
        heading: "Internal Policy & Procedure Development",
        body: "Clear policies and procedures are the foundation of risk management. We draft and review employee handbooks, codes of conduct, anti-corruption policies, data privacy policies, social media guidelines, vendor management policies, and whistleblower procedures. Every policy is customized to your organization's culture and operations — we do not use one-size-fits-all templates.",
      },
      {
        heading: "Crisis Management & Incident Response",
        body: "When a crisis hits, preparation determines outcomes. We help organizations develop crisis management plans that address data breaches, workplace violence, product recalls, regulatory raids, executive misconduct allegations, and natural disasters. Our plans include clear escalation protocols, communication templates, legal hold procedures, and coordination with public relations professionals, forensic experts, and law enforcement.",
      },
      {
        heading: "Cybersecurity & Data Privacy Risk",
        body: "Data breaches and privacy violations can result in significant legal liability, regulatory penalties, and reputational damage. We advise on cybersecurity governance, incident response planning, vendor risk management, cyber insurance placement, and compliance with evolving privacy laws including state comprehensive privacy statutes, sector-specific regulations, and the EU GDPR for organizations with international operations.",
      },
      {
        heading: "Insurance Coverage Analysis & Optimization",
        body: "Insurance is a critical risk transfer mechanism, but policies are complex and gaps are common. We review your insurance portfolio — D&O, E&O, cyber, general liability, property, employment practices, and key person coverage — to identify coverage gaps and recommend enhancements. When claims arise, we advocate for coverage and negotiate with carriers to maximize recovery.",
      },
      {
        heading: "Business Continuity & Succession Planning",
        body: "Disruptions happen. We help businesses develop continuity plans that address key person dependency, supply chain interruption, facility loss, and technology failure. For closely held businesses, we also advise on ownership succession planning, including buy-sell agreements, key person insurance, and leadership transition strategies that preserve enterprise value.",
      },
    ],
    relatedServices: ["regulatory-compliance", "corporate-law", "employment-law"],
    faqs: [
      { q: "How is legal risk management different from insurance?", a: "Insurance transfers financial risk to a third party, while legal risk management seeks to prevent losses from occurring in the first place. The two are complementary. An effective program identifies risks, implements controls to reduce their likelihood and impact, transfers residual risk through insurance, and maintains response plans for events that occur despite preventive measures." },
      { q: "How often should we update our risk assessment?", a: "We recommend a full risk assessment annually, with quarterly reviews of high-priority risks and ad hoc assessments when significant changes occur — such as entering a new market, launching a major product, M&A activity, or changes in the regulatory landscape. Risk management is not a one-time project but an ongoing discipline." },
      { q: "What is the cost of not having a crisis management plan?", a: "The cost of unpreparedness can be catastrophic. Studies show that companies without crisis plans experience 2-3 times greater financial impact from adverse events and take significantly longer to recover their market reputation. Beyond direct costs — legal fees, regulatory penalties, and lost revenue — the indirect costs of reputational damage and management distraction often exceed the direct impact." },
    ],
  },

  "employment-law": {
    icon: <FiUsers size={24} />,
    title: "Employment Law",
    slug: "employment-law",
    subtitle: "Wage & Hour, Discrimination Defense, and Workplace Policies",
    seoTitle: "Employment Law Attorney — Wage & Hour, Discrimination Defense",
    seoDesc: "Full-spectrum employment law services for employers: wage and hour compliance, discrimination and harassment defense, workplace investigations, employee handbook development, and EEOC representation. Miami Beach, FL.",
    seoKeywords: "employment law attorney Miami, wage and hour compliance lawyer, discrimination defense attorney, workplace investigation counsel, employee handbook development, EEOC representation, non-compete agreement lawyer Florida",
    intro: "Employment law is one of the most dynamic and heavily regulated areas of legal practice. Galagon Solutions LLC represents employers across the full spectrum of employment law matters, from proactive compliance counseling to aggressive litigation defense. We help you build workplaces that attract talent while minimizing legal exposure.",
    sections: [
      {
        heading: "Wage & Hour Compliance",
        body: "Wage and hour claims are the most frequently filed type of employment litigation in the United States. We help employers comply with the Fair Labor Standards Act (FLSA), state wage payment laws, and local ordinances governing minimum wage, overtime, meal and rest breaks, and pay frequency. Our services include classification audits (exempt vs. non-exempt, employee vs. independent contractor), commission and bonus plan review, and defense of DOL investigations and collective actions.",
      },
      {
        heading: "Discrimination & Harassment Defense",
        body: "We defend employers against claims of discrimination and harassment under Title VII of the Civil Rights Act, the Americans with Disabilities Act (ADA), the Age Discrimination in Employment Act (ADEA), the Family and Medical Leave Act (FMLA), and analogous state laws. Our attorneys represent clients before the EEOC, state fair employment agencies, and in federal and state court litigation. We also conduct anti-harassment and anti-discrimination training for managers and employees.",
      },
      {
        heading: "Workplace Investigations",
        body: "When allegations of misconduct arise, a prompt and thorough investigation is essential. We conduct independent workplace investigations into complaints of harassment, discrimination, retaliation, fraud, and ethical violations. Our investigations are designed to withstand scrutiny in subsequent litigation or agency proceedings, and we provide clear, well-documented findings and remediation recommendations.",
      },
      {
        heading: "Employee Handbook & Policy Development",
        body: "A well-crafted employee handbook is both a compliance tool and a cultural document. We draft and review handbooks covering at-will employment, equal employment opportunity, anti-harassment, reasonable accommodation, leave policies (FMLA, sick leave, PTO), remote work, social media, and discipline procedures. Policies are updated to reflect changes in federal, state, and local law.",
      },
      {
        heading: "Restrictive Covenants & Trade Secrets",
        body: "Protecting your competitive advantage requires carefully drafted agreements. We prepare non-compete, non-solicitation, and confidentiality agreements that are enforceable under applicable law. When disputes arise, we litigate on behalf of employers seeking to enforce restrictive covenants and defend against claims of misappropriation of trade secrets under the Defend Trade Secrets Act and state law.",
      },
      {
        heading: "Agency Representation & Administrative Proceedings",
        body: "We represent employers in administrative proceedings before the EEOC, Department of Labor (DOL), Occupational Safety and Health Administration (OSHA), National Labor Relations Board (NLRB), and state workforce agencies. Our approach emphasizes early case assessment and strategic resolution — whether that means negotiated settlement, mediation, or vigorous defense at hearing.",
      },
    ],
    relatedServices: ["litigation-disputes", "risk-management", "contract-advisory"],
    faqs: [
      { q: "Can I classify a worker as an independent contractor?", a: "The classification test varies by jurisdiction and the specific legal context. The DOL uses an economic realities test, while the IRS applies a multi-factor control test, and state tests may differ further. Misclassification carries significant risks including back wages, overtime, tax liability, and penalties. We recommend an individualized assessment of each worker relationship before determining classification." },
      { q: "When should we update our employee handbook?", a: "We recommend reviewing your handbook at least annually and updating it whenever there are material changes in employment law, company policy, or business operations. Many jurisdictions now require specific policy content, and failure to maintain current policies can weaken your legal defenses. We offer handbook audit and update services on a fixed-fee basis." },
      { q: "What should we do when we receive an EEOC charge?", a: "Contact counsel immediately. The EEOC charge initiates a legal process with strict deadlines. Do not communicate directly with the charging party about the allegations, and preserve all potentially relevant documents. We manage the entire response process — position statement preparation, document production, witness interviews, and mediation — to position the case for the best possible outcome." },
    ],
  },

  "contract-advisory": {
    icon: <FiCheck size={24} />,
    title: "Contract Law & Advisory",
    slug: "contract-advisory",
    subtitle: "Commercial Contracts, Licensing, and Vendor Agreements",
    seoTitle: "Contract Attorney — Commercial Agreements, Licensing & Negotiation",
    seoDesc: "Strategic contract law services: drafting, review, and negotiation of commercial agreements, vendor contracts, NDAs, licensing arrangements, and service agreements. Protect your business interests. Miami Beach, FL.",
    seoKeywords: "contract lawyer Miami, commercial contract drafting attorney, NDA agreement lawyer, licensing attorney, vendor contract negotiation, service agreement counsel, business contract review Florida",
    intro: "Contracts are the operating system of commerce. Every agreement your business enters — whether with customers, vendors, employees, or partners — creates rights, obligations, and potential liabilities. Galagon Solutions LLC provides sophisticated contract counsel that protects your interests, minimizes risk, and supports your business objectives.",
    sections: [
      {
        heading: "Commercial Contract Drafting & Review",
        body: "We draft, review, and negotiate a wide range of commercial agreements including master service agreements (MSAs), statements of work (SOWs), purchase and sale agreements, distribution agreements, supply agreements, and consulting agreements. Our approach is both thorough and practical — we focus on the terms that matter most to your business and negotiate effectively to achieve them.",
      },
      {
        heading: "Vendor & Supplier Agreements",
        body: "Your relationships with vendors and suppliers are critical to your operations. We negotiate agreements that clearly define scope of work, performance standards, delivery schedules, payment terms, indemnification obligations, limitation of liability, insurance requirements, and termination rights. We also advise on vendor management frameworks for organizations with large supplier networks subject to regulatory oversight.",
      },
      {
        heading: "Non-Disclosure & Confidentiality Agreements",
        body: "NDAs are often the first legal document exchanged in a business relationship. We draft mutual and unilateral NDAs tailored to the specific context — M&A due diligence, joint venture exploration, employment relationships, or vendor evaluations. Our NDAs include provisions addressing the Defend Trade Secrets Act, residuals clauses, and non-solicitation restrictions where appropriate.",
      },
      {
        heading: "Licensing & Intellectual Property Agreements",
        body: "Technology, content, and brand assets require careful licensing. We negotiate software license agreements, SaaS subscription agreements, technology transfer agreements, patent and trademark licenses, content licensing agreements, and franchise agreements. We ensure that grant clauses, license scope, exclusivity provisions, royalty structures, and termination rights are clearly defined and enforceable.",
      },
      {
        heading: "Service Level Agreements",
        body: "When engaging technology and service providers, SLAs define the performance standards you expect. We craft SLAs with measurable metrics, clear remedies for service failures (credits, termination rights, liquidated damages), and governance structures that ensure ongoing accountability. We have particular experience with SLAs for cloud services, managed IT, and business process outsourcing.",
      },
      {
        heading: "Contract Lifecycle Management",
        body: "For organizations managing large contract portfolios, we help design and implement contract lifecycle management (CLM) systems and processes. This includes contract templates and playbooks, approval workflows, obligation tracking, renewal management, and compliance monitoring. A well-designed CLM system reduces risk, captures value, and frees legal resources for higher-value work.",
      },
    ],
    relatedServices: ["corporate-law", "litigation-disputes", "risk-management"],
    faqs: [
      { q: "What is the difference between a mutual and unilateral NDA?", a: "A mutual NDA (also called a bilateral NDA) protects confidential information disclosed by both parties. A unilateral NDA protects information disclosed by only one party. Mutual NDAs are typical in M&A discussions, joint venture explorations, and strategic partnerships where both sides share sensitive information. Unilateral NDAs are common when engaging contractors or consultants who will receive your confidential information." },
      { q: "How long should contract review take?", a: "For standard commercial agreements, we typically complete initial review within 3-5 business days. More complex agreements may require 5-10 business days. Rush review is available for time-sensitive matters. We provide clear timelines at the start of every engagement and communicate proactively if any delays arise." },
      { q: "Do I really need a written contract for small transactions?", a: "Yes. While oral contracts can be enforceable, they create significant uncertainty about the terms, scope, and remedies available if something goes wrong. Even for small transactions, a clearly written agreement — even a simple one — protects both parties and prevents misunderstandings. The cost of drafting a proper agreement is almost always less than the cost of litigating a dispute over an oral agreement." },
    ],
  },
};

export default practiceAreas;
