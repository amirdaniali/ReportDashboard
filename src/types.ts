export interface Attachment { name: string; url: string }
export interface NonCompliance { id: string; description: string; severity: string; status: string; dueDate: string }
export interface Project { id: string; name: string; number?: string; clientName?: string; location?: string }
export interface Report {
  id: string; projectId: string; title: string; visitDate: string; // ISO yyyy-mm-dd
  text: string; pdfUrl?: string;
  observer?: string; engineer?: string; principal?: string; // each may be empty
  durationMinutes?: number; weather?: string;
  photos: Attachment[]; plans: Attachment[]; sketches: Attachment[]; engineerFiles: Attachment[];
  nonCompliances: NonCompliance[];
}
