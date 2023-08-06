const axios = require('axios');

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

// // Docs on event and context https://docs.netlify.com/functions/build/#code-your-function-2
// const handler = async (event) => {
//   try {
//     const subject = event.queryStringParameters.name || 'World'
//     return {
//       statusCode: 200,
//       body: JSON.stringify({ message: `Hello ${subject}` }),
//       // // more keys you can return:
//       // headers: { "headerName": "headerValue", ... },
//       // isBase64Encoded: true,
//     }
//   } catch (error) {
//     return { statusCode: 500, body: error.toString() }
//   }
// }

// module.exports = { handler }
