import { NextApiRequest, NextApiResponse } from "next";
import Cookies from "cookies";
import axios from "axios";

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const { path } = req.query;
  const { method, headers, body } = req;

  const backendPath = Array.isArray(path) ? path.join("/") : path ?? "";
  const backendUrl = `https://jsonplaceholder.typicode.com/${backendPath}`;

  const cookies = new Cookies(req, res);
  const authToken = cookies.get("some-nextjs-token");

  if (!authToken) {
    return res
      .status(401)
      .json({ message: "Authentication token not found in cookies." });
  }

  const {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    host,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    connection,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    cookie,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    authorization,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    "content-length": contentLength,
    ...filteredHeaders
  } = headers;

  try {
    const axiosRes = await axios(backendUrl, {
      method,
      headers: {
        ...filteredHeaders,
        Authorization: `Bearer ${authToken}`,
      },
      data: body,
    });

    console.log(axiosRes.config);

    res.status(axiosRes.status).json(axiosRes.data);
  } catch (error: any) {
    // Tangani error dari backend
    if (error.response) {
      // Backend merespons dengan error
      res.status(error.response.status).json(error.response.data);
    } else if (error.request) {
      // Tidak ada respons dari backend
      console.error("No response from backend:", error.message);
      res.status(500).json({ message: "No response from backend server." });
    } else {
      // Error lainnya
      console.error("Request Error:", error.message);
      res
        .status(500)
        .json({ message: "An error occurred while processing the request." });
    }
  }
};

export default handler;
