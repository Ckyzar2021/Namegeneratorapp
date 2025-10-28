// Simulate availability checking with realistic logic
// In production, these would be real API calls to domain registrars and social media platforms

export const checkDomainAvailability = (name) => {
  const cleanName = name.toLowerCase().replace(/\s+/g, '');
  const length = cleanName.length;
  
  // Simulate domain availability for different extensions
  const domains = {
    '.com': length > 12 ? Math.random() > 0.4 : Math.random() > 0.7,
    '.io': length > 10 ? Math.random() > 0.5 : Math.random() > 0.6,
    '.co': length > 8 ? Math.random() > 0.6 : Math.random() > 0.5,
    '.net': length > 12 ? Math.random() > 0.6 : Math.random() > 0.4,
  };

  // Determine overall availability based on .com (most important)
  let availability = 'low';
  if (domains['.com']) {
    availability = 'high';
  } else if (length > 12 || domains['.io'] || domains['.co']) {
    availability = 'medium';
  }

  return {
    availability,
    domains,
  };
};

export const checkSocialMediaAvailability = (name) => {
  const cleanName = name.toLowerCase().replace(/\s+/g, '');
  const length = cleanName.length;
  
  // Simulate social media availability
  // Longer names and unique combinations are more likely to be available
  return {
    twitter: length > 8 ? Math.random() > 0.5 : Math.random() > 0.7,
    instagram: length > 10 ? Math.random() > 0.4 : Math.random() > 0.8,
    facebook: length > 12 ? Math.random() > 0.5 : Math.random() > 0.7,
    linkedin: length > 10 ? Math.random() > 0.6 : Math.random() > 0.6,
    youtube: length > 7 ? Math.random() > 0.5 : Math.random() > 0.7,
  };
};

export const checkAllAvailability = (name) => {
  const domainCheck = checkDomainAvailability(name);
  const socialCheck = checkSocialMediaAvailability(name);
  
  return {
    domain: domainCheck,
    social: socialCheck,
  };
};
