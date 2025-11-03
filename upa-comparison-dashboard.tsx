import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const UPADashboard = () => {
  const [selectedUnit, setSelectedUnit] = useState('all');
  const [viewType, setViewType] = useState('total');

  const upaData = {
    'UPA Pirituba': {
      '2024': { total: 220309, vermelha: 449, laranja: 15668, amarela: 38964, verde: 155830, azul: 3361, branca: 6037 },
      '2025': { total: 169229, vermelha: 270, laranja: 8790, amarela: 25494, verde: 129567, azul: 1114, branca: 3994 }
    },
    'UPA Perus': {
      '2024': { total: 198465, vermelha: 262, laranja: 13904, amarela: 32840, verde: 148379, azul: 2352, branca: 728 },
      '2025': { total: 144958, vermelha: 185, laranja: 8514, amarela: 20320, verde: 114523, azul: 861, branca: 555 }
    },
    'UPA City Jaraguá': {
      '2024': { total: 211759, vermelha: 297, laranja: 10932, amarela: 37944, verde: 156886, azul: 85, branca: 5615 },
      '2025': { total: 165603, vermelha: 166, laranja: 9348, amarela: 28368, verde: 122850, azul: 61, branca: 4810 }
    },
    'UPA Vila Maria': {
      '2024': { total: 174398, vermelha: 150, laranja: 6825, amarela: 19642, verde: 130264, azul: 7371, branca: 10146 },
      '2025': { total: 187821, vermelha: 141, laranja: 4349, amarela: 22557, verde: 151739, azul: 3485, branca: 5550 }
    },
    'UPA Jardim Helena': {
      '2024': { total: 64838, vermelha: 65, laranja: 930, amarela: 12250, verde: 46108, azul: 4115, branca: 1370 },
      '2025': { total: 202470, vermelha: 163, laranja: 2757, amarela: 36127, verde: 152341, azul: 7197, branca: 3885 }
    },
    'UPA Mooca': {
      '2024': { total: 195354, vermelha: 229, laranja: 12227, amarela: 43882, verde: 120428, azul: 5968, branca: 12620 },
      '2025': { total: 146968, vermelha: 190, laranja: 7360, amarela: 27010, verde: 100802, azul: 4717, branca: 6889 }
    },
    'UPA Jabaquara': {
      '2024': { total: 186178, vermelha: 336, laranja: 13028, amarela: 40989, verde: 129060, azul: 830, branca: 1935 },
      '2025': { total: 144382, vermelha: 196, laranja: 8223, amarela: 25480, verde: 107475, azul: 380, branca: 2628 }
    },
    'UPA Tatuapé': {
      '2024': { total: 151749, vermelha: 165, laranja: 5966, amarela: 39624, verde: 100268, azul: 1778, branca: 3948 },
      '2025': { total: 113260, vermelha: 102, laranja: 4503, amarela: 27644, verde: 76188, azul: 2077, branca: 2746 }
    },
    'UPA Vila Mariana': {
      '2024': { total: 144380, vermelha: 198, laranja: 10591, amarela: 36548, verde: 89082, azul: 2552, branca: 5409 },
      '2025': { total: 111217, vermelha: 128, laranja: 7627, amarela: 25599, verde: 72785, azul: 1378, branca: 3700 }
    },
    'UPA Sacomã': {
      '2024': { total: 7283, vermelha: 45, laranja: 202, amarela: 1193, verde: 5621, azul: 133, branca: 89 },
      '2025': { total: 196937, vermelha: 153, laranja: 6286, amarela: 33569, verde: 153708, azul: 1262, branca: 1959 }
    },
    'UPA Carrão': {
      '2024': { total: 220483, vermelha: 237, laranja: 10416, amarela: 52817, verde: 148527, azul: 2212, branca: 6274 },
      '2025': { total: 166512, vermelha: 226, laranja: 6792, amarela: 34460, verde: 118710, azul: 3436, branca: 2888 }
    }
  };

  const getTotalComparison = () => {
    return Object.keys(upaData).map(upa => ({
      name: upa.replace('UPA ', ''),
      '2024': upaData[upa]['2024'].total,
      '2025': upaData[upa]['2025'].total,
      variacao: ((upaData[upa]['2025'].total - upaData[upa]['2024'].total) / upaData[upa]['2024'].total * 100).toFixed(1)
    }));
  };

  const getClassificationComparison = () => {
    if (selectedUnit === 'all') {
      const totals = { '2024': {}, '2025': {} };
      Object.keys(upaData).forEach(upa => {
        ['vermelha', 'laranja', 'amarela', 'verde', 'azul', 'branca'].forEach(cat => {
          totals['2024'][cat] = (totals['2024'][cat] || 0) + upaData[upa]['2024'][cat];
          totals['2025'][cat] = (totals['2025'][cat] || 0) + upaData[upa]['2025'][cat];
        });
      });
      
      return [
        { classificacao: 'Vermelha', '2024': totals['2024'].vermelha, '2025': totals['2025'].vermelha },
        { classificacao: 'Laranja', '2024': totals['2024'].laranja, '2025': totals['2025'].laranja },
        { classificacao: 'Amarela', '2024': totals['2024'].amarela, '2025': totals['2025'].amarela },
        { classificacao: 'Verde', '2024': totals['2024'].verde, '2025': totals['2025'].verde },
        { classificacao: 'Azul', '2024': totals['2024'].azul, '2025': totals['2025'].azul },
        { classificacao: 'Branca', '2024': totals['2024'].branca, '2025': totals['2025'].branca }
      ];
    } else {
      const data = upaData[selectedUnit];
      return [
        { classificacao: 'Vermelha', '2024': data['2024'].vermelha, '2025': data['2025'].vermelha },
        { classificacao: 'Laranja', '2024': data['2024'].laranja, '2025': data['2025'].laranja },
        { classificacao: 'Amarela', '2024': data['2024'].amarela, '2025': data['2025'].amarela },
        { classificacao: 'Verde', '2024': data['2024'].verde, '2025': data['2025'].verde },
        { classificacao: 'Azul', '2024': data['2024'].azul, '2025': data['2025'].azul },
        { classificacao: 'Branca', '2024': data['2024'].branca, '2025': data['2025'].branca }
      ];
    }
  };

  const totalData = getTotalComparison();
  const classificationData = getClassificationComparison();

  const total2024 = totalData.reduce((sum, item) => sum + item['2024'], 0);
  const total2025 = totalData.reduce((sum, item) => sum + item['2025'], 0);
  const variacaoGeral = ((total2025 - total2024) / total2024 * 100).toFixed(1);

  return (
    <div className="w-full p-6 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Comparativo UPAs - Classificações 2024 vs 2025</h1>
      
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-100 p-4 rounded-lg">
          <h3 className="text-sm font-semibold text-gray-600">Total 2024</h3>
          <p className="text-2xl font-bold text-blue-700">{total2024.toLocaleString('pt-BR')}</p>
        </div>
        <div className="bg-green-100 p-4 rounded-lg">
          <h3 className="text-sm font-semibold text-gray-600">Total 2025 (até set)</h3>
          <p className="text-2xl font-bold text-green-700">{total2025.toLocaleString('pt-BR')}</p>
        </div>
        <div className={`${variacaoGeral >= 0 ? 'bg-green-50' : 'bg-red-50'} p-4 rounded-lg`}>
          <h3 className="text-sm font-semibold text-gray-600">Variação</h3>
          <p className={`text-2xl font-bold ${variacaoGeral >= 0 ? 'text-green-700' : 'text-red-700'}`}>
            {variacaoGeral}%
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-bold mb-4 text-gray-700">Atendimentos Totais por Unidade</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={totalData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
            <YAxis />
            <Tooltip formatter={(value) => value.toLocaleString('pt-BR')} />
            <Legend />
            <Bar dataKey="2024" fill="#3b82f6" name="2024 (12 meses)" />
            <Bar dataKey="2025" fill="#10b981" name="2025 (9 meses)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-700">Classificações por Gravidade</h2>
          <select 
            value={selectedUnit}
            onChange={(e) => setSelectedUnit(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="all">Todas as UPAs</option>
            {Object.keys(upaData).map(upa => (
              <option key={upa} value={upa}>{upa}</option>
            ))}
          </select>
        </div>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={classificationData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="classificacao" />
            <YAxis />
            <Tooltip formatter={(value) => value.toLocaleString('pt-BR')} />
            <Legend />
            <Bar dataKey="2024" fill="#3b82f6" name="2024" />
            <Bar dataKey="2025" fill="#10b981" name="2025" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4 text-gray-700">Resumo Comparativo</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 text-left">Unidade</th>
                <th className="p-2 text-right">2024</th>
                <th className="p-2 text-right">2025</th>
                <th className="p-2 text-right">Variação</th>
              </tr>
            </thead>
            <tbody>
              {totalData.map((row, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="p-2">{row.name}</td>
                  <td className="p-2 text-right">{row['2024'].toLocaleString('pt-BR')}</td>
                  <td className="p-2 text-right">{row['2025'].toLocaleString('pt-BR')}</td>
                  <td className={`p-2 text-right font-semibold ${parseFloat(row.variacao) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {row.variacao}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-600 italic">
        * Dados de 2025 contemplam janeiro a setembro (9 meses)
        <br />
        * UPA Sacomã iniciou operação em dezembro/2024
        <br />
        * UPA Jardim Helena iniciou operação em setembro/2024
      </div>
    </div>
  );
};

export default UPADashboard;