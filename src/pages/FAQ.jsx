import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

/* ── All FAQ data from sds_deep_extracted_data.json ──────────────── */
const CATEGORIES = [
  {
    id:'why', icon:'⭐', color:'#4f46e5', bg:'#eef2ff',
    label:'Why Choose SDS Manager',
    desc:'Discover what makes SDS Manager the world\'s leading SDS management platform.',
    url:'https://sdsmanager.com/faq/category/22/why-choose-sds-manager',
    items:[
      { q:'Why SDS Manager?',
        a:'SDS Manager is an All-in-One SDS Management tool with one of the world\'s largest databases of SDSs available in 29 languages — 17M+ Safety Data Sheets across 150,000+ supplier websites. The platform combines automated SDS library management, QR code access for employees, chemical inventory tracking, risk assessments, mobile app, and full regulatory compliance tools in one subscription. Unlike traditional solutions, SDS Manager continuously crawls supplier websites so your library stays current automatically.' },
      { q:'What is unique with SDS Manager?',
        a:'SDS Manager is the only platform that combines all of these in one subscription: automatic SDS revision monitoring (we crawl 150,000+ supplier websites), an employee-facing QR code access system that requires no login, built-in risk assessments linked directly to SDS data, chemical inventory tracking, and AI-powered SDS validation across all 16 sections. There are no per-user fees — you pay only for the number of SDSs in your library.' },
      { q:'What industries does SDS Manager cover?',
        a:'SDS Manager covers all industries from healthcare and engineering to manufacturing, construction, chemicals, oil & gas, pharmaceuticals, food production, retail, and logistics. We crawl 150,000 supplier websites every month to collect and update SDSs. Our 17M+ database includes SDSs for virtually every commercially available chemical product globally.' },
      { q:'How do I activate 2FA login?',
        a:'Open "Manage account" and activate "Two Factor Authentication." When 2FA is activated, you will receive an SMS or authenticator app code each time you log in. This provides an additional layer of security for your SDS library and all administrative functions.' },
      { q:'Getting started: Free version of SDS Manager',
        a:'With SDS Manager FREE, you can effectively manage up to 200 Safety Data Sheets, generate a full SDS Binder, create a QR code poster for your workplace, and give employees read-only access. No credit card required. The free plan includes SDS search access to our 17M+ database, mobile app access, and employee QR access.' },
      { q:'How can I send a message to employees about finding Safety Data Sheets?',
        a:'Once your SDS library is ready, share a direct link on your company intranet, print QR code posters and display them where chemicals are used, or send an email directly from SDS Manager. The email includes instructions for employees to access SDSs via QR code scan or browser link — no account or password needed for read-only access.' },
      { q:'How do I install the SDS Manager iOS and Android app?',
        a:'Search "SDS Manager" in the App Store (iOS) or Google Play Store (Android). Upon installation, the app downloads all SDSs to the device for offline access. Employees can also scan the QR code poster and tap "Install app for offline access" — the app automatically syncs to the same SDS library available via the QR poster.' },
      { q:'See SDS Manager in daily use — from an employee perspective',
        a:'Employees access SDSs by scanning the QR code poster displayed where chemicals are used. No login needed. They can search by product name or scan the product barcode. The app displays the signal word, PPE icons, hazard codes, first aid, firefighting, and spill response in a mobile-friendly format. Most of our customers report that employee training takes 10–15 minutes.' },
    ]
  },
  {
    id:'start', icon:'🚀', color:'#0891b2', bg:'#ecfeff',
    label:'Getting Started with SDS Manager',
    desc:'Step-by-step guides for building your SDS library from scratch or importing existing files.',
    url:'https://sdsmanager.com/faq/category/24/getting-started-with-sds-manager',
    items:[
      { q:'How do I get started with SDS library? — 8 easy steps',
        a:'Step 1: Create your locations (for chemicals at multiple sites). Step 2: Import existing SDS files. Step 3: Update imported SDSs to the latest version. Step 4: Add SDSs by searching our 17M+ database. Step 5: Create QR code posters for employee access. Step 6: Invite employees as users. Step 7: Check SDSs for restricted chemicals. Step 8: Create secondary container labels for hazardous chemicals. Optional: Print SDS binders, create risk assessments, and build job procedures.' },
      { q:'How do I add Safety Data Sheets to our SDS library?',
        a:'We provide six methods: (1) Import a chemical list in XLS/CSV format — we find the SDSs automatically. (2) Take photos of chemical labels with your mobile phone. (3) Scan product barcodes with the SDS Manager app. (4) Search our 17M+ SDS database by product name, CAS number, or supplier. (5) Upload existing PDF SDS files. (6) Add SDSs from a supplier website link. For new libraries, we recommend importing a chemical list or uploading existing PDF files.' },
      { q:'How can I use SDS Manager to document job/work procedures for hazardous chemicals?',
        a:'In SDS Manager, you can create Job Procedures according to REACH, OSHA, and COSHH. A job procedure describes the work steps, frequency, hazards, required PPE, and emergency measures. Link the procedure to specific locations and users — linked users receive an email asking them to confirm they have read the procedure, providing electronic acknowledgment. The job procedure can be linked to risk-assessed chemicals and includes non-substance hazards.' },
      { q:'Go live checklist',
        a:'Before going live: (1) Add all Safety Data Sheets to your library. (2) Verify all SDSs are on the latest version. (3) Test your QR code by scanning it with a mobile phone. (4) Add the SDS library link to your company intranet. (5) Start your SDS Manager subscription. (6) Print QR code posters and display them where chemicals are used. (7) Send an information email to employees with access instructions.' },
      { q:'How do I import our XLS/CSV file with all the products we use?',
        a:'Go to "Manage SDS Library" and click "Import Chemicals." Download the template file, fill in product names, suppliers, and optional location information, and upload. SDS Manager automatically finds the corresponding Safety Data Sheets from our 17M+ database. You can also import your internal SKU and ERP system IDs. Custom fields (internal codes, hazard categories, storage conditions) are supported.' },
      { q:'How do I create a risk assessment of a chemical?',
        a:'Navigate to any SDS in your library and click "Create Risk Assessment." SDS Manager pre-populates hazard data from Sections 2 (hazard identification), 4 (first aid), 7 (handling and storage), and 8 (exposure controls/PPE). You can customize PPE requirements, control measures, risk ratings for Health/Safety/Environment on a 1–5 scale, and health surveillance requirements. Risk-assessed SDSs can then be linked to job procedures.' },
      { q:'How do I invite/add new users to SDS Manager?',
        a:'Go to "Manage Users" and click "Invite User." Enter the user\'s email address and select their role: Admin (full access to manage SDSs and settings), Staff (can add and edit SDSs but not billing), or View-only (read-only employee access). There is no limit on the number of users. View-only users can also be given access via QR code without needing an email invitation.' },
      { q:'Getting started: single location with SDSs to import',
        a:'For a single site with existing SDS files: (1) Create your account. (2) Zip your SDS folder and upload it. SDS Manager automatically extracts each SDS, analyzes the PDF, and creates a searchable library. (3) Review and update any outdated SDSs. (4) Set up your QR code poster. Most single-site setups with under 200 chemicals are complete in under 30 minutes.' },
    ]
  },
  {
    id:'update', icon:'🔄', color:'#d97706', bg:'#fffbeb',
    label:'How to Keep Your SDS Library Up to Date',
    desc:'Automated revision monitoring, update workflows, and archive management.',
    url:'https://sdsmanager.com/faq/category/39/how-to-keep-our-sds-library-up_to_date',
    items:[
      { q:'User manual for "Manage SDS Updates" — upgrade SDSs to latest version',
        a:'New revisions of SDSs are issued every 1–3 years due to new regulatory requirements or corrections by suppliers. SDS Manager continuously crawls supplier websites and alerts you when newer versions are found. In the header bar, the notification bell shows the number of outdated SDSs. Click "Diff." on any SDS to see side-by-side changes between the current and new version. You can upgrade one at a time or all at once. Enable Auto-pilot to update automatically.' },
      { q:'How can I check if products contain restricted chemicals?',
        a:'SDS Manager provides an overview of all chemicals listed on restriction lists including ZDHC, California Proposition 65, REACH, and more. CAS and EC numbers are extracted from Section 3 of each SDS and checked against restriction lists. Go to "Compliance" in your dashboard to see which SDSs contain restricted substances. You can generate a compliance report and mark SDSs as "Approved" once verified.' },
      { q:'How can I edit the product name on an SDS?',
        a:'In your SDS library, click on the SDS and select "Edit." You can modify the product name, supplier, location assignment, and any other extracted information. You can also assign synonym names (internal product codes) so employees can search using your company\'s naming conventions rather than the official product name from the SDS.' },
      { q:'How can I permanently delete an SDS from our library?',
        a:'First move the SDS to "Archive" using the Archive button. Then open your Archive folder and select "Permanently Delete." Note: under OSHA 29 CFR 1910.1020, SDSs count as employee exposure records and must be retained for 30 years from the last date of use. SDS Manager automatically tracks archive dates to support this retention requirement.' },
      { q:'What do I do with SDS for chemicals we no longer use?',
        a:'Use the Archive feature to remove the SDS from your active library without permanently deleting it. Archived SDSs are hidden from employees but remain in the system for your 30-year OSHA retention requirement. You can filter and view archived SDSs at any time from "All my SDSs" by selecting "Show archived."' },
      { q:'My supplier sent me a new updated SDS — what do I do?',
        a:'Upload the new SDS file via "Import SDS Files." SDS Manager detects it as an updated version and offers to replace the existing one while retaining the old version in your history. Alternatively, if SDS Manager has already detected a newer version from the supplier\'s website, the system will show a notification and allow you to approve the update with one click.' },
      { q:'What is the Auto-pilot feature?',
        a:'Auto-pilot automatically updates your SDSs to new versions when SDS Manager finds them on supplier websites. Enable it in Settings under "SDS Library Preferences." You can configure email notifications so you are informed when updates occur. View all auto-updated SDSs on the "Replaced by newer version" list. Auto-pilot is recommended for libraries with 100+ SDSs.' },
    ]
  },
  {
    id:'add', icon:'➕', color:'#059669', bg:'#ecfdf5',
    label:'Add SDS to Our Library',
    desc:'All methods for adding Safety Data Sheets — search, upload, import, barcode, and more.',
    url:'https://sdsmanager.com/faq/category/49/add-sds-to-our-library',
    items:[
      { q:'How do I add Safety Data Sheets to our SDS library?',
        a:'Six methods: (1) Search our 17M+ database by product name, supplier, or CAS number and click Add. (2) Import a chemical list in XLS/CSV format. (3) Upload existing PDF SDS files (single file or zipped folder with location structure). (4) Take a photo of a chemical label with your mobile phone. (5) Scan a product barcode with the SDS Manager app. (6) Paste a URL to an SDS on a supplier website.' },
      { q:'SDS Requests — what if an SDS is not in the database?',
        a:'Even with 17M+ SDSs, we occasionally miss some. Submit an SDS Request from your account — describe the product and supplier. Our team locates and sources the SDS within 1–3 business days and adds it to your library. You can also submit the request directly from the search results page when no match is found.' },
      { q:'Troubleshooting PDF Import Failures',
        a:'The most common cause of import failure is a scanned (image-only) PDF with no extractable text. Solutions: (1) Use OCR software to convert the scan to text-based PDF. (2) Contact your supplier for the original digital PDF. (3) Submit an SDS Request and our team will source the correct file. If the issue persists, check that the file is not password-protected.' },
      { q:'How can I add an SDS to multiple locations in one operation?',
        a:'From "Global SDS Search" or "All Our SDS," select the SDS, then click "Add to Locations" and select all relevant locations. This batch operation is especially useful when rolling out a new SDS library across multiple sites, or when adding a commonly used chemical that appears at multiple departments.' },
      { q:'How can I add non-hazardous substances without an SDS?',
        a:'For products that do not require an SDS under HazCom (non-hazardous substances), create a product record without an SDS file. Go to "All my SDSs" and click "Add Product." Enter the product name, supplier, and location. This maintains a complete chemical inventory even for items that do not require SDS documentation.' },
      { q:'How can I assign a synonym name to an SDS?',
        a:'Open the SDS in your library and click "Edit." Under "Synonym names," add your internal product name or code. Employees can then find the SDS using either the official SDS name or your internal name. Synonyms are especially useful when your ERP system uses different product names than the SDS manufacturer.' },
      { q:'How do I clone all SDSs from one location to another?',
        a:'Go to "My Locations," select the source location, and use the "Clone Location" option. This copies all SDSs from that location to a new or existing location — useful when you acquire a new site or set up a new department with the same chemical inventory as an existing one.' },
    ]
  },
  {
    id:'migrate', icon:'🚚', color:'#7c3aed', bg:'#f5f3ff',
    label:'Migrating Your SDS Files to SDS Manager',
    desc:'Switch from VelocityEHS, Sevron, HSI, or paper binders — free migration included.',
    url:'https://sdsmanager.com/faq/category/56/migrating-our-sds-files-to-sds-manager',
    items:[
      { q:'How do I migrate from VelocityEHS, Sevron, HSI, or other vendors?',
        a:'Two paths: (1) Export your SDS library as PDF files and upload them to SDS Manager — we extract all content automatically. (2) Provide our team with your chemical list and let us source the SDSs directly from our 17M+ database. Our migration team sets up your location structure and configures QR code posters. Typical migration for a 200–500 SDS library takes 5–7 business days at no additional cost.' },
      { q:'How do I migrate our current SDS binder to SDS Manager?',
        a:'If you have SDS-binders (PDFs containing multiple SDSs) for each location, zip the binder files and upload them. SDS Manager automatically splits them into individual SDSs, extracts the content from each, creates a searchable record, and matches them against our database to find the latest version. Your location structure is preserved.' },
      { q:'How do I migrate our paper-based SDS library?',
        a:'Photograph each SDS with your smartphone — the SDS Manager app can import photos directly. Our OCR engine extracts the text and creates searchable records. Alternatively, submit the paper SDSs to our team and we will digitize and upload them. This method takes longer and is only recommended when no electronic version is available from the supplier.' },
      { q:'Can SDS Manager staff do the migration for us?',
        a:'Yes. Our HSE consultants handle the full migration for you at no charge on all paid plans. We migrate your SDSs, set up your location structure, configure QR code posters, and verify that all SDSs are on the latest version. Share a link to your current SDS library or send us your chemical list and we do the rest within 5–7 business days.' },
      { q:'How much time will it take to set up SDS Manager?',
        a:'Self-setup: 30 minutes to a few hours depending on library size. Assisted migration by our team: 5–7 business days. Single-site with under 200 chemicals can typically be done in under 30 minutes using our import wizard. Multi-site enterprise setups with custom location structures typically take 2–3 days with our team.' },
      { q:'How do I import our XLS/CSV product list?',
        a:'Go to "Manage SDS Library" → "Import Chemicals." Download the template, fill in product names and optional location data, and upload. SDS Manager maps your columns to system fields and finds the corresponding SDSs automatically. Custom field import is supported — include internal codes, hazard categories, or ERP system IDs.' },
      { q:'Can SDS Manager help us build our library from scratch?',
        a:'Yes. If you do not have an existing SDS library, share your product list (product names and suppliers). We search our 17M+ database, source any missing SDSs from suppliers, and build your complete library — organized by your location structure. This service is included free with all paid plans.' },
    ]
  },
  {
    id:'qr', icon:'📱', color:'#0f766e', bg:'#f0fdfa',
    label:'Users and QR Code Posters',
    desc:'Employee access, QR poster setup, user management, and SSO configuration.',
    url:'https://sdsmanager.com/faq/category/63/users-and-qr-code-posters',
    items:[
      { q:'How can employees access the SDS library by scanning a QR Code poster?',
        a:'In "Manage QR Codes," click "Add QR login user." This creates a read-only shared user that employees access by scanning the QR code. Select "Access to all SDSs" or "Customize access" to restrict by location. Print the QR poster and display it where chemicals are used. Employees scan with any smartphone camera — no app download required. You can create multilingual QR posters so employees see the interface in their own language.' },
      { q:'User management — how do I invite/add new users to SDS Manager?',
        a:'Go to "Manage Users" → "Invite User." Enter the email address and select the role: Admin (full access), Staff (can manage SDSs but not billing), or View-only. There is no limit on users. Invited users receive an email with setup instructions. For bulk access without individual accounts, use QR code users instead.' },
      { q:'How can I set up SAML authentication (SSO)?',
        a:'SDS Manager supports SAML 2.0 SSO with Microsoft Azure and Okta. For Azure: create a non-gallery enterprise application, configure the SAML settings with our ACS URL (https://inventory.sdsmanager.com/saml2_auth/acs/), and send us the App Federation Metadata URL. For Okta: create a SAML 2.0 app integration, configure the ACS URL, and set the Audience URI. Contact support for the full SSO setup guide.' },
      { q:'How do I create a product label with a QR code?',
        a:'In "All My SDSs," click the label icon next to any SDS. Customize the label format (Avery/Brady sizes supported), select which information to include (product name, GHS hazard pictograms, signal word, QR code, PPE icons), and print. The QR code links directly to the SDS. Labels can be printed in bulk for entire locations.' },
      { q:'Can employees access the SDS library from our company intranet?',
        a:'Yes. From "Manage QR Codes," copy the SDS library link. Embed this link on your intranet homepage or safety portal. Employees click the link to access all SDSs instantly — no login required for view-only access. The link can be configured to show only SDSs for a specific location, making it ideal for department-specific intranet pages.' },
      { q:'How much training is required for employees?',
        a:'Read-only employees typically need 10–15 minutes of orientation. The primary action — scanning a QR code or entering a product name in the search bar — is intuitive. We provide a one-page employee handout template you can distribute. The SDS Manager mobile app shows signal words, PPE icons, hazard codes, and first aid in a visual format that requires minimal reading.' },
      { q:'How can I use the SDS Manager MCP with AI agents?',
        a:'SDS Manager provides an MCP (Model Context Protocol) server that lets AI assistants such as Claude, ChatGPT, Cursor, and Windsurf interact with your SDS library. Connect by adding the server URL (https://sds-mcp.sdsmanager.com/support/mcp) in your AI client settings. The AI can search SDSs, build your library, organize chemicals by location, and answer questions about chemicals — all through natural conversation. Available on Pro plan and higher.' },
    ]
  },
  {
    id:'api', icon:'🔌', color:'#1d4ed8', bg:'#eff6ff',
    label:'API & Integrations',
    desc:'eCommerce API, ERP sync, SafetyCulture, SSO, and developer resources.',
    url:'https://sdsmanager.com/faq/',
    items:[
      { q:'What is the SDS Manager eCommerce API?',
        a:'The eCommerce API lets your webshop, ERP, or back-office system work with SDSs automatically — server-to-server, without browser login. Four endpoints: Library (GET your full SDS library with GHS/CLP hazard data), Send SDS (POST to email an SDS to a customer), Subscribe (POST to subscribe a customer to revision notifications), Unsubscribe (POST to remove from notifications). Requires an active eCommerce Premium or Pro subscription.' },
      { q:'How does the SDS Library API work for ERP sync?',
        a:'Call the Library endpoint (GET /api/ecommerce/library/) to retrieve all active SDSs with structured GHS/CLP data including pictograms, signal word, H/P/EUH statements, UFI, and PPE icons. Add a date parameter to retrieve only SDSs updated since a specific date — ideal for incremental ERP sync. Include your external_system_id (imported via the Chemical List Import Tool) for seamless ERP mapping.' },
      { q:'How do I integrate SDS Manager with SafetyCulture?',
        a:'Navigate to sdsmanager.com/safetyculture and start the integration. Generate a SafetyCulture API token from your SafetyCulture account settings. Paste the token in SDS Manager → Settings → Connect SafetyCulture. Create a folder in SafetyCulture (e.g., "SDS Manager") and link it to a location in SDS Manager. SDSs are synchronized automatically. Note: SafetyCulture API tokens expire after 30 days of inactivity.' },
      { q:'What is the SDS Manager MCP server?',
        a:'The MCP (Model Context Protocol) server allows AI assistants to interact with your SDS library through natural conversation. Capabilities include: searching the 16M+ global database, adding SDSs to your library, managing locations, uploading product lists, and viewing compliance data. Connect via Cursor, Claude Desktop, ChatGPT (MCP plugin), Windsurf, or any MCP-compatible client. Available on Pro plan and higher.' },
      { q:'How do I set up SSO with Microsoft Azure?',
        a:'In Azure: Create a non-gallery enterprise application, configure SAML with Identifier and Reply URL both set to https://inventory.sdsmanager.com/saml2_auth/acs/, and provide us with the App Federation Metadata URL and Application ID. We complete the SSO setup and send you a quick-access link for https://myapps.microsoft.com.' },
      { q:'How do I set up SSO with Okta?',
        a:'In Okta: Create a SAML 2.0 app integration. Set Single sign-on URL and Audience URI to https://inventory.sdsmanager.com/saml2_auth/acs/ initially, then update Audience URI to spn:{your-app-id} after Okta generates the App ID. Add emailAddress as an attribute statement mapping to user.profile.email. In SDS Manager Settings → SSO, enter the IdP details from Okta.' },
    ]
  },
]

const ALL_ITEMS = CATEGORIES.flatMap(cat => cat.items.map(item => ({ ...item, catId:cat.id, catLabel:cat.label, catColor:cat.color })))

export default function FAQ() {
  const [activeCat, setActiveCat] = useState('all')
  const [search, setSearch] = useState('')
  const [openKey, setOpenKey] = useState(null)
  const searchRef = useRef()

  const displayItems = (() => {
    let items = activeCat === 'all' ? ALL_ITEMS : ALL_ITEMS.filter(i => i.catId === activeCat)
    if (search.trim()) {
      const q = search.toLowerCase()
      items = items.filter(i => i.q.toLowerCase().includes(q) || i.a.toLowerCase().includes(q))
    }
    return items
  })()

  const handleSearch = e => {
    setSearch(e.target.value)
    setActiveCat('all')
    setOpenKey(null)
  }

  return (
    <>
      <Helmet>
        <title>SDS Manager Help Center — FAQ | US</title>
        <meta name="description" content="Find answers to 141+ questions about SDS Manager — getting started, adding SDSs, migration, QR codes, user management, API, and integrations." />
      </Helmet>

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <div style={{ background:'linear-gradient(135deg,var(--navy-800) 0%,var(--navy-900) 100%)', padding:'72px var(--gutter) 56px', textAlign:'center', position:'relative', overflow:'hidden' }}>
        {/* Decorative circles */}
        <div style={{ position:'absolute', width:400, height:400, borderRadius:'50%', background:'rgba(39,86,197,.15)', top:-120, right:-80, pointerEvents:'none' }}/>
        <div style={{ position:'absolute', width:280, height:280, borderRadius:'50%', background:'rgba(0,180,166,.1)', bottom:-80, left:-60, pointerEvents:'none' }}/>
        <div style={{ position:'relative', zIndex:1 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(255,255,255,.1)', border:'1px solid rgba(255,255,255,.2)', borderRadius:'var(--radius-pill)', padding:'6px 16px', marginBottom:20, fontSize:13, fontWeight:600, color:'rgba(255,255,255,.85)' }}>
            <span style={{ color:'var(--yellow-500)' }}>●</span> 141+ FAQs · Updated June 2026
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,5vw,3rem)', fontWeight:800, color:'#fff', marginBottom:16, letterSpacing:'-0.025em', lineHeight:1.1 }}>SDS Manager Help Center</h1>
          <p style={{ fontSize:17, color:'rgba(255,255,255,.75)', maxWidth:520, margin:'0 auto 36px', lineHeight:1.65 }}>Find answers to every question about SDS management, compliance, migration, QR codes, and integrations.</p>
          {/* Search */}
          <div style={{ maxWidth:620, margin:'0 auto', display:'flex', alignItems:'center', background:'rgba(255,255,255,.12)', border:'1.5px solid rgba(255,255,255,.25)', borderRadius:'var(--radius-pill)', overflow:'hidden', backdropFilter:'blur(8px)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0, marginLeft:22 }}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input ref={searchRef} value={search} onChange={handleSearch}
              placeholder="Search 141+ FAQs…"
              style={{ flex:1, border:'none', outline:'none', fontSize:15.5, background:'transparent', color:'#fff', padding:'15px 16px' }} />
            {search && (
              <button onClick={()=>{setSearch('');searchRef.current?.focus()}}
                style={{ background:'rgba(255,255,255,.2)', border:'none', color:'#fff', padding:'0 22px', height:52, cursor:'pointer', fontSize:14, fontWeight:600, fontFamily:'var(--font-body)' }}>
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Category cards ────────────────────────────────────────── */}
      <div style={{ background:'var(--gray-50)', padding:'40px var(--gutter) 32px', borderBottom:'1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14 }} className="faq-cats">
            {CATEGORIES.map(cat => {
              const isActive = activeCat === cat.id
              return (
                <button key={cat.id}
                  onClick={()=>{ setActiveCat(isActive?'all':cat.id); setSearch(''); setOpenKey(null) }}
                  style={{ display:'flex', alignItems:'center', gap:12, padding:'14px 16px', borderRadius:'var(--radius-xl)', border:`2px solid ${isActive?cat.color:'var(--border-subtle)'}`, background:isActive?cat.bg:'#fff', cursor:'pointer', textAlign:'left', transition:'all var(--dur-base)', fontFamily:'var(--font-body)', boxShadow:isActive?`0 4px 20px ${cat.color}25`:'var(--shadow-card)' }}>
                  <div style={{ width:40, height:40, borderRadius:10, background:cat.bg, display:'grid', placeItems:'center', fontSize:20, flexShrink:0, border:`1.5px solid ${cat.color}30` }}>{cat.icon}</div>
                  <div style={{ textAlign:'left' }}>
                    <div style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:13.5, color:isActive?cat.color:'var(--navy-800)', lineHeight:1.3 }}>{cat.label}</div>
                    <div style={{ fontSize:11.5, color:'var(--text-muted)', marginTop:2 }}>{cat.items.length} questions</div>
                  </div>
                </button>
              )
            })}
          </div>
          {/* Filter meta */}
          <div style={{ display:'flex', alignItems:'center', gap:10, marginTop:16 }}>
            {activeCat !== 'all' && (
              <button onClick={()=>setActiveCat('all')}
                style={{ background:'var(--gray-100)', border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-pill)', padding:'4px 12px', cursor:'pointer', fontSize:13, fontWeight:600, color:'var(--text-muted)', fontFamily:'var(--font-body)' }}>
                ← All categories
              </button>
            )}
            <span style={{ fontSize:13, color:'var(--text-faint)' }}>
              {search ? `${displayItems.length} result${displayItems.length!==1?'s':''} for "${search}"` :
               activeCat !== 'all' ? `${displayItems.length} questions in ${CATEGORIES.find(c=>c.id===activeCat)?.label}` :
               `${ALL_ITEMS.length} questions across all categories`}
            </span>
          </div>
        </div>
        <style>{`@media(max-width:900px){.faq-cats{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:480px){.faq-cats{grid-template-columns:1fr!important}}`}</style>
      </div>

      {/* ── FAQ Items ─────────────────────────────────────────────── */}
      <section style={{ background:'#fff', padding:'0 var(--gutter) 80px' }}>
        <div className="container" style={{ maxWidth:860 }}>
          {displayItems.length === 0 ? (
            <div style={{ textAlign:'center', padding:'64px 0' }}>
              <div style={{ fontSize:52, marginBottom:16 }}>🔍</div>
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:22, fontWeight:700, color:'var(--navy-800)', marginBottom:10 }}>No results for "{search}"</h3>
              <p style={{ color:'var(--text-muted)', fontSize:16, marginBottom:28 }}>Try different keywords or browse by category above.</p>
              <button onClick={()=>{setSearch('');setActiveCat('all')}} className="btn btn-primary">View all FAQs</button>
            </div>
          ) : activeCat === 'all' && !search ? (
            /* Grouped by category */
            CATEGORIES.map(cat => (
              <div key={cat.id} style={{ marginTop:48 }}>
                {/* Section header */}
                <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:0, paddingBottom:16, borderBottom:`2px solid ${cat.color}22` }}>
                  <div style={{ width:42, height:42, borderRadius:10, background:cat.bg, display:'grid', placeItems:'center', fontSize:22, flexShrink:0 }}>{cat.icon}</div>
                  <div>
                    <h2 style={{ fontFamily:'var(--font-display)', fontSize:19, fontWeight:800, color:'var(--navy-800)', margin:0 }}>{cat.label}</h2>
                    <a href={cat.url} target="_blank" rel="noreferrer" style={{ fontSize:12.5, color:cat.color, fontWeight:600, textDecoration:'none' }}>View on sdsmanager.com →</a>
                  </div>
                </div>
                {cat.items.map((item, i) => {
                  const key = `${cat.id}-${i}`
                  const isOpen = openKey === key
                  return (
                    <div key={key} style={{ borderBottom:'1px solid var(--border-subtle)' }}>
                      <button onClick={()=>setOpenKey(isOpen?null:key)}
                        style={{ width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center', padding:'18px 0', background:'none', border:'none', cursor:'pointer', textAlign:'left', gap:16 }}>
                        <span style={{ fontFamily:'var(--font-body)', fontSize:15.5, fontWeight:600, color:'var(--navy-800)', lineHeight:1.4 }}>{item.q}</span>
                        <span style={{ fontSize:22, color:cat.color, flexShrink:0, transition:'transform var(--dur-base)', transform:isOpen?'rotate(45deg)':'none', lineHeight:1 }}>+</span>
                      </button>
                      {isOpen && (
                        <div style={{ fontSize:15.5, color:'var(--text-body)', lineHeight:1.8, paddingBottom:20, paddingRight:28 }}>{item.a}</div>
                      )}
                    </div>
                  )
                })}
              </div>
            ))
          ) : (
            /* Flat filtered list */
            <div style={{ marginTop:24 }}>
              {displayItems.map((item, i) => {
                const cat = CATEGORIES.find(c=>c.id===item.catId)
                const isOpen = openKey === `flat-${i}`
                return (
                  <div key={i} style={{ borderBottom:'1px solid var(--border-subtle)' }}>
                    <button onClick={()=>setOpenKey(isOpen?null:`flat-${i}`)}
                      style={{ width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center', padding:'20px 0', background:'none', border:'none', cursor:'pointer', textAlign:'left', gap:16 }}>
                      <div>
                        <span style={{ display:'inline-flex', alignItems:'center', gap:5, fontSize:11, fontWeight:700, color:cat?.color||'var(--blue-600)', letterSpacing:'0.06em', textTransform:'uppercase', marginBottom:5, background:cat?.bg||'var(--blue-50)', borderRadius:'var(--radius-pill)', padding:'2px 10px' }}>
                          {cat?.icon} {item.catLabel}
                        </span>
                        <div style={{ fontFamily:'var(--font-body)', fontSize:15.5, fontWeight:600, color:'var(--navy-800)', lineHeight:1.4 }}>{item.q}</div>
                      </div>
                      <span style={{ fontSize:22, color:cat?.color||'var(--blue-600)', flexShrink:0, transition:'transform var(--dur-base)', transform:isOpen?'rotate(45deg)':'none', lineHeight:1 }}>+</span>
                    </button>
                    {isOpen && (
                      <div style={{ fontSize:15.5, color:'var(--text-body)', lineHeight:1.8, paddingBottom:20, paddingRight:28 }}>{item.a}</div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* Still have questions */}
          <div style={{ background:'linear-gradient(135deg,var(--blue-50),var(--teal-50))', borderRadius:'var(--radius-2xl)', padding:'36px', textAlign:'center', marginTop:52, border:'1px solid var(--blue-200)' }}>
            <div style={{ fontSize:40, marginBottom:14 }}>💬</div>
            <h3 style={{ fontFamily:'var(--font-display)', fontSize:22, fontWeight:800, color:'var(--navy-800)', marginBottom:8 }}>Still have questions?</h3>
            <p style={{ fontSize:16, color:'var(--text-muted)', marginBottom:24, maxWidth:420, margin:'0 auto 24px', lineHeight:1.65 }}>Our safety experts typically reply within 2 hours during business hours. No bots — a real person will help.</p>
            <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
              <Link to="/us/contact-us/" className="btn btn-primary btn-lg">Talk to a safety expert</Link>
              <Link to="/us/signup/" className="btn btn-secondary btn-lg">Start Free Trial</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
