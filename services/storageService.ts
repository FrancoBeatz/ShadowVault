import { Article } from '../types';

const STORAGE_KEY = 'shadow_vault_data_v1';

export const saveArticle = (article: Article): void => {
  const existingData = getArticles();
  const newData = [article, ...existingData];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
};

export const getArticles = (): Article[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const deleteArticle = (id: string): void => {
  const existingData = getArticles();
  const newData = existingData.filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
};

export const calculateStorage = (): string => {
  const data = localStorage.getItem(STORAGE_KEY) || '';
  const bytes = new Blob([data]).size;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};
