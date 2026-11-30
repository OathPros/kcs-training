export const workflow = [
  ['Receive or open a ticket', 'Read the request and identify what the requestor is trying to do'],
  ['Understand and capture', 'Record symptoms, the exact error and relevant environment as you learn them'],
  ['Search', 'Start with the requestor’s words. Refine the search as symptoms and conditions become clearer'],
  ['Relevant knowledge', 'Check that the issue, environment and resolution match before using an article'],
  ['Reuse and review', 'Apply relevant knowledge using approved procedures. Fix a verified gap within your permissions or flag it'],
  ['Investigate and re-search', 'Record findings and go back to Search as you learn more. Create only if a reusable gap still exists'],
  ['Confirm resolution', 'Verify the outcome. Continue investigating or escalate if the issue remains open'],
  ['Link', 'Associate the articles that actually contributed to the confirmed resolution'],
  ['Close', 'Complete the ticket under the applicable ownership and closure rules'],
];

export const vpn = {
  id: 'V-T01',
  title: 'VPN disconnects after sign-in',
  request: 'My VPN keeps disconnecting. It connects, then drops immediately. It keeps asking me to sign in. This started after I changed my network password.',
  environment: 'Corporate VPN client on Windows 11',
  articles: [
    ['VPN disconnects after network password change', 'Repeated sign-in prompts and immediate disconnect after a password change on Windows 11', 'Not validated', 'Internal'],
    ['Set up VPN on a new device', 'First-time setup on a device with no previous configuration', 'Training reference', 'Internal'],
    ['VPN disconnects after device sleeps', 'Laptop disconnects when it wakes from sleep', 'Training reference', 'Internal'],
  ],
};
