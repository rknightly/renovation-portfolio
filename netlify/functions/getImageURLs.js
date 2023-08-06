const axios = require('axios');

// Takes the ID of a folder in google drive and returns a list of URLs of the images in that folder.
exports.handler = async function (event) {
  try {
    const folderId = event.queryStringParameters.folderId;
    if (!folderId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Folder ID is missing in the request query parameters.' }),
      };
    }

    const apiKey = process.env.GOOGLE_API_KEY;
    const apiUrl = `https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents&key=${apiKey}`;

    const response = await axios.get(apiUrl);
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