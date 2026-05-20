## Application Details
|               |
| ------------- |
|**Generation Date and Time**<br>Mon May 11 2026 07:09:25 GMT+0000 (Coordinated Universal Time)|
|**App Generator**<br>SAP Fiori Application Generator|
|**App Generator Version**<br>1.23.0|
|**Generation Platform**<br>SAP Business Application Studio|
|**Template Used**<br>Basic|
|**Service Type**<br>None|
|**Service URL**<br>N/A|
|**Module Name**<br>agechecker|
|**Application Title**<br>App Title|
|**Namespace**<br>demo.agechecker|
|**UI5 Theme**<br>sap_horizon|
|**UI5 Version**<br>1.147.2|
|**Enable TypeScript**<br>False|
|**Add Eslint configuration**<br>True, see https://www.npmjs.com/package/@sap-ux/eslint-plugin-fiori-tools#rules for the eslint rules.|

## agechecker

An SAP Fiori application.

### Starting the generated app

-   This app has been generated using the SAP Fiori tools - App Generator, as part of the SAP Fiori tools suite.  To launch the generated application, run the following from the generated application root folder:

```
    npm start
```

#### Pre-requisites:

1. Active NodeJS LTS (Long Term Support) version and associated supported NPM version.  (See https://nodejs.org)


✅ Difference (with comments)

Data Source

App6 → Static (data written directly in XML)
App7 → Dynamic (data comes from JSON model ✅)





Flexibility

App6 → ❌ Hard to change (must edit XML every time)
App7 → ✅ Easy to update (just change model data)





Real-time Data

App6 → ❌ Cannot connect to backend
App7 → ✅ Can fetch data from API/backend





Code Structure

App6 → UI + data mixed in XML ❌
App7 → Clean separation (data in controller ✅)





Reusability

App6 → ❌ Not reusable
App7 → ✅ Reusable with different data

Default Selection

App6 → ❌ Not easily controlled
App7 → ✅ Controlled using selectedKey