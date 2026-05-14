import React, { useState } from 'react';
import html2pdf from 'html2pdf.js';

const CreateJD = () => {
  const [jobRole, setJobRole] = useState('');
  const [location, setLocation] = useState('');
  const [workMode, setWorkMode] = useState('Remote');
  const [companyNeeds, setCompanyNeeds] = useState('');
  const [generatedJD, setGeneratedJD] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateJD = async (e) => {
    e.preventDefault();
    setIsGenerating(true);

    try {
      const webhookUrl = 'https://corenexta97.app.n8n.cloud/webhook/generate-jd';
      const combinedNeeds = `Location: ${location}. Work Mode: ${workMode}. Specific Requirements: ${companyNeeds}`;

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job_role: jobRole,
          company_needs: combinedNeeds,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setGeneratedJD(data.generated_jd || 'No JD content returned by AI.');
      } else {
        alert('Failed to connect to AI Agent.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong while generating JD.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadPDF = () => {
    const element = document.getElementById('jd-document');
    if (!element) {
      return;
    }

    const safeRole = (jobRole || 'Role').replace(/\s+/g, '_');
    const opt = {
      margin: 1,
      filename: `CoreNexa_${safeRole}_JD.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="p-6 max-w-4xl mx-auto bg-gray-900 text-white rounded-xl shadow-2xl border border-gray-800">
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <span className="bg-indigo-600 p-2 rounded-lg mr-3">JD</span>
        AI JD Generator
      </h2>

      <form onSubmit={handleGenerateJD} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="md:col-span-2">
          <label className="block text-sm text-gray-400 mb-1">Job Role</label>
          <input
            type="text"
            required
            value={jobRole}
            onChange={(e) => setJobRole(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-indigo-500 focus:outline-none"
            placeholder="e.g. Python Backend Developer"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">Location</label>
          <input
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-indigo-500 focus:outline-none"
            placeholder="e.g. Ahmedabad, Gujarat"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">Work Mode</label>
          <select
            value={workMode}
            onChange={(e) => setWorkMode(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-indigo-500 focus:outline-none"
          >
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm text-gray-400 mb-1">Key Requirements (Keywords)</label>
          <textarea
            required
            value={companyNeeds}
            onChange={(e) => setCompanyNeeds(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-indigo-500 focus:outline-none h-24"
            placeholder="e.g. 3 years experience, FastAPI, MongoDB, team player"
          />
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={isGenerating}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-all flex justify-center items-center"
          >
            {isGenerating ? 'AI is drafting...' : 'Generate JD with AI'}
          </button>
        </div>
      </form>

      {generatedJD && (
        <div className="mt-8 border-t border-gray-800 pt-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-emerald-400">JD Ready for Deployment</h3>
            <button
              onClick={handleDownloadPDF}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center transition-all"
            >
              Download PDF
            </button>
          </div>

          <div
            id="jd-document"
            className="bg-white text-black p-8 rounded-lg shadow-inner min-h-[500px] whitespace-pre-wrap font-sans"
          >
            <div className="border-b-2 border-gray-200 mb-4 pb-2">
              <h1 className="text-3xl font-bold text-indigo-900">{jobRole}</h1>
              <p className="text-gray-600 font-medium">
                {location} - {workMode}
              </p>
            </div>
            {generatedJD}
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateJD;
