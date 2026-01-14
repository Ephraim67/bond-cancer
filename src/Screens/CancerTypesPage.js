import React, { useState } from 'react';
import { RiArrowRightUpLine } from "react-icons/ri";
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { Link } from 'react-router-dom';
import { MdKeyboardArrowRight } from "react-icons/md";

const CancerTypesPage = () => {
  const [activeTab, setActiveTab] = useState('cancer-types');
  const [searchTerm, setSearchTerm] = useState('');

  const cancerData = {
    'cancer-types': [
      { name: 'Astrocytoma', link: '#' },
      { name: 'Advance cancer', link: '#' },
      { name: 'Adance melanoma', link: '#' },
      { name: 'Advance prostate cancer', link: '#' },
      { name: 'Acute myeloid leukaemia (AML)', link: '#' },
      { name: 'Acute lymphoblastic leukaemia (ALL)', link: '#' },
      { name: 'Anal cancer', link: '#' },
      { name: 'Anorectal melanoma', link: '#' },
      { name: 'Anaplastic large cell lymphoma (ALCL)', link: '#' },
      { name: 'Anaplastic thyroid cancer', link: '#' },
      { name: 'Angioimmunoblastic T-cell lymphoma (AITL)', link: '#' },
    ],
    'diagnostic-tests': [
      { name: 'Blood tests', link: '#' },
      { name: 'Biopsy procedures', link: '#' },
      { name: 'CT Scan', link: '#' },
      { name: 'MRI Scan', link: '#' },
      { name: 'PET Scan', link: '#' },
      { name: 'X-Ray imaging', link: '#' },
      { name: 'Ultrasound', link: '#' },
      { name: 'Endoscopy', link: '#' },
      { name: 'Colonoscopy', link: '#' },
      { name: 'Mammography', link: '#' },
    ],
    'drugs': [
      { name: 'Pembrolizumab', link: '#' },
      { name: 'Nivolumab', link: '#' },
      { name: 'Atezolizumab', link: '#' },
      { name: 'Durvalumab', link: '#' },
      { name: 'Ipilimumab', link: '#' },
      { name: 'Bevacizumab', link: '#' },
      { name: 'Trastuzumab', link: '#' },
      { name: 'Rituximab', link: '#' },
      { name: 'Paclitaxel', link: '#' },
      { name: 'Carboplatin', link: '#' },
    ]
  };

  const currentData = cancerData[activeTab];
  const filteredData = currentData.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columnA = filteredData.filter((_, index) => index % 2 === 0);
  const columnB = filteredData.filter((_, index) => index % 2 === 1);

  const styles = {
    cancerPage: { width: '100%', backgroundColor: '#fff' },
    container: { width: '90%', margin: '0 auto', padding: '40px 0px' },
    pageTitle: { fontSize: '24px', fontWeight: '700', textAlign: 'center', marginBottom: '30px', letterSpacing: '1px' },
    tabs: { width: '45%', margin: 'auto', display: 'flex', justifyContent: 'space-between', marginBottom: '30px' },
    tab: { padding: '10px', textTransform:'capitalize', background: 'none', border: 'none', borderBottom: '2px solid transparent', fontSize: '14px', cursor: 'pointer', color: '#666' },
    tabActive: { color: '#000', borderBottom: '2px solid #2b91f7ff', borderRadius:'6px', fontWeight: '500' },
    searchContainer: { width: '45%', margin: 'auto', position: 'relative', marginBottom: '40px' },
    searchInput: { width: '100%', padding: '12px 50px 12px 40px', border: '1px solid #ddd', borderRadius: '25px', fontSize: '14px' },
    searchIcon: { position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#999' },
    searchButton: { position: 'absolute', right: '4px', top: '50%', transform: 'translateY(-50%)', backgroundColor: '#0066cc', border: 'none', width: '36px', height: '36px', borderRadius: '50%', color:'#fff' },
    contentGrid: { display: 'grid', gridTemplateColumns: '1fr', gap: '40px', marginTop: '30px' },
    column: { display: 'flex', flexDirection: 'column', gap: '12px' },
    columnHeader: { fontSize: '16px', fontWeight: '600', paddingBottom: '10px', borderBottom: '2px solid #e0e0e0' },
    columnText: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap:'10px' },
    cancerLink: { color: '#0066cc', fontSize: '16px', lineHeight: '1.6' }
  };

  return (
    <div>
      <Header/>

      <div className='resource-direction'>
        <div className='resource-direction-c'>
          <div>
            <Link to='/'>Resources </Link>
            <MdKeyboardArrowRight />
            <p>Cancer Types</p>
          </div>
          <button>Share Story</button>
        </div>
        
      </div>

      <div className='a-z'>
        <h3>CANCER A to Z</h3>
        <p>Find out about the different types of cancer from A to Z, including their risk factors, symptoms, tests and treatments</p>
      </div>

      <div style={styles.cancerPage}>
        <div className="responsive-container" style={styles.container}>
          <h1 style={styles.pageTitle}>CANCER TYPES</h1>

          <div className="responsive-tabs" style={styles.tabs}>
            {['cancer-types', 'diagnostic-tests', 'drugs'].map(tab => (
              <button
                key={tab}
                style={{ ...styles.tab, ...(activeTab === tab ? styles.tabActive : {}) }}
                onClick={() => setActiveTab(tab)}
              >
                {tab.replace('-', ' ')}
              </button>
            ))}
          </div>

          <div className="responsive-search" style={styles.searchContainer}>
            <div style={styles.searchIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="8" stroke="#999" strokeWidth="2"/>
                <path d="m21 21-4.35-4.35" stroke="#999" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <input
              type="text"
              style={styles.searchInput}
              placeholder="Search cancer"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button style={styles.searchButton}>
              <RiArrowRightUpLine style={{color:'#fff'}} />
            </button>
          </div>

          <div className="responsive-grid" style={styles.contentGrid}>
            <div style={styles.column}>
              <div style={styles.columnHeader}>A</div>
              <div style={styles.columnText} className="responsive-column-text">
                {columnA.map((item, index) => (
                  <a key={index} href={item.link} style={styles.cancerLink}>{item.name}</a>
                ))}
              </div>
            </div>

            <div style={styles.column}>
              <div style={styles.columnHeader}>B</div>
              <div style={styles.columnText} className="responsive-column-text">
                {columnB.map((item, index) => (
                  <a key={index} href={item.link} style={styles.cancerLink}>{item.name}</a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Responsive Styles */}
        <style>{`


        .a-z{
          padding:30px 0;
        }
        .a-z h3{
          font-size: 30px;
          margin-bottom:12px;
          text-align:center;
        }

        .a-z p{
          font-size: 16px;
          width:45%;
          margin:auto;
          text-align:center;
        }
          @media (max-width: 900px) {
            .responsive-tabs {
              width: 80% !important;
              gap: 10px !important;
            }

            .responsive-search {
              width: 80% !important;
            }

            .responsive-grid {
              grid-template-columns: 1fr !important;
            }

            .responsive-container {
              width: 95% !important;
            }
              .a-z p{
              width:75%;

            }
          }


          @media (max-width: 600px) {
            .responsive-tabs {
              width: 100% !important;
            }

            .responsive-search {
              width: 100% !important;
            }

            .responsive-column-text{
              grid-template-columns: 1fr !important;
            }

            .a-z p{
              width:95%;

            }

        `}</style>
      </div>

      <Footer/>
    </div>
  );
};

export default CancerTypesPage;
