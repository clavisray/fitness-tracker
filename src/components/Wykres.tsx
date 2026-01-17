import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './components.css'

  const data = [
    { name: 'Trening 1', bpm: 120 },
    { name: 'Trening 2', bpm: 135 },
    { name: 'Trening 3', bpm: 125 },
  ];
  
  function Wykres() {
    return (
      <div className='wykres-root'>
      <h3>Performance line chart</h3>
      <ResponsiveContainer width="100%" height={300}>
        
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="bpm" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
      </div>
    );
}

export default Wykres