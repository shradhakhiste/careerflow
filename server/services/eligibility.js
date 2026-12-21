// Compares a student's profile with a job's eligibility rules.
// Returns all failed reasons so the student knows exactly what to fix.
const checkEligibility = (profile, job) => {
  const { eligibility } = job;
  const reasons = [];

  if (profile.cgpa < eligibility.minCgpa) {
    reasons.push(`CGPA must be at least ${eligibility.minCgpa}`);
  }

  if (!eligibility.allowedBranches.includes(profile.branch)) {
    reasons.push(`Your branch (${profile.branch}) is not allowed for this job`);
  }

  if (!eligibility.graduationYears.includes(profile.graduationYear)) {
    reasons.push(`Graduation year must be one of: ${eligibility.graduationYears.join(', ')}`);
  }

  if (profile.activeBacklogs > eligibility.maxActiveBacklogs) {
    reasons.push(`Maximum ${eligibility.maxActiveBacklogs} active backlogs allowed`);
  }

  return {
    isEligible: reasons.length === 0,
    reasons,
  };
};

export default checkEligibility;