// Site-wide settings.
export const site = {
  name: 'CucumberSalt',
  url: 'https://www.cucumbersalt.com',
  description:
    'CucumberSalt is a Mumbai production house making campaigns, editorials and brand films for fashion, beauty, automobile and lifestyle brands.',
  instagram: 'https://www.instagram.com/cucumbersalt/',
  youtube: 'https://www.youtube.com/@CucumberSalt',
};

// CONTACT FORM — the old site never actually sent anything. Set ONE of these:
//  1) formEndpoint: URL of a form service (Formspree, Web3Forms, Getform...) that accepts a JSON POST.
//     If the service needs a key (Web3Forms: access_key), put it in formExtra.
//  2) email: opens the visitor's mail app pre-filled (works with no backend).
export const contact = {
  formEndpoint: '',
  formExtra: {},
  email: '',
};
