/**
 * Calculates Steven Tete's age based on birthdate: October 20, 2003
 * This utility ensures the age is always accurate and up-to-date
 */
export function calculateAge(birthDate: Date = new Date(2003, 9, 20)): number {
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  
  return age
}

export const STEVEN_BIRTHDATE = new Date(2003, 9, 20) // October 20, 2003
export const getStevenAge = () => calculateAge(STEVEN_BIRTHDATE)
