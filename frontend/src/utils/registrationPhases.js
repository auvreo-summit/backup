// Registration Phase Configuration
// Summit Date: October 17-18, 2026

export const REGISTRATION_PHASES = {
  EARLY_BIRD: {
    name: 'Early Bird',
    endDate: new Date('2026-06-30T23:59:59+05:30'),
    badge: '🎯 Best Value',
    badgeColor: 'bg-green-600',
  },
  REGULAR: {
    name: 'Regular',
    startDate: new Date('2026-07-01T00:00:00+05:30'),
    endDate: new Date('2026-09-15T23:59:59+05:30'),
    badge: '📝 Standard',
    badgeColor: 'bg-blue-600',
  },
  LATE: {
    name: 'Late',
    startDate: new Date('2026-09-16T00:00:00+05:30'),
    endDate: new Date('2026-10-10T23:59:59+05:30'),
    badge: '⚡ Limited Spots',
    badgeColor: 'bg-orange-600',
  },
  CLOSED: {
    name: 'Closed',
    startDate: new Date('2026-10-11T00:00:00+05:30'),
    badge: '🚫 Registration Closed',
    badgeColor: 'bg-red-600',
  },
};

export const getCurrentPhase = () => {
  const now = new Date();
  
  if (now <= REGISTRATION_PHASES.EARLY_BIRD.endDate) {
    return 'EARLY_BIRD';
  } else if (now <= REGISTRATION_PHASES.REGULAR.endDate) {
    return 'REGULAR';
  } else if (now <= REGISTRATION_PHASES.LATE.endDate) {
    return 'LATE';
  } else {
    return 'CLOSED';
  }
};

export const getPhaseInfo = () => {
  const phase = getCurrentPhase();
  return REGISTRATION_PHASES[phase];
};

export const getTimeUntilNextPhase = () => {
  const now = new Date();
  const phase = getCurrentPhase();
  
  let targetDate;
  let nextPhaseName;
  
  switch (phase) {
    case 'EARLY_BIRD':
      targetDate = REGISTRATION_PHASES.EARLY_BIRD.endDate;
      nextPhaseName = 'Regular pricing begins';
      break;
    case 'REGULAR':
      targetDate = REGISTRATION_PHASES.REGULAR.endDate;
      nextPhaseName = 'Late pricing begins';
      break;
    case 'LATE':
      targetDate = REGISTRATION_PHASES.LATE.endDate;
      nextPhaseName = 'Registration closes';
      break;
    default:
      return null;
  }
  
  const diff = targetDate - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  
  return {
    days,
    hours,
    nextPhaseName,
    targetDate,
  };
};

export const formatDate = (date) => {
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};
