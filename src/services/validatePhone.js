// Checks a phone number. Returns an error message, or '' if it's valid.
// "export" lets other files import this function.
export function validatePhone(phone) {
  // Nothing was typed
  if (!phone) return 'Phone number is required';

  // A country code always begins with +
  if (!phone.startsWith('+')) return 'Start with a country code, like +254';

  // Pattern: ^ start, \+ a plus sign, \d{10,15} 10 to 15 digits, $ end
  if (!/^\+\d{10,15}$/.test(phone)) return 'Enter 10 to 15 digits after the +';

  // Mock login: only this number is accepted
  if (phone !== '+254712345678') return 'This number is not registered';

  // No problems
  return '';
}