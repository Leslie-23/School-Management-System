import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

// Present is the accent green, absent a muted warm grey. The percentage sits in the middle.
const COLORS = ['#34bb78', '#e4e4e1'];

const CustomPieChart = ({ data }) => {
    const present = Math.round(data?.[0]?.value ?? 0);
    return (
        <div style={{ position: 'relative', height: 240 }} role="img" aria-label={`${present}% present`}>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie data={data} cx="50%" cy="50%" innerRadius={62} outerRadius={88} paddingAngle={2} dataKey="value" stroke="none" startAngle={90} endAngle={-270}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.05em', color: '#111112', lineHeight: 1 }}>{present}%</div>
                    <div className="label" style={{ marginTop: 6 }}>Present</div>
                </div>
            </div>
        </div>
    );
};

export default CustomPieChart;
