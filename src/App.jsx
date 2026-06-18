import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Layout from './components/Layout'

import Home from './pages/Home'
import Pricing from './pages/Pricing'
import Signup from './pages/Signup'
import Search from './pages/Search'
import Features from './pages/Features'
import FreeSDS from './pages/FreeSDS'
import DirectSDS from './pages/DirectSDS'
import SDSAuthoring from './pages/SDSAuthoring'
import ChemicalInventory from './pages/ChemicalInventory'
import RiskAssessment from './pages/RiskAssessment'
import RiskManagement from './pages/RiskManagement'
import EHSSoftware from './pages/EHSSoftware'
import AuditInspection from './pages/AuditInspection'
import IncidentManagement from './pages/IncidentManagement'
import SecondaryLabels from './pages/SecondaryLabels'
import TransportLabels from './pages/TransportLabels'
import AboutUs from './pages/AboutUs'
import Team from './pages/Team'
import Certifications from './pages/Certifications'
import ContactUs from './pages/ContactUs'
import FAQ from './pages/FAQ'
import News from './pages/News'
import NewsArticle from './pages/NewsArticle'
import PFASArticle from './pages/PFASArticle'
import ArticleReader from './pages/ArticleReader'
import Articles from './pages/Articles'
import CustomerStories from './pages/CustomerStories'
import CustomerStoryGeneva from './pages/CustomerStoryGeneva'
import CustomerStoryPlastipak from './pages/CustomerStoryPlastipak'
import ContentLibrary from './pages/ContentLibrary'
import NotFound from './pages/NotFound'

const LOCALE_CODES = ['at','au','ca','cn','de','dk','ee','el','eu','fi','fr','hi','hu','id','is','it','jp','lt','lv','mt','nl','nz','pl','pt','ro']

function LocaleRedirect({ code }) {
  const path = window.location.pathname.replace(`/${code}`, '') || '/'
  window.location.href = `https://sdsmanager.com/${code}${path}`
  return null
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          {/* Root → US home */}
          <Route path="/" element={<Navigate to="/us/" replace />} />

          {/* Locale redirects */}
          {LOCALE_CODES.map(code => (
            <Route key={code} path={`/${code}/*`} element={<LocaleRedirect code={code} />} />
          ))}

          {/* All US routes under /us/ */}
          <Route path="/us" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="pricing" element={<Pricing />} />
            <Route path="pricing/" element={<Pricing />} />
            <Route path="signup" element={<Signup />} />
            <Route path="signup/" element={<Signup />} />
            <Route path="search" element={<Search />} />
            <Route path="search/" element={<Search />} />
            <Route path="features" element={<Features />} />
            <Route path="features/" element={<Features />} />
            <Route path="free-sds-management-software" element={<FreeSDS />} />
            <Route path="free-sds-management-software/" element={<FreeSDS />} />
            <Route path="sds-distribution" element={<DirectSDS />} />
            <Route path="sds-distribution/" element={<DirectSDS />} />
            <Route path="sds-authoring" element={<SDSAuthoring />} />
            <Route path="sds-authoring/" element={<SDSAuthoring />} />
            <Route path="chemical-inventory-management" element={<ChemicalInventory />} />
            <Route path="chemical-inventory-management/" element={<ChemicalInventory />} />
            <Route path="risk-assessment" element={<RiskAssessment />} />
            <Route path="risk-assessment/" element={<RiskAssessment />} />
            <Route path="ehs-software" element={<EHSSoftware />} />
            <Route path="ehs-software/" element={<EHSSoftware />} />
            <Route path="ehs-software/audit-inspection-software" element={<AuditInspection />} />
            <Route path="ehs-software/audit-inspection-software/" element={<AuditInspection />} />
            <Route path="ehs-software/incident-management-software" element={<IncidentManagement />} />
            <Route path="ehs-software/incident-management-software/" element={<IncidentManagement />} />
            <Route path="ehs-software/risk-management-software" element={<RiskManagement />} />
            <Route path="ehs-software/risk-management-software/" element={<RiskManagement />} />
            <Route path="create-secondary-container-label" element={<SecondaryLabels />} />
            <Route path="create-secondary-container-label/" element={<SecondaryLabels />} />
            <Route path="transport-label-generator" element={<TransportLabels />} />
            <Route path="transport-label-generator/" element={<TransportLabels />} />
            <Route path="about-us" element={<AboutUs />} />
            <Route path="about-us/" element={<AboutUs />} />
            <Route path="team" element={<Team />} />
            <Route path="team/" element={<Team />} />
            <Route path="certifications" element={<Certifications />} />
            <Route path="certifications/" element={<Certifications />} />
            <Route path="contact-us" element={<ContactUs />} />
            <Route path="contact-us/" element={<ContactUs />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="faq/" element={<FAQ />} />
            <Route path="chemical-hse-news" element={<News />} />
            <Route path="chemical-hse-news/" element={<News />} />
            <Route path="chemical-hse-news/pfas-in-safety-data-sheets-reach-compliance-analysis" element={<PFASArticle />} />
            <Route path="chemical-hse-news/pfas-in-safety-data-sheets-reach-compliance-analysis/" element={<PFASArticle />} />
            <Route path="chemical-hse-news/:slug" element={<NewsArticle />} />
            <Route path="chemical-hse-news/:slug/" element={<NewsArticle />} />
            <Route path="sds-management-articles" element={<Articles />} />
            <Route path="sds-management-articles/:slug" element={<ArticleReader />} />
            <Route path="sds-management-articles/:slug/" element={<ArticleReader />} />
            <Route path="sds-management-articles/" element={<Articles />} />
            <Route path="customer-stories" element={<CustomerStories />} />
            <Route path="customer-stories/" element={<CustomerStories />} />
            <Route path="customer-stories/geneva-nitrogen" element={<CustomerStoryGeneva />} />
            <Route path="customer-stories/plastipak" element={<CustomerStoryPlastipak />} />
            <Route path="content-library" element={<ContentLibrary />} />
            <Route path="content-library/" element={<ContentLibrary />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route path="*" element={<Navigate to="/us/" replace />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  )
}
