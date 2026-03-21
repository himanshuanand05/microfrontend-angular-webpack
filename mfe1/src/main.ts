import { initFederation } from '@angular-architects/native-federation';

initFederation()
  .catch(err => console.error(err))
  .then(_ => {
    console.log('FEDERATION INIT DONE');
    return import('./bootstrap')
  })
  .catch(err => console.error(err));
