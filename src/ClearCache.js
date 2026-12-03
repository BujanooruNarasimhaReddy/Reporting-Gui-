import React, { useState, useEffect } from "react";
import packageJson from "../package.json";

/**
 * Compare build dates
 * @param {number|string} latestDate
 * @param {number|string} currentDate
 * @returns {boolean} true if latest > current
 */
const buildDateGreaterThan = (latestDate, currentDate) => {
  return Number(latestDate) > Number(currentDate);
};

/**
 * Higher-order component to clear cache if a new build is detected
 * @param {React.ComponentType} Component
 */
function withClearCache(Component) {
  function ClearCacheComponent(props) {
    const [isLatestBuildDate, setIsLatestBuildDate] = useState(false);

    useEffect(() => {
      // Fetch meta.json with timestamp to avoid browser cache
      fetch("/meta.json?nocache=" + new Date().getTime())
        .then((response) => response.json())
        .then((meta) => {
          const latestVersionDate = meta.buildDateTime || 0;
          const currentVersionDate = packageJson.buildDateTime || 0;

          const shouldForceRefresh = buildDateGreaterThan(
            latestVersionDate,
            currentVersionDate
          );

          if (shouldForceRefresh) {
            console.log("[CACHE] New build detected. Refreshing cache...");
            setIsLatestBuildDate(false);
            refreshCacheAndReload();
          } else {
            setIsLatestBuildDate(true);
          }
        })
        .catch((err) => {
          console.error("Error fetching meta.json:", err);
          setIsLatestBuildDate(true); // fallback to render app
        });
    }, []);

    const refreshCacheAndReload = () => {
      if ("caches" in window) {
        caches.keys().then((names) => {
          for (const name of names) {
            caches.delete(name);
          }
        });
      }
      window.location.reload(true); // force reload
    };

    return (
      <>
        {isLatestBuildDate ? (
          <Component {...props} />
        ) : (
          <div style={{ textAlign: "center", marginTop: "50px" }}>
            {/* <p>Checking for updates...</p> */}
          </div>
        )}
      </>
    );
  }

  return ClearCacheComponent;
}

export default withClearCache;
