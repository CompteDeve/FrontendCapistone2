import { Treemap, ResponsiveContainer, Tooltip } from 'recharts';

interface TreemapChartProps {
  data: { name: string; value: number }[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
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
        <p style={{ fontWeight: 700 }}>{data.name}</p>
        <p style={{ color: '#f97316' }}>{data.value.toLocaleString()} m²</p>
      </div>
    );
  }
  return null;
};

const TreemapChart = ({ data }: TreemapChartProps) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <Treemap
        data={data}
        dataKey="value"
        aspectRatio={4 / 3}
        stroke="#fff"
        fill="#8884d8"
      >
        <Tooltip content={<CustomTooltip />} />
      </Treemap>
    </ResponsiveContainer>
  );
};

export default TreemapChart;