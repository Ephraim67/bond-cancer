import React, { useState, useEffect } from 'react';
import styles from '../AddPatient.module.css';
import { BiChevronDown } from "react-icons/bi";

export default function AddVolunteer() {
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState({
    flag: "🇳🇬",
    code: "+234",
    name: "Nigeria"
  });
  const [loading, setLoading] = useState(true);

  // --- 1. Fetch Country Data ---
  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags,idd,cca2")
      .then((response) => response.json())
      .then((data) => {
        const formattedData = data
          .filter((country) => country.idd.root) // Remove countries with no code
          .map((country) => {
            const root = country.idd.root;
            const suffix = country.idd.suffixes ? country.idd.suffixes[0] : "";
            return {
              name: country.name.common,
              flag: country.flags.svg, // Using SVG for better quality than emojis
              code: `${root}${suffix}`,
              cca2: country.cca2
            };
          })
          .sort((a, b) => a.name.localeCompare(b.name)); // Sort Alphabetically

        setCountries(formattedData);
        
        // Optional: Set default to Nigeria if found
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

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Add New Volunteer</h2>

      <form className={styles.formGrid}>
        {/* ... (Keep Name and Age inputs same as before) ... */}
        
        {/* Row 1 */}
        <div className={styles.inputGroup}>
          <label>Volunteer Name</label>
          <input type="text" placeholder="Enter here" className={styles.input} />
        </div>
        <div className={styles.inputGroup}>
          <label>Age</label>
          <div className={styles.selectWrapper}>
            <select className={styles.select}>
              <option value="" disabled defaultValue>Select here</option>
              <option value="18-25">18-25</option>
              <option value="26-35">26-35</option>
            </select>
            <BiChevronDown className={styles.selectIcon} />
          </div>
        </div>

        {/* Row 2 */}
        <div className={styles.inputGroup}>
          <label>Gender</label>
          <div className={styles.selectWrapper}>
            <select className={styles.select}>
              <option value="" disabled defaultValue>Select here</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <BiChevronDown className={styles.selectIcon} />
          </div>
        </div>

        {/* --- UPDATED PHONE INPUT SECTION --- */}
        <div className={styles.inputGroup}>
          <label>Phone Number</label>
          <div className={styles.phoneInput}>
            
            {/* The Visual Flag */}
            <img 
              src={selectedCountry.flag} 
              alt="flag" 
              className={styles.flagImg} 
            />

            {/* The Hidden Select Dropdown (Triggers the change) */}
            <div className={styles.codeSelector}>
              <select 
                onChange={handleCountryChange} 
                value={selectedCountry.name}
                className={styles.hiddenSelect}
              >
                {loading ? <option>Loading...</option> : 
                  countries.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name} ({c.code})
                    </option>
                  ))
                }
              </select>
              <BiChevronDown className={styles.tinyIcon} />
            </div>

            {/* The Code Display */}
            <span className={styles.countryCode}>{selectedCountry.code}</span>
            
            {/* The Actual Number Input */}
            <input type="tel" placeholder="7054736379" className={styles.inputNoBorder} />
          </div>
        </div>
        {/* ----------------------------------- */}

        {/* ... (Keep Email, Address, ID, Status, Faith, Language, Diagnosis, Doctor inputs same as before) ... */}
         <div className={styles.inputGroup}>
          <label>Email</label>
          <input type="email" placeholder="Enter here" className={styles.input} />
        </div>
        <div className={styles.inputGroup}>
          <label>Address</label>
          <input type="text" placeholder="Enter here" className={styles.input} />
        </div>
     <div className={styles.inputGroup}>
          <label>Address</label>
          <input type="text" placeholder="Enter here" className={styles.input} />
        </div>

        {/* Row 4 */}
        <div className={styles.inputGroup}>
          <label>Volunteer ID</label>
          <input type="text" placeholder="Enter here" className={styles.input} />
        </div>
        <div className={styles.inputGroup}>
          <label>Status</label>
          <div className={styles.selectWrapper}>
            <select className={styles.select}>
              <option value="" disabled selected>Select here</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Recovered">Recovered</option>
            </select>
            <BiChevronDown className={styles.selectIcon} />
          </div>
        </div>

        {/* Row 5 */}
        <div className={styles.inputGroup}>
          <label>Faith</label>
          <div className={styles.selectWrapper}>
            <select className={styles.select}>
              <option value="" disabled selected>Select here</option>
              <option value="Christianity">Christianity</option>
              <option value="Islam">Islam</option>
              <option value="Other">Other</option>
            </select>
            <BiChevronDown className={styles.selectIcon} />
          </div>
        </div>
        <div className={styles.inputGroup}>
          <label>Language</label>
          <div className={styles.selectWrapper}>
            <select className={styles.select}>
              <option value="" disabled selected>Enter or Select here</option>
              <option value="English">English</option>
              <option value="French">French</option>
              <option value="Spanish">Spanish</option>
            </select>
            <BiChevronDown className={styles.selectIcon} />
          </div>
        </div>

        {/* Row 6 */}
        <div className={styles.inputGroup}>
          <label>Availability</label>
          <div className={styles.selectWrapper}>
            <select className={styles.select}>
              <option value="" disabled selected>Select here</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
            <BiChevronDown className={styles.selectIcon} />
          </div>
        </div>


        <div className={styles.inputGroup}>
          <label>Volunteer Role</label>
          <div className={styles.selectWrapper}>
            <select className={styles.select}>
              <option value="" disabled selected>Select here</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
            <BiChevronDown className={styles.selectIcon} />
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label>Skill</label>
          <div className={styles.selectWrapper}>
            <select className={styles.select}>
              <option value="" disabled selected>Select here</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
            <BiChevronDown className={styles.selectIcon} />
          </div>
        </div>


        <div className={styles.inputGroup}>
          <label>Assigned Patient</label>
          <div className={styles.selectWrapper}>
            <select className={styles.select}>
              <option value="" disabled selected>Select here</option>
              <option value="John Smith">John Smith</option>
              <option value="Sarah Connor">Sarah Connor</option>
            </select>
            <BiChevronDown className={styles.selectIcon} />
          </div>
        </div>

      </form>
     <div className={styles.footerActions}>
        <div className={styles.uploadLink}>
          [ <span className={styles.blueText}>Upload Patient Document</span> ]
        </div>
        <button className={styles.saveButton}>
          Save and Notify Assigned Volunteer
        </button>
      </div>

    </div>
  );
}