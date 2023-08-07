const axios = require('axios');

// Define parameters for google API request
const googleDriveFolderID = process.env.GOOGLE_DRIVE_FOLDER_ID;
const googleAPIKey = process.env.GOOGLE_API_KEY;
const orderPhotosBy = 'name';

// Construct URL for google API
const baseURL = 'https://www.googleapis.com/drive/v3/files';
const queryParams = `q='${googleDriveFolderID}'+in+parents&key=${googleAPIKey}&orderBy=${orderPhotosBy}`;
const googleAPIURL = `${baseURL}?${queryParams}`;

// Takes the ID of a folder in google drive and returns a list of URLs of the images in that folder.
exports.handler = async function (event) {
  try {
    const response = await axios.get(googleAPIURL);
    const data = response.data;

    if (data.error) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'Error fetching data from Google Drive API.' }),
      };
    }

    const imageFiles = data.files.filter((file) => file.mimeType.startsWith('image/'));
    const imageUrls = imageFiles.map((file) => `https://drive.google.com/uc?export=view&id=${file.id}`);

    return {
      statusCode: 200,
      body: JSON.stringify(imageUrls),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'An error occurred while processing the request.' }),
    };
  }
};