import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  Download, Reply, Trash2, Activity, TrendingUp, Heart, 
  Users, MessageSquare, AlertTriangle, FileText, User, Calendar, Hash, ChevronDown
} from 'lucide-react';

const chartData = [
  { name: 'January', value: -220 },
  { name: 'February', value: -50 },
  { name: 'March', value: 320 },
  { name: 'April', value: 100 },
  { name: 'May', value: 510 },
  { name: 'June', value: 200 },
  { name: 'July', value: 880 },
];

const ReportDashboard = () => {
  return (
    <div className="rep-container">
      <style>{`
        .rep-container {
          font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          background-color: #fff;
          padding: 30px;
          max-width: 1000px;
          margin: 0 auto;
          color: #333;
        }

        /* Top Header Section */
        .rep-header-main { margin-bottom: 25px; }
        .rep-title { font-size: 22px; font-weight: 700; color: #2d2d2d; margin-bottom: 12px; }
        .rep-meta-list { display: flex; gap: 20px; font-size: 13px; color: #777; flex-wrap: wrap; margin-bottom: 25px; }
        .rep-meta-item { display: flex; align-items: center; gap: 6px; }
        .rep-tag { background: #f4f4f4; padding: 2px 12px; border-radius: 20px; border: 1px solid #eee; }

        /* Action Buttons bar */
        .rep-actions { display: flex; gap: 10px; padding-bottom: 20px; border-bottom: 1px dotted #e0e0e0; margin-bottom: 30px; }
        .rep-btn { border: 1px solid #e0e0e0; background: white; padding: 7px 15px; border-radius: 6px; display: flex; align-items: center; gap: 8px; font-size: 13px; cursor: pointer; color: #444; }
        .rep-btn-danger { color: #d93025; }

        /* Section Headers */
        .rep-section-header { display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 700; margin-bottom: 20px; color: #2d2d2d; }

        /* Metrics Grid */
        .rep-metrics-grid { 
          display: grid; 
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); 
          gap: 12px; 
          margin-bottom: 20px; 
        }
        .rep-card { border: 1px solid #f0f0f0; padding: 15px; border-radius: 10px; background: white; }
        .rep-card-label { font-size: 12px; color: #777; margin-bottom: 12px; line-height: 1.2; height: 30px; }
        .rep-card-val-row { display: flex; align-items: center; gap: 8px; font-size: 20px; font-weight: 700; }
        .rep-card-footer { font-size: 10px; color: #bbb; margin-top: 6px; }

        /* Info Banner */
        .rep-banner { background: #2196f3; color: white; padding: 8px 16px; border-radius: 6px; font-size: 12px; display: inline-flex; align-items: center; gap: 8px; margin-bottom: 35px; }

        /* Graph Box */
        .rep-graph-box { border: 1px solid #f0f0f0; border-radius: 12px; padding: 30px 20px; height: 350px; margin-bottom: 40px; }

        /* Feedback Section */
        .rep-feedback h3 { font-size: 16px; margin-bottom: 15px; }
        .rep-input-label { font-size: 13px; font-weight: 600; margin-bottom: 8px; display: block; }
        .rep-textarea { width: 100%; border: 1px solid #e0e0e0; border-radius: 8px; padding: 15px; min-height: 100px; box-sizing: border-box; margin-bottom: 20px; font-family: inherit; }
        .rep-form-actions { display: flex; gap: 12px; }
        .rep-btn-submit { background: #2196f3; color: white; border: none; padding: 10px 25px; border-radius: 20px; font-weight: 500; cursor: pointer; }
        .rep-btn-cancel { background: white; color: #2196f3; border: 1px solid #2196f3; padding: 10px 25px; border-radius: 20px; font-weight: 500; cursor: pointer; }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .rep-metrics-grid { grid-template-columns: repeat(2, 1fr); }
          .rep-container { padding: 15px; }
        }
      `}</style>

      {/* Top Section */}
      <div className="rep-header-main">
        <h1 className="rep-title">Q3 2025 Clinical Trial Progress Report</h1>
        <div className="rep-meta-list">
          <div className="rep-meta-item"><Hash size={14}/> RPT-2025-1047</div>
          <div className="rep-meta-item"><FileText size={14}/> <span className="rep-tag">Clinical Trial</span></div>
          <div className="rep-meta-item"><User size={14}/> Emily Roberts</div>
          <div className="rep-meta-item"><Calendar size={14}/> 10/11/2025</div>
        </div>
        <div className="rep-actions">
          <button className="rep-btn">Download <ChevronDown size={14}/></button>
          <button className="rep-btn"><Reply size={14}/> Reply</button>
          <button className="rep-btn rep-btn-danger"><Trash2 size={14}/> Delete</button>
        </div>
      </div>

      {/* Metrics Section */}
      <div className="rep-section-header"><Activity size={18}/> Key Metrics</div>
      <div className="rep-metrics-grid">
        <MetricCard label="Active Patients" val="24" icon={<Users color="#2196f3" size={18}/>} />
        <MetricCard label="Treatment Progress" val="60%" icon={<TrendingUp color="#f44336" size={18}/>} />
        <MetricCard label="Health Improvement" val="78%" icon={<Heart color="#4caf50" size={18}/>} />
        <MetricCard label="Average Consultation" val="25%" icon={<MessageSquare color="#ff9800" size={18}/>} />
        <MetricCard label="Patient Satisfaction Rate" val="25%" icon={<Users color="#03a9f4" size={18}/>} />
        <MetricCard label="Critical Alerts" val="12" icon={<AlertTriangle color="#f44336" size={18}/>} />
      </div>

      <div className="rep-banner">
        <Activity size={14}/> Patient engagement increased by 13% compared to last quarter
      </div>

      {/* Graph Section */}
      <div className="rep-section-header">Patient Trends</div>
      <div className="rep-graph-box">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#f0f0f0" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{fill: '#999', fontSize: 11}} 
              dy={10} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{fill: '#999', fontSize: 11}} 
            />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#2196f3" 
              strokeWidth={2} 
              dot={{ r: 6, fill: '#4caf50', stroke: '#fff', strokeWidth: 2 }}
              activeDot={{ r: 8 }} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Admin Feedback Section */}
      <div className="rep-feedback">
        <h3>Admin Feedback</h3>
        <label className="rep-input-label">Note</label>
        <textarea className="rep-textarea" placeholder="Add your note here"></textarea>
        <div className="rep-form-actions">
          <button className="rep-btn-submit">Post Comment</button>
          <button className="rep-btn-cancel">Cancel</button>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ label, val, icon }) => (
  <div className="rep-card">
    <div className="rep-card-label">{label}</div>
    <div className="rep-card-val-row">
      {icon} {val}
    </div>
    <div className="rep-card-footer">from last month</div>
  </div>
);

export default ReportDashboard;