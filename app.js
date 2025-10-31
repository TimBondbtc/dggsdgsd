// AlpenAgent - Premium Interactive JavaScript

// Language translations
const translations = {
  de: {
    'nav-solutions': 'Lösungen',
    'nav-how': 'Funktionsweise',
    'nav-results': 'Ergebnisse',
    'nav-faq': 'FAQ',
    'nav-contact': 'Kontakt',
    'cta-contact': '7 Tage kostenlos testen',
    'cta-demo': 'Demo anfordern',
    'cta-whatsapp': 'Whatsapp',
    'hero-title': 'Nie wieder verpasste Anrufe',
    'hero-subtitle': 'Mehrsprachige KI-Rezeption für Schweizer KMU. 24/7 mit Übergabe an Mitarbeitende. Inbetriebnahme in 7 Tagen.',
    'badge-24-7': '24/7-Antwort',
    'badge-compliant': 'Schweizer Datenschutzkonform',
    'problem-1-title': 'Verpasste Anrufe',
    'problem-1-text': 'KMU beantworten nur etwa 38 % der eingehenden Anrufe; 24 % erhalten überhaupt keine Antwort. Voicemail erreicht nur einen kleinen Teil der Anrufer.',
    'problem-2-title': 'Schnelle Antwort',
    'problem-2-text': 'Antworten Sie innerhalb von 5 Minuten: Die Chance auf eine Kontaktaufnahme ist 100-mal höher und die Chance auf eine Qualifizierung 21-mal höher als nach 30 Minuten. Antworten innerhalb von 1 Minute führen zu einer um ≈391 % höheren Konvertierung.',
    'problem-3-title': '24/7 Verfügbarkeit',
    'problem-3-text': 'Anfragen außerhalb der Geschäftszeiten werden immer noch erfolgreich bearbeitet, wenn sie schnell beantwortet werden. Durch die sofortige Reaktion werden Leads geschützt, die Sie verpassen würden, wenn niemand im Dienst ist.',
    'cta-calculate': 'Verlust berechnen',
    'study-1-text': '"Bei Unternehmen, die innerhalb einer Stunde Kontakt mit potenziellen Kunden aufnahmen, war die Wahrscheinlichkeit, diese zu qualifizieren, fast siebenmal höher als bei Unternehmen, die länger warteten."',
    'study-1-source': 'Harvard Business Review',
    'study-2-text': '"Die Kontaktchancen sind 100-mal höher und die Qualifikation 21-mal höher, wenn innerhalb von 5 Minuten geantwortet wird, im Vergleich zu 30 Minuten. Ein Anruf innerhalb von 1 Minute erhöht die Konvertierungswahrscheinlichkeit von Interessenten um 391 %."',
    'study-2-source': 'Hubspot',
    'comparison-title': 'Wie sich Ihr Service mit AlpenAgent verändert',
    'comparison-features': 'Merkmale',
    'comparison-now': 'Vor',
    'comparison-current-badge': 'Aktuell',
    'comparison-alpen': 'Mit AlpenAgent',
    'comparison-alpen-badge': 'Empfohlen',
    'comp-feature-1': 'Sofortige Antwort 24/7',
    'comp-feature-2': 'Mehrsprachig DE/EN/FR/IT',
    'comp-feature-3': 'Eskalation an Menschen',
    'comp-feature-4': 'Anfrage-Erfassung und Rückruf',
    'comp-feature-5': 'Feste Kosten ausserhalb der Geschäftszeiten',
    'comp-status-no': 'Nicht verfügbar',
    'comp-status-yes': 'Verfügbar',
    'how-title': 'Wie es funktioniert',
    'step-1-title': 'Pick-up <1s',
    'step-1-text': 'Sprache und Anrufzweck erkennen',
    'step-2-title': 'Antwort & Terminwunsch',
    'step-2-text': 'Daten erfassen, Bestätigung senden',
    'step-3-title': 'Übergabe',
    'step-3-text': 'Verbindung zu Mitarbeiter oder Ticket erstellen',
    'use-cases-title': 'Anwendungsfälle',
    'use-case-1-title': 'Zahnärzte',
    'use-case-1-benefit-1': 'Reduziert No-Shows um 40%',
    'use-case-1-benefit-2': 'Erfasst Notfälle nach Feierabend',
    'use-case-1-benefit-3': 'Basis-Triage ohne Diagnose',
    'use-case-2-title': 'Hotels/Restaurants',
    'use-case-2-benefit-1': 'Buchungen nach 18:00',
    'use-case-2-benefit-2': 'Mehrsprachige Gästebetreuung',
    'use-case-2-benefit-3': 'Sanfter Upsell',
    'use-case-3-title': 'Werkstatt/Service',
    'use-case-3-benefit-1': 'Alle Anfragen erfasst',
    'use-case-3-benefit-2': 'Status-Updates',
    'use-case-3-benefit-3': 'Nie wieder \'besetzt\'',
    'use-cases-disclaimer': 'Szenarios werden für jede Branche individuell angepasst',
    'other-agents-title': 'Lösungen über die Rezeption hinaus',
    'agent-1': 'Rezensionssammler',
    'agent-2': 'No-Show-Killer',
    'agent-3': 'WhatsApp/SMS-Antwortender',
    'agent-4': 'Lead-Qualifizierer',
    'agent-5': 'Concierge außerhalb der Geschäftszeiten',
    'agent-6': 'Auftrags-/Reparaturstatus-Bot',
    'agent-7': 'Überlauf IVR',
    'agent-8': 'Rückrufplaner',
    'other-agents-note': 'Wir besprechen Ihre Problemstelle und entwickeln einen massgeschneiderten Agenten für Ihren Prozess',
    'calculator-title': 'Berechnen Sie Ihre Verluste',
    'calc-calls-month': 'Anrufe pro Monat',
    'calc-missed-percent': 'Verpasste Anrufe %',
    'calc-conversion': 'Konversionsrate %',
    'calc-avg-value': 'Durchschn. Auftragswert CHF',
    'calc-result-loss': 'Potentieller Jahresverlust:',
    'calc-result-recovery': 'Mögliche Rückgewinnung:',
    'calc-disclaimer': 'Berechnungen sind Richtwerte basierend auf Branchenstudien',
    'compliance-1-title': 'Schweizer Datenschutz',
    'compliance-1-text': 'FADP/DSG konform',
    'compliance-2-title': 'Aufnahmerichtlinie',
    'compliance-2-text': 'Nach Kundenreglement mit Vorabinformation',
    'compliance-3-title': 'Notfalleskalation',
    'compliance-3-text': 'Sofortige Weiterleitung an Menschen',
    'faq-title': 'Häufig gestellte Fragen',
    'faq-1-q': 'Welche Sprachen werden unterstützt?',
    'faq-1-a': 'Die KI antwortet auf Deutsch (Standard: Hochdeutsch), Französisch, Italienisch und Englisch. Sie kann Schweizerdeutsch höflich auf Hochdeutsch umleiten.',
    'faq-2-q': 'Muss ich meine Telefonnummer ändern?',
    'faq-2-a': 'Nein. Wir leiten Ihre bestehende Nummer einfach per SIP- oder PBX-Routing an den KI-Agenten weiter. Ihre Kunden wählen weiterhin dieselbe Nummer.',
    'faq-3-q': 'Wie lange dauert die Einrichtung?',
    'faq-3-a': 'Eine Demo kann in 1–2 Tagen fertig sein. Eine vollständige Produktionseinrichtung, einschließlich Kalender- und CRM-Integration, dauert in der Regel etwa eine Woche.',
    'faq-4-q': 'Ist eine Terminbuchung möglich?',
    'faq-4-a': 'Ja. Die KI kann Ihren Google/Outlook-Kalender prüfen und freie Termine vorschlagen. Bestätigte Anfragen werden für Ihre Mitarbeiter als „Ausstehend durch KI“ protokolliert.',
    'faq-5-q': 'Wie funktioniert die Übergabe an Menschen?',
    'faq-5-a': 'Der Anrufer kann jederzeit nach einem Mitarbeiter fragen oder die „0“ drücken. Ist niemand frei, protokolliert das System eine Rückrufanfrage.',
    'faq-6-q': 'Werden Anrufe aufgezeichnet?',
    'faq-6-a': 'Standardmäßig nicht. Wenn eine Aufzeichnung erforderlich ist, hört der Anrufer zunächst eine Zustimmungserklärung. Die Aufbewahrung ist konfigurierbar (z. B. automatische Löschung nach 30 Tagen).',
    'faq-7-q': 'Wie sicher sind meine Daten?',
    'faq-7-a': 'Alle Daten werden gemäß dem Schweizer Datenschutzgesetz verarbeitet. Es werden nur minimale personenbezogene Daten gespeichert. Protokolle können in schweizerisch/EU-konformen Speichermedien aufbewahrt werden.',
    'faq-8-q': 'Für welche Branchen ist es geeignet?',
    'faq-8-a': 'Dies gilt insbesondere für Kliniken, Zahnärzte, Hotels, Restaurants, Salons und Dienstleister, bei denen jeder verpasste Anruf Umsatzeinbußen bedeutet.',
    'faq-9-q': 'Was kostet der Service?',
    'faq-9-a': 'Typische Kunden zahlen weniger als die Kosten für eine Teilzeit-Rezeptionistin: Ab 499 CHF/Monat, je nach Ausstattung.',
    'faq-10-q': 'Was sind die nächsten Schritte?',
    'faq-10-a': 'Buchen Sie einen Demo-Anruf. Wir zeigen Ihnen, wie es mit Ihrer eigenen Nummer funktioniert, und richten in weniger als einer Woche einen Piloten ein.',
    'founder-title': 'Gründer & CEO',
    'founder-bio': 'Seit 4 Jahren im Berner Oberland. Arbeite mit KI-Automatisierung seit mehreren Jahren, Fokus auf messbare Ergebnisse für KMU. AlpenAgent verbindet pragmatisches Engineering mit lokaler Verantwortung: klare Ziele, transparente Prozesse, saubere Umsetzung nach Schweizer Standards.',
    'contact-title': 'Kontakt',
    'form-name': 'Name',
    'form-company': 'Unternehmen',
    'form-email': 'E-Mail',
    'form-phone': 'Telefon',
    'form-message': 'Nachricht',
    'form-industry-select': 'Branche auswählen',
    'form-industry-dental': 'Zahnarzt',
    'form-industry-hotel': 'Hotel/Restaurant',
    'form-industry-service': 'Werkstatt/Service',
    'form-industry-legal': 'Anwaltskanzlei',
    'form-industry-medical': 'Arztpraxis',
    'form-industry-realestate': 'Immobilien',
    'form-industry-other': 'Andere',
    'form-consent': 'Ich stimme der Kontaktaufnahme zu und habe die <a href="#privacy">Datenschutzerklärung</a> gelesen',
    'form-submit': 'Rückruf innerhalb von 24h',
    'footer-privacy': 'Privacy Policy',
    'footer-imprint': 'Impressum',
    'footer-copyright': '© 2025 AlpenAgent. Alle Rechte vorbehalten.',
    'loading-text': 'AlpenAgent wird geladen...',
    'privacy-title': 'Privacy Policy',
    'privacy-intro': 'This privacy notice explains the nature, scope, and purposes of processing personal data on this website and as part of our services.',
    'privacy-controller-title': 'Controller',
    'privacy-controller': 'AlpenAgent (Tymofii Bondar)',
    'privacy-data-title': 'Data We Process',
    'privacy-data': 'Contact details; communication content and metadata (date/time, phone numbers); <br>appointment/booking and billing data; website usage data (if analytics/cookies are <br>enabled).',
    'privacy-purpose-title': 'Purposes of Processing',
    'privacy-purpose-1': 'Provision of AI reception/telephony services',
    'privacy-purpose-2': 'Customer support and communication',
    'privacy-purpose-3': 'Service improvement and IT security',
    'privacy-purpose-4': 'Compliance with legal obligations',
    'privacy-rights-title': 'Your Rights',
    'privacy-rights': 'You have rights of access, rectification, erasure, restriction, data portability, and <br>objection. To exercise your rights, contact: contact@alpenagent.ch. Supervisory <br>authority: Federal Data Protection and Information Commissioner (FDPIC).',
    'privacy-security-title': 'Security & Transparency',
    'privacy-security': 'Retention: We retain communication and log data only as long as required for contract <br>performance, support, or legal obligations. Call recordings are kept only with your <br>explicit consent and for defined periods.<br>We process data under the Swiss Federal Act on Data Protection (nFADP). Logs may be <br>stored in CH/EU; details and updates are provided in this notice.<br>Version: As of: 05 Oct 2025',
    'imprint-title': 'Imprint',
    'imprint-company-title': 'Company',
    'imprint-company': 'AlpenAgent – Tymofii Bondar',
    'imprint-contact-title': 'Contact',
    'imprint-contact': 'E-mail: contact@alpenagent.ch',
    'imprint-responsible-title': 'Responsible for Content',
    'imprint-responsible': 'Tymofii Bondar',
    'imprint-disclaimer-title': 'Disclaimer',
    'imprint-disclaimer': 'The contents of this website are created with great care. We do not guarantee accuracy, <br>completeness, or timeliness. We reserve the right to make changes at any time.<br>& SLA<br>One time setup + m onthly subscription plus any usage -based charges (if agreed).<br>All customer data is handled confidentially and processed according to the Privacy<br>Liability is limited to typical, foreseeable damages. We are not liable for outages or <br>errors of external providers (telephony, hosting, integrations).',
    'imprint-copyright-title': 'Copyright',
    'imprint-copyright': 'All content on this website is protected by Swiss copyright law.<br>Swiss law applies. Place of jurisdiction: Canton of Bern.<br>Version: As of: 05 Oct 2025'
  },
  en: {
    'nav-solutions': 'Solutions',
    'nav-how': 'How it works',
    'nav-results': 'Results',
    'nav-faq': 'FAQ',
    'nav-contact': 'Contact',
    'cta-contact': '7 days free trial',
    'cta-demo': 'Request demo',
    'cta-whatsapp': 'Whatsapp',
    'hero-title': 'Never miss a call again',
    'hero-subtitle': 'Multilingual AI reception for Swiss SMEs. 24/7 with handoff to staff. Setup in 7 days.',
    'badge-24-7': '24/7 Response',
    'badge-compliant': 'Swiss data-protection compliant',
    'problem-1-title': 'Missed Calls',
    'problem-1-text': 'SMBs answer only ~38% of inbound calls; 24% get no response at all. Voicemail captures a minority of callers.',
    'problem-2-title': 'Fast Response',
    'problem-2-text': 'Respond within 5 minutes: odds to contact are 100× and to qualify 21× higher vs 30 minutes. Within 1 minute responses see ≈391% higher conversion.',
    'problem-3-title': '24/7 Availability',
    'problem-3-text': 'After-hours inquiries still convert if answered quickly; instant response protects leads you’d miss when no one’s on duty.',
    'cta-calculate': 'Calculate losses',
    'study-1-text': '"Firms that contacted leads within an hour were nearly 7× more likely to qualify the lead than those who waited longer."',
    'study-1-source': 'Harvard Business Review',
    'study-2-text': '"Odds of contact are 100×, and qualification 21×, higher when responding in 5 minutes vs 30 minutes; calling within 1 minute makes prospects 391% more likely to convert"',
    'study-2-source': 'Hubspot',
    'comparison-title': 'How Your Service Transforms with AlpenAgent',
    'comparison-features': 'Features',
    'comparison-now': 'Before',
    'comparison-current-badge': 'Current',
    'comparison-alpen': 'With AlpenAgent',
    'comparison-alpen-badge': 'Recommended',
    'comp-feature-1': 'Instant 24/7 response',
    'comp-feature-2': 'Multilingual DE/EN/FR/IT',
    'comp-feature-3': 'Escalation to humans',
    'comp-feature-4': 'Request capture and callback',
    'comp-feature-5': 'Fixed costs outside business hours',
    'comp-status-no': 'Not available',
    'comp-status-yes': 'Available',
    'how-title': 'How it works',
    'step-1-title': 'Pick-up <1s',
    'step-1-text': 'Detect language and call purpose',
    'step-2-title': 'Response & Appointment',
    'step-2-text': 'Capture data, send confirmation',
    'step-3-title': 'Handoff',
    'step-3-text': 'Connect to staff or create ticket',
    'use-cases-title': 'Use Cases',
    'use-case-1-title': 'Dentists',
    'use-case-1-benefit-1': 'Reduces no-shows by 40%',
    'use-case-1-benefit-2': 'Captures emergencies after hours',
    'use-case-1-benefit-3': 'Basic triage without diagnosis',
    'use-case-2-title': 'Hotels/Restaurants',
    'use-case-2-benefit-1': 'Bookings after 6 PM',
    'use-case-2-benefit-2': 'Multilingual guest service',
    'use-case-2-benefit-3': 'Gentle upselling',
    'use-case-3-title': 'Workshop/Service',
    'use-case-3-benefit-1': 'All requests captured',
    'use-case-3-benefit-2': 'Status updates',
    'use-case-3-benefit-3': 'Never \'busy\' again',
    'use-cases-disclaimer': 'Scenarios are customized for each industry',
    'other-agents-title': 'Solutions beyond reception',
    'agent-1': 'Review Collector',
    'agent-2': 'No-Show Killer',
    'agent-3': 'WhatsApp/SMS Responder',
    'agent-4': 'Lead Qualifier',
    'agent-5': 'After-Hours Concierge',
    'agent-6': 'Order/Repair Status Bot',
    'agent-7': 'Overflow IVR',
    'agent-8': 'Call-Back Scheduler',
    'other-agents-note': 'We discuss your pain points and build a custom agent for your process',
    'calculator-title': 'Calculate Your Losses',
    'calc-calls-month': 'Calls per month',
    'calc-missed-percent': 'Missed calls %',
    'calc-conversion': 'Conversion rate %',
    'calc-avg-value': 'Avg. order value CHF',
    'calc-result-loss': 'Potential annual loss:',
    'calc-result-recovery': 'Possible recovery:',
    'calc-disclaimer': 'Calculations are estimates based on industry studies',
    'compliance-1-title': 'Swiss Data Protection',
    'compliance-1-text': 'FADP/DSG compliant',
    'compliance-2-title': 'Recording Policy',
    'compliance-2-text': 'According to client regulations with prior notice',
    'compliance-3-title': 'Emergency Escalation',
    'compliance-3-text': 'Immediate forwarding to humans',
    'faq-title': 'Frequently Asked Questions',
    'faq-1-q': 'Which languages are supported?',
    'faq-1-a': 'The AI answers in German (default, Hochdeutsch), French, Italian, and English. It can politely redirect Swiss-German into Hochdeutsch.',
    'faq-2-q': 'Do I need to change my phone number?',
    'faq-2-a': 'No. We simply forward your existing number to the AI agent using SIP or PBX routing. Your customers still dial the same number.',
    'faq-3-q': 'How long does setup take?',
    'faq-3-a': 'A demo can be ready in 1–2 days. A full production setup, including calendar and CRM integration, usually takes about a week.',
    'faq-4-q': 'Is appointment booking possible?',
    'faq-4-a': 'Yes. The AI can check your Google/Outlook calendar and suggest free slots. Confirmed requests are logged as “Pending by AI” for your staff.',
    'faq-5-q': 'How does handoff to humans work?',
    'faq-5-a': 'At any point the caller can ask for a staff member or press “0.” If no one is free, the system logs a callback request.',
    'faq-6-q': 'Are calls recorded?',
    'faq-6-a': 'By default, no. If recording is required, the caller hears a consent notice first. Retention is configurable (e.g. auto-delete after 30 days).',
    'faq-7-q': 'How secure is my data?',
    'faq-7-a': 'All data is processed under Swiss FADP. Minimal personal data is stored. Logs can be kept in Swiss/EU-compliant storage.',
    'faq-8-q': 'Which industries is it suitable for?',
    'faq-8-a': 'Especially clinics, dentists, hotels, restaurants, salons, and service providers where every missed call means lost revenue.',
    'faq-9-q': 'What does the service cost?',
    'faq-9-a': 'Typical clients pay less than the cost of one part-time receptionist: Starting from 499 CHF/month depending on features.',
    'faq-10-q': 'What are the next steps?',
    'faq-10-a': 'Book a demo call. We’ll show how it works with your own number, and set up a pilot in less than a week.',
    'founder-title': 'Founder & CEO',
    'founder-bio': '4 years in the Bernese Oberland. Working with AI automation for several years, focus on measurable results for SMEs. AlpenAgent combines pragmatic engineering with local responsibility: clear goals, transparent processes, clean implementation according to Swiss standards.',
    'contact-title': 'Contact',
    'form-name': 'Name',
    'form-company': 'Company',
    'form-email': 'Email',
    'form-phone': 'Phone',
    'form-message': 'Message',
    'form-industry-select': 'Select industry',
    'form-industry-dental': 'Dentist',
    'form-industry-hotel': 'Hotel/Restaurant',
    'form-industry-service': 'Workshop/Service',
    'form-industry-legal': 'Law Firm',
    'form-industry-medical': 'Medical Practice',
    'form-industry-realestate': 'Real Estate',
    'form-industry-other': 'Other',
    'form-consent': 'I agree to be contacted and have read the <a href="#privacy">privacy policy</a>',
    'form-submit': 'Callback within 24h',
    'footer-privacy': 'Privacy',
    'footer-imprint': 'Imprint',
    'footer-copyright': '© 2025 AlpenAgent. All rights reserved.',
    'loading-text': 'AlpenAgent is loading...',
    'privacy-title': 'Privacy Policy',
    'privacy-intro': 'This privacy policy explains the nature, scope and purpose of processing personal data within our online offering and related websites.',
    'privacy-controller-title': 'Controller',
    'privacy-controller': 'AlpenAgent<br>Switzerland<br>Contact only via contact form',
    'privacy-data-title': 'Collection and Processing of Data',
    'privacy-data': 'We collect and use personal data only to the extent permitted by law or if you consent to data collection. Personal data means all information that serves to identify your person.',
    'privacy-purpose-title': 'Purposes of Data Processing',
    'privacy-purpose-1': 'Provision of AI reception services',
    'privacy-purpose-2': 'Customer support and communication',
    'privacy-purpose-3': 'Improvement of our services',
    'privacy-purpose-4': 'Compliance with legal obligations',
    'privacy-rights-title': 'Your Rights',
    'privacy-rights': 'You have the right to information, correction, deletion, restriction of processing, objection and data portability. For complaints, contact the Federal Data Protection and Information Commissioner (FDPIC).',
    'privacy-security-title': 'Data Security',
    'privacy-security': 'All data is stored on servers in Switzerland and protected by state-of-the-art security technologies. We comply with Swiss data protection laws (FADP/DSG).',
    'imprint-title': 'Imprint',
    'imprint-company-title': 'Company',
    'imprint-company': 'AlpenAgent<br>AI Reception Services<br>Switzerland',
    'imprint-contact-title': 'Contact',
    'imprint-contact': 'Contact exclusively via the contact form on this website.',
    'imprint-responsible-title': 'Responsible for content',
    'imprint-responsible': 'Tymofii Bondar, Founder & CEO',
    'imprint-disclaimer-title': 'Disclaimer',
    'imprint-disclaimer': 'The contents of our pages have been created with the greatest care. However, we cannot guarantee the accuracy, completeness and timeliness of the content.',
    'imprint-copyright-title': 'Copyright',
    'imprint-copyright': 'The content and works created by the site operators on these pages are subject to Swiss copyright law.'
  },
  fr: {
    'nav-solutions': 'Solutions',
    'nav-how': 'Fonctionnement',
    'nav-results': 'Résultats',
    'nav-faq': 'FAQ',
    'nav-contact': 'Contact',
    'cta-contact': 'Essai gratuit de 7 jours',
    'cta-demo': 'Demander une démo',
    'cta-whatsapp': 'Whatsapp',
    'hero-title': 'Ne ratez plus jamais un appel',
    'hero-subtitle': 'Réception IA multilingue pour les PME suisses. 24/7 avec transfert au personnel. Mise en service en 7 jours.',
    'badge-24-7': 'Réponse 24/7',
    'badge-compliant': 'Conforme à la protection des données suisse',
    'problem-1-title': 'Appels manqués',
    'problem-1-text': 'Les PME ne répondent qu\'à environ 38 % des appels entrants ; 24 % n\'obtiennent aucune réponse. La messagerie vocale ne capte qu\'une minorité d\'appels.',
    'problem-2-title': 'Réponse rapide',
    'problem-2-text': 'Répondez dans les 5 minutes : les chances de vous contacter sont multipliées par 100 et de vous qualifier par 21 par rapport à 30 minutes. Les réponses en moins d\'une minute génèrent une conversion supérieure d\'environ 391 %.',
    'problem-3-title': 'Disponibilité 24/7',
    'problem-3-text': 'Les demandes en dehors des heures de bureau sont toujours traitées rapidement ; une réponse instantanée protège les prospects que vous pourriez manquer lorsque personne n\'est en service.',
    'cta-calculate': 'Calculer les pertes',
    'study-1-text': '"Les entreprises qui ont contacté les prospects dans l’heure étaient près de 7 fois plus susceptibles de qualifier le prospect que celles qui ont attendu plus longtemps."',
    'study-1-source': 'Harvard Business Review',
    'study-2-text': '"Les chances de contact sont 100 fois plus élevées et la qualification 21 fois plus élevée lorsque vous répondez en 5 minutes plutôt qu\'en 30 minutes ; appeler dans un délai d\'une minute augmente de 391 % les chances de conversion des prospects."',
    'study-2-source': 'Hubspot',
    'comparison-title': 'Comment votre service se transforme avec AlpenAgent',
    'comparison-features': 'Fonctionnalités',
    'comparison-now': 'Avant',
    'comparison-current-badge': 'Actuel',
    'comparison-alpen': 'Avec AlpenAgent',
    'comparison-alpen-badge': 'Recommandé',
    'comp-feature-1': 'Réponse instantanée 24/7',
    'comp-feature-2': 'Multilingue DE/EN/FR/IT',
    'comp-feature-3': 'Escalade vers les humains',
    'comp-feature-4': 'Capture de demande et rappel',
    'comp-feature-5': 'Coûts fixes hors heures d\'ouverture',
    'comp-status-no': 'Non disponible',
    'comp-status-yes': 'Disponible',
    'how-title': 'Comment ça marche',
    'step-1-title': 'Décroché <1s',
    'step-1-text': 'Détecter la langue et l\'objet de l\'appel',
    'step-2-title': 'Réponse & Rendez-vous',
    'step-2-text': 'Capturer les données, envoyer la confirmation',
    'step-3-title': 'Transfert',
    'step-3-text': 'Connecter au personnel ou créer un ticket',
    'use-cases-title': 'Cas d\'usage',
    'use-case-1-title': 'Dentistes',
    'use-case-1-benefit-1': 'Réduit les absences de 40%',
    'use-case-1-benefit-2': 'Capture les urgences après les heures',
    'use-case-1-benefit-3': 'Triage de base sans diagnostic',
    'use-case-2-title': 'Hôtels/Restaurants',
    'use-case-2-benefit-1': 'Réservations après 18h00',
    'use-case-2-benefit-2': 'Service client multilingue',
    'use-case-2-benefit-3': 'Montée en gamme douce',
    'use-case-3-title': 'Atelier/Service',
    'use-case-3-benefit-1': 'Toutes les demandes capturées',
    'use-case-3-benefit-2': 'Mises à jour de statut',
    'use-case-3-benefit-3': 'Plus jamais \'occupé\'',
    'use-cases-disclaimer': 'Les scénarios sont personnalisés pour chaque secteur',
    'other-agents-title': 'Solutions au-delà de la réception',
    'agent-1': 'Collecteur d\'avis',
    'agent-2': 'Killer de non-présentation',
    'agent-3': 'Répondeur WhatsApp/SMS',
    'agent-4': 'Qualifieur de prospects',
    'agent-5': 'Concierge après les heures',
    'agent-6': 'Bot de statut commande/réparation',
    'agent-7': 'IVR de débordement',
    'agent-8': 'Planificateur de rappel',
    'other-agents-note': 'Nous discutons de vos points de douleur et construisons un agent personnalisé pour votre processus',
    'calculator-title': 'Calculez vos pertes',
    'calc-calls-month': 'Appels par mois',
    'calc-missed-percent': 'Appels manqués %',
    'calc-conversion': 'Taux de conversion %',
    'calc-avg-value': 'Valeur moyenne commande CHF',
    'calc-result-loss': 'Perte annuelle potentielle:',
    'calc-result-recovery': 'Récupération possible:',
    'calc-disclaimer': 'Les calculs sont des estimations basées sur des études sectorielles',
    'compliance-1-title': 'Protection des données suisse',
    'compliance-1-text': 'Conforme FADP/DSG',
    'compliance-2-title': 'Politique d\'enregistrement',
    'compliance-2-text': 'Selon les réglementations client avec préavis',
    'compliance-3-title': 'Escalade d\'urgence',
    'compliance-3-text': 'Transfert immédiat vers les humains',
    'faq-title': 'Questions fréquemment posées',
    'faq-1-q': 'Quelles langues sont prises en charge ?',
    'faq-1-a': 'L\'IA répond en allemand (par défaut, Hochdeutsch), en français, en italien et en anglais. Elle peut poliment rediriger le suisse-allemand vers le Hochdeutsch.',
    'faq-2-q': 'Dois-je changer mon numéro de téléphone ?',
    'faq-2-a': 'Non. Nous transférons simplement votre numéro actuel à l\'agent IA via le routage SIP ou PBX. Vos clients continuent de composer le même numéro.',
    'faq-3-q': 'Combien de temps prend l\'installation ?',
    'faq-3-a': 'Une démo peut être prête en 1 à 2 jours. Une configuration complète en production, incluant l\'intégration du calendrier et du CRM, prend généralement environ une semaine.',
    'faq-4-q': 'Est-il possible de prendre rendez-vous ?',
    'faq-4-a': 'Oui. L\'IA peut consulter votre agenda Google/Outlook et suggérer des créneaux libres. Les demandes confirmées sont enregistrées comme « En attente par l\'IA » pour vos collaborateurs.',
    'faq-5-q': 'Comment fonctionne le transfert aux humains ?',
    'faq-5-a': 'À tout moment, l\'appelant peut demander à parler à un membre du personnel ou appuyer sur « 0 ». Si personne n\'est libre, le système enregistre une demande de rappel.',
    'faq-6-q': 'Les appels sont-ils enregistrés ?',
    'faq-6-a': 'Par défaut, non. Si l\'enregistrement est requis, l\'appelant entend d\'abord un avis de consentement. La conservation est configurable (par exemple, suppression automatique après 30 jours).',
    'faq-7-q': 'Dans quelle mesure mes données sont-elles sécurisées ?',
    'faq-7-a': 'Toutes les données sont traitées conformément à la LPD suisse. Un minimum de données personnelles est conservé. Les journaux peuvent être conservés dans un espace de stockage conforme aux normes suisses et européennes.',
    'faq-8-q': 'À quels secteurs d\'activité est-il adapté ?',
    'faq-8-a': 'En particulier pour les cliniques, les dentistes, les hôtels, les restaurants, les salons et les prestataires de services, où chaque appel manqué représente une perte de revenus.',
    'faq-9-q': 'Combien coûte le service?',
    'faq-9-a': 'Les clients typiques paient moins que le coût d\'une réceptionniste à temps partiel : à partir de 499 CHF/mois selon les fonctionnalités.',
    'faq-10-q': 'Quelles sont les prochaines étapes ?',
    'faq-10-a': 'Prenez rendez-vous pour une démonstration. Nous vous montrerons comment cela fonctionne avec votre propre numéro et mettrons en place un pilote en moins d\'une semaine.',
    'founder-title': 'Fondateur & PDG',
    'founder-bio': '4 ans dans l\'Oberland bernois. Travaille avec l\'automatisation IA depuis plusieurs années, focus sur les résultats mesurables pour les PME. AlpenAgent combine l\'ingénierie pragmatique avec la responsabilité locale: objectifs clairs, processus transparents, mise en œuvre propre selon les standards suisses.',
    'contact-title': 'Contact',
    'form-name': 'Nom',
    'form-company': 'Entreprise',
    'form-email': 'Email',
    'form-phone': 'Téléphone',
    'form-message': 'Message',
    'form-industry-select': 'Sélectionner le secteur',
    'form-industry-dental': 'Dentiste',
    'form-industry-hotel': 'Hôtel/Restaurant',
    'form-industry-service': 'Atelier/Service',
    'form-industry-legal': 'Cabinet d\'avocat',
    'form-industry-medical': 'Cabinet médical',
    'form-industry-realestate': 'Immobilier',
    'form-industry-other': 'Autre',
    'form-consent': 'J\'accepte d\'être contacté et j\'ai lu la <a href="#privacy">politique de confidentialité</a>',
    'form-submit': 'Rappel dans les 24h',
    'footer-privacy': 'Confidentialité',
    'footer-imprint': 'Mentions légales',
    'footer-copyright': '© 2025 AlpenAgent. Tous droits réservés.',
    'loading-text': 'AlpenAgent se charge...',
    'privacy-title': 'Politique de confidentialité',
    'privacy-intro': 'Cette politique de confidentialité explique la nature, la portée et le but du traitement des données personnelles dans notre offre en ligne et les sites Web associés.',
    'privacy-controller-title': 'Responsable',
    'privacy-controller': 'AlpenAgent<br>Suisse<br>Contact uniquement via le formulaire de contact',
    'privacy-data-title': 'Collecte et traitement des données',
    'privacy-data': 'Nous collectons et utilisons les données personnelles uniquement dans la mesure permise par la loi ou si vous consentez à la collecte de données. Les données personnelles désignent toutes les informations qui servent à identifier votre personne.',
    'privacy-purpose-title': 'Finalités du traitement des données',
    'privacy-purpose-1': 'Fourniture de services de réception IA',
    'privacy-purpose-2': 'Support client et communication',
    'privacy-purpose-3': 'Amélioration de nos services',
    'privacy-purpose-4': 'Respect des obligations légales',
    'privacy-rights-title': 'Vos droits',
    'privacy-rights': 'Vous avez le droit à l\'information, à la correction, à la suppression, à la limitation du traitement, à l\'opposition et à la portabilité des données. Pour les plaintes, contactez le Préposé fédéral à la protection des données et à la transparence (PFPDT).',
    'privacy-security-title': 'Sécurité des données',
    'privacy-security': 'Toutes les données sont stockées sur des serveurs en Suisse et protégées par les technologies de sécurité les plus modernes. Nous respectons les lois suisses sur la protection des données (FADP/DSG).',
    'imprint-title': 'Mentions légales',
    'imprint-company-title': 'Entreprise',
    'imprint-company': 'AlpenAgent<br>Services de réception IA<br>Suisse',
    'imprint-contact-title': 'Contact',
    'imprint-contact': 'Contact exclusivement via le formulaire de contact sur ce site Web.',
    'imprint-responsible-title': 'Responsable du contenu',
    'imprint-responsible': 'Tymofii Bondar, Fondateur & PDG',
    'imprint-disclaimer-title': 'Clause de non-responsabilité',
    'imprint-disclaimer': 'Le contenu de nos pages a été créé avec le plus grand soin. Cependant, nous ne pouvons garantir l\'exactitude, l\'exhaustivité et l\'actualité du contenu.',
    'imprint-copyright-title': 'Droit d\'auteur',
    'imprint-copyright': 'Le contenu et les œuvres créés par les exploitants du site sur ces pages sont soumis au droit d\'auteur suisse.'
  },
  it: {
    'nav-solutions': 'Soluzioni',
    'nav-how': 'Come funziona',
    'nav-results': 'Risultati',
    'nav-faq': 'FAQ',
    'nav-contact': 'Contatto',
    'cta-contact': 'Prova gratuita di 7 giorni',
    'cta-demo': 'Richiedi demo',
    'cta-whatsapp': 'Whatsapp',
    'hero-title': 'Mai più chiamate perse',
    'hero-subtitle': 'Reception AI multilingue per PMI svizzere. 24/7 con trasferimento al personale. Attivazione in 7 giorni.',
    'badge-24-7': 'Risposta 24/7',
    'badge-compliant': 'Conforme alla protezione dati svizzera',
    'problem-1-title': 'Chiamate perse',
    'problem-1-text': 'Le PMI rispondono solo al 38% circa delle chiamate in entrata; il 24% non riceve alcuna risposta. La segreteria telefonica intercetta una minoranza di chiamanti.',
    'problem-2-title': 'Risposta veloce',
    'problem-2-text': 'Rispondi entro 5 minuti: le probabilità di essere contattati sono 100 volte superiori e di qualificarsi 21 volte superiori rispetto a 30 minuti. Le risposte entro 1 minuto registrano una conversione superiore di circa il 391%.',
    'problem-3-title': 'Disponibilità 24/7',
    'problem-3-text': 'Le richieste fuori orario vengono comunque convertite se si risponde rapidamente; la risposta immediata protegge i lead che potresti perdere quando nessuno è in servizio.',
    'cta-calculate': 'Calcola le perdite',
    'study-1-text': '"Le aziende che hanno contattato i lead entro un\'ora avevano circa 7 volte più probabilità di qualificarli rispetto a quelle che hanno aspettato più a lungo."',
    'study-1-source': 'Harvard Business Review',
    'study-2-text': '"Le probabilità di contatto sono 100x e di qualificazione 21x, più alte quando si risponde in 5 minuti rispetto a 30 minuti; chiamare entro 1 minuto aumenta del 391% le probabilità che i potenziali clienti si convertano"',
    'study-2-source': 'Hubspot',
    'comparison-title': 'Come il tuo servizio si trasforma con AlpenAgent',
    'comparison-features': 'Funzionalità',
    'comparison-now': 'Prima',
    'comparison-current-badge': 'Attuale',
    'comparison-alpen': 'Con AlpenAgent',
    'comparison-alpen-badge': 'Raccomandato',
    'comp-feature-1': 'Risposta istantanea 24/7',
    'comp-feature-2': 'Multilingue DE/EN/FR/IT',
    'comp-feature-3': 'Escalation agli umani',
    'comp-feature-4': 'Cattura richiesta e richiamata',
    'comp-feature-5': 'Costi fissi fuori orario lavorativo',
    'comp-status-no': 'Non disponibile',
    'comp-status-yes': 'Disponibile',
    'how-title': 'Come funziona',
    'step-1-title': 'Risposta <1s',
    'step-1-text': 'Rileva lingua e scopo della chiamata',
    'step-2-title': 'Risposta e Appuntamento',
    'step-2-text': 'Cattura dati, invia conferma',
    'step-3-title': 'Trasferimento',
    'step-3-text': 'Connetti al personale o crea ticket',
    'use-cases-title': 'Casi d\'uso',
    'use-case-1-title': 'Dentisti',
    'use-case-1-benefit-1': 'Riduce i mancati appuntamenti del 40%',
    'use-case-1-benefit-2': 'Cattura le emergenze fuori orario',
    'use-case-1-benefit-3': 'Triage di base senza diagnosi',
    'use-case-2-title': 'Hotel/Ristoranti',
    'use-case-2-benefit-1': 'Prenotazioni dopo le 18:00',
    'use-case-2-benefit-2': 'Servizio clienti multilingue',
    'use-case-2-benefit-3': 'Upselling delicato',
    'use-case-3-title': 'Officina/Servizio',
    'use-case-3-benefit-1': 'Tutte le richieste catturate',
    'use-case-3-benefit-2': 'Aggiornamenti di stato',
    'use-case-3-benefit-3': 'Mai più \'occupato\'',
    'use-cases-disclaimer': 'Gli scenari sono personalizzati per ogni settore',
    'other-agents-title': 'Soluzioni oltre la reception',
    'agent-1': 'Raccoglitore recensioni',
    'agent-2': 'Killer assenze',
    'agent-3': 'Risponditore WhatsApp/SMS',
    'agent-4': 'Qualificatore lead',
    'agent-5': 'Concierge fuori orario',
    'agent-6': 'Bot stato ordine/riparazione',
    'agent-7': 'IVR overflow',
    'agent-8': 'Pianificatore richiamata',
    'other-agents-note': 'Discutiamo i tuoi punti critici e costruiamo un agente personalizzato per il tuo processo',
    'calculator-title': 'Calcola le tue perdite',
    'calc-calls-month': 'Chiamate al mese',
    'calc-missed-percent': 'Chiamate perse %',
    'calc-conversion': 'Tasso di conversione %',
    'calc-avg-value': 'Valore medio ordine CHF',
    'calc-result-loss': 'Perdita annuale potenziale:',
    'calc-result-recovery': 'Recupero possibile:',
    'calc-disclaimer': 'I calcoli sono stime basate su studi di settore',
    'compliance-1-title': 'Protezione dati svizzera',
    'compliance-1-text': 'Conforme FADP/DSG',
    'compliance-2-title': 'Politica di registrazione',
    'compliance-2-text': 'Secondo le normative del cliente con preavviso',
    'compliance-3-title': 'Escalation di emergenza',
    'compliance-3-text': 'Trasferimento immediato agli umani',
    'faq-title': 'Domande frequenti',
    'faq-1-q': 'Quali lingue sono supportate?',
    'faq-1-a': 'L\'IA risponde in tedesco (di default, Hochdeutsch), francese, italiano e inglese. Può reindirizzare gentilmente lo svizzero-tedesco in Hochdeutsch.',
    'faq-2-q': 'Devo cambiare il mio numero di telefono?',
    'faq-2-a': 'No. Inoltriamo semplicemente il tuo numero esistente all\'agente AI tramite routing SIP o PBX. I tuoi clienti continueranno a chiamare lo stesso numero.',
    'faq-3-q': 'Quanto tempo richiede l\'installazione?',
    'faq-3-a': 'Una demo può essere pronta in 1-2 giorni. Un\'installazione completa, inclusa l\'integrazione di calendario e CRM, richiede in genere circa una settimana.',
    'faq-4-q': 'È possibile prenotare un appuntamento?',
    'faq-4-a': 'Sì. L\'IA può controllare il tuo calendario Google/Outlook e suggerire slot liberi. Le richieste confermate vengono registrate come "In attesa di IA" per il tuo staff.',
    'faq-5-q': 'Come funziona il passaggio di consegne agli esseri umani?',
    'faq-5-a': 'In qualsiasi momento, il chiamante può chiedere di parlare con un membro dello staff o premere "0". Se non c\'è nessuno libero, il sistema registra una richiesta di richiamata.',
    'faq-6-q': 'Le chiamate vengono registrate?',
    'faq-6-a': 'Per impostazione predefinita, no. Se è richiesta la registrazione, il chiamante ascolta prima un avviso di consenso. La conservazione è configurabile (ad esempio, eliminazione automatica dopo 30 giorni).',
    'faq-7-q': 'Quanto sono sicuri i miei dati?',
    'faq-7-a': 'Tutti i dati vengono elaborati secondo la LPD svizzera. Vengono conservati solo dati personali minimi. I registri possono essere conservati in un archivio conforme alle normative svizzere/UE.',
    'faq-8-q': 'Per quali settori è adatto?',
    'faq-8-a': 'Soprattutto cliniche, dentisti, hotel, ristoranti, saloni di bellezza e fornitori di servizi, dove ogni chiamata persa significa perdita di fatturato.',
    'faq-9-q': 'Quanto costa il servizio?',
    'faq-9-a': 'I clienti tipici pagano meno del costo di una receptionist part-time: a partire da 499 CHF/mese, a seconda delle caratteristiche.',
    'faq-10-q': 'Quali sono i prossimi passi?',
    'faq-10-a': 'Prenota una chiamata dimostrativa. Ti mostreremo come funziona con il tuo numero e imposteremo un progetto pilota in meno di una settimana.',
    'founder-title': 'Fondatore & CEO',
    'founder-bio': '4 anni nell\'Oberland bernese. Lavoro con l\'automazione AI da diversi anni, focus su risultati misurabili per PMI. AlpenAgent combina ingegneria pragmatica con responsabilità locale: obiettivi chiari, processi trasparenti, implementazione pulita secondo gli standard svizzeri.',
    'contact-title': 'Contatto',
    'form-name': 'Nome',
    'form-company': 'Azienda',
    'form-email': 'Email',
    'form-phone': 'Telefono',
    'form-message': 'Messaggio',
    'form-industry-select': 'Seleziona settore',
    'form-industry-dental': 'Dentista',
    'form-industry-hotel': 'Hotel/Ristorante',
    'form-industry-service': 'Officina/Servizio',
    'form-industry-legal': 'Studio legale',
    'form-industry-medical': 'Studio medico',
    'form-industry-realestate': 'Immobili',
    'form-industry-other': 'Altro',
    'form-consent': 'Accetto di essere contattato e ho letto la <a href="#privacy">politica sulla privacy</a>',
    'form-submit': 'Richiamata entro 24h',
    'footer-privacy': 'Privacy',
    'footer-imprint': 'Impressum',
    'footer-copyright': '© 2025 AlpenAgent. Tutti i diritti riservati.',
    'loading-text': 'AlpenAgent si sta caricando...',
    'privacy-title': 'Politica sulla privacy',
    'privacy-intro': 'Questa politica sulla privacy spiega la natura, l\'ambito e lo scopo del trattamento dei dati personali all\'interno della nostra offerta online e dei siti Web associati.',
    'privacy-controller-title': 'Responsabile',
    'privacy-controller': 'AlpenAgent<br>Svizzera<br>Contatto solo tramite modulo di contatto',
    'privacy-data-title': 'Raccolta e trattamento dei dati',
    'privacy-data': 'Raccogliamo e utilizziamo i dati personali solo nella misura consentita dalla legge o se acconsenti alla raccolta dei dati. I dati personali significano tutte le informazioni che servono a identificare la tua persona.',
    'privacy-purpose-title': 'Scopi del trattamento dei dati',
    'privacy-purpose-1': 'Fornitura di servizi di reception AI',
    'privacy-purpose-2': 'Supporto clienti e comunicazione',
    'privacy-purpose-3': 'Miglioramento dei nostri servizi',
    'privacy-purpose-4': 'Rispetto degli obblighi legali',
    'privacy-rights-title': 'I tuoi diritti',
    'privacy-rights': 'Hai il diritto all\'informazione, correzione, cancellazione, limitazione del trattamento, opposizione e portabilità dei dati. Per i reclami, contatta il Commissario federale per la protezione dei dati e l\'informazione (PFPDT).',
    'privacy-security-title': 'Sicurezza dei dati',
    'privacy-security': 'Tutti i dati sono memorizzati su server in Svizzera e protetti dalle tecnologie di sicurezza più moderne. Rispettiamo le leggi svizzere sulla protezione dei dati (FADP/DSG).',
    'imprint-title': 'Impressum',
    'imprint-company-title': 'Azienda',
    'imprint-company': 'AlpenAgent<br>Servizi di reception AI<br>Svizzera',
    'imprint-contact-title': 'Contatto',
    'imprint-contact': 'Contatto esclusivamente tramite il modulo di contatto su questo sito Web.',
    'imprint-responsible-title': 'Responsabile del contenuto',
    'imprint-responsible': 'Tymofii Bondar, Fondatore & CEO',
    'imprint-disclaimer-title': 'Disclaimer',
    'imprint-disclaimer': 'I contenuti delle nostre pagine sono stati creati con la massima cura. Tuttavia, non possiamo garantire l\'accuratezza, completezza e tempestività del contenuto.',
    'imprint-copyright-title': 'Copyright',
    'imprint-copyright': 'Il contenuto e le opere create dagli operatori del sito su queste pagine sono soggetti al diritto d\'autore svizzero.'
  }
};

// Global state
let currentLanguage = 'de';
let isScrolling = false;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  setupCursorGlow();
  setupParticles();
  setupLanguageSwitching();
  setupScrollAnimations();
  setupNavigation();
  setupMobileMenu();
  setupCalculator();
  setupFAQ();
  setupContactForm();
  setupModals();
  renderLegalContent();
  // Apply saved or default language
  try {
    const saved = localStorage.getItem('lang');
    const initial = (saved && translations[saved]) ? saved : 'de';
    switchLanguage(initial);
    setupTypingEffect();
    // reflect active state on buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === initial);
    });
  } catch(e) { switchLanguage('de'); }

  
  // Initial animations
  setTimeout(() => {
    triggerScrollAnimations();
  }, 500);
}

// Cursor glow effect
function setupCursorGlow() {
  // Only run on desktop screens (e.g. min-width: 768px)
  console.log(window.innerWidth);
  if (window.innerWidth < 768) return; 
  const cursorGlow = document.getElementById('cursor-glow');
  if (!cursorGlow) return;
  
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorGlow.style.opacity = '1';
  });
  
  document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
  });
  
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;
    
    cursorGlow.style.transform = `translate(${cursorX - 10}px, ${cursorY - 10}px)`;
    requestAnimationFrame(animateCursor);
  }
  
  animateCursor();
}

// Floating particles background
function setupParticles() {
  const particlesBg = document.getElementById('particles-bg');
  if (!particlesBg) return;
  
  const particleCount = 15;
  
  for (let i = 0; i < particleCount; i++) {
    createParticle(particlesBg);
  }
  
  // Create new particles periodically
  setInterval(() => {
    createParticle(particlesBg);
  }, 3000);
}

function createParticle(container) {
  const particle = document.createElement('div');
  particle.className = 'particle';
  
  const size = Math.random() * 4 + 1;
  const left = Math.random() * 100;
  const duration = Math.random() * 10 + 15;
  
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.left = `${left}%`;
  particle.style.animationDuration = `${duration}s`;
  particle.style.animationDelay = `${Math.random() * 5}s`;
  
  container.appendChild(particle);
  
  // Remove particle after animation
  setTimeout(() => {
    if (particle.parentNode) {
      particle.parentNode.removeChild(particle);
    }
  }, duration * 1000);
}

// Language switching
function setupLanguageSwitching() {
  const langButtons = document.querySelectorAll('.lang-btn');
  
  langButtons.forEach(button => {
    button.addEventListener('click', () => {
      const lang = button.dataset.lang;
      switchLanguage(lang);
      
      // Update active state
      langButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
    });
  });
}

function switchLanguage(lang) {
  currentLanguage = lang;
  const elements = document.querySelectorAll('[data-i18n]');
  
  elements.forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      if (element.tagName === 'INPUT' && element.type !== 'checkbox') {
        element.placeholder = translations[lang][key];
      } else if (element.tagName === 'OPTION') {
        element.textContent = translations[lang][key];
      } else { 
        element.innerHTML = translations[lang][key]; 
        if(!element.classList.contains('typing-text')){ 
        } 
      }
    }
  });
  
  // Update HTML lang attribute
  document.documentElement.lang = lang;
  
  try { localStorage.setItem('lang', lang); } catch(e) {}
  
  // Track language change
  trackEvent('lang', lang);

  // Re-render legal content when language changes
  renderLegalContent();
}

// Scroll animations with Intersection Observer
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, observerOptions);
  
  // Observe all animated elements
  const animatedElements = document.querySelectorAll(
    '.card-animate, .fade-in, .step-animate, .check-animate, .animate-on-scroll'
  );
  
  animatedElements.forEach(el => observer.observe(el));
}

function triggerScrollAnimations() {
  const elements = document.querySelectorAll('.card-animate, .fade-in, .step-animate');
  elements.forEach((el, index) => {
    if (isElementInViewport(el)) {
      setTimeout(() => {
        el.classList.add('animate');
      }, index * 100);
    }
  });
}

function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Smooth navigation
function setupNavigation() {
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const ctaButtons = document.querySelectorAll('[data-evt="cta"]');
  const demoButtons = document.querySelectorAll('[data-evt="demo"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      scrollToSection(targetId.substring(1));
      
      // Close mobile menu if it's open
      closeMobileMenu();
    });
  });
  
  ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToSection('contact');
      trackEvent('cta', 'contact');
      closeMobileMenu();
    });
  });
  
  demoButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToSection('contact');
      trackEvent('demo', 'request');
      closeMobileMenu();
    });
  });
}

// Mobile menu functionality
function setupMobileMenu() {
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  
  if (!mobileMenuToggle || !mobileNavOverlay) return;
  
  // Toggle mobile menu
  mobileMenuToggle.addEventListener('click', () => {
    toggleMobileMenu();
  });
  
  // Close mobile menu with close button
  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', () => {
      closeMobileMenu();
    });
  }
  
  // Close mobile menu when clicking overlay
  mobileNavOverlay.addEventListener('click', (e) => {
    if (e.target === mobileNavOverlay) {
      closeMobileMenu();
    }
  });
  
  // Handle mobile language switching
  const mobileLangButtons = document.querySelectorAll('.mobile-lang-btn');
  mobileLangButtons.forEach(button => {
    button.addEventListener('click', () => {
      const lang = button.dataset.lang;
      switchLanguage(lang);
      
      // Update active state for both desktop and mobile
      document.querySelectorAll('.lang-btn, .mobile-lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) {
          btn.classList.add('active');
        }
      });
      
      // Close mobile menu after language selection
      closeMobileMenu();
    });
  });
  
  // Close mobile menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNavOverlay.classList.contains('active')) {
      closeMobileMenu();
    }
  });
}

function toggleMobileMenu() {
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
  
  if (!mobileMenuToggle || !mobileNavOverlay) return;
  
  const isActive = mobileNavOverlay.classList.contains('active');
  
  if (isActive) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
}

function openMobileMenu() {
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
  
  if (!mobileMenuToggle || !mobileNavOverlay) return;
  
  mobileMenuToggle.classList.add('active');
  mobileNavOverlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeMobileMenu() {
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
  
  if (!mobileMenuToggle || !mobileNavOverlay) return;
  
  mobileMenuToggle.classList.remove('active');
  mobileNavOverlay.classList.remove('active');
  document.body.style.overflow = ''; // Restore scrolling
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    const headerHeight = document.getElementById('header').offsetHeight;
    const targetPosition = section.offsetTop - headerHeight - 20;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
}

// Calculator functionality
function setupCalculator() {
  const inputs = document.querySelectorAll('#calls-month, #missed-percent, #conversion-rate, #avg-value');
  const annualLoss = document.getElementById('annual-loss');
  const potentialRecovery = document.getElementById('potential-recovery');
  
  if (!inputs.length || !annualLoss || !potentialRecovery) return;
  
  inputs.forEach(input => {
    input.addEventListener('input', calculateResults);
  });
  
  // Initial calculation
  calculateResults();
  
  function calculateResults() {
    const callsMonth = parseInt(document.getElementById('calls-month').value) || 0;
    const missedPercent = parseFloat(document.getElementById('missed-percent').value) || 0;
    const conversionRate = parseFloat(document.getElementById('conversion-rate').value) || 0;
    const avgValue = parseFloat(document.getElementById('avg-value').value) || 0;
    
    // Calculate missed calls per year
    const missedCallsYear = (callsMonth * 12) * (missedPercent / 100);
    
    // Calculate potential loss
    const potentialCustomers = missedCallsYear * (conversionRate / 100);
    const loss = potentialCustomers * avgValue;
    
    // Calculate recovery (assuming 85% recovery rate with AI)
    const recovery = loss * 0.85;
    
    // Animate the numbers
    animateCurrency(annualLoss, loss);
    animateCurrency(potentialRecovery, recovery);
  }
  
  function animateCurrency(element, target){
      const fmt = new Intl.NumberFormat('de-CH', {style:'currency', currency:'CHF', maximumFractionDigits:0});
      const start = 0;
      const duration = 1000;
      const startTime = performance.now();
      function updateNumber(currentTime){
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = start + (target - start) * easeOutQuart(progress);
        element.textContent = fmt.format(Math.round(current));
        if(progress < 1){ requestAnimationFrame(updateNumber); }
      }
      requestAnimationFrame(updateNumber);
    }
    
    function animateNumber(element, target, prefix = '') {
    const start = 0;
    const duration = 1000;
    const startTime = performance.now();
    
    function updateNumber(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const current = start + (target - start) * easeOutQuart(progress);
      element.textContent = prefix + Math.round(current).toLocaleString();
      
      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      }
    }
    
    requestAnimationFrame(updateNumber);
  }
  
  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }
}

// FAQ accordion
function setupFAQ() {
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const isActive = faqItem.classList.contains('active');
      
      // Close all FAQ items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });
      
      // Open clicked item if it wasn't active
      if (!isActive) {
        faqItem.classList.add('active');
      }
    });
  });
}

// Contact form handling
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  
  const inputs = form.querySelectorAll('.form-control');
  
  // Floating label effect
  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', () => {
      if (!input.value) {
        input.parentElement.classList.remove('focused');
      }
    });
    
    // Check initial state
    if (input.value) {
      input.parentElement.classList.add('focused');
    }
  });
  
  // Form submission
  
  // Form submission to Google Apps Script (Sheets)
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm(form)) {
      return;
    }
    const statusEl = document.getElementById('form-status');
    if (statusEl) statusEl.textContent = 'Senden...';

    const fd = new FormData(form);
    const body = new URLSearchParams(fd);

    try {
      const res = await fetch('https://script.google.com/macros/s/AKfycbwAHBVVUcjQ7fGakcpcjpr2AmYl3kRWbnkBU1yHmTGmMbiMwWMqZD6exHz8SZTYf_4Zvg/exec', { method: 'POST', body });
      let ok = res.ok;
      try {
        const data = await res.json();
        ok = ok && !!data.ok;
      } catch(_) {}
      if (ok) {
        showFormSuccess();
        if (statusEl) {
          const lang = (document.documentElement.getAttribute('lang') || 'de').toLowerCase();
          const msg = { de: 'Danke! Wir melden uns.', en: 'Thanks! We\'ll be in touch.', ru: 'Спасибо! Мы свяжемся.' }[lang] || 'Thanks! We\'ll be in touch.';
          statusEl.textContent = msg;
        }
        form.reset();
        const inputs = form.querySelectorAll('.form-control');
        inputs.forEach(i => i.parentElement.classList.remove('focused'));
        return;
      }
      throw new Error('bad_response');
    } catch (err) {
      try {
        await fetch('https://script.google.com/macros/s/AKfycbwAHBVVUcjQ7fGakcpcjpr2AmYl3kRWbnkBU1yHmTGmMbiMwWMqZD6exHz8SZTYf_4Zvg/exec', { method: 'POST', body, mode: 'no-cors' });
        showFormSuccess();
        if (statusEl) statusEl.textContent = 'Danke! Wir melden uns.';
        form.reset();
      } catch (e2) {
        if (statusEl) statusEl.textContent = 'Fehler beim Senden. Bitte später erneut versuchen.';
      }
    }
  });

}

function validateForm(form) {
  const requiredFields = form.querySelectorAll('[required]');
  let isValid = true;
  
  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      showFieldError(field);
      isValid = false;
    } else {
      clearFieldError(field);
    }
  });
  
  // Email validation
  const emailField = form.querySelector('[type="email"]');
  if (emailField && emailField.value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailField.value)) {
      showFieldError(emailField);
      isValid = false;
    }
  }
  
  return isValid;
}

function showFieldError(field) {
  field.style.borderColor = '#ff4444';
  field.parentElement.classList.add('error');
}

function clearFieldError(field) {
  field.style.borderColor = '';
  field.parentElement.classList.remove('error');
}

function showFormSuccess() {
  const submitButton = document.querySelector('[type="submit"]');
  if (!submitButton) return;
  
  const originalText = submitButton.textContent;
  
  submitButton.textContent = '✓ Gesendet!';
  submitButton.style.background = '#00F0FF';
  submitButton.style.color = '#0A0F1F';
  
  setTimeout(() => {
    submitButton.textContent = originalText;
    submitButton.style.background = '';
    submitButton.style.color = '';
  }, 2000);
}

// Modal functionality
function setupModals() {
  const privacyLink = document.getElementById('privacy-link');
  const imprintLink = document.getElementById('imprint-link');
  const privacyModal = document.getElementById('privacy-modal');
  const imprintModal = document.getElementById('imprint-modal');
  
  // Privacy modal
  if (privacyLink && privacyModal) {
    privacyLink.addEventListener('click', (e) => {
      e.preventDefault();
      privacyModal.classList.remove('hidden');
    });
  }
  
  // Imprint modal
  if (imprintLink && imprintModal) {
    imprintLink.addEventListener('click', (e) => {
      e.preventDefault();
      imprintModal.classList.remove('hidden');
    });
  }
  
  // Close modals
  document.querySelectorAll('.modal-close').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
      document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.add('hidden');
      });
    });
  });
  
  // Close modals on backdrop click
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
      }
    });
  });
  
  // Close modals on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.add('hidden');
      });
    }
  });
  
  // Handle privacy link in form
  document.addEventListener('click', (e) => {
    if (e.target.matches('a[href="#privacy"]')) {
      e.preventDefault();
      if (privacyModal) {
        privacyModal.classList.remove('hidden');
      }
    }
  });
}

// Render Privacy Policy and Imprint content by language
function renderLegalContent(){
  const lang = (document.documentElement.getAttribute('lang') || 'de').toLowerCase();
  const privacyEl = document.getElementById('privacy-content');
  const imprintEl = document.getElementById('imprint-content');

  const privacyByLang = {
    de: `
      <p><strong>Datenschutzerklärung</strong><br>Diese Datenschutzerklärung erklärt die Art, den Umfang und die Zwecke der Verarbeitung personenbezogener Daten auf dieser Website und im Rahmen unserer Leistungen.</p>
      <h3>Verantwortlicher</h3>
      <p>AlpenAgent (Tymofii Bondar)<br>Ziegelgasse 25, 3714 Frutigen, Schweiz<br>E-Mail: contact@alpenagent.ch</p>
      <h3>Daten, die wir verarbeiten</h3>
      <p>Kontaktdaten; Kommunikationsinhalte und -metadaten (Datum/Uhrzeit, Rufnummern); Termin-/Buchungs- und Abrechnungsdaten; Webseitennutzungsdaten (falls Analytics/Cookies aktiviert).</p>
      <h3>Zwecke der Verarbeitung</h3>
      <ul>
        <li>Erbringung von KI-Rezeptions-/Telefondiensten</li>
        <li>Kundensupport und Kommunikation</li>
        <li>Serviceverbesserung und IT-Sicherheit</li>
        <li>Einhaltung gesetzlicher Pflichten</li>
      </ul>
      <h3>Cookies & Tracking (Einwilligungsbasiert)</h3>
      <p>Wir verwenden Cookies und ähnliche Technologien. Technisch notwendige Cookies laufen standardmäßig. Analyse- und Marketing-Cookies (z. B. Google Analytics, Meta Pixel) werden nur nach Ihrer Einwilligung (Opt-in) über das Cookie-Banner verwendet. Sie können die Einwilligung jederzeit über „Cookie-Einstellungen“ im Footer widerrufen.</p>
      <h3>Einsatz von Google Analytics</h3>
      <p>Anbieter: Google Ireland Ltd., Dublin. Analytics kann Übermittlungen in die USA beinhalten. Soweit anwendbar, stützen sich Übermittlungen auf geeignete Garantien (z. B. Standardvertragsklauseln). Erhebung erst nach Einwilligung.</p>
      <h3>Einsatz von Meta (Facebook) Pixel</h3>
      <p>Anbieter: Meta Platforms Ireland Ltd., Dublin. Marketingdaten können mit geeigneten Garantien in Drittländer übertragen werden. Aktivierung nur nach Einwilligung.</p>
      <h3>WhatsApp Kontakt</h3>
      <p>Bei Kontaktaufnahme via WhatsApp werden Ihre Daten an WhatsApp Ireland/Meta übermittelt und gemäß deren Datenschutzrichtlinie verarbeitet. Senden Sie keine sensiblen Daten über WhatsApp.</p>
      <h3>Auftragsverarbeiter & Übermittlungen</h3>
      <p>Wir nutzen sorgfältig ausgewählte Dienstleister (Telefonie/VoIP, Hosting, Automatisierung). Speicherung kann in der Schweiz und der EU erfolgen; Drittlandübermittlungen nur mit geeigneten Garantien.</p>
      <h3>Aufbewahrung</h3>
      <p>Kommunikations- und Protokolldaten werden nur so lange aufbewahrt, wie es für Vertragserfüllung, Support oder gesetzliche Pflichten erforderlich ist. Gesprächsaufzeichnungen erfolgen nur mit ausdrücklicher Einwilligung und befristet.</p>
      <h3>Ihre Rechte</h3>
      <p>Sie haben Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch. Zur Ausübung: contact@alpenagent.ch. Aufsichtsbehörde: EDÖB.</p>
      <h3>Sicherheit & Transparenz</h3>
      <p>Wir verarbeiten Daten nach dem Schweizer Datenschutzgesetz (nFADP/DSG). Protokolle können in CH/EU gespeichert werden; Details und Updates in dieser Erklärung.</p>
      <h3>Version</h3>
      <p>Stand: 05. Okt 2025</p>
    `,
    en: `
      <p><strong>Privacy Policy</strong><br>This privacy notice explains the nature, scope, and purposes of processing personal data on this website and as part of our services.</p>
      <h3>Controller</h3>
      <p>AlpenAgent (Tymofii Bondar)<br>Ziegelgasse 25, 3714 Frutigen, Switzerland<br>E-mail: contact@alpenagent.ch</p>
      <h3>Data We Process</h3>
      <p>Contact details; communication content and metadata (date/time, phone numbers); appointment/booking and billing data; website usage data (if analytics/cookies are enabled).</p>
      <h3>Purposes of Processing</h3>
      <ul>
        <li>Provision of AI reception/telephony services</li>
        <li>Customer support and communication</li>
        <li>Service improvement and IT security</li>
        <li>Compliance with legal obligations</li>
      </ul>
      <h3>Cookies & Tracking (Consent-based)</h3>
      <p>We use cookies and similar technologies. Technically necessary cookies run by default. Analytics and marketing cookies (e.g., Google Analytics, Meta Pixel) are used only after your consent (opt-in) via the cookie banner. You can withdraw consent at any time via “Cookie settings” in the footer.</p>
      <h3>Use of Google Analytics</h3>
      <p>Provider: Google Ireland Ltd., Dublin. Analytics may involve transfers to the United States. Where applicable, transfers rely on appropriate safeguards (e.g., Standard Contractual Clauses). Collection starts only after consent.</p>
      <h3>Use of Meta (Facebook) Pixel</h3>
      <p>Provider: Meta Platforms Ireland Ltd., Dublin. Marketing data may be transferred to third countries with appropriate safeguards. Activation occurs only after consent.</p>
      <h3>WhatsApp Contact</h3>
      <p>If you contact us via WhatsApp, your data is transmitted to WhatsApp Ireland/Meta and processed under their privacy policy. We recommend not sending sensitive data via WhatsApp.</p>
      <h3>Processors and Data Transfers</h3>
      <p>We use carefully selected service providers (telephony/VoIP, hosting, automation). Storage may occur in Switzerland and the EU; any third-country transfers take place only with appropriate safeguards.</p>
      <h3>Retention</h3>
      <p>We retain communication and log data only as long as required for contract performance, support, or legal obligations. Call recordings are kept only with your explicit consent and for defined periods.</p>
      <h3>Your Rights</h3>
      <p>You have rights of access, rectification, erasure, restriction, data portability, and objection. To exercise your rights, contact: contact@alpenagent.ch. Supervisory authority: Federal Data Protection and Information Commissioner (FDPIC).</p>
      <h3>Security & Transparency</h3>
      <p>We process data under the Swiss Federal Act on Data Protection (nFADP). Logs may be stored in CH/EU; details and updates are provided in this notice.</p>
      <h3>Version</h3>
      <p>As of: 05 Oct 2025</p>
    `
  };

  const imprintByLang = {
    de: `
      <h3>Unternehmen</h3>
      <p>AlpenAgent – Tymofii Bondar<br>Ziegelgasse 25, 3714 Frutigen, Schweiz</p>
      <h3>Kontakt</h3>
      <p>E-Mail: contact@alpenagent.ch</p>
      <h3>Verantwortlich für den Inhalt</h3>
      <p>Tymofii Bondar</p>
      <h3>Haftungsausschluss</h3>
      <p>Die Inhalte dieser Website wurden mit großer Sorgfalt erstellt. Es wird keine Gewähr für die Richtigkeit, Vollständigkeit und Aktualität übernommen. Änderungen bleiben jederzeit vorbehalten.</p>
      <h3>Urheberrecht</h3>
      <p>Alle Inhalte dieser Website sind durch das Schweizer Urheberrecht geschützt.</p>
      <h3>AGB</h3>
      <h4>Leistungen & SLA</h4>
      <p>Telefonannahme und KI-Rezeption 24/7 oder innerhalb eines vereinbarten Zeitfensters; mehrsprachig (DE/EN/FR/IT); Terminbuchung; Anrufnotizen.</p>
      <h4>Gebühren & Zahlung</h4>
      <p>Einmalige Einrichtung + monatliches Abo zzgl. nutzungsbasierter Gebühren (falls vereinbart). Rechnungen zahlbar innert 10 Tagen, sofern nicht anders angegeben.</p>
      <h4>Datenschutz & Vertraulichkeit</h4>
      <p>Alle Kundendaten werden vertraulich behandelt und gemäß der Datenschutzerklärung verarbeitet. Senden Sie keine sensiblen Daten via WhatsApp.</p>
      <h4>Haftung</h4>
      <p>Haftung beschränkt auf typische, vorhersehbare Schäden. Keine Haftung für Ausfälle/Fehler externer Anbieter (Telefonie, Hosting, Integrationen).</p>
      <h4>Recht & Gerichtsstand</h4>
      <p>Es gilt Schweizer Recht. Gerichtsstand: Kanton Bern.</p>
      <h4>Version</h4>
      <p>Stand: 05. Okt 2025</p>
    `,
    en: `
      <h3>Company</h3>
      <p>AlpenAgent – Tymofii Bondar<br>Ziegelgasse 25, 3714 Frutigen, Switzerland</p>
      <h3>Contact</h3>
      <p>E-mail: contact@alpenagent.ch</p>
      <h3>Responsible for Content</h3>
      <p>Tymofii Bondar</p>
      <h3>Disclaimer</h3>
      <p>The contents of this website are created with great care. We do not guarantee accuracy, completeness, or timeliness. We reserve the right to make changes at any time.</p>
      <h3>Copyright</h3>
      <p>All content on this website is protected by Swiss copyright law.</p>
      <h3>Terms & Conditions (T&C)</h3>
      <h4>Services & SLA</h4>
      <p>Call answering and AI reception 24/7 or within an agreed time window; multilingual (DE/EN/FR/IT); appointment booking; call notes.</p>
      <h4>Fees & Payment</h4>
      <p>One time setup + monthly subscription plus any usage-based charges (if agreed). Invoices are payable within 10 days unless otherwise stated.</p>
      <h4>Privacy & Confidentiality</h4>
      <p>All customer data is handled confidentially and processed according to the Privacy Policy. Do not transmit sensitive data via WhatsApp.</p>
      <h4>Liability</h4>
      <p>Liability is limited to typical, foreseeable damages. We are not liable for outages or errors of external providers (telephony, hosting, integrations).</p>
      <h4>Governing Law & Venue</h4>
      <p>Swiss law applies. Place of jurisdiction: Canton of Bern.</p>
      <h4>Version</h4>
      <p>As of: 05 Oct 2025</p>
    `
  };

  if (privacyEl) {
    privacyEl.innerHTML = (privacyByLang[lang] || privacyByLang.de);
  }
  if (imprintEl) {
    imprintEl.innerHTML = (imprintByLang[lang] || imprintByLang.de);
  }
}

// Typing effect for hero title

let __typingTimer = null;
function setupTypingEffect(){
  const el = document.querySelector('.typing-text');
  if(!el) return;
  if(__typingTimer){ clearTimeout(__typingTimer); __typingTimer = null; }
  const text = (translations[currentLanguage] && translations[currentLanguage]['hero-title']) || el.textContent.trim();
  el.textContent = '';
  let i = 0;
  const speed = 80;
  function step(){
    if(i < text.length){
      el.textContent += text.charAt(i++);
      __typingTimer = setTimeout(step, speed);
    }
  }
  step();
}

// Event tracking
function trackEvent(category, action, label = '') {
  console.log(`Event tracked: ${category} - ${action} - ${label}`);
  
  // Google Analytics tracking
  if (typeof gtag !== 'undefined') {
    gtag('event', action, {
      event_category: category,
      event_label: label
    });
  }
}

// Header scroll effect
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  if (!header) return;
  
  if (window.scrollY > 50) {
    header.style.background = 'rgba(10, 15, 31, 0.95)';
    header.style.boxShadow = '0 2px 20px rgba(0, 240, 255, 0.1)';
  } else {
    header.style.background = 'rgba(10, 15, 31, 0.9)';
    header.style.boxShadow = 'none';
  }
});

// Button ripple effect
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn')) {
    createRipple(e);
  }
});

function createRipple(event) {
  const button = event.target;
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;
  
  const ripple = document.createElement('span');
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = x + 'px';
  ripple.style.top = y + 'px';
  ripple.style.position = 'absolute';
  ripple.style.borderRadius = '50%';
  ripple.style.background = 'rgba(255, 255, 255, 0.3)';
  ripple.style.transform = 'scale(0)';
  ripple.style.animation = 'ripple 0.6s linear';
  ripple.style.pointerEvents = 'none';
  
  button.style.position = 'relative';
  button.style.overflow = 'hidden';
  button.appendChild(ripple);
  
  setTimeout(() => {
    ripple.remove();
  }, 600);
}

// Add ripple animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Utility functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// Performance monitoring
window.addEventListener('load', () => {
  if ('PerformanceObserver' in window) {
    try {
      // Largest Contentful Paint
      new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          console.log('LCP:', entry.startTime);
        }
      }).observe({entryTypes: ['largest-contentful-paint']});
      
      // First Input Delay
      new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          console.log('FID:', entry.processingStart - entry.startTime);
        }
      }).observe({entryTypes: ['first-input']});
    } catch (e) {
      console.log('Performance monitoring not supported');
    }
  }
});

// Error handling
window.addEventListener('error', (e) => {
  console.error('Application error:', e.error);
});

// Prevent form double submission
document.addEventListener('submit', (e) => {
  const form = e.target;
  if (form.dataset.submitting) {
    e.preventDefault();
    return false;
  }
  form.dataset.submitting = 'true';
  
  setTimeout(() => {
    delete form.dataset.submitting;
  }, 5000);
});