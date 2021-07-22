// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  production: false,
  baseUrl: 'http://localhost:55302/',
  imagesUrl: 'http://localhost:55302/Docs',
  webUrl:'http://www.oregontherapyoptions.com/#/',
  // baseUrl: 'https://localhost:44367/',
  // imagesUrl: 'https://localhost:44367/Docs'
  // baseUrl : 'https://cms-api-testing.azurewebsites.net/',//CMS-Testing
  // imagesUrl : 'https://cms-api-testing.azurewebsites.net/Docs',//CMS-Testing
  //StripePKey:'pk_live_ig9G484dboRfnCDVyWEeX5Xx00WjkwbZRU',
  StripePKey: 'pk_test_DYqI0QuBuxxLfYoxFPJAGlrq00IiPydbof',
};
