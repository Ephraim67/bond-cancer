import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const styles = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.rpt-container {
  width: 100%;
  min-height: 100vh;
  background: #fff;
  border-radius:9px;
  padding: 24px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', sans-serif;
}

.rpt-filter-container {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.rpt-filter-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  transition: all 0.2s;
}

.rpt-filter-btn:hover {
  background: #f5f5f5;
}

.rpt-filter-icon {
  width: 16px;
  height: 16px;
  color: #666;
}

.rpt-table-wrapper {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.rpt-table {
  width: 100%;
  border-collapse: collapse;
}

.rpt-table-head {
  background: #fafafa;
  border-bottom: 1px solid #e0e0e0;
}

.rpt-table-header {
  text-align: left;
  padding: 16px 20px;
  font-size: 13px;
  font-weight: 600;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.rpt-table-body {
  background: white;
}

.rpt-table-row {
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.2s;
}

.rpt-table-row:hover {
  background: #fafafa;
}

.rpt-table-cell {
  padding: 18px 20px;
  font-size: 14px;
  color: #333;
}

.rpt-report-id {
  font-weight: 500;
  color: #1a1a1a;
}

.rpt-title {
  color: #1a1a1a;
}

.rpt-type {
  color: #555;
}

.rpt-reporter {
  color: #555;
}

.rpt-pagination-container {
  margin-top: 24px;
  display: flex;
  justify-content: center;
}

.rpt-pagination {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rpt-pagination-bar {
  width: 500px;
  height: 8px;
  background: #e0e0e0;
  border-radius: 4px;
  position: relative;
  overflow: hidden;
}

.rpt-pagination-progress {
  height: 100%;
  background: linear-gradient(90deg, #2196f3 0%, #64b5f6 100%);
  border-radius: 4px;
  transition: width 0.3s ease;
  position: relative;
}

.rpt-pagination-thumb {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  background: white;
  border: 3px solid #2196f3;
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

.rpt-pagination-nav {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #2196f3;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s;
  color: white;
}

.rpt-pagination-nav:hover {
  background: #1976d2;
  transform: scale(1.1);
}

.rpt-pagination-nav:disabled {
  background: #e0e0e0;
  cursor: not-allowed;
  transform: scale(1);
}

.rpt-pagination-nav-left {
  transform: rotate(180deg);
}

.rpt-pagination-nav-left:hover {
  transform: rotate(180deg) scale(1.1);
}

@media (max-width: 1024px) {
  .rpt-container {
    padding: 16px;
  }
  
  .rpt-pagination-bar {
    width: 400px;
  }
  
  .rpt-table-cell {
    padding: 14px 16px;
    font-size: 13px;
  }
  
  .rpt-table-header {
    padding: 14px 16px;
    font-size: 12px;
  }
}

@media (max-width: 768px) {
  .rpt-filter-container {
    justify-content: center;
  }
  
  .rpt-pagination-bar {
    width: 300px;
  }
  
  .rpt-table-wrapper {
    overflow-x: auto;
  }
  
  .rpt-table {
    min-width: 700px;
  }
}

@media (max-width: 480px) {
  .rpt-container {
    padding: 12px;
  }
  
  .rpt-filter-btn {
    padding: 6px 12px;
    font-size: 13px;
  }
  
  .rpt-pagination-bar {
    width: 200px;
  }
  
  .rpt-table-cell {
    padding: 12px;
    font-size: 12px;
  }
  
  .rpt-table-header {
    padding: 12px;
    font-size: 11px;
  }
}
`;

const ReportTableInterface = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5;
  
  const reports = [
    { id: 'RPT-2025-001', title: 'Q3 2025 Clinical Trial Progress Report', type: 'Clinical Trial', reporter: 'Emily Roberts' },
    { id: 'RPT-2025-001', title: 'Sept 2025 Treatment Outcomes Analysis', type: 'Outcome Report', reporter: 'Emily Roberts' },
    { id: 'RPT-2025-001', title: 'Q3 2025 Clinical Trial Progress Report', type: 'Clinical Trial', reporter: 'Emily Roberts' },
    { id: 'RPT-2025-001', title: 'Q3 2025 Clinical Trial Progress Report', type: 'Clinical Trial', reporter: 'Emily Roberts' },
    { id: 'RPT-2025-001', title: 'Q3 2025 Clinical Trial Progress Report', type: 'Clinical Trial', reporter: 'Emily Roberts' },
    { id: 'RPT-2025-001', title: 'Q3 2025 Clinical Trial Progress Report', type: 'Clinical Trial', reporter: 'Emily Roberts' },
    { id: 'RPT-2025-001', title: 'Q3 2025 Clinical Trial Progress Report', type: 'Clinical Trial', reporter: 'Emily Roberts' },
    { id: 'RPT-2025-001', title: 'Q3 2025 Clinical Trial Progress Report', type: 'Clinical Trial', reporter: 'Emily Roberts' },
    { id: 'RPT-2025-001', title: 'Q3 2025 Clinical Trial Progress Report', type: 'Clinical Trial', reporter: 'Emily Roberts' }
  ];

  const progressPercentage = (currentPage / totalPages) * 100;

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="rpt-container">
        <div className="rpt-filter-container">
          <button className="rpt-filter-btn">
            <ChevronDown className="rpt-filter-icon" />
            All Severity
          </button>
          <button className="rpt-filter-btn">
            <ChevronDown className="rpt-filter-icon" />
            All Status
          </button>
        </div>

        <div className="rpt-table-wrapper">
          <table className="rpt-table">
            <thead className="rpt-table-head">
              <tr>
                <th className="rpt-table-header">Report ID</th>
                <th className="rpt-table-header">Title</th>
                <th className="rpt-table-header">Type</th>
                <th className="rpt-table-header">Reported By</th>
              </tr>
            </thead>
            <tbody className="rpt-table-body">
              {reports.map((report, index) => (
                <tr key={index} className="rpt-table-row">
                  <td className="rpt-table-cell rpt-report-id">{report.id}</td>
                  <td className="rpt-table-cell rpt-title">{report.title}</td>
                  <td className="rpt-table-cell rpt-type">{report.type}</td>
                  <td className="rpt-table-cell rpt-reporter">{report.reporter}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rpt-pagination-container">
          <div className="rpt-pagination">
            <button 
              className="rpt-pagination-nav rpt-pagination-nav-left"
              onClick={handlePrevious}
              disabled={currentPage === 1}
            >
              ▶
            </button>
            <div className="rpt-pagination-bar">
              <div 
                className="rpt-pagination-progress" 
                style={{ width: `${progressPercentage}%` }}
              >
                <div className="rpt-pagination-thumb"></div>
              </div>
            </div>
            <button 
              className="rpt-pagination-nav"
              onClick={handleNext}
              disabled={currentPage === totalPages}
            >
              ▶
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReportTableInterface;