// src/components/StackedBarChart.jsx
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

// Mock Data structure for Recharts
const data = [
  { name: 'Jan', matched: 20, pending: 15, unmatched: 5 },
  { name: 'Feb', matched: 30, pending: 10, unmatched: 8 },
  { name: 'Mar', matched: 25, pending: 12, unmatched: 6 },
  { name: 'April', matched: 18, pending: 14, unmatched: 10 },
  { name: 'May', matched: 28, pending: 10, unmatched: 7 },
  { name: 'June', matched: 35, pending: 5, unmatched: 3 },
  { name: 'July', matched: 32, pending: 8, unmatched: 4 },
  { name: 'Aug', matched: 30, pending: 10, unmatched: 5 },
  { name: 'Sept', matched: 22, pending: 15, unmatched: 9 },
  { name: 'Oct', matched: 15, pending: 18, unmatched: 12 },
  { name: 'Nov', matched: 18, pending: 15, unmatched: 10 },
  { name: 'Dec', matched: 20, pending: 12, unmatched: 8 },
];

// Helper to create the custom Legend (since we already have a custom layout in Dashboard.jsx)
const CustomLegend = () => null; 

// Helper to define YAxis ticks (0, 20, 40, 60, 80, 100)
const yAxisTicks = [0, 20, 40, 60, 80, 100];

export default function StackedBarChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart 
        data={data}
        // Total height calculation is handled by Recharts, ensuring YAxis aligns.
        margin={{ top: 0, right: 10, left: -20, bottom: 0 }}
      >
        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f0f0f0" />
        
        {/* X-Axis: Months */}
        <XAxis 
          dataKey="name" 
          stroke="#ccc" 
          tickLine={false} 
          axisLine={false} 
          padding={{ left: 10, right: 10 }}
        />
        
        {/* Y-Axis: Numbers (0-100) */}
        <YAxis 
          stroke="#999" 
          tickLine={false} 
          axisLine={false} 
          domain={[0, 100]} // Sets the max scale to 100
          ticks={yAxisTicks} // Uses custom ticks to match the dashboard design
          fontSize={12}
        />
        
        <Tooltip />
        
        {/* The Legend component is included but set to null 
            because the legend is rendered externally in the Dashboard header */}
        <Legend content={<CustomLegend />} /> 
        
        {/* Stacked Bars */}
        <Bar dataKey="matched" stackId="a" fill="#2F80ED" />
        <Bar dataKey="pending" stackId="a" fill="#4C6FFF" />
        <Bar dataKey="unmatched" stackId="a" fill="#8A65FF" />
      </BarChart>
    </ResponsiveContainer>
  );
}