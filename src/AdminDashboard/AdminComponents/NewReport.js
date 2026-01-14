import React, { useState, useEffect } from 'react';
import styles from '../AddPatient.module.css';
import { BiChevronDown } from "react-icons/bi";

export default function NewReport() {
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
      <h2 className={styles.title}>Generate New Report</h2>

      <form className={styles.formGrid}>
        {/* ... (Keep Name and Age inputs same as before) ... */}
        
        {/* Row 1 */}

        <div className={styles.inputGroup}>
          <label>Report ID</label>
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


        <div className={styles.inputGroup}>
          <label>Report Type</label>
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

        <div className={styles.inputGroup}>
          <label>Date</label>
          <input type="date" placeholder="Enter here" className={styles.input} />
        </div>


        <div className={styles.inputGroup}>
          <label>Severity</label>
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


        <div className={styles.inputGroup}>
          <label>Reportee Name</label>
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

   
        <div className={styles.inputGroups}>
          <label>Add Notes/Purpose</label>
          <textarea className={styles.input}></textarea>
        </div>

      </form>
     <div className={styles.footerActions}>
        <div className={styles.uploadLink}>
          [ <span className={styles.blueText}>Once created, the report automatically appears in the list with status “Pending"</span> ]
        </div>
        <button className={styles.saveButton}>
          Generate Report
        </button>
      </div>

    </div>
  );
}