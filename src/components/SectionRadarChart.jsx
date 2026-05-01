import React from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

export default function SectionRadarChart({ sections }) {
  const data = Object.entries(sections).map(([key, value]) => ({
    subject: key.charAt(0).toUpperCase() + key.slice(1),
    score: value,
  }));

  return (
    <ResponsiveContainer width="100%" height={240}>
      <RadarChart data={data}>
        <PolarGrid stroke="#d4cdc3" />
        <PolarAngleAxis
          dataKey="subject"
          tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#7d7062' }}
        />
        <Radar
          name="Score"
          dataKey="score"
          stroke="#38322d"
          fill="#38322d"
          fillOpacity={0.15}
          strokeWidth={1.5}
        />
        <Tooltip
          contentStyle={{
            background: '#faf7f2',
            border: '1px solid #d4cdc3',
            borderRadius: 0,
            fontFamily: 'JetBrains Mono',
            fontSize: 12,
          }}
          formatter={(val) => [`${val}/100`, 'Score']}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
