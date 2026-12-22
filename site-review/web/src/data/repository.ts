import type { Project, Report } from '../types';
import { asset, normalizeReport } from '../lib/helpers';
import { config } from '../config';
import * as mock from './mockData';

/** The only contract the UI knows about. */
export interface ReportRepository {
  getProjects(): Promise<Project[]>;
  getReports(): Promise<Report[]>;
}
type Raw = Parameters<typeof normalizeReport>[0];

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { credentials: 'include' });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

const mockRepo: ReportRepository = {
  getProjects: async () => mock.projects,
  getReports: async () => (mock.reports as Raw[]).map(normalizeReport),
};

const localRepo: ReportRepository = {
  getProjects: async () => (await getJson<{ projects: Project[] }>(asset('/data/db.json'))).projects,
  getReports: async () => (await getJson<{ reports: Raw[] }>(asset('/data/db.json'))).reports.map(normalizeReport),
};

const apiUrl = config.apiUrl;
const apiRepo: ReportRepository = {
  getProjects: () => getJson(`${apiUrl}/api/me/projects`),
  getReports: async () => (await getJson<Raw[]>(`${apiUrl}/api/me/reports`)).map(normalizeReport),
};

const sources: Record<string, ReportRepository> = { mock: mockRepo, local: localRepo, api: apiRepo };
export const repository = sources[config.dataSource] ?? mockRepo;

/** Replace with the signed-in user's id once authentication exists. */
export const CONTRACTOR_ID = config.contractorId;
