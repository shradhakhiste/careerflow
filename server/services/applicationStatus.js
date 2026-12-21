// Allowed next statuses for each current status
const transitions = {
  applied: ['shortlisted', 'rejected'],
  shortlisted: ['interview_scheduled', 'rejected'],
  interview_scheduled: ['selected', 'rejected'],
  selected: [],
  rejected: [],
};

export const canTransition = (fromStatus, toStatus) => {
  return (transitions[fromStatus] || []).includes(toStatus);
};

export const allowedNextStatuses = (fromStatus) => {
  return transitions[fromStatus] || [];
};