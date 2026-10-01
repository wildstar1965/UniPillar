export class GeneratePreferencesDto {
  profile: {
    mainCategoryRank: number;
    advCategoryRank: number;
    category: string;
    homeState: string;
    gender: string;
    pwd?: string | boolean;
  };

  weights: {
    hometown: number;
    college: number;
    branch: number;
  };

  branches: string[];
}