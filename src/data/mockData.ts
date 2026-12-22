import type { Project, Report } from '../types';

export const projects: Project[] = [
 {
  "id": "p1",
  "name": "Harbor Street Apartments",
  "number": "HS-2026-014",
  "clientName": "Bayview Residential (sample)",
  "location": "Harbor Street, Portland, OR"
 },
 {
  "id": "p2",
  "name": "Elm School Gym Addition",
  "number": "ES-2026-031",
  "clientName": "Cedar Valley School District (sample)",
  "location": "Elm Road, Salem, OR"
 }
];

export const reports: Partial<Report>[] = [
 {
  "id": "r1",
  "projectId": "p1",
  "title": "Slab-on-grade pour observation",
  "visitDate": "2026-12-17",
  "text": "A. General\n1. Observed placement of the 5 in. slab-on-grade, grid lines 1 to 4.\n2. Weather was overcast, 46 to 52 °F, with light wind.\nB. Observations\n1. Vapor barrier was in place with taped laps.\n2. Concrete testing\n   a. Specified strength: 4,000 psi at 28 days.\n   b. Slump on truck 3 measured 6 in.; the maximum is 5 in.\n   c. Four cylinders were cast.\n3. Curing compound was missing along the north edge.\nC. Recommendations\n1. Review the slump result against the mix design.\n2. Apply curing compound and protect the slab overnight.",
  "pdfUrl": "/reports/r1.pdf",
  "nonCompliances": [
   {
    "id": "nc1",
    "description": "Slump exceeded specified maximum on truck 3",
    "severity": "Major",
    "status": "Open",
    "dueDate": "2026-12-24"
   },
   {
    "id": "nc2",
    "description": "Curing compound not applied at north edge",
    "severity": "Minor",
    "status": "Open",
    "dueDate": ""
   }
  ],
  "photos": [
   {
    "name": "Illustrative photo 1",
    "url": "/images/r1-1.jpg"
   },
   {
    "name": "Illustrative photo 2",
    "url": "/images/r1-2.jpg"
   }
  ],
  "observer": "Dana Ruiz",
  "engineer": "Priya Shah, PE",
  "principal": "",
  "weather": "Overcast, 46 to 52 °F, light wind",
  "durationMinutes": 150
 },
 {
  "id": "r2",
  "projectId": "p2",
  "title": "Building pad grading review",
  "visitDate": "2026-12-11",
  "text": "A. General\n1. Reviewed fill placement and grading at the gym addition building pad.\n2. Equipment on site: one dozer, one smooth drum roller, one water truck.\nB. Observations\n1. Subgrade was stripped of topsoil and organics.\n2. Fill placement\n   a. Loose lifts at the southeast corner measured about 12 in.; the limit is 8 in.\n   b. Moisture appeared near optimum elsewhere.\n3. Pad elevation was within 0.1 ft at five of six check points.\nC. Recommendations\n1. Rework the southeast lift in layers no thicker than 8 in.\n2. Retest compaction before placing more fill.",
  "pdfUrl": "/reports/r2.pdf",
  "nonCompliances": [
   {
    "id": "nc1",
    "description": "Fill lift thickness exceeded 8 in. at southeast corner",
    "severity": "Major",
    "status": "Open",
    "dueDate": "2026-12-23"
   }
  ],
  "photos": [
   {
    "name": "Illustrative photo 1",
    "url": "/images/r2-1.jpg"
   },
   {
    "name": "Illustrative photo 2",
    "url": "/images/r2-2.jpg"
   }
  ],
  "observer": "Marcus Lee",
  "engineer": "",
  "principal": "Helen Park, PE",
  "weather": "Clear, 58 °F",
  "durationMinutes": 95
 },
 {
  "id": "r3",
  "projectId": "p1",
  "title": "Footing reinforcement inspection",
  "visitDate": "2026-12-04",
  "text": "A. General\n1. Inspected footing reinforcement before concrete placement.\n2. Footings F-1 through F-6 were reviewed.\nB. Observations\n1. Bar size and spacing matched the foundation schedule.\n2. Clearance\n   a. Bars at F-4 were resting on soil; 3 in. cover is required.\n   b. Other footings were properly supported.\n3. Excavations were dry and free of loose material.\nC. Recommendations\n1. Support F-4 bars on chairs or precast blocks.\n2. Request reinspection before placing concrete.",
  "pdfUrl": "/reports/r3.pdf",
  "nonCompliances": [
   {
    "id": "nc1",
    "description": "Rebar resting on soil at footing F-4",
    "severity": "Major",
    "status": "Closed",
    "dueDate": "2026-12-07"
   }
  ],
  "photos": [
   {
    "name": "Illustrative photo 1",
    "url": "/images/r3-1.jpg"
   }
  ],
  "observer": "",
  "engineer": "Priya Shah, PE",
  "principal": "",
  "weather": "Cool and dry, 49 °F",
  "durationMinutes": 60
 },
 {
  "id": "r4",
  "projectId": "p2",
  "title": "Site drainage and final grade check",
  "visitDate": "2026-11-25",
  "text": "A. General\n1. Checked finish grade and drainage around the addition.\n2. Rain had occurred the previous day.\nB. Observations\n1. Water was ponding along the east wall.\n2. Slope measurements\n   a. East side falls about 1% toward the building.\n   b. The drawings require 5% away for the first 10 ft.\n3. A section of silt fence near the south inlet was down.\nC. Recommendations\n1. Regrade the east side and verify with a level survey.\n2. Restore the silt fence before the next rain.",
  "pdfUrl": "/reports/r4.pdf",
  "nonCompliances": [
   {
    "id": "nc1",
    "description": "Grade slopes toward the building along the east wall",
    "severity": "Major",
    "status": "Open",
    "dueDate": "2027-01-08"
   },
   {
    "id": "nc2",
    "description": "Silt fence down near the south inlet",
    "severity": "Minor",
    "status": "Closed",
    "dueDate": "2026-11-27"
   }
  ],
  "photos": [
   {
    "name": "Illustrative photo 1",
    "url": "/images/r4-1.jpg"
   }
  ],
  "observer": "Dana Ruiz",
  "engineer": "",
  "principal": "",
  "weather": "Cloudy, 51 °F; rain the previous day",
  "durationMinutes": 75
 },
 {
  "id": "r5",
  "projectId": "p1",
  "title": "Concrete column and wall review",
  "visitDate": "2026-11-18",
  "text": "A. General\n1. Reviewed stripped columns and the elevator pit walls.\n2. Forms had been removed the previous day.\nB. Observations\n1. Surfaces were generally uniform.\n2. Surface condition\n   a. Minor bug holes were seen at two columns.\n   b. No honeycombing or exposed reinforcement was seen.\n3. Column plumbness appeared acceptable by spot check.\nC. Recommendations\n1. Patch cosmetic voids with an approved repair mortar.\n2. Continue curing per the project specifications.",
  "pdfUrl": "/reports/r5.pdf",
  "nonCompliances": [],
  "photos": [],
  "observer": "",
  "engineer": "",
  "principal": "Helen Park, PE",
  "weather": ""
 }
];
