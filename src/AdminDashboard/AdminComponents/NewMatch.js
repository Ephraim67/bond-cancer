import React, { useState, useEffect } from 'react';
import { BiChevronDown } from 'react-icons/bi';

// Custom SVG Icons
const ChevronDown = ({ style }) => (
  <svg style={style} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const CloseIcon = ({ style, size = 24 }) => (
  <svg style={style} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export default function NewMatch() {
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState({
    flag: "🇳🇬",
    code: "+234",
    name: "Nigeria"
  });
  const [loading, setLoading] = useState(true);
  const [showPatientImage, setShowPatientImage] = useState(false);
  const [showVolunteerImage, setShowVolunteerImage] = useState(false);

  // --- 1. Fetch Country Data ---
  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags,idd,cca2")
      .then((response) => response.json())
      .then((data) => {
        const formattedData = data
          .filter((country) => country.idd.root)
          .map((country) => {
            const root = country.idd.root;
            const suffix = country.idd.suffixes ? country.idd.suffixes[0] : "";
            return {
              name: country.name.common,
              flag: country.flags.svg,
              code: `${root}${suffix}`,
              cca2: country.cca2
            };
          })
          .sort((a, b) => a.name.localeCompare(b.name));

        setCountries(formattedData);
        
        const nigeria = formattedData.find(c => c.name === "Nigeria");
        if (nigeria) setSelectedCountry(nigeria);
        
        setLoading(false);
      })
      .catch((error) => console.error("Error loading countries:", error));
  }, []);

  // --- 2. Handle Country Selection ---
  const handleCountryChange = (e) => {
    const countryName = e.target.value;
    const country = countries.find((c) => c.name === countryName);
    if (country) setSelectedCountry(country);
  };

  // --- 3. Handle Dropdown Click ---
  const handlePatientDetailsClick = (e) => {
    e.preventDefault();
    setShowPatientImage(true);
  };

  const handleVolunteerDetailsClick = (e) => {
    e.preventDefault();
    setShowVolunteerImage(true);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Add New Match</h2>

      <div style={styles.formGrid}>
        {/* Row 1 */}
        <div style={styles.inputGroup}>
          <label>Select Patient</label>
          <div style={styles.selectWrapper}>
            <select style={styles.select}>
              <option value="" disabled defaultValue>Select here</option>
              <option value="A">A</option>
              <option value="B">B</option>
            </select>
            <ChevronDown style={styles.selectIcon} />
          </div>
        </div>

        {/* Row 2 */}
        <div style={styles.inputGroup}>
          <label>Add Patient Details</label>
          <div style={styles.selectWrapper}>
            <div 
              style={styles.selects}
              onClick={handlePatientDetailsClick}
            >
            </div>
            <BiChevronDown style={styles.selectIcon} />
          </div>
        </div>

        <div style={styles.inputGroup}>
          <label>Select Volunteer</label>
          <div style={styles.selectWrapper}>
            <select style={styles.select}>
              <option value="" disabled defaultValue>Select here</option>
              <option value="A">A</option>
              <option value="B">B</option>
            </select>
            <BiChevronDown style={styles.selectIcon} />
          </div>
        </div>

        {/* Row 3 */}
        <div style={styles.inputGroup}>
          <label>Add Volunteer Details</label>
          <div style={styles.selectWrapper}>
            <div 
              style={styles.selects}
              onClick={handleVolunteerDetailsClick}
            >
              {/* <option value="" disabled defaultValue>Select here</option> */}
            </div>
            <BiChevronDown style={styles.selectIcon} />
          </div>
        </div>

        <div style={styles.inputGroup}>
          <label>Start Date</label>
          <input type="date" placeholder="Enter here" style={styles.input} />
        </div>

        <div style={styles.inputGroup}>
          <label>Duration</label>
          <div style={styles.selectWrapper}>
            <select style={styles.select}>
              <option value="" disabled selected>Select here</option>
            </select>
            <BiChevronDown style={styles.selectIcon} />
          </div>
        </div>

        <div style={styles.inputGroups}>
          <label>Add Note</label>
          <textarea style={styles.textarea}></textarea>
        </div>
      </div>

      <div style={styles.footerActions}>
        <div style={styles.uploadLink}>
          <span style={styles.blueText}>Patient Sarah Johnson will be matched with Volunteer Grace Adebayo</span>
        </div>
        <button style={styles.saveButton}>
          Confirm and create match
        </button>
      </div>

      {/* Patient Image Modal */}
      {showPatientImage && (
        <div style={styles.modalOverlay} onClick={() => setShowPatientImage(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button 
              style={styles.closeButton}
              onClick={() => setShowPatientImage(false)}
            >
              <CloseIcon size={24} />
            </button>
            <div style={styles.formGrid}>
        

                <div style={styles.inputGroup}>
                    <label>Patient Name </label>
                    <input type="text" placeholder="Enter here" style={styles.input} />
                </div>
                <div style={styles.inputGroup}>
                    <label>Select Age</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        <option value="18-25">18-25</option>
                        <option value="26-35">26-35</option>
                        </select>
                        <ChevronDown style={styles.selectIcon} />
                    </div>
                </div>

                <div style={styles.inputGroup}>
                    <label>Gender</label>
                    <div style={styles.selectWrapper}>
                        <select 
                        style={styles.select}
                        onClick={handlePatientDetailsClick}
                        >
                        <option value="" disabled defaultValue>Select here</option>
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>

                <div style={styles.inputGroup}>
                    <label>Phone Number </label>
                    <input type="tel" placeholder="Enter here" style={styles.input} />
                </div>

                <div style={styles.inputGroup}>
                    <label>Email </label>
                    <input type="email" placeholder="Enter here" style={styles.input} />
                </div>

                <div style={styles.inputGroup}>
                    <label>Address </label>
                    <input type="text" placeholder="Enter here" style={styles.input} />
                </div>


                <div style={styles.inputGroup}>
                    <label>Patient ID </label>
                    <input type="text" placeholder="Enter here" style={styles.input} />
                </div>

                <div style={styles.inputGroup}>
                    <label>Status</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        <option value="completed">Completed</option>
                        <option value="pending">Pending</option>
                        <option value="failed">Failed</option>
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>


                <div style={styles.inputGroup}>
                    <label>Faith</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>


                <div style={styles.inputGroup}>
                    <label>Language</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>


                <div style={styles.inputGroup}>
                    <label>Diagnosis</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>


                <div style={styles.inputGroup}>
                    <label>Assigned Doctor</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>

                
            </div>


            <div className={styles.footerActions}>
                <div className={styles.uploadLink}>
                [ <span className={styles.blueText}>Upload Patient Document</span> ]
                </div>
                <button className='closeButton' onClick={() => setShowPatientImage(false)} style={{backgroundColor:'#2196F3', color:"#fff", padding:"14px 30px", border:'none', cursor:'pointer', borderRadius:'10px', marginTop:'5px'}}>
                    Continue
                </button>
            </div>
          </div>
        </div>
      )}

      {/* Volunteer Image Modal */}
      {showVolunteerImage && (
        <div style={styles.modalOverlay} onClick={() => setShowVolunteerImage(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button 
              style={styles.closeButton}
              onClick={() => setShowVolunteerImage(false)}
            >
              <CloseIcon size={24} />
            </button>
            <div style={styles.formGrid}>
        

                <div style={styles.inputGroup}>
                    <label>Volunteer Name </label>
                    <input type="text" placeholder="Enter here" style={styles.input} />
                </div>
                <div style={styles.inputGroup}>
                    <label>Select Age</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        <option value="18-25">18-25</option>
                        <option value="26-35">26-35</option>
                        </select>
                        <ChevronDown style={styles.selectIcon} />
                    </div>
                </div>

                <div style={styles.inputGroup}>
                    <label>Gender</label>
                    <div style={styles.selectWrapper}>
                        <select 
                        style={styles.select}
                        onClick={handlePatientDetailsClick}
                        >
                        <option value="" disabled defaultValue>Select here</option>
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>

                <div style={styles.inputGroup}>
                    <label>Phone Number </label>
                    <input type="tel" placeholder="Enter here" style={styles.input} />
                </div>

                <div style={styles.inputGroup}>
                    <label>Email </label>
                    <input type="email" placeholder="Enter here" style={styles.input} />
                </div>

                <div style={styles.inputGroup}>
                    <label>Address </label>
                    <input type="text" placeholder="Enter here" style={styles.input} />
                </div>


                <div style={styles.inputGroup}>
                    <label>Volunteer ID </label>
                    <input type="text" placeholder="Enter here" style={styles.input} />
                </div>

                <div style={styles.inputGroup}>
                    <label>Status</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        <option value="completed">Completed</option>
                        <option value="pending">Pending</option>
                        <option value="failed">Failed</option>
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>


                <div style={styles.inputGroup}>
                    <label>Faith</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>


                <div style={styles.inputGroup}>
                    <label>Language</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>


                <div style={styles.inputGroup}>
                    <label>Location</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>


                <div style={styles.inputGroup}>
                    <label>Availability</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>


                <div style={styles.inputGroup}>
                    <label>Skill</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>


                <div style={styles.inputGroup}>
                    <label>Assigned Patient</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>

                <div style={styles.inputGroups}>
                    <label>Volunteer Role</label>
                    <div style={styles.selectWrapper}>
                        <select style={styles.select}>
                        <option value="" disabled defaultValue>Select here</option>
                        
                        </select>
                        <BiChevronDown style={styles.selectIcon} />
                    </div>
                </div>
            </div>


            <div className={styles.footerActions}>
                <div className={styles.uploadLink}>
                [ <span className={styles.blueText}>Upload Patient Document</span> ]
                </div>
                <button className={styles.saveButton} onClick={() => setShowVolunteerImage(false)} style={{backgroundColor:'#2196F3', color:"#fff", padding:"14px 30px", border:'none', cursor:'pointer', borderRadius:'10px', marginTop:'5px'}}>
                    Continue
                </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  addSelect:{
    height:'40px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '24px',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  title: {
    fontSize: '24px',
    fontWeight: '600',
    marginBottom: '24px',
    color: '#1a1a1a'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px',
    marginBottom: '24px'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  inputGroups: {
    gridColumn: '1 / -1',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  selectWrapper: {
    position: 'relative'
  },
  select: {
    width: '100%',
    padding: '10px 35px 10px 12px',
    border: '1px solid #e0e0e0',
    borderRadius: '6px',
    fontSize: '14px',
    backgroundColor: '#ffffff',
    appearance: 'none',
    cursor: 'pointer',
    outline: 'none'
  },
  selects: {
    width: '100%',
    padding: '10px 35px 10px 12px',
    border: '1px solid #e0e0e0',
    borderRadius: '6px',
    fontSize: '14px',
    backgroundColor: '#ffffff',
    appearance: 'none',
    cursor: 'pointer',
    outline: 'none',
    height:'36px',
  },
  selectIcon: {
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
    fontSize: '20px',
    color: '#666'
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #e0e0e0',
    borderRadius: '6px',
    fontSize: '14px',
    outline: 'none'
  },
  textarea: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #e0e0e0',
    borderRadius: '6px',
    fontSize: '14px',
    minHeight: '100px',
    resize: 'vertical',
    fontFamily: 'inherit',
    outline: 'none'
  },
  footerActions: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '32px',
    gap: '16px',
    flexWrap: 'wrap'
  },
  uploadLink: {
    flex: 1
  },
  blueText: {
    color: '#0066cc',
    fontSize: '14px'
  },
  saveButton: {
    padding: '12px 24px',
    backgroundColor: '#0066cc',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background 0.2s'
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '20px'
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '24px',
    maxWidth: '90vw',
    maxHeight: '90vh',
    overflow: 'auto',
    position: 'relative',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)'
  },
  modalTitle: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '16px',
    color: '#1a1a1a',
    paddingRight: '40px'
  },
  modalImage: {
    width: '100%',
    height: 'auto',
    borderRadius: '8px',
    border: '1px solid #e0e0e0'
  },
  modalNote: {
    marginTop: '12px',
    fontSize: '13px',
    color: '#666',
    fontStyle: 'italic'
  },
  closeButton: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: '#f5f5f5',
    border: 'none',
    borderRadius: '50%',
    width: '36px',
    height: '36px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    transition: 'background 0.2s',
    color: '#333'
  }
};