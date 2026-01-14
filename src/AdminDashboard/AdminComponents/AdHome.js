import React, { useState } from 'react';
import styles from '../Adhome.module.css';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { FaMobileAlt, FaHandHoldingHeart, FaRegCommentDots } from "react-icons/fa";
import { TbSum } from "react-icons/tb";
import { RiMessage2Line } from "react-icons/ri";
import { BiChevronDown, BiBarChartSquare, BiChevronRight } from "react-icons/bi";
import { FiUserCheck, FiHeart } from "react-icons/fi";
import { HiOutlineUserGroup, HiOutlineDocumentText } from "react-icons/hi";

export default function AdHome() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedView, setSelectedView] = useState("Monthly Registrations & Matches");

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // 1. Prepare Data for Recharts
  // In a real app, you would fetch this from an API.
  const data = [
    { name: 'Jan', matched: 40, pending: 20, unmatched: 10 },
    { name: 'Feb', matched: 30, pending: 30, unmatched: 20 },
    { name: 'Mar', matched: 50, pending: 15, unmatched: 10 },
    { name: 'April', matched: 35, pending: 25, unmatched: 15 },
    { name: 'May', matched: 25, pending: 20, unmatched: 25 },
    { name: 'June', matched: 45, pending: 30, unmatched: 15 },
    { name: 'July', matched: 30, pending: 20, unmatched: 10 },
    { name: 'Aug', matched: 40, pending: 25, unmatched: 20 },
    { name: 'Sept', matched: 55, pending: 15, unmatched: 10 },
    { name: 'Oct', matched: 30, pending: 20, unmatched: 15 },
    { name: 'Nov', matched: 35, pending: 25, unmatched: 10 },
    { name: 'Dec', matched: 40, pending: 20, unmatched: 10 },
  ];

  return (
    <div className={styles.container}>
      
      {/* --- TOP STATS ROW --- */}
      <div className={styles.topRow}>
        <StatCard icon={<FaMobileAlt />} title="Total Patients" count="378" colorClass={styles.blueIcon} />
        <StatCard icon={<FaHandHoldingHeart />} title="Total Volunteer" count="400" colorClass={styles.redIcon} />
        <StatCard icon={<TbSum />} title="Total Match" count="209" colorClass={styles.orangeIcon} />
        <StatCard icon={<RiMessage2Line />} title="Total Chat" count="59" colorClass={styles.greenIcon} />
      </div>

      {/* --- MIDDLE CHART SECTION --- */}
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          
          {/* --- CLICKABLE TITLE SECTION --- */}
          <div className={styles.titleWrapper}>
            <div className={styles.titleClickable} onClick={toggleMenu}>
              <BiBarChartSquare className={styles.chartIcon} />
              <h3>{selectedView}</h3>
              <div className={`${styles.chevron} ${isMenuOpen ? styles.rotate : ''}`}>
                <BiChevronDown />
              </div>
            </div>

            {/* --- POPUP DIALOG / MENU --- */}
            {isMenuOpen && (
              <div className={styles.popupMenu}>
                <div className={styles.menuItem} onClick={() => { setSelectedView("Monthly Registrations & Matches"); setIsMenuOpen(false); }}>
                  <BiBarChartSquare /> Monthly Registrations & Matches
                </div>
                <div className={styles.menuItem} onClick={() => { setSelectedView("Active Volunteers"); setIsMenuOpen(false); }}>
                  <HiOutlineUserGroup /> Active Volunteers
                </div>
                <div className={styles.menuItem} onClick={() => { setSelectedView("Submitted Stories"); setIsMenuOpen(false); }}>
                  <HiOutlineDocumentText /> Submitted Stories
                </div>
              </div>
            )}
          </div>

          <div className={styles.legend}>
             <span className={styles.dotBlue}></span> Successfully Matched
             <span className={styles.dotDark}></span> Pending Match
             <span className={styles.dotPurple}></span> Unmatched
          </div>
          <select className={styles.dropdown}>
            <option>Last Year</option>
            <option>2025</option>
            <option>2024</option>
          </select>
        </div>

        {/* --- REPLACED: CHART BODY WITH RECHARTS --- */}
        {/* We use a container with a defined height so ResponsiveContainer knows how big to be */}
        <div style={{ width: '100%', height: 300, marginTop: '20px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 0, right: 0, left: -25, bottom: 0 }}
              barSize={30} // Width of the bars
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
              
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#888', fontSize: 12 }} 
                dy={10}
              />
              
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#888', fontSize: 12 }} 
                ticks={[0, 20, 40, 60, 80, 100]} // Force these exact numbers
                domain={[0, 100]} 
              />
              
              <Tooltip 
                cursor={{ fill: 'transparent' }} 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}
              />
              
              {/* STACKING ORDER:
                  In Recharts, the first <Bar> is at the bottom.
                  Based on your previous CSS: 
                  - Bottom: Unmatched (#8A65FF)
                  - Middle: Pending (#4C6FFF) (Assuming this is the darker blue)
                  - Top: Matched (#2F80ED)
              */}
              
              <Bar 
                dataKey="unmatched" 
                stackId="a" 
                fill="#8A65FF" 
                radius={[0, 0, 4, 4]} // Rounded corners on bottom
              />
              <Bar 
                dataKey="pending" 
                stackId="a" 
                fill="#4C6FFF" 
              />
              <Bar 
                dataKey="matched" 
                stackId="a" 
                fill="#2F80ED" 
                radius={[4, 4, 0, 0]} // Rounded corners on top
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* --- BOTTOM ROW (Regional & Recent) --- */}
      <div className={styles.bottomRow}>
        <div className={styles.regionalCard}>
          <div className={styles.cardHeader}>
            <h3>Regional Activities</h3>
            <select className={styles.miniDropdown}><option>Weekly</option></select>
          </div>
          <span className={styles.subHeader}>Active users by region</span>
          
          <div className={styles.progressList}>
            <ProgressBar label="North" color="#2F80ED" percentage="80%" />
            <ProgressBar label="South" color="#7B61FF" percentage="55%" />
            <ProgressBar label="East" color="#56CCF2" percentage="90%" />
            <ProgressBar label="West" color="#FF9F9F" percentage="60%" />
            <ProgressBar label="Central" color="#6FCF97" percentage="70%" />
          </div>
        </div>

        <div className={styles.recentCard}>
          <div className={styles.cardHeaderRow}>
            <h3>Recent Activities</h3>
            <button className={styles.seeAll}>See All</button>
          </div>
          <div className={styles.activityList}>
            <ActivityItem icon={<HiOutlineUserGroup />} title="New match created" desc="Sarah M. matched with volunteer John D." date="Sep 18" bg="#E3F2FD" color="#2196F3" />
            <ActivityItem icon={<FiHeart />} title="Patient registered" desc="Michael R. completed registration" date="Sep 12" bg="#E8F5E9" color="#4CAF50" />
            <ActivityItem icon={<FiUserCheck />} title="Volunteer approved" desc="Emma T. background check completed" date="Sep 10" bg="#F3E5F5" color="#9C27B0" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ... (Helper Sub-Components remain exactly the same)
const StatCard = ({ icon, title, count, colorClass }) => (
  <div className={styles.statCard}>
    <div className={`${styles.iconBox} ${colorClass}`}>{icon}</div>
    <p className={styles.statTitle}>{title}</p>
    <h2 className={styles.statCount}>{count}</h2>
  </div>
);

const ProgressBar = ({ label, color, percentage }) => (
  <div className={styles.progressRow}>
    <span className={styles.regionLabel}>{label}</span>
    <div className={styles.track}>
      <div className={styles.fill} style={{ width: percentage, backgroundColor: color }}></div>
    </div>
    <span className={styles.percentage}>{percentage}</span>
  </div>
);

const ActivityItem = ({ icon, title, desc, date, bg, color }) => (
  <div className={styles.activityItem}>
    <div className={styles.actIcon} style={{ background: bg, color: color }}>{icon}</div>
    <div className={styles.actInfo}>
      <h4>{title}</h4>
      <p>{desc}</p>
    </div>
    <div className={styles.actMeta}>
      <span>{date}</span>
      <BiChevronRight />
    </div>
  </div>
);