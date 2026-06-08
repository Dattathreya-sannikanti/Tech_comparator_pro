import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const RadarChartComponent = ({ data, device1, device2 }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="w-full h-full min-h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#334155" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#cbd5e1', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          
          <Radar 
            name={device1.name} 
            dataKey={device1.name} 
            stroke={device1.brandColor || "#3b82f6"} 
            fill={device1.brandColor || "#3b82f6"} 
            fillOpacity={0.5} 
          />
          
          {device2 && (
            <Radar 
              name={device2.name} 
              dataKey={device2.name} 
              stroke={device2.brandColor || "#ef4444"} 
              fill={device2.brandColor || "#ef4444"} 
              fillOpacity={0.5} 
            />
          )}
          
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '0.5rem' }}
            itemStyle={{ color: '#f8fafc' }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }}/>
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RadarChartComponent;
