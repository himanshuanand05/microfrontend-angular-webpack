#🔹 1. What is a Micro-Frontend?

Think of it like microservices, but for UI:

Each feature (Auth, Dashboard, Payments) = independent app

Deployed independently

Can use different frameworks (Angular, React, etc.)

Composed at runtime into a single shell

#🔹 2. What is Module Federation?

Module Federation is a feature introduced in Webpack 5.

It enables:

👉 Runtime code sharing between independent builds

Instead of bundling everything at build time:

Apps expose modules

Other apps dynamically load them at runtime

🔸 Key Concepts

1. Host (Shell App)

Main container

Loads remote modules

1. Remote (Micro Frontend)

Exposes components/modules

1. Shared Dependencies

Avoid duplicate bundles (e.g., Angular, React)

🔹 3. How Federation Works (Runtime Flow)

Host loads remoteEntry.js

Remote registers exposed modules

Host dynamically imports module

SKIP this I am using module fedration with esbuild instead

🔹 4. Setup Example (Angular + Webpack Federation)

Angular uses a wrapper around Webpack federation via:
👉 @angular-architects/module-federation

Step 1: Create Apps
ng new shell
ng new mfe1
Step 2: Add Module Federation
ng add @angular-architects/module-federation --project shell --type host
ng add @angular-architects/module-federation --project mfe1 --type remote
Step 3: Configure Remote (mfe1)

webpack.config.js

module.exports = {
  name: 'mfe1',
  filename: 'remoteEntry.js',
  exposes: {
    './Module': './src/app/remote-entry/entry.module.ts',
  },
  shared: {
    '@angular/core': { singleton: true },
    '@angular/common': { singleton: true },
  }
};
Step 4: Configure Host (shell)
module.exports = {
  remotes: {
    mfe1: 'mfe1@[http://localhost:4201/remoteEntry.js](http://localhost:4201/remoteEntry.js)',
  },
};
Step 5: Lazy Load Remote Module
const routes: Routes = [
  {
    path: 'mfe1',
    loadChildren: () =>
      loadRemoteModule({
        remoteEntry: '[http://localhost:4201/remoteEntry.js](http://localhost:4201/remoteEntry.js)',
        remoteName: 'mfe1',
        exposedModule: './Module',
      }).then(m => m.RemoteEntryModule),
  },
];

1. Steps to create:
  1. ```
    ng new shell
    ng new mfe1 
    ng add @angular-architects/module-federation --project shell --type host
    ng add @angular-architects/module-federation --project mfe1 --type remote
    ng build mfe1
    ```
  2. I got some errors as I am using angular 17, so I updated my builder and build the project again
  `npm uninstall @angular-architects/native-federation
  npm install @angular-architects/native-federation@17 --save-dev`

  3. Build failed again as I have shared all packages in federation.config.js so replaced shred with:
  `
  shared: {
  '@angular/core': {
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
  '@angular/common': {
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
  '@angular/router': {
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
  'rxjs': {
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
}
  `

4. `ng serve mfe1 --port 4201`
5. my build fails
`

`
# I am unable to make it work, seems like angularv17 is not compatible with NativeFederation. If you have the answer please raise a PR.
5. I have got an error on running as there was no route configued so I added in mfe1
`{
    path: '',
    component: AppComponent,
  },
  `
  and shell
  `
  
  `

🔹 5. Advanced Concepts (Important for Leads)  
✅ Shared Dependency Strategy  
shared: {  
  '@angular/core': {  
    singleton: true,  
    strictVersion: true,  
    requiredVersion: 'auto',  
  }  
}

👉 Prevents:

Multiple Angular instances

Runtime crashes