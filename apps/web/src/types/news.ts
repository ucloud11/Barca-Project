export type NewsCategory =
  | 'match-report'
  | 'transfer'
  | 'injury'
  | 'club-news'
  | 'interview'
  | 'analysis';

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: NewsCategory;
  author: string;
  publishDate: string;
  image: string;
  tags: string[];
  relatedPlayerIds?: string[];
  relatedMatchIds?: string[];
  isFeatured: boolean;
}
