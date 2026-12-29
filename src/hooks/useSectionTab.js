import { useEffect, useState } from "react";

export function useSectionTab(section, keys) {
  function readTab() {
    const [area, key] = location.hash.slice(1).split("/");
    if (area !== section) return null;
    return keys.includes(key) ? key : keys[0];
  }

  const [active, setActive] = useState(() => readTab() ?? keys[0]);

  useEffect(() => {
    function followHash() {
      const [area, key] = location.hash.slice(1).split("/");
      if (area === section) setActive(keys.includes(key) ? key : keys[0]);
    }
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, [section, keys]);

  function select(key) {
    const base = "#" + section;
    const hash = key === keys[0] ? base : base + "/" + key;
    if (hash !== location.hash) {
      if (location.hash === base || location.hash.startsWith(base + "/")) {
        history.replaceState(null, "", hash);
      } else {
        history.pushState(null, "", hash);
      }
    }
    setActive(key);
  }

  return [active, select];
}
