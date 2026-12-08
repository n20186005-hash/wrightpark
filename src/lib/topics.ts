export const topicKeys = {
  'opening-hours': 'openingHours',
  parking: 'parking',
  'horseback-riding': 'horsebackRiding',
  'how-to-get-there': 'howToGetThere',
  'nearby-attractions': 'nearbyAttractions',
} as const;

export type TopicSlug = keyof typeof topicKeys;
