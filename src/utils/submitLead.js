import { projectsData, getProjectBySlug } from '../data/projectsData';

const SALESFORCE_ENDPOINT = 'https://gsquaregroup.my.salesforce-sites.com/services/apexrest/LeadGenerate';
const UTM_STORAGE_KEY = 'gsquare_utm_params';

const TRACKED_PARAMS = [
  'source',
  'subsource',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_campaignid',
  'utm_adgroup',
  'utm_adgroupid',
  'utm_content',
  'utm_term',
  'utm_keyword',
  'utm_matchtype',
  'utm_device',
  'utm_display',
  'utm_network',
  'utm_placement',
  'utm_loc_physical',
  'utm_loc_interest',
  'campaign_lookup',
  'last_campaign_lookup',
  'gclid',
  'fbclid'
];

/**
 * Captures and persists URL tracking parameters in sessionStorage
 * so UTM values are preserved even if the user navigates before submitting.
 */
export const captureTrackingParams = () => {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    let stored = {};
    try {
      stored = JSON.parse(sessionStorage.getItem(UTM_STORAGE_KEY) || '{}');
    } catch {
      stored = {};
    }

    const updated = { ...stored };
    let hasNew = false;

    // Case-insensitive lookup for query params
    const lowerMap = {};
    for (const [k, v] of urlParams.entries()) {
      lowerMap[k.toLowerCase()] = v;
    }

    for (const key of TRACKED_PARAMS) {
      if (lowerMap[key] !== undefined && lowerMap[key] !== '') {
        updated[key] = lowerMap[key];
        hasNew = true;
      }
    }

    if (hasNew) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(updated));
    }

    return updated;
  } catch {
    return {};
  }
};

const resolveZone = (projectName, explicitZone) => {
  if (explicitZone) return explicitZone;
  try {
    const slug = window.location.pathname.replace(/^\/+|\/+$/g, '').split('/')[0];
    const bySlug = getProjectBySlug(slug);
    if (bySlug?.city) return bySlug.city;

    const lowerName = (projectName || '').toLowerCase();
    for (const proj of Object.values(projectsData)) {
      if (proj.name.toLowerCase() === lowerName) {
        return proj.city || '';
      }
    }
  } catch {
    // Ignore lookup issues
  }
  return 'Tamil Nadu';
};

/**
 * Submits lead data to Salesforce ApexREST LeadGenerate API, local backend (if running), and localStorage backup.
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
    formType = 'Enquiry Form',
    zone = ''
  } = formData;

  const utm = captureTrackingParams();

  // Extract country code & 10-digit phone number
  const digits = (mobile || '').replace(/\D/g, '');
  const cleanMobile = digits.slice(-10);
  const countryCode = digits.length > 10 ? digits.slice(0, digits.length - 10) : '91';

  // Split fullName into FirstName & LastName (LastName required by Salesforce)
  const nameParts = (fullName || '').trim().split(/\s+/).filter(Boolean);
  const firstName = nameParts[0] || 'Lead';
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '-';

  const targetProject = interestedProject || project;
  const resolvedZone = resolveZone(targetProject, zone);

  const salesforcePayload = {
    FirstName: firstName,
    LastName: lastName,
    Email: email || '',
    Phone__c: cleanMobile,
    Country_Code__c: countryCode,
    Interested_Project__c: targetProject,
    LeadSource: utm.source || utm.utm_source || source || 'Google_Ads',
    Sub_Source__c: utm.subsource || utm.utm_medium || '',
    Property_Type__c: 'Plot',
    Last_Campaign_Lookup__c: utm.last_campaign_lookup || utm.campaign_lookup || utm.utm_campaignid || '',
    Campaign_Lookup__c: utm.campaign_lookup || utm.utm_campaignid || '',
    Ad_Name__c: utm.utm_content || '',
    Ad_Set__c: utm.utm_adgroup || '',
    Description: notes || `${formType} | URL: ${window.location.href}`,
    Facebook_Lead_ID__c: utm.fbclid || '',
    Google_Gclid__c: utm.gclid || '',
    UtmCampaign: utm.utm_campaign || '',
    UtmContent: utm.utm_content || '',
    UtmMedium: utm.utm_medium || '',
    UtmSource: utm.utm_source || '',
    UtmTerm: utm.utm_term || '',
    UTM_Keyword__c: utm.utm_term || utm.utm_keyword || '',
    UTM_Display__c: utm.utm_device || utm.utm_display || '',
    UTM_CampaignId__c: utm.utm_campaignid || '',
    UTM_AdGroup__c: utm.utm_adgroup || '',
    UTM_AdGroupId__c: utm.utm_adgroupid || '',
    UTM_MatchType__c: utm.utm_matchtype || '',
    UTM_Network__c: utm.utm_network || '',
    UTM_Placement__c: utm.utm_placement || '',
    UTM_Loc_Physical__c: utm.utm_loc_physical || '',
    UTM_Loc_Interest__c: utm.utm_loc_interest || '',
    Zone__c: resolvedZone
  };

  const localRecord = {
    fullName,
    email,
    mobile: cleanMobile,
    countryCode,
    project: targetProject,
    formType,
    notes,
    landingUrl: window.location.href,
    submittedAt: new Date().toISOString(),
    salesforcePayload
  };

  // 1. Save locally in localStorage as reliable backup
  try {
    const existing = JSON.parse(localStorage.getItem('gsquare_leads') || '[]');
    existing.unshift(localRecord);
    localStorage.setItem('gsquare_leads', JSON.stringify(existing.slice(0, 100)));
  } catch (e) {
    console.warn('LocalStorage save error:', e);
  }

  // 2. Dispatch directly to Salesforce ApexREST LeadGenerate API
  try {
    const response = await fetch(SALESFORCE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(salesforcePayload),
      keepalive: true
    });
    if (!response.ok) {
      console.warn('Salesforce API non-OK response:', response.status);
    }
  } catch (err) {
    // Fallback with no-cors if browser blocks CORS preflight on static hosting
    try {
      await fetch(SALESFORCE_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(salesforcePayload),
        keepalive: true
      });
    } catch {
      // Silent fallback
    }
  }

  // 3. Also dispatch to local /send-email endpoint if Node backend is active
  try {
    fetch('/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(localRecord),
      keepalive: true
    }).catch(() => {});
  } catch {
    // Silent catch
  }

  return Promise.resolve({ success: true, data: localRecord });
};
