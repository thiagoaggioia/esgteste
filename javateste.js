import React, { useState, useEffect } from 'react';
import { AlertTriangle, TrendingUp, Globe, Zap, Calendar, Bell, BarChart3, ArrowRight } from 'lucide-react';

const ESGComplianceOracle = () => {
  const [selectedRegion, setSelectedRegion] = useState('global');
  const [riskLevel, setRiskLevel] = useState('medium');
  
  // Simulated real-time data
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'critical', title: 'EU Carbon Border Tax Update', sector: 'Energy', impact: 'High', date: '2025-08-22' },
    { id: 2, type: 'warning', title: 'Brazil ESG Disclosure Requirements', sector: 'Mining', impact: 'Medium', date: '2025-08-21' },
    { id: 3, type: 'info', title: 'US SEC Climate Rules Clarification', sector: 'Utilities', impact: 'Low', date: '2025-08-20' }
  ]);

  const complianceScore = {
    overall: 78,
    environmental: 82,
    social: 71,
    governance: 81
  };

  const riskFactors = [
    { factor: 'Regulatory Changes', probability: 85, impact: 'High', trend: 'up' },
    { factor: 'Carbon Pricing', probability: 72, impact: 'High', trend: 'up' },
    { factor: 'Supply Chain ESG', probability: 65, impact: 'Medium', trend: 'stable' },
    { factor: 'Stakeholder Pressure', probability: 58, impact: 'Medium', trend: 'up' }
  ];

  const getAlertColor = (type) => {
    switch(type) {
      case 'critical': return 'bg-red-100 border-red-500 text-red-800';
      case 'warning': return 'bg-yellow-100 border-yellow-500 text-yellow-800';
      case 'info': return 'bg-blue-100 border-blue-500 text-blue-800';
      default: return 'bg-gray-100 border-gray-500 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">ESG Compliance Oracle</h1>
            <p className="text-blue-200">AI-Powered Regulatory Intelligence & Risk Management</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-lg px-4 py-2">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-white text-sm">Live Monitoring</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-200 text-sm">Overall ESG Score</p>
                <p className="text-3xl font-bold text-white">{complianceScore.overall}%</p>
              </div>
              <div className="bg-green-500/20 p-3 rounded-lg">
                <BarChart3 className="w-6 h-6 text-green-400" />
              </div>
            </div>
            <div className="flex items-center mt-2">
              <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
              <span className="text-green-400 text-sm">+5% from last month</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-200 text-sm">Active Alerts</p>
                <p className="text-3xl font-bold text-white">{alerts.length}</p>
              </div>
              <div className="bg-red-500/20 p-3 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-400" />
              </div>
            </div>
            <div className="flex items-center mt-2">
              <Bell className="w-4 h-4 text-yellow-400 mr-1" />
              <span className="text-yellow-400 text-sm">2 critical this week</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-200 text-sm">Jurisdictions</p>
                <p className="text-3xl font-bold text-white">47</p>
              </div>
              <div className="bg-blue-500/20 p-3 rounded-lg">
                <Globe className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <div className="flex items-center mt-2">
              <ArrowRight className="w-4 h-4 text-blue-400 mr-1" />
              <span className="text-blue-400 text-sm">Monitored globally</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-200 text-sm">AI Predictions</p>
                <p className="text-3xl font-bold text-white">94%</p>
              </div>
              <div className="bg-purple-500/20 p-3 rounded-lg">
                <Zap className="w-6 h-6 text-purple-400" />
              </div>
            </div>
            <div className="flex items-center mt-2">
              <TrendingUp className="w-4 h-4 text-purple-400 mr-1" />
              <span className="text-purple-400 text-sm">Accuracy rate</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Real-time Alerts */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Regulatory Alerts</h2>
              <div className="bg-white/20 rounded-lg px-3 py-1">
                <span className="text-white text-sm">Real-time</span>
              </div>
            </div>
            
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className={`p-4 rounded-lg border-l-4 ${getAlertColor(alert.type)}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{alert.title}</h3>
                      <p className="text-xs mt-1">Sector: {alert.sector} • Impact: {alert.impact}</p>
                    </div>
                    <div className="text-xs text-gray-600">{alert.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Assessment */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6">
            <h2 className="text-xl font-semibold text-white mb-6">AI Risk Assessment</h2>
            
            <div className="space-y-4">
              {riskFactors.map((risk, index) => (
                <div key={index} className="bg-white/5 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-medium">{risk.factor}</span>
                    <span className="text-sm text-blue-300">{risk.probability}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${risk.probability}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between mt-2 text-sm">
                    <span className="text-gray-300">Impact: {risk.impact}</span>
                    <div className={`flex items-center ${risk.trend === 'up' ? 'text-red-400' : 'text-green-400'}`}>
                      <TrendingUp className={`w-3 h-3 mr-1 ${risk.trend === 'down' ? 'rotate-180' : ''}`} />
                      <span>{risk.trend}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ESG Score Breakdown */}
        <div className="mt-8 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6">
          <h2 className="text-xl font-semibold text-white mb-6">ESG Performance Breakdown</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">{complianceScore.environmental}%</div>
              <div className="text-white font-medium mb-2">Environmental</div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-green-400 h-2 rounded-full" style={{ width: `${complianceScore.environmental}%` }}></div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">{complianceScore.social}%</div>
              <div className="text-white font-medium mb-2">Social</div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-blue-400 h-2 rounded-full" style={{ width: `${complianceScore.social}%` }}></div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">{complianceScore.governance}%</div>
              <div className="text-white font-medium mb-2">Governance</div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-purple-400 h-2 rounded-full" style={{ width: `${complianceScore.governance}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Center */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-2">AI-Powered Recommendations</h3>
            <p className="text-blue-100 mb-4">Based on current risk assessment and regulatory trends</p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg transition-all duration-200">
                Generate Compliance Report
              </button>
              <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg transition-all duration-200">
                Schedule Risk Assessment
              </button>
              <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg transition-all duration-200">
                Export Insights
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ESGComplianceOracle;