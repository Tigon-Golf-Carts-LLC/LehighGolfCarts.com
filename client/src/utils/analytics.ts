// Analytics utilities for Google Tag Manager and Google Analytics 4

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

// Track page views
export const trackPageView = (url: string, title: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'G-WZS6LQSE44', {
      page_path: url,
      page_title: title,
    });
  }
};

// Track custom events
export const trackEvent = (eventName: string, parameters: Record<string, any> = {}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, parameters);
  }
};

// Track phone calls
export const trackPhoneCall = (phoneNumber: string) => {
  trackEvent('phone_call', {
    phone_number: phoneNumber,
    event_category: 'contact',
    event_label: 'phone_call_clicked'
  });
};

// Track external link clicks
export const trackExternalLink = (url: string, linkText: string) => {
  trackEvent('click', {
    event_category: 'external_link',
    event_label: linkText,
    value: url
  });
};

// Track form submissions
export const trackFormSubmission = (formName: string, formData: Record<string, any> = {}) => {
  trackEvent('form_submit', {
    form_name: formName,
    event_category: 'form',
    ...formData
  });
};

// Track vehicle interest
export const trackVehicleInterest = (vehicleName: string, action: string, brand: string) => {
  trackEvent('vehicle_interest', {
    vehicle_name: vehicleName,
    vehicle_brand: brand,
    action: action, // 'view_details', 'schedule_test_drive', 'get_pricing', etc.
    event_category: 'vehicles'
  });
};

// Track rental inquiries
export const trackRentalInquiry = (location: string, duration: string, vehicleType: string) => {
  trackEvent('rental_inquiry', {
    rental_location: location,
    rental_duration: duration,
    vehicle_type: vehicleType,
    event_category: 'rentals'
  });
};

// Send custom data to GTM data layer
export const pushToDataLayer = (data: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push(data);
  }
};