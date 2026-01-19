
import React from 'react';

const ScrapingRecipe: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Scraping Recipe</h2>
          <p className="text-gray-500">The underlying logic used to gather this data.</p>
        </div>
        <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold flex items-center">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
          Validated Model
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <section>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Primary Model</h3>
            <div className="p-4 bg-gray-50 rounded-lg font-mono text-sm border border-gray-100">
              gemini-3-flash-preview
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Grounding Tools</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-md text-sm">Google Search</span>
              <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-md text-sm">Targeted Indexing</span>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Data Schema</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              <li>Name (String)</li>
              <li>Industry (Enum/Category)</li>
              <li>Email (Validated Format)</li>
              <li>Phone (International Format)</li>
              <li>Location (City, Country)</li>
            </ul>
          </section>
        </div>

        <div className="bg-gray-900 rounded-lg p-6 text-gray-300 font-mono text-xs overflow-auto h-64 md:h-auto border border-gray-800 shadow-inner">
          <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
            <span className="text-gray-500">SYSTEM_PROMPT.md</span>
            <span className="text-green-400">ACTIVE</span>
          </div>
          <pre className="whitespace-pre-wrap">
{`[CONFIGURATION]
MODE: RESEARCH
TARGET: SMALL_DIGITAL_BUSINESSES
REGION: AFRICA
DIRECTORIES: [
  "africa-business.com",
  "yellowpages.africa"
]

[INSTRUCTION]
Perform deep web search to identify 
real-world digital entities. 
Ensure email and phone verification 
is performed via search grounding.

[EXTRACTION_RECIPE]
1. Locate Entity Table
2. Identify Header Mapping
3. Execute Row Parsing
4. Validate Geographic Context
5. Format as JSON Schema`}
          </pre>
        </div>
      </div>

      <div className="mt-8 pt-8 border-t border-gray-100 text-center">
        <p className="text-sm text-gray-400">Recipe Version: 2.5.0-Preview • Last Updated: 2024-Q3</p>
      </div>
    </div>
  );
};

export default ScrapingRecipe;
