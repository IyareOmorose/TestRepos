import React, { useState, useRef } from 'react';
import { ChevronDown, ChevronUp, Search, Download } from 'lucide-react';

const StrategicEvaluationTable = () => {
  const [expandedRows, setExpandedRows] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('');
  const tableRef = useRef(null);

  const data = [
    {
      id: 1,
      objective: 'Real-Time Remote Monitoring',
      integration: 'IoT sensors provide continuous cold chain visibility; cloud platform enables access from anywhere',
      impact: 'Strong',
      impactDetail: 'Essential for chilled logistics operations and regulatory compliance'
    },
    {
      id: 2,
      objective: 'Personalised Preventive Maintenance',
      integration: 'AI/ML analyzes IoT sensor data to predict failures; cloud scales analytics across entire fleet',
      impact: 'Strong',
      impactDetail: 'Differentiates Logi2000 through reliability and cost efficiency'
    },
    {
      id: 3,
      objective: 'Data Security & Compliance',
      integration: 'Cloud platforms provide enterprise-grade security; centralized governance across 26 countries',
      impact: 'Moderate',
      impactDetail: 'Achievable but requires significant investment in security controls'
    }
  ];

  const toggleRow = (id) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  const filteredData = data.filter(row =>
    Object.values(row).some(val =>
      val.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortBy) return 0;
    if (sortBy === 'impact') {
      const order = { 'Strong': 3, 'Moderate': 2, 'Weak': 1 };
      return order[b.impact] - order[a.impact];
    }
    return a[sortBy].localeCompare(b[sortBy]);
  });

  const getImpactColor = (impact) => {
    switch(impact) {
      case 'Strong': return 'bg-green-100 text-green-800 border-green-300';
      case 'Moderate': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const downloadAsImage = async () => {
    // Temporarily expand all rows for the screenshot
    const allIds = new Set(data.map(d => d.id));
    setExpandedRows(allIds);
    
    // Wait for render
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const element = tableRef.current;
    if (!element) return;

    // Use html2canvas from CDN
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
    script.onload = async () => {
      const canvas = await window.html2canvas(element, {
        scale: 2,
        backgroundColor: '#f8fafc',
        logging: false,
        useCORS: true
      });
      
      const link = document.createElement('a');
      link.download = 'logi2000-strategic-evaluation.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
      
      // Reset expanded rows
      setExpandedRows(new Set());
    };
    document.head.appendChild(script);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      <div ref={tableRef} className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">
              Strategic Evaluation: How the Integration Supports Logi2000's Goals
            </h1>
            <p className="text-slate-600">Alignment with TransCloud Project Objectives</p>
          </div>
          <button
            onClick={downloadAsImage}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
          >
            <Download className="w-5 h-5" />
            Download
          </button>
        </div>
        
        {/* Search and Filter Controls */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search objectives, integration details, or impact..."
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Sort by...</option>
            <option value="objective">Objective</option>
            <option value="impact">Impact Level</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-800 text-white">
                <th className="p-4 text-left font-semibold">Objective</th>
                <th className="p-4 text-left font-semibold">Integration Support</th>
                <th className="p-4 text-left font-semibold">Strategic Impact</th>
                <th className="p-4 text-center font-semibold w-20">Details</th>
              </tr>
            </thead>
            <tbody>
              {sortedData.map((row, index) => (
                <React.Fragment key={row.id}>
                  <tr className={`border-b border-slate-200 hover:bg-slate-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                    <td className="p-4 font-semibold text-slate-800">
                      {row.objective}
                    </td>
                    <td className="p-4 text-slate-700">
                      {row.integration}
                    </td>
                    <td className="p-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border ${getImpactColor(row.impact)}`}>
                        {row.impact}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => toggleRow(row.id)}
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        {expandedRows.has(row.id) ? (
                          <ChevronUp className="w-5 h-5" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </button>
                    </td>
                  </tr>
                  {expandedRows.has(row.id) && (
                    <tr className="bg-blue-50 border-b border-slate-200">
                      <td colSpan="4" className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                            Impact Detail
                          </div>
                          <p className="text-slate-700 flex-1">{row.impactDetail}</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {sortedData.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            No results found. Try adjusting your search terms.
          </div>
        )}

        {/* Summary Stats */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-700">
              {data.filter(d => d.impact === 'Strong').length}
            </div>
            <div className="text-sm text-green-600">Strong Impact Objectives</div>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="text-2xl font-bold text-yellow-700">
              {data.filter(d => d.impact === 'Moderate').length}
            </div>
            <div className="text-sm text-yellow-600">Moderate Impact Objectives</div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-700">{data.length}</div>
            <div className="text-sm text-blue-600">Total Objectives</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategicEvaluationTable;