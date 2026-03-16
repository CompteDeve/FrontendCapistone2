import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface BarChartProps {
  data: any[];
  dataKey: string;
  color: string;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(8px)',
        padding: '10px 15px',
        borderRadius: '12px',
        boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
        border: '1px solid rgba(255,255,255,0.5)',
        color: '#0f172a'
      }}>
        <p style={{ fontWeight: 700 }}>{label}</p>
        <p style={{ color: '#f97316' }}>{`${payload[0].value.toLocaleString()} MRU`}</p>
      </div>
    );
  }
  return null;
};

const BarChartComponent = ({ data, dataKey, color }: BarChartProps) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 70 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} interval={0} tick={{ fill: '#334155' }} />
        <YAxis tick={{ fill: '#334155' }} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey={dataKey} fill={color} radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartComponent;