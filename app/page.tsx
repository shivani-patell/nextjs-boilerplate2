'use client';

import { useState } from 'react';

const logoSrc = '/logo.png'; // Place your logo as public/logo.png for Vercel deployment. For local dev, copy the PNG to public/logo.png or use full path if using file-loader, but public/ is recommended.

interface FormData {
  when: string;
  area: string;
  intended: string;
  expected: 'yes' | 'no';
  how: string;
  usualSource: 'same' | 'new';
  newSourceExplain: string;
  lookDifferent: 'yes' | 'no';
  photo: File | null;
  unusualEffects: string[];
  frequency: 'first' | 'recent' | 'common';
  other: string;
  opc: boolean;
  email?: string;
}

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    when: '',
    area: '',
    intended: '',
    expected: 'yes',
    how: '',
    usualSource: 'same',
    newSourceExplain: '',
    lookDifferent: 'no',
    photo: null,
    unusualEffects: [],
    frequency: 'first',
    other: '',
    opc: false,
  });

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (currentPage < 3) setCurrentPage(currentPage + 1);
  };

  const handleBack = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleSubmit = async () => {
    // Simulate submit - in real, POST to API route or external endpoint
    console.log('Submitting:', formData);
    // For demo: alert('Submitted!');
    setCurrentPage(4); // Thank you page
  };

  const ProgressBar = () => (
    <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
      <div 
        className="bg-gradient-to-r from-blue-900 to-blue-500 h-2 rounded-full transition-all duration-300" 
        style={{ width: `${(currentPage / 3) * 100}%` }}
      />
    </div>
  );

  if (currentPage === 4) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-500 flex flex-col items-center justify-center p-4 text-white">
        <h1 className="text-3xl font-bold mb-8">Thank you!</h1>
        <p className="text-xl mb-8 text-center max-w-md">Received – data logged safely. Your report helps track supply risks.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-800 to-blue-500 flex flex-col items-center p-4 pt-12 pb-12">
      <div className="w-full max-w-md">
        <ProgressBar />
        
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          {currentPage === 1 && (
            <>
              <div className="flex justify-center mb-6">
                <img src={logoSrc} alt="J Healthcare Initiative" className="h-16 w-auto" />
              </div>
              <h1 className="text-2xl font-bold text-blue-900 mb-6 text-center">Report Unusual Drug Effects – Help Canadians Stay Informed</h1>
              
              <div className="bg-yellow-100 border border-yellow-400 rounded-lg p-4 mb-6">
                <div className="text-yellow-800 font-semibold mb-2">⚠️ Important Notice:</div>
                <ul className="text-sm space-y-1">
                  <li>• Emergency: Call 911 immediately</li>
                  <li>• Help: Safespot: 800-972-0590 and National Overdose Response Service 1-888-688-NORS(6677)</li>
                  <li>• Call the Alcohol Drug Helpline on 1-800-787-7797 or text 8681, available 24/7.</li>
                </ul>
              </div>

              <div className="space-y-3 mb-8 text-sm">
                <div className="flex items-start">
                  <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-xs mr-2 mt-0.5">✓</span>
                  <span>Your report is completely confidential</span>
                </div>
                <div className="flex items-start">
                  <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-xs mr-2 mt-0.5">✓</span>
                  <span>You don&apos;t need to provide any personal information if you don&apos;t want to</span>
                </div>
                <div className="flex items-start">
                  <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-xs mr-2 mt-0.5">✓</span>
                  <span>Your information will not be shared with law enforcement</span>
                </div>
                <div className="flex items-start">
                  <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-xs mr-2 mt-0.5">✓</span>
                  <span>Providing as much detail as possible helps us keep others safe</span>
                </div>
                <div className="flex items-start">
                  <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-xs mr-2 mt-0.5">✓</span>
                  <span>The form takes about 2-3 minutes to complete</span>
                </div>
              </div>

              <p className="text-xs mb-4">
                You can find out more about how we use this information by checking our{' '}
                <a href="https://survey-tool-j-healthcare.vercel.app/privacy-policy" className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">
                  Privacy Policy
                </a>.
              </p>

              <div className="mb-6">
                <h3 className="font-semibold text-blue-900 mb-3 text-lg">What we collect</h3>
                <ul className="text-sm space-y-1">
                  <li>• When & rough area it happened</li>
                  <li>• What you planned to take vs got</li>
                  <li>• How it was used & what it looked like</li>
                  <li>• Your experience (effects, timing)</li>
                  <li>• Photo (optional, helps ID supply)</li>
                  <li>• Email (optional, only if you want updates)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-blue-900 mb-3 text-lg">How your report helps</h3>
                <ul className="text-sm space-y-1">
                  <li>• Spot dangerous/contaminated batches</li>
                  <li>• Warn others about local supply risks</li>
                  <li>• Track patterns across BC communities</li>
                  <li>• Shape better harm reduction programs</li>
                  <li>• Guide advocacy for safer treatment options</li>
                </ul>
              </div>

              <button
                onClick={handleNext}
                className="w-full bg-gradient-to-r from-blue-900 to-blue-500 text-white py-4 rounded-xl font-semibold text-lg mt-8 hover:from-blue-800 hover:to-blue-400 transition-all duration-200"
              >
                I Understand, Continue →
              </button>
            </>
          )}

          {currentPage === 2 && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold text-blue-900 text-center">Questions</h1>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">1. When did the incident take place?</label>
                <input
                  type="datetime-local"
                  value={formData.when}
                  onChange={(e) => updateFormData({ when: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">2. What was the rough area/neighbourhood of the incident?</label>
                <input
                  type="text"
                  placeholder="Vancouver DTES, Surrey, etc."
                  value={formData.area}
                  onChange={(e) => updateFormData({ area: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">3. What did you intend to take?</label>
                <input
                  type="text"
                  placeholder="e.g., fentanyl, heroin, coke, medetomidine"
                  value={formData.intended}
                  onChange={(e) => updateFormData({ intended: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">4. Did you get the substance that you expected?</label>
                <div className="flex space-x-4 pl-1">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="expected"
                      value="yes"
                      checked={formData.expected === 'yes'}
                      onChange={(e) => updateFormData({ expected: e.target.value as 'yes' })}
                      className="mr-2"
                    />
                    Yes
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="expected"
                      value="no"
                      checked={formData.expected === 'no'}
                      onChange={(e) => updateFormData({ expected: e.target.value as 'no' })}
                      className="mr-2"
                    />
                    No
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">5. How was it taken?</label>
                <div className="grid grid-cols-2 gap-2">
                  {['Inject', 'Smoke', 'Snort', 'Eat', 'Other'].map((opt) => (
                    <label key={opt} className="flex items-center p-2 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="radio"
                        name="how"
                        value={opt.toLowerCase()}
                        checked={formData.how === opt.toLowerCase()}
                        onChange={(e) => updateFormData({ how: e.target.value })}
                        className="mr-2"
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">6. Was the substance from your usual source?</label>
                <div className="flex space-x-4 pl-1">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="usualSource"
                      value="same"
                      checked={formData.usualSource === 'same'}
                      onChange={(e) => updateFormData({ usualSource: e.target.value as 'same' })}
                      className="mr-2"
                    />
                    Same source
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="usualSource"
                      value="new"
                      checked={formData.usualSource === 'new'}
                      onChange={(e) => updateFormData({ usualSource: e.target.value as 'new' })}
                      className="mr-2"
                    />
                    New source
                  </label>
                </div>
                {formData.usualSource === 'new' && (
                  <input
                    type="text"
                    placeholder="Explain new source..."
                    value={formData.newSourceExplain}
                    onChange={(e) => updateFormData({ newSourceExplain: e.target.value })}
                    className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                )}
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-700">7. Did the substance look/smell different?</label>
                <div className="flex space-x-4 pl-1 mb-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="lookDifferent"
                      value="yes"
                      checked={formData.lookDifferent === 'yes'}
                      onChange={(e) => updateFormData({ lookDifferent: e.target.value as 'yes' })}
                      className="mr-2"
                    />
                    Yes
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="lookDifferent"
                      value="no"
                      checked={formData.lookDifferent === 'no'}
                      onChange={(e) => updateFormData({ lookDifferent: e.target.value as 'no' })}
                      className="mr-2"
                    />
                    No
                  </label>
                </div>
                <input type="file" accept="image/*" onChange={(e) => updateFormData({ photo: e.target.files?.[0] || null })} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">8. Did you experience any unusual effects?</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Hit too fast', 'Hit too slow', 'Lasted too short', 'Lasted too long',
                    'Psychosis (confusion/hallucinations)', 'Heavy sedation', 'Panic attack', 'Other'
                  ].map((effect) => (
                    <label key={effect} className="flex items-center p-2 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.unusualEffects.includes(effect)}
                        onChange={(e) => {
                          const newEffects = e.target.checked
                            ? [...formData.unusualEffects, effect]
                            : formData.unusualEffects.filter(eff => eff !== effect);
                          updateFormData({ unusualEffects: newEffects });
                        }}
                        className="mr-2"
                      />
                      <span className="text-xs">{effect}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">9. How often do you use?</label>
                <div className="flex space-x-4 pl-1">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="frequency"
                      value="first"
                      checked={formData.frequency === 'first'}
                      onChange={(e) => updateFormData({ frequency: e.target.value as 'first' })}
                      className="mr-2"
                    />
                    First time
                  </label>
                  <label className="flex items-center" style={{ whiteSpace: 'nowrap' }}>
                    <input
                      type="radio"
                      name="frequency"
                      value="recent"
                      checked={formData.frequency === 'recent'}
                      onChange={(e) => updateFormData({ frequency: e.target.value as 'recent' })}
                      className="mr-2"
                    />
                    Recent pattern
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="frequency"
                      value="common"
                      checked={formData.frequency === 'common'}
                      onChange={(e) => updateFormData({ frequency: e.target.value as 'common' })}
                      className="mr-2"
                    />
                    Common now
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">10. Anything else you would like us to know?</label>
                <textarea
                  placeholder="Supply details, experience notes"
                  rows={3}
                  value={formData.other}
                  onChange={(e) => updateFormData({ other: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>
            </div>
          )}

          {currentPage === 3 && (
            <>
              <h1 className="text-3xl font-bold text-blue-900 mb-8 text-center">Thank you – your report helps track supply risks safely!</h1>
              
              <div className="grid grid-cols-1 gap-4 mb-8">
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 text-center">
                  <h3 className="font-semibold text-lg text-blue-900 mb-2">National Overdose Response Service (NORS)</h3>
                  <p className="text-xl font-bold text-blue-700">1-888-688-6677</p>
                </div>
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 text-center">
                  <h3 className="font-semibold text-lg text-blue-900 mb-2">Safespot</h3>
                  <p className="text-xl font-bold text-blue-700">800-972-0590</p>
                </div>
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 text-center">
                  <h3 className="font-semibold text-lg text-blue-900 mb-2">Alcohol Drug Helpline</h3>
                  <p className="text-xl font-bold text-blue-700">1-800-787-7797</p>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-6">
                <label className="flex items-start">
                  <input
                    type="checkbox"
                    checked={formData.opc}
                    onChange={(e) => updateFormData({ opc: e.target.checked })}
                    className="mr-3 mt-1 h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="text-sm">
                    Send OPC info? The Overdose Prevention Circle is a free community program where people with drug use experience can safely access harm reduction supplies (needles, pipes, naloxone), get peer support, and connect to treatment options when ready. No judgment, no barriers.
                  </span>
                </label>
              </div>

              <input
                type="email"
                placeholder="Email (optional, for updates)"
                value={formData.email || ''}
                onChange={(e) => updateFormData({ email: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 mb-6"
              />
            </>
          )}

          <div className="flex space-x-4 pt-4">
            {currentPage > 1 && (
              <button
                onClick={handleBack}
                className="flex-1 bg-gray-500 text-white py-3 rounded-xl font-semibold hover:bg-gray-600 transition-colors"
              >
                Back
              </button>
            )}
            <button
              onClick={currentPage === 3 ? handleSubmit : handleNext}
              className="flex-1 bg-gradient-to-r from-blue-900 to-blue-500 text-white py-3 rounded-xl font-semibold hover:from-blue-800 hover:to-blue-400 transition-all duration-200"
            >
              {currentPage === 3 ? 'Submit Report' : 'Review & Submit →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
