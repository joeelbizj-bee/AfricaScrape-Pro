
import React, { useState, useCallback } from 'react';
import { Business, TabType } from './types';
import BusinessTable from './components/BusinessTable';
import ScrapingRecipe from './components/ScrapingRecipe';
import { searchAfricanBusinesses } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.COLLECTION);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const handleStartResearch = async () => {
    setLoading(true);
    try {
      const results = await searchAfricanBusinesses();
      setBusinesses(results);
    } catch (err) {
      alert('Failed to fetch business data. Please ensure your API key is valid.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCSV = () => {
    if (businesses.length === 0) {
      alert('Please collect data first.');
      return;
    }

    const headers = ['Business Name', 'Industry', 'Email', 'Phone', 'Location'];
    const csvContent = [
      headers.join(','),
      ...businesses.map(b => 
        `"${b.name}","${b.industry}","${b.email}","${b.phone}","${b.location}"`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    const fileName = `Smallbusiness${firstName || 'First'}${lastName || 'Last'}.csv`;
    
    link.setAttribute('href', url);
    link.setAttribute('download', fileName);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">AfricaScrape Pro</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button 
                onClick={() => setActiveTab(TabType.COLLECTION)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === TabType.COLLECTION ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Data Collection
              </button>
              <button 
                onClick={() => setActiveTab(TabType.RECIPE)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === TabType.RECIPE ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Scraping Recipe
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <h2 className="text-3xl font-extrabold text-gray-900">Research Task Terminal</h2>
            <p className="text-gray-600 max-w-2xl text-lg">
              Collect data for small digital businesses in Africa including industry types, contact information, and specific locations.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex flex-col">
                <label className="text-xs font-bold text-gray-400 uppercase mb-1">First Name</label>
                <input 
                  type="text" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="John"
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-xs font-bold text-gray-400 uppercase mb-1">Last Name</label>
                <input 
                  type="text" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Doe"
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <div className="flex space-x-3">
            <button 
              onClick={handleDownloadCSV}
              disabled={businesses.length === 0}
              className="flex items-center px-6 py-3 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 disabled:opacity-50 transition-all shadow-sm"
            >
              <svg className="w-5 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export CSV
            </button>
            <button 
              onClick={handleStartResearch}
              disabled={loading}
              className="flex items-center px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg shadow-blue-200"
            >
              {loading ? 'Processing...' : 'Run Scraper'}
            </button>
          </div>
        </div>

        {activeTab === TabType.COLLECTION ? (
          <BusinessTable businesses={businesses} isLoading={loading} />
        ) : (
          <ScrapingRecipe />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4">
          <p>© 2024 Africa Business Data Project. Digital research tool v1.2</p>
          <div className="flex space-x-6">
            <a href="https://www.africa-business.com/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">Africa Business</a>
            <a href="https://www.yellowpages.africa/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">Yellow Pages Africa</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
