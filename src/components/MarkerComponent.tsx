"use client";
import markerSDK from "@marker.io/browser";
import { useEffect } from "react";

const PROJECT_ID = process.env.NEXT_PUBLIC_MARKER_PROJECT_ID ?? "";

const MarkerComponent = () => {
  useEffect(() => {
    markerSDK.loadWidget({
      project: PROJECT_ID,
    });
  }, []);

  return null;
};

export default MarkerComponent;
