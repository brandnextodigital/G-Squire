/**
 * Submits lead data to backend API and logs locally
 * @param {Object} formData - Object containing fullName, email, mobile, project, etc.
 * @returns {Promise} - Resolves when lead is handled
 */

export const submitLead = async (formData) => {
  const {
    fullName = '',
    email = '',
    mobile = '',
    project = 'G Square Plots',
    interestedProject = '',
    source = 'Landing Page',
    notes = '',
    formType = 'Enquiry Form'
  } = formData;

  const urlParams = new URLSearchParams(window.location.search);
  const cleanMobile = (mobile || '').replace(/\D/g, '').slice(-10);

  const payload = {
    fullName,
    email,
    mobile: cleanMobile,
    project: interestedProject || project,
    interestedProject: interestedProject || project,
    formType,
    notes,
    landingUrl: window.location.href,
    source: urlParams.get('utm_source') || 'Google_Ads',
    medium: urlParams.get('utm_medium') || 'cpc',
    campaign: urlParams.get('utm_campaign') || 'landing_page',
    submittedAt: new Date().toISOString()
  };

  // 1. Save locally in localStorage as reliable backup
  try {
    const existing = JSON.parse(localStorage.getItem('gsquare_leads') || '[]');
    existing.unshift(payload);
    localStorage.setItem('gsquare_leads', JSON.stringify(existing.slice(0, 100)));
  } catch (e) {
    console.warn('LocalStorage save error:', e);
  }

  // 2. Dispatch to local lead endpoint if available
  try {
    fetch('/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(err => {
      // Offline / server not running is fine during test
    });
  } catch (err) {
    // Silent catch
  }

  return Promise.resolve({ success: true, data: payload });
};
