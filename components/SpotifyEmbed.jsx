"use client";

import { useEffect, useRef, useState } from "react";

let spotifyApiPromise;

function loadSpotifyIframeApi() {
  if (spotifyApiPromise) return spotifyApiPromise;

  spotifyApiPromise = new Promise((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve;
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    script.onerror = () => reject(new Error("Spotify Embed API failed to load."));
    document.head.appendChild(script);
  });

  return spotifyApiPromise;
}

export default function SpotifyEmbed({ playbackUri, releaseName }) {
  const elementRef = useRef(null);
  const controllerRef = useRef(null);
  const desiredUriRef = useRef(playbackUri);
  const requestedUriRef = useRef(playbackUri);
  const loadedUriRef = useRef(null);
  const [softenChange, setSoftenChange] = useState(false);

  // Keep the controller pointed at the latest selection, including while the
  // Spotify API is still initializing.
  desiredUriRef.current = playbackUri;

  useEffect(() => {
    if (requestedUriRef.current === playbackUri) return;
    requestedUriRef.current = playbackUri;
    if (!playbackUri) return;
    if (loadedUriRef.current === playbackUri) return;

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSoftenChange(true);
    }
    const controller = controllerRef.current;
    if (!controller) return;

    controller.loadUri(playbackUri);
    loadedUriRef.current = playbackUri;
  }, [playbackUri]);

  useEffect(() => {
    if (!playbackUri || !elementRef.current) return undefined;
    let disposed = false;
    let createdController = null;
    const initialUri = playbackUri;

    loadSpotifyIframeApi()
      .then((iframeApi) => {
        if (disposed || !elementRef.current) return;

        iframeApi.createController(
          elementRef.current,
          { uri: initialUri, width: "100%", height: 152 },
          (controller) => {
            if (disposed) {
              controller.destroy();
              return;
            }

            createdController = controller;
            controllerRef.current = controller;
            loadedUriRef.current = initialUri;

            const latestUri = desiredUriRef.current;
            if (latestUri && latestUri !== initialUri) {
              controller.loadUri(latestUri);
              loadedUriRef.current = latestUri;
            }
          },
        );
      })
      .catch(() => {
        // Keep the player area reserved and quiet if the embed API is unavailable.
      });

    return () => {
      disposed = true;
      createdController?.destroy();
      if (controllerRef.current === createdController) {
        controllerRef.current = null;
        loadedUriRef.current = null;
      }
    };
    // The controller and iframe live for this component's lifetime. URI changes
    // are handled through loadUri() above.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTransitionEnd = (event) => {
    if (event.target === event.currentTarget && event.propertyName === "opacity") {
      setSoftenChange(false);
    }
  };

  return (
    <div
      className={`spotify-frame transition-opacity duration-200 ease-out motion-reduce:transition-none ${softenChange ? "opacity-90" : "opacity-100"}`}
      onTransitionEnd={handleTransitionEnd}
      role="region"
      aria-label={`Spotify player for ${releaseName}`}
    >
      <div ref={elementRef} />
    </div>
  );
}
