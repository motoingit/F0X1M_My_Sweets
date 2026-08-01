"use client";

import axios from "axios";
import { useEffect, useState } from "react";

type ApiResponse = {
  message: string;
};

export default function Home() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const { data } = await axios.get<ApiResponse>(
          "http://localhost:5000/api/hello",
        );

        setMessage(data.message);
      } catch (error) {
        console.error(error);
        setMessage("Could not connect to Express server.");
      }
    };

    fetchMessage();
  }, []);

  return <h1>{message}</h1>;
}
