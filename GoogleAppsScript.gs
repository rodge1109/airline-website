// ===================================
// GOOGLE APPS SCRIPT - FORM DATA HANDLER
// ===================================
// This script saves form submissions to a Google Sheet
// 
// SETUP INSTRUCTIONS:
// 1. Go to https://script.google.com
// 2. Create a new project
// 3. Replace the default code with this script
// 4. Create a Google Sheet and note its ID
// 5. Update the SHEET_ID and SHEET_NAME variables below
// 6. Run the doPost function once to authorize
// 7. Deploy as a web app (Deploy > New deployment > Web app)
// 8. Copy the deployment URL and paste it into script.js (replace 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE')

// ===================================
// CONFIGURATION
// ===================================
// Replace with your Google Sheet ID (from the URL: docs.google.com/spreadsheets/d/SHEET_ID/edit)
const SHEET_ID = 'YOUR_SHEET_ID_HERE';
const SHEET_NAME = 'Form Submissions';

// ===================================
// HANDLE POST REQUESTS
// ===================================
function doPost(e) {
  try {
    // Parse the JSON data from the request
    const data = JSON.parse(e.postData.contents);
    
    // Get the active sheet
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    
    // If headers don't exist, create them from the first submission
    if (sheet.getLastRow() === 0) {
      const headers = Object.keys(data);
      sheet.appendRow(headers);
    }
    
    // Get headers to maintain column order
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    
    // Create a row of data matching the headers
    const row = headers.map(header => data[header] || '');
    
    // Append the row to the sheet
    sheet.appendRow(row);
    
    // Log the submission
    Logger.log('Form submitted successfully:', data);
    
    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: 'Data saved successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Log the error
    Logger.log('Error:', error.toString());
    
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// ===================================
// OPTIONAL: HANDLE GET REQUESTS (for testing)
// ===================================
function doGet(e) {
  return ContentService.createTextOutput(
    'Google Apps Script is set up correctly! Send POST requests to save form data.'
  );
}

// ===================================
// HELPER: Create sheets if they don't exist
// ===================================
function setupSheets() {
  try {
    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    // If the sheet doesn't exist, create it
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      Logger.log('Created new sheet: ' + SHEET_NAME);
    }
    
    Logger.log('Sheets are ready!');
  } catch (error) {
    Logger.log('Setup error:', error.toString());
  }
}
