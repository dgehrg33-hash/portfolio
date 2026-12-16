export interface TimelineEntry {
  id: string;
  year: string;
  titleKey: string;
  descriptionKey: string;
}

export interface ProfileConfig {
  fullName: string;
  displayName: string;
  monogramLetter: string;
  brandTaglineKey: string;
  locationKey: string;
  educationYears: number;
  educationSchool: string;
  educationCity: string;
  /**
   * Privacy control: keep false by default so Grade 8 student label is hidden
   * unless explicitly enabled by the portfolio owner.
   */
  showGrade8Label: boolean;
  /**
   * Never expose date of birth, ordinary school name/number, or unconfigured private data.
   */
  languagesSpoken: {
    englishLevel: string;
    russianLevelKey: string;
  };
  timeline: TimelineEntry[];
}

export const PROFILE_CONFIG: ProfileConfig = {
  fullName: 'Gofurov Abdulobriy Abdurashidovich',
  displayName: 'Abdulobriy Gofurov',
  monogramLetter: 'A',
  brandTaglineKey: 'brand.tagline',
  locationKey: 'profile.location',
  educationYears: 3,
  educationSchool: 'Meta IT School',
  educationCity: 'Andijan',
  showGrade8Label: false,
  languagesSpoken: {
    englishLevel: 'C1–C2',
    russianLevelKey: 'profile.russianLevel',
  },
  timeline: [
    {
      id: 'y-2023',
      year: '2023',
      titleKey: 'timeline.2023.title',
      descriptionKey: 'timeline.2023.description',
    },
    {
      id: 'y-2024',
      year: '2024',
      titleKey: 'timeline.2024.title',
      descriptionKey: 'timeline.2024.description',
    },
    {
      id: 'y-2025',
      year: '2025',
      titleKey: 'timeline.2025.title',
      descriptionKey: 'timeline.2025.description',
    },
    {
      id: 'y-2026',
      year: '2026',
      titleKey: 'timeline.2026.title',
      descriptionKey: 'timeline.2026.description',
    },
  ],
};
