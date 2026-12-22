# Regenerates mockData.ts, db.json and the sample PDFs. It overwrites hand edits.
# Needs: pip install reportlab. Run from the web folder: python ../tools/generate_sample_data.py
import json
from xml.sax.saxutils import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph
from reportlab.lib.styles import getSampleStyleSheet

def nc(i,d,sev,status='Open',due=''): return dict(id=i,description=d,severity=sev,status=status,dueDate=due)
R=[
('r1','p1','Slab-on-grade pour observation','2026-12-17',2,[nc('nc1','Slump exceeded specified maximum on truck 3','Major','Open','2026-12-24'),nc('nc2','Curing compound not applied at north edge','Minor')],
"""A. General
1. Observed placement of the 5 in. slab-on-grade, grid lines 1 to 4.
2. Weather was overcast, 46 to 52 °F, with light wind.
B. Observations
1. Vapor barrier was in place with taped laps.
2. Concrete testing
   a. Specified strength: 4,000 psi at 28 days.
   b. Slump on truck 3 measured 6 in.; the maximum is 5 in.
   c. Four cylinders were cast.
3. Curing compound was missing along the north edge.
C. Recommendations
1. Review the slump result against the mix design.
2. Apply curing compound and protect the slab overnight."""),
('r2','p2','Building pad grading review','2026-12-11',2,[nc('nc1','Fill lift thickness exceeded 8 in. at southeast corner','Major','Open','2026-12-23')],
"""A. General
1. Reviewed fill placement and grading at the gym addition building pad.
2. Equipment on site: one dozer, one smooth drum roller, one water truck.
B. Observations
1. Subgrade was stripped of topsoil and organics.
2. Fill placement
   a. Loose lifts at the southeast corner measured about 12 in.; the limit is 8 in.
   b. Moisture appeared near optimum elsewhere.
3. Pad elevation was within 0.1 ft at five of six check points.
C. Recommendations
1. Rework the southeast lift in layers no thicker than 8 in.
2. Retest compaction before placing more fill."""),
('r3','p1','Footing reinforcement inspection','2026-12-04',1,[nc('nc1','Rebar resting on soil at footing F-4','Major','Closed','2026-12-07')],
"""A. General
1. Inspected footing reinforcement before concrete placement.
2. Footings F-1 through F-6 were reviewed.
B. Observations
1. Bar size and spacing matched the foundation schedule.
2. Clearance
   a. Bars at F-4 were resting on soil; 3 in. cover is required.
   b. Other footings were properly supported.
3. Excavations were dry and free of loose material.
C. Recommendations
1. Support F-4 bars on chairs or precast blocks.
2. Request reinspection before placing concrete."""),
('r4','p2','Site drainage and final grade check','2026-11-25',1,[nc('nc1','Grade slopes toward the building along the east wall','Major','Open','2027-01-08'),nc('nc2','Silt fence down near the south inlet','Minor','Closed','2026-11-27')],
"""A. General
1. Checked finish grade and drainage around the addition.
2. Rain had occurred the previous day.
B. Observations
1. Water was ponding along the east wall.
2. Slope measurements
   a. East side falls about 1% toward the building.
   b. The drawings require 5% away for the first 10 ft.
3. A section of silt fence near the south inlet was down.
C. Recommendations
1. Regrade the east side and verify with a level survey.
2. Restore the silt fence before the next rain."""),
('r5','p1','Concrete column and wall review','2026-11-18',0,[],
"""A. General
1. Reviewed stripped columns and the elevator pit walls.
2. Forms had been removed the previous day.
B. Observations
1. Surfaces were generally uniform.
2. Surface condition
   a. Minor bug holes were seen at two columns.
   b. No honeycombing or exposed reinforcement was seen.
3. Column plumbness appeared acceptable by spot check.
C. Recommendations
1. Patch cosmetic voids with an approved repair mortar.
2. Continue curing per the project specifications."""),
]
base=getSampleStyleSheet()['Normal']
names={'p1':'Harbor Street Apartments','p2':'Elm School Gym Addition'}
out=[]
for i,p,title,date,n,ncs,text in R:
    doc=SimpleDocTemplate(f'public/reports/{i}.pdf')
    flow=[Paragraph(x,getSampleStyleSheet()['Heading2']) for x in [title]]
    flow.append(Paragraph(f'{names[p]} | Visit date {date} | Sample data',base))
    for line in text.split('\n'):
        st=base.clone('l',leftIndent=len(line)-len(line.lstrip())and 36 or 0 if line[0]==' ' else (0 if line[1]=='.' and line[0].isalpha() else 18),spaceBefore=4)
        flow.append(Paragraph(escape(line.strip()),st))
    flow.append(Paragraph('Non-compliances',getSampleStyleSheet()['Heading3']))
    flow+= [Paragraph(escape(f"{x['description']} ({x['severity']}, {x['status']})"),base) for x in ncs] or [Paragraph('No non-compliances recorded.',base)]
    doc.build(flow)
    out.append(dict(id=i,projectId=p,title=title,visitDate=date,text=text,pdfUrl=f'/reports/{i}.pdf',nonCompliances=ncs,
      photos=[dict(name=f'Illustrative photo {k}',url=f'/images/{i}-{k}.jpg') for k in range(1,n+1)]))
meta={'r1':('Dana Ruiz','Priya Shah, PE','',150,'Overcast, 46 to 52 °F, light wind'),
'r2':('Marcus Lee','','Helen Park, PE',95,'Clear, 58 °F'),
'r3':('','Priya Shah, PE','',60,'Cool and dry, 49 °F'),
'r4':('Dana Ruiz','','',75,'Cloudy, 51 °F; rain the previous day'),
'r5':('','','Helen Park, PE',None,'')}
for r in out:
    o,e,pr,d,w=meta[r['id']]; r.update(observer=o,engineer=e,principal=pr,weather=w)
    if d: r['durationMinutes']=d
projects=[dict(id='p1',name=names['p1'],number='HS-2026-014',clientName='Bayview Residential (sample)',location='Harbor Street, Portland, OR'),
 dict(id='p2',name=names['p2'],number='ES-2026-031',clientName='Cedar Valley School District (sample)',location='Elm Road, Salem, OR')]
j=lambda x:json.dumps(x,indent=1,ensure_ascii=False)
open('src/data/mockData.ts','w').write(f"import type {{ Project, Report }} from '../types';\n\nexport const projects: Project[] = {j(projects)};\n\nexport const reports: Partial<Report>[] = {j(out)};\n")
open('public/data/db.json','w').write(j(dict(projects=projects,reports=out)))
