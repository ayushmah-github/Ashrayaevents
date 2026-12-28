/** Home venue cards whose photo can be uploaded or replaced in the admin panel. */
export const uploadableVenues = [
  { key: "fairmont", label: "Fairmont, Jaipur" },
  { key: "amanbagh", label: "Amanbagh, Alwar (Near Jaipur)" },
  { key: "leela-udaipur", label: "The Leela Palace, Udaipur" },
  { key: "leela-jaipur", label: "The Leela Palace, Jaipur" },
  { key: "raffles", label: "Raffles, Udaipur" },
  { key: "savoy", label: "The Savoy, Mussoorie" },
  { key: "hyatt-goa", label: "Grand Hyatt, Goa" },
  { key: "suryagarh", label: "Suryagarh, Jaisalmer" },
  { key: "taj-chandigarh", label: "Taj Chandigarh, Chandigarh" },
];

/** page_content section key that holds a venue's uploaded photo. */
export const venuePhotoKey = (key: string) => `venue_${key.replace(/-/g, "_")}`;
