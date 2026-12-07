import { projectsData, getProjectBySlug } from '../data/projectsData';

const LEAD_RELAY_ENDPOINT = '/send-lead.php';
const UTM_STORAGE_KEY = 'gsquare_utm_params';

const TRACKED_PARAMS = [
  'source',
  'subsource',
  'utm_source',
  'utm_medium',
  'utm_sub_medium',
  'utm_sub_source',
  'utm_subsource',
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

const resolveProjectMeta = (projectName, explicitZone) => {
  const fallback = {
    salesforceProject: projectName || 'G Square Plots',
    zone: explicitZone || 'Tamil Nadu'
  };
  try {
    let matched = null;
    const slug = window.location.pathname.replace(/^\/+|\/+$/g, '').split('/')[0] || import.meta.env.VITE_STANDALONE_PROJECT;
    if (slug) {
      matched = getProjectBySlug(slug);
    }
    if (!matched) {
      const lowerName = (projectName || '').toLowerCase();
      for (const proj of Object.values(projectsData)) {
        if (proj.name.toLowerCase() === lowerName) {
          matched = proj;
          break;
        }
      }
    }
    if (matched) {
      return {
        salesforceProject: matched.salesforceProject || matched.name || fallback.salesforceProject,
        zone: explicitZone || matched.city || fallback.zone
      };
    }
  } catch {
    // Ignore lookup issues
  }
  return fallback;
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

  // Extract country code & 10-digit phone number (guard against partial dial codes like "9")
  const digits = (mobile || '').replace(/\D/g, '');
  const cleanMobile = digits.slice(-10);
  let countryCode = '91';
  if (digits.length > 10) {
    const parsedCode = digits.slice(0, digits.length - 10);
    if (parsedCode === '1' || parsedCode === '7' || parsedCode.length >= 2) {
      countryCode = parsedCode;
    }
  }

  // Split fullName into FirstName & LastName (LastName required by Salesforce)
  const nameParts = (fullName || '').trim().split(/\s+/).filter(Boolean);
  const firstName = nameParts[0] || 'Lead';
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '-';

  const isSalesforceId = (val) => typeof val === 'string' && /^[a-zA-Z0-9]{15}([a-zA-Z0-9]{3})?$/.test(val.trim());
  const defaultCampaignLookup = '7015j0000011WjFAAU';

  const targetProject = interestedProject || project;
  const { salesforceProject, zone: resolvedZone } = resolveProjectMeta(targetProject, zone);

  const salesforcePayload = {
    FirstName: firstName,
    LastName: lastName,
    Email: email || '',
    Phone__c: cleanMobile,
    Country_Code__c: countryCode,
    Interested_Project__c: salesforceProject,
    LeadSource: utm.source || utm.utm_source || 'Website',
    Sub_Source__c: utm.subsource || utm.utm_medium || 'Google_LP_Org',
    Property_Type__c: 'Plot',
    Last_Campaign_Lookup__c: isSalesforceId(utm.last_campaign_lookup)
      ? utm.last_campaign_lookup
      : (isSalesforceId(utm.campaign_lookup) ? utm.campaign_lookup : defaultCampaignLookup),
    Campaign_Lookup__c: isSalesforceId(utm.campaign_lookup) ? utm.campaign_lookup : defaultCampaignLookup,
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
    UTM_Source__c: utm.utm_source || utm.source || '',
    UTM_Medium__c: utm.utm_medium || '',
    Medium__c: utm.utm_medium || '',
    UTM_Sub_Medium__c: utm.utm_sub_medium || utm.utm_medium || '',
    UTM_Content__c: utm.utm_content || '',
    UTM_Sub_source__c: utm.subsource || utm.utm_sub_source || utm.utm_subsource || 'Google_LP_Org',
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

  // 2. Dispatch to same-origin PHP cURL relay (avoids browser CORS issues with Salesforce)
  try {
    const response = await fetch(LEAD_RELAY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(salesforcePayload),
      keepalive: true
    });
    if (!response.ok) {
      console.warn('Lead relay non-OK response:', response.status);
    }
  } catch (err) {
    console.warn('Lead relay error:', err);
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
