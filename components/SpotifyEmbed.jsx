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
    script.onerror = () =>
      reject(new Error("Spotify Embed API failed to load."));
    document.head.appendChild(script);
  });

  return spotifyApiPromise;
}

export default function SpotifyEmbed({ playbackUri, releaseName }) {
  const elementRef = useRef(null);
  const controllerRef = useRef(null);
  const initialPlaybackUriRef = useRef(playbackUri);
  const currentUriRef = useRef(playbackUri);
  const loadedUriRef = useRef(null);
  const [status, setStatus] = useState(playbackUri ? "loading" : "unavailable");
  const [isChangingUri, setIsChangingUri] = useState(false);

  useEffect(() => {
    currentUriRef.current = playbackUri;

    if (
      !controllerRef.current ||
      !playbackUri ||
      loadedUriRef.current === playbackUri
    ) {
      return;
    }

    controllerRef.current.loadUri(playbackUri);
    loadedUriRef.current = playbackUri;
  }, [playbackUri]);

  useEffect(() => {
    if (!initialPlaybackUriRef.current || !elementRef.current) return undefined;
    let disposed = false;

    loadSpotifyIframeApi()
      .then((iframeApi) => {
        if (disposed || !elementRef.current) return;

        iframeApi.createController(
          elementRef.current,
          {
            uri: currentUriRef.current,
            width: "100%",
            height: 152,
          },
          (controller) => {
            if (disposed) {
              controller.destroy();
              return;
            }

            controllerRef.current = controller;
            loadedUriRef.current = currentUriRef.current;

            controller.addListener("playback_update", () => {
              setIsChangingUri(false);
            });

            setStatus("ready");
          },
        );
      })
      .catch(() => setStatus("error"));

    return () => {
      disposed = true;
      controllerRef.current?.destroy();
      controllerRef.current = null;
      loadedUriRef.current = null;
    };
  }, []);

  return (
    <div>
      <div className="spotify-frame">
        <div
          ref={elementRef}
          role="region"
          aria-label={`Spotify player for ${releaseName}`}
        />
        {status === "loading" && (
          <p className="mt-2 text-xs text-foreground-subtle" role="status">
            Connecting to Spotify...
          </p>
        )}
        {status === "error" && (
          <p className="mt-2 text-xs text-foreground-subtle" role="status">
            Spotify player unavailable. Use the Spotify link to listen.
          </p>
        )}
      </div>
    </div>
  );
}
