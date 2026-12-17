// BWorlds sensor: reports uptime, browser errors and sessions for this Build.
// Imported first in main.tsx so it starts before the rest of the app.
const sdkUrl = 'https://esm.sh/@bworlds/launchkit@1';
import(/* webpackIgnore: true */ /* turbopackIgnore: true */ /* @vite-ignore */ sdkUrl)
  .then((sdk) => sdk.init({ buildSlug: 'olden-labs-dome-smart-lids' }));
