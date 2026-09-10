export const searchLocations = async (query) => {
  const trimmedQuery = query.trim();

  if (trimmedQuery.length < 2) {
    return [];
  }

  const url = new URL("https://nominatim.openstreetmap.org/search");

  url.searchParams.set("q", trimmedQuery);
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("addressdetails", "1");
  url.searchParams.set("limit", "8");

  // 🇮🇳 Only India
  url.searchParams.set("countrycodes", "in");

  const response = await fetch(url, {
    headers: {
      "User-Agent": "Adora/1.0 (location search)",
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Location search failed");
  }

  const results = await response.json();

  return results
    .filter((item) => item.address?.country_code?.toLowerCase() === "in")
    .map((item) => ({
      placeId: item.place_id,
      displayName: item.display_name,
      latitude: item.lat,
      longitude: item.lon,

      country: "India",

      state: item.address?.state || "",

      city:
        item.address?.city ||
        item.address?.town ||
        item.address?.village ||
        item.address?.municipality ||
        "",
    }));
};
