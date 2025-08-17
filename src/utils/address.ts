/* Address utilities */

export function validateAddress(address: { street: string, city: string, zip: string }): boolean {
  return !!address.street && !!address.city && !!address.zip;
}

export function formatAddress(address: { street: string, city: string, state: string, zip: string }): string {
  return `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
}