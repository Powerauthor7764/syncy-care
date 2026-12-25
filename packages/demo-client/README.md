# Syncy Care demo client

Local, unpublished JavaScript SDK for the synthetic REST demo. No real patient data. Not a clinical SDK. Start the root server with `npm start`, then import `createDemoClient` from `./packages/demo-client/index.js` in a root-level Node script. Call `await createDemoClient().ask('maria', 'What is happening today?')`. The client does not persist cookies or provide authentication; do not use it for multi-request session workflows. Package is deliberately private until naming, licensing and release checks are complete.
