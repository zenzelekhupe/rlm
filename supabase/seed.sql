-- Public content for the Rustenburg Local Municipality website.
-- Facts were read from www.rustenburg.gov.za and the municipality's published documents on
-- 22 December 2026. Rows marked is_demo are demonstrations and are labelled on every page.
-- Rows marked needs_confirmation differ between sources and must be checked by the municipality.

-- Directorates
insert into public.departments (code, slug, name, summary, functions, units, head_name, head_title, phone, email, location, sort_order) values
  ('CSS', 'corporate-support-services', 'Corporate Support Services', 'People, records, technology and administration that keep the municipality running.', array['Human resources and recruitment', 'Council administration and records', 'Information technology', 'Occupational health and safety']::text[], '[{"name": "Human Resources", "phone": "014 590 3989"}, {"name": "Information Technology", "phone": "014 590 3157"}, {"name": "Administration", "phone": "014 590 3026"}, {"name": "Occupational Health and Safety", "phone": "014 590 3030"}]'::jsonb, 'Mpolai Precious Maape', 'Director', '014 590 3306', null, 'Missionary Mpheni House, Rustenburg', 0),
  ('BTO', 'budget-and-treasury-office', 'Budget and Treasury Office', 'Municipal budget, revenue, expenditure, billing and supply chain management.', array['Municipal budget and financial reporting', 'Billing and revenue collection', 'Supply chain management', 'Indigent support administration']::text[], '[{"name": "Billing enquiries", "phone": "014 590 3476"}, {"name": "Account payment queries", "phone": "014 590 3477"}, {"name": "Revenue", "phone": "014 590 3125"}, {"name": "Supply Chain Management", "phone": "014 590 3541"}, {"name": "Financial Control", "phone": "014 590 3466"}, {"name": "Financial Management", "phone": "014 590 3451"}]'::jsonb, 'Godfrey Gaadise Ditsele', 'Chief Financial Officer', '014 590 3129', null, 'Missionary Mpheni House, Rustenburg', 1),
  ('DTIS', 'technical-and-infrastructure-services', 'Technical and Infrastructure Services', 'Water supply, sanitation, electricity and mechanical engineering.', array['Water supply and drinking water quality', 'Sewer networks and wastewater treatment', 'Electricity distribution and street lighting', 'Mechanical and engineering services']::text[], '[{"name": "Water (faults)", "phone": "014 590 3324"}, {"name": "Water (alternative)", "phone": "014 590 3521"}, {"name": "Mechanical and Engineering", "phone": "014 590 3572"}, {"name": "Technical services office", "phone": "014 590 3079"}]'::jsonb, 'Tshepiso William Ncube', 'Director', '014 590 3079', null, 'Missionary Mpheni House, Rustenburg', 2),
  ('DRT', 'roads-and-transport', 'Roads and Transport', 'Municipal roads, stormwater and the Rustenburg Rapid Transport programme.', array['Road maintenance and resurfacing', 'Stormwater drainage', 'Rustenburg Rapid Transport and Yarona bus services', 'Transport planning']::text[], '[{"name": "Roads and Stormwater", "phone": "014 590 3066"}, {"name": "Rustenburg Rapid Transport", "phone": "014 590 3035"}]'::jsonb, 'Godfrey Mahlangu', 'Director', '014 590 3725', null, 'Missionary Mpheni House, Rustenburg', 3),
  ('DCD', 'community-development', 'Community Development', 'Waste collection, parks, cemeteries, libraries, sport and community facilities.', array['Refuse collection and landfill management', 'Parks and cemeteries', 'Libraries and information services', 'Community halls, sport and recreation', 'Environmental management and air quality']::text[], '[{"name": "Waste Management", "phone": "014 590 3671"}, {"name": "Parks and Cemeteries", "phone": "014 590 3459"}, {"name": "Library", "phone": "014 590 3704"}, {"name": "Civil Facilities", "phone": "014 590 3427"}, {"name": "Environmental Management", "phone": "014 590 3075"}, {"name": "Community Services", "phone": "014 590 3104"}]'::jsonb, 'Linda George Jele', 'Director', '014 590 3310', null, 'Missionary Mpheni House, Rustenburg', 4),
  ('DPS', 'public-safety', 'Public Safety', 'Fire and rescue, disaster management, traffic, licensing and by-law enforcement.', array['Fire, rescue and disaster management', 'Traffic control and road safety education', 'Vehicle and driver licensing', 'Law enforcement and security']::text[], '[{"name": "Fire, Emergency and Disaster", "phone": "014 590 3232"}, {"name": "Fire (alternative)", "phone": "014 590 3444"}, {"name": "Traffic", "phone": "014 590 3221"}, {"name": "Law Enforcement and Security", "phone": "014 590 3304"}, {"name": "Licensing and Testing", "phone": "014 590 3205"}]'::jsonb, 'Phepheng William Nchefu', 'Director', '014 590 3208', null, 'Missionary Mpheni House, Rustenburg', 5),
  ('DPHS', 'planning-and-human-settlement', 'Planning and Human Settlement', 'Town planning, building control, housing and municipal land.', array['Development planning and land use applications', 'Building plan approval and inspection', 'Housing administration', 'Municipal property, estates and land sales']::text[], '[{"name": "Development Planning", "phone": "014 590 3089"}, {"name": "Building Control", "phone": "014 590 3072"}, {"name": "Housing", "phone": "014 590 3504"}, {"name": "Estates and Land Sales", "phone": "014 590 3038"}]'::jsonb, null, 'Director', '014 590 3310', null, 'Missionary Mpheni House, Rustenburg', 6),
  ('LED', 'local-economic-development', 'Local Economic Development', 'Business support, licensing, rural development and investment facilitation.', array['Business licensing and permits through LED Connect', 'Enterprise development', 'Rural development and agriculture', 'Economic policy and research']::text[], '[{"name": "Enterprise Development", "phone": "014 590 3054"}, {"name": "Rural Development", "phone": "014 590 3095"}, {"name": "Policy and Research", "phone": "014 590 3394"}]'::jsonb, 'Tebogo Isaac Sehloho', 'Director', '014 590 3528', null, 'Missionary Mpheni House, Rustenburg', 7),
  ('OMM', 'office-of-the-municipal-manager', 'Office of the Municipal Manager', 'Strategic planning, performance, legal, audit and risk functions.', array['Integrated Development Plan', 'Performance management', 'Legal services', 'Internal audit and risk management', 'Project management']::text[], '[{"name": "Integrated Development Plan", "phone": "014 590 3251"}, {"name": "Performance Management", "phone": "014 590 3263"}, {"name": "Legal Services", "phone": "014 590 3397"}, {"name": "Internal Audit", "phone": "014 590 3126"}, {"name": "Risk Management", "phone": "014 590 3847"}, {"name": "Project Management Unit", "phone": "014 590 3535"}]'::jsonb, 'Adv Ashmar Khuduge', 'Municipal Manager', '014 590 3004', 'munman@rustenburg.gov.za', 'Missionary Mpheni House, Rustenburg', 8);

-- 45 wards
insert into public.wards (number) select generate_series(1, 45);

-- Councillors as published. Two names are published for wards 7 and 42; six wards have none.
insert into public.councillors (full_name, seat, ward_number, needs_confirmation, source_url) values
  ('Cllr D.M. Sethonga', 'ward', 1, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr E. Langeni', 'ward', 2, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr V. Mputle', 'ward', 3, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr K.B. Morei', 'ward', 5, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr E.S.T. Pule', 'ward', 7, true, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr S.S. Tause', 'ward', 7, true, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr T.O. Moduke', 'ward', 8, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr M. Malinga', 'ward', 9, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr F.S. Moatshe', 'ward', 10, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr K.P. Ntshabele', 'ward', 11, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr S.M. Motshegwe', 'ward', 12, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr S.L. Sentsho', 'ward', 13, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr G.J. Du Plessis', 'ward', 14, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr I. Edwards', 'ward', 15, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr T. Rootman', 'ward', 17, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr J.J. Nortje', 'ward', 18, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr J.B. Mpete', 'ward', 19, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr A. Seleka', 'ward', 20, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr D.T. Rampou', 'ward', 21, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr A. Makhuto', 'ward', 22, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr C.T. Mokapi', 'ward', 23, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr G.S. Motlhamme', 'ward', 24, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr P.H. Serongwane', 'ward', 25, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr O.C. Mmapitsa', 'ward', 26, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr B.I. Moreki', 'ward', 27, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr W. Fulani', 'ward', 28, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr K.K. Phutu', 'ward', 29, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr T.Z. Mooketsi', 'ward', 30, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr V. Shomang', 'ward', 31, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr J. Salang', 'ward', 32, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr L. Khoeli', 'ward', 33, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr K.B. Phiri', 'ward', 34, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr S.P. Mkholwa', 'ward', 35, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr C.K. Serunye', 'ward', 36, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr M.C. Dumani', 'ward', 37, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr M.E.E. Mosete', 'ward', 38, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr A.M. Mosito', 'ward', 39, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr J. Qobeka', 'ward', 40, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr A.S. Grove', 'ward', 42, true, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr L.B. Snyders', 'ward', 42, true, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr I.S. Macone', 'ward', 44, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr B.K. Diale', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr D.W. Nel', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr A.T. Bridger', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr M. Coetzee', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr J.C. Cronje', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr J.M. De Beer', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr M.I. Gaonakala', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr P.C. Kgotse', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr T.E. Matjene', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr O.J. Kombe', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr M.E. Kibini', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr P.O.L. Lebethe', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr J.S. Gumede', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr V. Mmolotsi', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr S.S.K. Mabale-Huma', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr L.L. Mabe', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr A. Nkgetse', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr J.D. Maumakwe', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr P.A. Malan', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr N. Xatasi', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr E.S. Manyaku', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr B.B. Marekoa', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr J.A. Melanzi', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr R.R. Makhanda', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr J.G. Mogwera', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr O.J. Mokgatle', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr T.C. Mokgosi', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr M. Kotu', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr K.I. Monaise', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr M. Mtoto', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr V.N. Myoli', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr B.V. Nageng', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr N.P. Nhacuangue', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr O.M. Rapoo', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr P. Molatlhegi', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr S.M. Moetsi', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr N.G. Notshaya', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr J. Keyser', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr M.D. Phalole', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr M.M. Pooe', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr L.J. Pule', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr J.O. Ralokwakweng', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr L.M. Ngwenya', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php'),
  ('Cllr A.P. Rootman', 'proportional', null, false, 'https://www.rustenburg.gov.za/speaker.php');

-- Political and administrative leadership
insert into public.leaders (full_name, position, leadership_group, biography, phone, email, needs_confirmation, sort_order, source_url) values
  ('Cllr Thabang David Rampou', 'Executive Mayor', 'political', 'Elected unopposed as Executive Mayor at the inaugural council meeting on 24 November 2026, held at the Rustenburg Civic Centre.', '014 590 3004', 'executive.mayor@rustenburg.gov.za', false, 0, 'https://www.rustenburg.gov.za/'),
  ('Cllr Reneilwe Modikoe', 'Speaker of Council', 'political', 'Presides over council meetings and leads the public participation and ward committee programme.', '014 590 3737', 'speaker@rustenburg.gov.za', true, 1, 'https://www.rustenburg.gov.za/'),
  ('Cllr Zenzele Xhinela', 'Single Whip of Council', 'political', 'Coordinates the work of the political parties represented in council.', '014 590 3421', null, true, 2, 'https://www.rustenburg.gov.za/'),
  ('Cllr Tshepo Masego Tlhapane', 'Corporate Support Services', 'mayoral_committee', null, null, null, false, 3, 'https://www.rustenburg.gov.za/'),
  ('Cllr Eucalia Bongeka Magadla', 'IDP, Legal and Valuation', 'mayoral_committee', null, null, null, false, 4, 'https://www.rustenburg.gov.za/'),
  ('Cllr Mokete Moatshe', 'Planning and Human Settlements', 'mayoral_committee', null, null, null, false, 5, 'https://www.rustenburg.gov.za/'),
  ('Cllr Ntshimane Jeffrey Phutu', 'Roads and Transport', 'mayoral_committee', null, null, null, false, 6, 'https://www.rustenburg.gov.za/'),
  ('Cllr Kedumetse Israel Monaisa', 'Budget and Treasury', 'mayoral_committee', null, null, null, false, 7, 'https://www.rustenburg.gov.za/'),
  ('Cllr Abissai Seleke', 'Technical and Infrastructure Services', 'mayoral_committee', null, null, null, false, 8, 'https://www.rustenburg.gov.za/'),
  ('Cllr Sophy Sentsho', 'Public Safety', 'mayoral_committee', null, null, null, false, 9, 'https://www.rustenburg.gov.za/'),
  ('Cllr Molebogeng Ernistina Molefe', 'Community Development', 'mayoral_committee', null, null, null, false, 10, 'https://www.rustenburg.gov.za/'),
  ('Cllr Mirranda Zumba', 'Intergovernmental Relations and Special Projects', 'mayoral_committee', null, null, null, false, 11, 'https://www.rustenburg.gov.za/'),
  ('Cllr Kelebogile Harrinton Malao', 'Local Economic Development', 'mayoral_committee', null, null, null, false, 12, 'https://www.rustenburg.gov.za/'),
  ('Adv Ashmar Khuduge', 'Municipal Manager', 'administration', 'Head of the administration and accounting officer of the municipality.', '014 590 3004', 'munman@rustenburg.gov.za', false, 13, 'https://www.rustenburg.gov.za/'),
  ('Mpolai Precious Maape', 'Director: Corporate Support Services', 'administration', null, '014 590 3306', null, false, 14, 'https://www.rustenburg.gov.za/'),
  ('Godfrey Gaadise Ditsele', 'Chief Financial Officer', 'administration', null, '014 590 3129', null, false, 15, 'https://www.rustenburg.gov.za/'),
  ('Tshepiso William Ncube', 'Director: Technical and Infrastructure Services', 'administration', null, '014 590 3079', null, false, 16, 'https://www.rustenburg.gov.za/'),
  ('Godfrey Mahlangu', 'Director: Roads and Transport', 'administration', null, '014 590 3725', null, false, 17, 'https://www.rustenburg.gov.za/'),
  ('Linda George Jele', 'Director: Community Development', 'administration', null, '014 590 3310', null, false, 18, 'https://www.rustenburg.gov.za/'),
  ('Phepheng William Nchefu', 'Director: Public Safety', 'administration', null, '014 590 3208', null, false, 19, 'https://www.rustenburg.gov.za/'),
  ('Tebogo Isaac Sehloho', 'Director: Local Economic Development', 'administration', null, '014 590 3528', null, false, 20, 'https://www.rustenburg.gov.za/');

-- News
insert into public.news (slug, title, summary, body, category, published_at, image_path, image_alt, is_featured, source_url, status) values
  ('thabang-rampou-elected-executive-mayor-of-rustenburg', 'Thabang Rampou elected Executive Mayor of Rustenburg', 'Council elected Cllr Thabang David Rampou unopposed as Executive Mayor at its inaugural meeting on 24 November 2026.', 'The newly elected council of Rustenburg Local Municipality held its inaugural meeting at the Rustenburg Civic Centre on 24 November 2026, following the local government elections of 4 November.

Cllr Thabang David Rampou was elected Executive Mayor unopposed. Council also elected its Speaker, who presides over council meetings and leads the public participation programme.

Rustenburg''s council has 90 members: 45 ward councillors, elected directly by residents of each ward, and 45 councillors elected through proportional representation.

The minutes of the inaugural meeting are available in the document library.', 'Municipal News', '2026-11-24 16:00+02', '/images/plein-street.jpg', 'Historic white gabled building on Plein Street in central Rustenburg', true, 'https://www.rustenburg.gov.za/', 'published'),
  ('led-connect-brings-business-licensing-online', 'LED Connect brings business licensing online', 'Business owners can apply for licences and permits through LED Connect, the municipality''s online business support platform.', 'LED Connect is the municipality''s digital platform for business licensing and permitting. It lets business owners start an application online and find support from the Local Economic Development directorate.

The municipality describes itself as the only municipality in North West gazetted as a Business Licensing Authority.

To use the service, visit rustenburgconnect.com. For help with an application, call Enterprise Development on 014 590 3054 during office hours.', 'Municipal News', '2026-12-10 09:00+02', '/images/municipal-offices.jpg', 'Missionary Mpheni House, the municipal head office', false, 'https://rustenburgconnect.com/index.php', 'published'),
  ('executive-mayor-meets-business-owners-at-the-old-town-hall', 'Executive Mayor meets business owners at the Old Town Hall', 'The Executive Mayor invited business owners to a meeting on 9 December under the theme "A Clean, Safe and Working Rustenburg".', 'The Executive Mayor invited Rustenburg''s business owners to the Old Town Hall on 9 December at 18h00.

The meeting was held under the theme "A Clean, Safe and Working Rustenburg: Rebuilding Trust, Delivering Services".

Businesses that want to raise a matter with the municipality can contact the Local Economic Development directorate on 014 590 3528.', 'Municipal News', '2026-12-04 10:00+02', null, null, false, 'https://www.rustenburg.gov.za/', 'published'),
  ('lethabong-residents-meet-internal-roads-maintenance-contractor', 'Lethabong residents meet internal roads maintenance contractor', 'Residents of wards 27 and 28 were invited to the B. Tause Community Hall for the introduction of the internal roads maintenance contractor.', 'The municipality invited residents of wards 27 and 28 in Lethabong to a community meeting at the B. Tause Community Hall on 3 December 2026 at 16h00.

The purpose of the meeting was to introduce the contractor appointed for internal roads maintenance in the area.

To report a pothole or a damaged road anywhere in the municipality, log it with customer care or call Roads and Stormwater on 014 590 3066.', 'Projects & Development', '2026-12-01 09:00+02', null, null, false, 'https://www.rustenburg.gov.za/', 'published'),
  ('council-starts-work-on-the-2027-to-2032-integrated-development-plan', 'Council starts work on the 2027 to 2032 Integrated Development Plan', 'The process plan for the next five-year IDP, budget and performance management cycle has been published.', 'Rustenburg has begun preparing the Integrated Development Plan that will guide municipal spending and projects from 2027 to 2032.

The process plan sets out how the IDP, the budget and the performance management system will be prepared, and when residents and organisations can take part. The IDP Representative Forum is the main meeting place for stakeholders.

The process plan and Notice 41 of 2026 can be read in the document library. For questions, contact the IDP unit on 014 590 3251.', 'Projects & Development', '2026-10-06 09:00+02', '/images/magaliesberg-mist.jpg', 'Low cloud over the Magaliesberg', false, 'https://www.rustenburg.gov.za/Documents/IDP%20Budget%20and%20PMS%20Process%20Plan%20for%202027%20-%202032.pdf', 'published');

-- Public notices. Each links to the signed notice on the municipal website.
insert into public.notices (slug, title, category, summary, published_on, expires_on, external_url, notice_number, status) values
  ('special-meeting-of-council-27-november-2026', 'Special meeting of council: 27 November 2026', 'Council meetings', 'Residents are invited to attend or follow the special meeting of council on 27 November 2026.', '2026-11-25', '2026-11-27', 'https://www.rustenburg.gov.za/Documents/Invitation%20to%20a%20Special%20Meeting%20of%20Council%2027%20November%202026.pdf', null, 'published'),
  ('inaugural-council-meeting-24-november-2026', 'Inaugural council meeting: 24 November 2026', 'Council meetings', 'Notice of the first meeting of the council elected on 4 November 2026.', '2026-11-17', '2026-11-24', 'https://www.rustenburg.gov.za/Documents/Invitation%20to%20the%20Inaugural%20Council%20Meeting%2024%20November%202026.pdf', null, 'published'),
  ('idp-representative-forum-and-multi-stakeholder-meeting', 'IDP Representative Forum and multi-stakeholder meeting', 'Public participation', 'Invitation to the IDP Representative Forum and multi-stakeholder engagement.', '2026-10-06', null, 'https://www.rustenburg.gov.za/Documents/Signed%20Notice%2049-2026%20IDP%20Rep%20Forum%20and%20Multistakeholders.pdf', '49/2026', 'published'),
  ('process-plan-for-the-2027-to-2032-integrated-development-plan', 'Process plan for the 2027 to 2032 Integrated Development Plan', 'Public participation', 'Notice of the process plan for developing the five-year IDP.', '2026-10-05', null, 'https://www.rustenburg.gov.za/Documents/Notice%20no%2041-2026%20-%20Process%20Plan%20for%20development%20of%20a%20five-year%20IDP%202027-2032.pdf', '41/2026', 'published'),
  ('ordinary-meeting-of-council-29-september-2026', 'Ordinary meeting of council: 29 September 2026', 'Council meetings', 'Notice of the ordinary council meeting held on 29 September 2026.', '2026-09-22', '2026-09-29', 'https://www.rustenburg.gov.za/Documents/Invitation%20to%20an%20Ordinary%20Meeting%20of%20Council%2029%20September%202026.pdf', null, 'published'),
  ('submission-of-application-forms-for-advertised-positions', 'Submission of application forms for advertised positions', 'Careers', 'Guidance on how application forms for advertised municipal positions must be submitted.', '2026-06-26', null, 'https://www.rustenburg.gov.za/Documents/Submission%20of%20application%20forms%20for%20advertised%20positions.pdf', null, 'published'),
  ('public-comments-invited-on-the-paia-manual', 'Public comments invited on the PAIA manual', 'Public participation', 'Residents were invited to comment on the amended Promotion of Access to Information Act manual.', '2026-05-15', null, 'https://www.rustenburg.gov.za/Documents/Invitation%20for%20public%20comments%20on%20the%20Manual%20on%20promotion%20of%20access%20to%20information%20act%20manual%20as%20amended%202025.pdf', null, 'published'),
  ('closure-of-municipal-swimming-pools', 'Closure of municipal swimming pools', 'Facilities', 'Notice about the closure of municipal swimming pools.', '2026-04-02', null, 'https://www.rustenburg.gov.za/Documents/Notice%20Closure%20of%20Municipal%20Swimming%20Pools.pdf', null, 'published'),
  ('refuse-removal-notice', 'Refuse removal notice', 'Service delivery', 'Notice about refuse removal services.', '2026-04-02', null, 'https://www.rustenburg.gov.za/Documents/Notice%20for%20Refuse%20Removal.pdf', null, 'published');

-- Demonstration service alerts
insert into public.service_alerts (title, message, service, severity, affected_areas, starts_at, ends_at, status, is_demo) values
  ('Example: planned water maintenance', 'This is a demonstration alert. It shows how the municipality can warn residents about planned water maintenance, with the affected areas and expected times.', 'water', 'planned', 'Example area', now() - interval '2 hours', now() + interval '60 days', 'published', true),
  ('Example: road closure for resurfacing', 'This is a demonstration alert. It shows how a road closure and the recommended detour would appear on the website.', 'roads', 'disruption', 'Example route', now() - interval '1 day', now() + interval '60 days', 'published', true);

-- Development projects from the 2026/27 budget speech
insert into public.projects (slug, title, summary, sector, location, budget_rand, starts_on, ends_on, progress, source_url, status, sort_order) values
  ('phatsima-bulk-water-supply', 'Phatsima bulk water supply', 'A 27.6 kilometre bulk water pipeline to strengthen supply to Phatsima.', 'water', 'Phatsima', 41000000, '2026-04-30', '2027-04-30', 'in_progress', 'https://www.rustenburg.gov.za/Documents/BUDGET%202026%20FINAL.pdf', 'published', 0),
  ('monnakato-bulk-water-supply', 'Monnakato bulk water supply', 'Bulk water supply with a two megalitre elevated reservoir for Monnakato.', 'water', 'Monnakato', 29000000, '2026-04-30', '2027-04-30', 'in_progress', 'https://www.rustenburg.gov.za/Documents/BUDGET%202026%20FINAL.pdf', 'published', 1),
  ('nelson-mandela-and-oliver-tambo-drives-resurfacing', 'Nelson Mandela and Oliver Tambo Drives resurfacing', 'Resurfacing of two of the busiest routes through the city.', 'roads', 'Rustenburg central', null, null, null, 'in_progress', 'https://www.rustenburg.gov.za/Documents/BUDGET%202026%20FINAL.pdf', 'published', 2),
  ('central-station-superstructure', 'Central Station superstructure', 'Station construction in Zone C of the Rustenburg Rapid Transport network.', 'transport', 'Rustenburg central', null, null, null, 'in_progress', 'https://www.rustenburg.gov.za/Documents/BUDGET%202026%20FINAL.pdf', 'published', 3),
  ('meriting-asbestos-pipeline-replacement', 'Meriting asbestos pipeline replacement', 'Replacement of ageing asbestos water pipes in Meriting 4 and 5.', 'water', 'Meriting', 38000000, null, null, 'completed', 'https://www.rustenburg.gov.za/Documents/BUDGET%202026%20FINAL.pdf', 'published', 4),
  ('tlhabane-sewer-pipe-replacement-phase-2', 'Tlhabane sewer pipe replacement, phase 2', 'Replacement of failing sewer lines to reduce blockages and spillages in Tlhabane.', 'sanitation', 'Tlhabane', 58437094.27, null, null, 'completed', 'https://www.rustenburg.gov.za/Documents/BUDGET%202026%20FINAL.pdf', 'published', 5),
  ('lethabong-sewer-and-wastewater-works-phase-b', 'Lethabong sewer and wastewater works, phase B', 'Extension of the sewer network and wastewater treatment capacity in Lethabong.', 'sanitation', 'Lethabong', 35825580.45, null, null, 'completed', 'https://www.rustenburg.gov.za/Documents/BUDGET%202026%20FINAL.pdf', 'published', 6),
  ('mogwase-crescent-11-kv-feeder', 'Mogwase Crescent 11 kV feeder', 'Planned upgrade of the 11 kV electricity feeder.', 'electricity', 'Rustenburg', null, null, null, 'planned', 'https://www.rustenburg.gov.za/Documents/BUDGET%202026%20FINAL.pdf', 'published', 7);

-- Tourism
insert into public.attractions (slug, name, category, summary, description, location, image_path, image_alt, within_municipality, status, sort_order) values
  ('kgaswane-mountain-reserve', 'Kgaswane Mountain Reserve', 'Nature', 'A mountain reserve above the city on the northern slopes of the Magaliesberg, with walking trails, antelope and wide views over Rustenburg.', 'Kgaswane lies on the slopes of the Magaliesberg directly above Rustenburg. The reserve is known for its sable antelope, its wetland on the plateau and its hiking routes, which range from short walks to overnight trails.

Conditions, gate times and entrance fees are set by the reserve. Confirm them before you travel.', 'Magaliesberg, south of the city', '/images/kgaswane.jpg', 'Acacia trees and dry grassland below the hills of Kgaswane Mountain Reserve', true, 'published', 0),
  ('the-magaliesberg', 'The Magaliesberg', 'Nature', 'One of the oldest mountain ranges on earth forms the southern horizon of Rustenburg and part of a UNESCO biosphere reserve.', 'The quartzite cliffs of the Magaliesberg run east to west past Rustenburg. The range is popular for hiking, climbing, birding and quiet country stays, and it is part of the Magaliesberg Biosphere Reserve recognised by UNESCO in 2015.', 'South and east of Rustenburg', '/images/waterfall.jpg', 'Walkers resting below a waterfall in a rocky Magaliesberg gorge', true, 'published', 1),
  ('royal-bafokeng-stadium', 'Royal Bafokeng Stadium', 'Sport', 'The Phokeng stadium that hosted matches of the 2010 FIFA World Cup.', 'Royal Bafokeng Stadium stands in Phokeng, on the road between Rustenburg and Sun City. It was one of the host venues of the 2010 FIFA World Cup.

Events are arranged by the venue. Confirm fixtures and tickets with the organiser.', 'Phokeng', '/images/royal-bafokeng-stadium.jpg', 'Night match at Royal Bafokeng Stadium during the 2010 FIFA World Cup', true, 'published', 2),
  ('paul-kruger-country-house-museum', 'Paul Kruger Country House Museum', 'Heritage', 'The historic farmstead at Boekenhoutfontein, outside Rustenburg.', 'The museum preserves historic buildings on the farm Boekenhoutfontein, once the home of Paul Kruger. It offers a view of farm architecture and domestic life in the nineteenth century.', 'Boekenhoutfontein, north-west of the city', null, null, true, 'published', 3),
  ('olifantsnek', 'Olifantsnek', 'Nature', 'A dam and mountain pass where the Hex River cuts through the Magaliesberg.', 'Olifantsnek lies south of the city where the Hex River passes through the mountains. The drive through the pass is one of the most scenic routes into Rustenburg.', 'South of Rustenburg', '/images/olifantsnek.jpg', 'Cliffs of the Magaliesberg rising above grassland', true, 'published', 4),
  ('historic-plein-street', 'Historic Plein Street', 'Heritage', 'Early churches and gabled buildings around Plein Street mark the first years of the town.', 'The Dutch Reformed church, the old Anglican church and the white gabled building on Plein Street are among the best-known landmarks in the centre of Rustenburg. They are close enough to see on a short walk.', 'Rustenburg central', '/images/plein-street.jpg', 'Historic white gabled building on Plein Street', true, 'published', 5),
  ('pilanesberg-national-park', 'Pilanesberg National Park', 'Wildlife', 'Big Five game viewing in the crater of an ancient volcano, within easy reach of Rustenburg.', 'Pilanesberg National Park lies north of Rustenburg in the remains of an extinct volcanic complex. Visitors can self-drive, join guided drives or take a balloon safari.

The park is outside the municipal area and is managed by North West Parks.', 'North of Rustenburg', '/images/balloons.jpg', 'Hot-air balloons over the bush at Pilanesberg National Park', false, 'published', 6),
  ('sun-city', 'Sun City', 'Entertainment', 'The well-known resort with hotels, golf, water attractions and events.', 'Sun City is a private resort beside Pilanesberg National Park, north of Rustenburg. Rustenburg is the nearest large city and a natural stop on the way.

Bookings and prices are handled by the resort.', 'North of Rustenburg', '/images/sun-city.jpg', 'Guests at a lakeside table at the Lost City, Sun City', false, 'published', 7),
  ('mphebatho-cultural-museum', 'Mphebatho Cultural Museum', 'Heritage', 'A community museum in Moruleng that tells the story of the Bakgatla-ba-Kgafela.', 'The museum is housed in a historic school building in Moruleng, north of Pilanesberg. Exhibitions cover the history and culture of the Bakgatla-ba-Kgafela.', 'Moruleng', null, null, false, 'published', 8);

-- Participation. Council start times are placeholders and are never shown; see the linked notice.
insert into public.participation_events (title, kind, description, venue, starts_at, external_url, status) values
  ('Special meeting of council', 'council_meeting', 'Special council meeting after the inaugural sitting.', null, '2026-11-27 10:00+02', 'https://www.rustenburg.gov.za/Documents/Invitation%20to%20a%20Special%20Meeting%20of%20Council%2027%20November%202026.pdf', 'published'),
  ('Inaugural council meeting', 'council_meeting', 'First meeting of the council elected on 4 November 2026.', 'Rustenburg Civic Centre', '2026-11-24 10:00+02', 'https://www.rustenburg.gov.za/Documents/Invitation%20to%20the%20Inaugural%20Council%20Meeting%2024%20November%202026.pdf', 'published'),
  ('Roads maintenance contractor introduction, wards 27 and 28', 'community_meeting', 'Introduction of the internal roads maintenance contractor to residents of Lethabong.', 'B. Tause Community Hall, Lethabong', '2026-12-03 16:00+02', null, 'published'),
  ('Ordinary meeting of council', 'council_meeting', 'Ordinary council meeting.', null, '2026-09-29 10:00+02', 'https://www.rustenburg.gov.za/Documents/Invitation%20to%20an%20Ordinary%20Meeting%20of%20Council%2029%20September%202026.pdf', 'published');

-- Tenders published by the municipality
insert into public.tenders (reference, title, description, department_id, category, tender_status, published_on, closing_at, briefing_at, briefing_venue, briefing_compulsory, contract_period, cidb_grade, contact_technical, contact_scm, submission_details, source_url, status) values
  ('RLM/BTO/0008/2026/27', 'Operational support on credit control services and revenue protection', 'Appointment of a service provider to give operational support on credit control services and revenue protection for a period of three years. Bids must score at least 70 out of 100 for functionality and are then evaluated on the 80/20 preference point system.', (select id from public.departments where code = 'BTO'), 'Services', 'open', '2026-12-03', '2027-01-11 10:00+02', '2026-12-04 10:00+02', 'Municipal offices', false, '3 years', null, 'Ms L. Mokotedi, 014 590 3125', 'Ms H. Maisela, 014 590 3633', 'Place a hard copy and a USB copy in the bid box in the foyer of Missionary Mpheni House, corner of Beyers Naudé and Nelson Mandela Drive, Rustenburg, before the closing time.', 'https://www.rustenburg.gov.za/pages/tender_adverts.php', 'published'),
  ('RLM/BTO/112/2026/27', 'mSCOA-compliant integrated financial management system', 'Supply and support of an integrated financial management system that complies with the Municipal Standard Chart of Accounts, for a period of five years.', (select id from public.departments where code = 'BTO'), 'Services', 'closed', '2026-11-03', '2026-12-03 10:00+02', '2026-11-13 09:00+02', null, false, '5 years', null, 'Busisiwe Faku, 014 590 3476', 'O. Serole, 014 590 3566', 'Place a hard copy and a USB copy in the bid box in the foyer of Missionary Mpheni House, corner of Beyers Naudé and Nelson Mandela Drive, Rustenburg, before the closing time.', 'https://www.rustenburg.gov.za/pages/tender_adverts.php', 'published'),
  ('RLM/DTIS/0070/2026/27', 'Drinking water quality monitoring programme', 'Implementation of a drinking water quality monitoring programme for a period of three years.', (select id from public.departments where code = 'DTIS'), 'Services', 'closed', '2026-11-03', '2026-12-04 10:00+02', '2026-11-17 10:00+02', 'Water Department, 1 Van Zyl Street', false, '3 years', null, 'O. Mosoane and C. Hadebe, 014 590 3152', 'O. Serole, 014 590 3566', 'Place a hard copy and a USB copy in the bid box in the foyer of Missionary Mpheni House, corner of Beyers Naudé and Nelson Mandela Drive, Rustenburg, before the closing time.', 'https://www.rustenburg.gov.za/pages/tender_adverts.php', 'published'),
  ('RLM/DCD/0052/2026/27', 'Air quality services', 'Air quality services for the Community Development directorate. See the tender document for the full scope of work.', (select id from public.departments where code = 'DCD'), 'Services', 'closed', '2026-10-27', '2026-11-27 10:00+02', null, null, false, null, null, null, null, 'Place a hard copy and a USB copy in the bid box in the foyer of Missionary Mpheni House, corner of Beyers Naudé and Nelson Mandela Drive, Rustenburg, before the closing time.', 'https://www.rustenburg.gov.za/pages/tender_adverts.php', 'published'),
  ('RLM/DCD/0061/2026/27', 'Cleaning and hygiene services at municipal buildings', 'Provision of cleaning and hygiene services at municipal buildings for 36 months.', (select id from public.departments where code = 'DCD'), 'Services', 'closed', '2026-10-26', '2026-11-26 09:00+02', null, null, false, '36 months', null, 'I. Phakula, 014 590 3565', 'O. Serole, 014 590 3566', 'Place a hard copy and a USB copy in the bid box in the foyer of Missionary Mpheni House, corner of Beyers Naudé and Nelson Mandela Drive, Rustenburg, before the closing time.', 'https://www.rustenburg.gov.za/pages/tender_adverts.php', 'published'),
  ('RLM/DCD/0113/2026/27', 'Supply, delivery and servicing of fire-fighting safety equipment', 'Supply, delivery and servicing of fire-fighting safety equipment for a period of three years.', (select id from public.departments where code = 'DCD'), 'Goods', 'closed', '2026-10-26', '2026-11-26 11:00+02', null, null, false, '3 years', null, 'I. Phakula, 014 590 3565', 'Ms H. Maisela, 014 590 3633', 'Place a hard copy and a USB copy in the bid box in the foyer of Missionary Mpheni House, corner of Beyers Naudé and Nelson Mandela Drive, Rustenburg, before the closing time.', 'https://www.rustenburg.gov.za/pages/tender_adverts.php', 'published'),
  ('RLM/DRT/0025/2026/27', 'Completion of remedial works on R104 superstructures, Zone A', 'Turnkey completion of remedial works on the R104 station superstructures in Zone A over six months.', (select id from public.departments where code = 'DRT'), 'Construction', 'closed', '2026-08-24', '2026-09-23 10:30+02', '2026-09-07 09:00+02', null, true, '6 months', '4GB or higher', 'B. Bonakele, 014 590 3692', 'O. Pelesi, 014 590 3148', 'Place a hard copy and a USB copy in the bid box in the foyer of Missionary Mpheni House, corner of Beyers Naudé and Nelson Mandela Drive, Rustenburg, before the closing time.', 'https://www.rustenburg.gov.za/pages/tender_adverts.php', 'published');
insert into public.attachments (tender_id, title, external_url, size_bytes, mime_type) values
  ((select id from public.tenders where reference = 'RLM/BTO/0008/2026/27'), 'Tender document', 'https://www.rustenburg.gov.za/Documents/Tender%20document%20credit%20services%20and%20revenue%20protection%20002.pdf', 742231, 'application/pdf'),
  ((select id from public.tenders where reference = 'RLM/BTO/112/2026/27'), 'Tender document', 'https://www.rustenburg.gov.za/Documents/Tender%20Document%20mSCOA%20compliant%20Financial%20System.pdf', 777662, 'application/pdf'),
  ((select id from public.tenders where reference = 'RLM/BTO/112/2026/27'), 'Annexure A: system functionality', 'https://www.rustenburg.gov.za/Documents/RLM_System_Functionality_Annexure_A_2026_V5.xlsx', 643790, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'),
  ((select id from public.tenders where reference = 'RLM/DTIS/0070/2026/27'), 'Tender document', 'https://www.rustenburg.gov.za/Documents/Tender%20Docuemnt%20Water%20Quality.pdf', 747490, 'application/pdf'),
  ((select id from public.tenders where reference = 'RLM/DTIS/0070/2026/27'), 'Opening and closing register', 'https://www.rustenburg.gov.za/Documents/Opening-Closing%20Register%20-%20for-RLM-DTIS-0070-2026-27-Water%20Drinking%20Quality.pdf', 1252736, 'application/pdf'),
  ((select id from public.tenders where reference = 'RLM/DCD/0052/2026/27'), 'Tender document', 'https://www.rustenburg.gov.za/Documents/Final%20document%20Air%20Quality.pdf', 699755, 'application/pdf'),
  ((select id from public.tenders where reference = 'RLM/DCD/0052/2026/27'), 'Opening and closing register', 'https://www.rustenburg.gov.za/Documents/Opening%20-%20Closing%20Register%20-%20RLM-DCD-0052-2026-27%20-%20Air%20Quality.pdf', 676171, 'application/pdf'),
  ((select id from public.tenders where reference = 'RLM/DCD/0061/2026/27'), 'Tender document', 'https://www.rustenburg.gov.za/Documents/Tender%20Document%20Cleaning%20Material.pdf', 774917, 'application/pdf'),
  ((select id from public.tenders where reference = 'RLM/DCD/0113/2026/27'), 'Tender document', 'https://www.rustenburg.gov.za/Documents/Tender%20Document%20Fire%20Fighting%20Equipment..pdf', 2091717, 'application/pdf'),
  ((select id from public.tenders where reference = 'RLM/DRT/0025/2026/27'), 'Tender document', 'https://www.rustenburg.gov.za/Documents/Tender%20Document%20-%20Remedial%20works%20on%20R104.pdf', 1851799, 'application/pdf'),
  ((select id from public.tenders where reference = 'RLM/DRT/0025/2026/27'), 'Annexure A: bill of quantities', 'https://www.rustenburg.gov.za/Documents/Annexure%20A-%20Remedial%20Works%20BOQ.Rev1.xlsx', 275296, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');

-- Vacancies: advertisement 33/2026 (closed) and one labelled demonstration
insert into public.vacancies (reference, slug, title, department_id, employment_type, positions, location, description, responsibilities, requirements, qualifications, salary_text, salary_authorised, how_to_apply, enquiries, published_on, closing_at, source_url, status, is_demo) values
  ('33/2026', 'artisan-aide-plumber-33-2026', 'Artisan Aide: Plumber', (select id from public.departments where code = 'DTIS'), 'Permanent', 25, 'Rustenburg', 'Assist plumbers of the Water Services unit with the maintenance and repair of the water and sewer network.', '{}', array['Grade 10', 'One year of plumbing experience']::text[], '{}', 'R148 873.87 to R192 272.28 a year, excluding benefits (Task Grade 5)', true, 'Complete the municipal application form and attach a CV with certified copies of your ID and qualifications.

Place the application in an envelope marked "VACANCY" with the position and reference number, and hand it in at the reception of Missionary Mpheni House, office 159.

If you do not hear from the municipality within 30 days of the closing date, please regard your application as unsuccessful.', 'Corporate Support Services, 014 590 3016 or 014 590 3039', '2026-06-08', '2026-07-03 16:00+02', 'https://www.rustenburg.gov.za/Documents/External%20Advertisement%2008%20June%202026%201.pdf', 'published', false),
  ('33/2026', 'artisan-aide-roads-and-stormwater-33-2026', 'Artisan Aide: Roads and Stormwater', (select id from public.departments where code = 'DRT'), 'Permanent', 30, 'Rustenburg', 'Assist with the maintenance and repair of municipal roads and stormwater systems.', '{}', array['See the official advertisement']::text[], '{}', 'R148 873.87 to R192 272.28 a year, excluding benefits (Task Grade 5)', true, 'Complete the municipal application form and attach a CV with certified copies of your ID and qualifications.

Place the application in an envelope marked "VACANCY" with the position and reference number, and hand it in at the reception of Missionary Mpheni House, office 159.

If you do not hear from the municipality within 30 days of the closing date, please regard your application as unsuccessful.', 'Corporate Support Services, 014 590 3016 or 014 590 3039', '2026-06-08', '2026-07-03 16:00+02', 'https://www.rustenburg.gov.za/Documents/External%20Advertisement%2008%20June%202026%201.pdf', 'published', false),
  ('33/2026', 'groundsman-parks-33-2026', 'Groundsman: Parks', (select id from public.departments where code = 'DCD'), 'Permanent', 12, 'Rustenburg', 'Maintain municipal parks and open spaces, including the use of grass-cutting machinery.', '{}', array['See the official advertisement']::text[], '{}', 'R148 873.87 to R192 272.28 a year, excluding benefits (Task Grade 5)', true, 'Complete the municipal application form and attach a CV with certified copies of your ID and qualifications.

Place the application in an envelope marked "VACANCY" with the position and reference number, and hand it in at the reception of Missionary Mpheni House, office 159.

If you do not hear from the municipality within 30 days of the closing date, please regard your application as unsuccessful.', 'Corporate Support Services, 014 590 3016 or 014 590 3039', '2026-06-08', '2026-07-03 16:00+02', 'https://www.rustenburg.gov.za/Documents/External%20Advertisement%2008%20June%202026%201.pdf', 'published', false),
  ('33/2026', 'cleaner-community-halls-33-2026', 'Cleaner: Community Halls', (select id from public.departments where code = 'DCD'), 'Permanent', 26, 'Rustenburg', 'Keep municipal community halls clean and ready for public use.', '{}', array['See the official advertisement']::text[], '{}', 'R148 873.87 to R192 272.28 a year, excluding benefits (Task Grade 5)', true, 'Complete the municipal application form and attach a CV with certified copies of your ID and qualifications.

Place the application in an envelope marked "VACANCY" with the position and reference number, and hand it in at the reception of Missionary Mpheni House, office 159.

If you do not hear from the municipality within 30 days of the closing date, please regard your application as unsuccessful.', 'Corporate Support Services, 014 590 3016 or 014 590 3039', '2026-06-08', '2026-07-03 16:00+02', 'https://www.rustenburg.gov.za/Documents/External%20Advertisement%2008%20June%202026%201.pdf', 'published', false),
  ('DEMO/001', 'demonstration-vacancy', 'Demonstration vacancy: Records Clerk', (select id from public.departments where code = 'CSS'), 'Permanent', 1, 'Rustenburg', 'This is a demonstration record, not a real position. The municipality has no open vacancies listed at the time of writing. It shows how an open position will appear, including duties, requirements and how to apply.', array['File and retrieve municipal records', 'Capture incoming correspondence', 'Help directorates find documents']::text[], array['Computer literacy', 'Clear written and spoken communication']::text[], array['Grade 12']::text[], null, false, 'You cannot apply for this position because it is a demonstration. When a real vacancy is published, the steps to apply appear here.', null, current_date, now() + interval '45 days', null, 'published', true);
insert into public.attachments (vacancy_id, title, external_url, size_bytes, mime_type) values
  ((select id from public.vacancies where slug = 'artisan-aide-plumber-33-2026'), 'Official advertisement', 'https://www.rustenburg.gov.za/Documents/External%20Advertisement%2008%20June%202026%201.pdf', 323239, 'application/pdf'),
  ((select id from public.vacancies where slug = 'artisan-aide-plumber-33-2026'), 'Application for employment form', 'https://www.rustenburg.gov.za/Documents/New-Application-for-employment-form.pdf', 214340, 'application/pdf'),
  ((select id from public.vacancies where slug = 'artisan-aide-roads-and-stormwater-33-2026'), 'Official advertisement', 'https://www.rustenburg.gov.za/Documents/External%20Advertisement%2008%20June%202026%201.pdf', 323239, 'application/pdf'),
  ((select id from public.vacancies where slug = 'artisan-aide-roads-and-stormwater-33-2026'), 'Application for employment form', 'https://www.rustenburg.gov.za/Documents/New-Application-for-employment-form.pdf', 214340, 'application/pdf'),
  ((select id from public.vacancies where slug = 'groundsman-parks-33-2026'), 'Official advertisement', 'https://www.rustenburg.gov.za/Documents/External%20Advertisement%2008%20June%202026%201.pdf', 323239, 'application/pdf'),
  ((select id from public.vacancies where slug = 'groundsman-parks-33-2026'), 'Application for employment form', 'https://www.rustenburg.gov.za/Documents/New-Application-for-employment-form.pdf', 214340, 'application/pdf'),
  ((select id from public.vacancies where slug = 'cleaner-community-halls-33-2026'), 'Official advertisement', 'https://www.rustenburg.gov.za/Documents/External%20Advertisement%2008%20June%202026%201.pdf', 323239, 'application/pdf'),
  ((select id from public.vacancies where slug = 'cleaner-community-halls-33-2026'), 'Application for employment form', 'https://www.rustenburg.gov.za/Documents/New-Application-for-employment-form.pdf', 214340, 'application/pdf'),
  ((select id from public.vacancies where slug = 'demonstration-vacancy'), 'Application for employment form', 'https://www.rustenburg.gov.za/Documents/New-Application-for-employment-form.pdf', 214340, 'application/pdf');

-- Document library
insert into public.documents (slug, category, title, financial_year, published_on, description, status) values
  ('integrated-development-plan-review-2026-27', 'idp', 'Integrated Development Plan review 2026/27', '2026/27', '2026-06-09', 'The approved plan that sets municipal priorities, projects and spending for the year.', 'published'),
  ('idp-budget-and-pms-process-plan-2027-to-2032', 'idp', 'IDP, budget and PMS process plan 2027 to 2032', null, '2026-10-05', 'Timetable for preparing the next five-year plan.', 'published'),
  ('integrated-development-plan-review-2025-26', 'idp', 'Integrated Development Plan review 2025/26', '2025/26', '2025-05-29', 'Approved by council on 29 May 2025.', 'published'),
  ('annual-report-2024-25', 'annual_report', 'Annual report 2024/25', '2024/25', null, 'Service delivery and financial performance for the year.', 'published'),
  ('annual-report-2023-24', 'annual_report', 'Annual report 2023/24', '2023/24', null, 'Service delivery and financial performance for the year.', 'published'),
  ('oversight-report-on-the-2023-24-annual-report', 'annual_report', 'Oversight report on the 2023/24 annual report', '2023/24', null, 'Council''s oversight findings on the annual report.', 'published'),
  ('annual-report-2022-23', 'annual_report', 'Annual report 2022/23', '2022/23', null, 'Service delivery and financial performance for the year.', 'published'),
  ('budget-speech-2026-27', 'budget', 'Budget speech 2026/27', '2026/27', null, 'Priorities, revenue and capital projects for the financial year.', 'published'),
  ('final-medium-term-budget-2026-27', 'budget', 'Final medium-term budget 2026/27', '2026/27', null, 'The Medium Term Revenue and Expenditure Framework tabled in council.', 'published'),
  ('budget-speech-2025-26', 'budget', 'Budget speech 2025/26', '2025/26', null, 'Priorities, revenue and capital projects for the financial year.', 'published'),
  ('adjustment-budget-2025-26', 'adjustment_budget', 'Adjustment budget 2025/26', '2025/26', null, 'Mid-year changes to the approved budget.', 'published'),
  ('adjustment-budget-2024-25', 'adjustment_budget', 'Adjustment budget 2024/25', '2024/25', null, 'Mid-year changes to the approved budget.', 'published'),
  ('top-layer-sdbip-2026-27', 'sdbip', 'Top layer SDBIP 2026/27', '2026/27', '2026-07-06', 'Service Delivery and Budget Implementation Plan with quarterly targets.', 'published'),
  ('amended-top-layer-sdbip-2025-26', 'sdbip', 'Amended top layer SDBIP 2025/26', '2025/26', '2026-08-25', 'Amended targets for the financial year.', 'published'),
  ('supply-chain-management-policy', 'policy', 'Supply Chain Management Policy', null, '2024-06-26', 'Rules for buying goods and services.', 'published'),
  ('indigent-policy', 'policy', 'Indigent Policy', null, '2024-06-26', 'Who qualifies for free basic services and how to apply.', 'published'),
  ('gift-policy', 'policy', 'Gift Policy', null, '2024-06-26', 'Rules on gifts to officials and councillors.', 'published'),
  ('liquidity-policy', 'policy', 'Liquidity Policy', null, '2024-06-26', 'How the municipality manages its cash position.', 'published'),
  ('cellphone-and-data-policy-2025', 'policy', 'Cellphone and Data Policy 2025', null, '2025-12-10', 'Allowances and use of municipal cellphones and data.', 'published'),
  ('water-supply-and-waste-water-by-law', 'by_law', 'Water Supply and Waste Water By-law', null, '2024-06-26', 'Rules for water connections, use and wastewater.', 'published'),
  ('community-facilities-by-law', 'by_law', 'Community Facilities By-law', null, '2024-06-26', 'Rules for halls, sports grounds and other facilities.', 'published'),
  ('street-trees-management-by-law', 'by_law', 'Street Trees Management By-law', null, '2024-06-26', 'Planting, care and removal of street trees.', 'published'),
  ('rules-of-order-by-law', 'by_law', 'Rules of Order By-law', null, '2024-06-26', 'How council meetings are conducted.', 'published'),
  ('draft-fireworks-by-law', 'by_law', 'Draft Fireworks By-law', null, '2024-06-26', 'Draft rules on the sale and use of fireworks.', 'published'),
  ('draft-electricity-by-law', 'by_law', 'Draft Electricity By-law', null, '2024-06-26', 'Draft rules for electricity supply and connections.', 'published'),
  ('inaugural-council-minutes-24-november-2026', 'council_document', 'Inaugural council minutes, 24 November 2026', null, '2026-12-03', 'Minutes of the first meeting of the new council.', 'published'),
  ('special-council-minutes-27-november-2026', 'council_document', 'Special council minutes, 27 November 2026', null, '2026-12-03', 'Minutes of the special council meeting.', 'published'),
  ('paia-manual', 'public_notice', 'PAIA manual', null, '2026-05-15', 'How to request records held by the municipality.', 'published'),
  ('notice-41-of-2026-idp-process-plan', 'public_notice', 'Notice 41 of 2026: IDP process plan', null, '2026-10-05', 'Notice of the process plan for the 2027 to 2032 IDP.', 'published'),
  ('municipal-manager-performance-agreement-2026-27', 'performance_report', 'Municipal Manager performance agreement 2026/27', '2026/27', '2026-09-22', 'Agreed performance targets for the Municipal Manager.', 'published'),
  ('technical-and-infrastructure-services-performance-plan-2026-27', 'performance_report', 'Technical and Infrastructure Services performance plan 2026/27', '2026/27', null, 'Performance targets for the directorate.', 'published'),
  ('section-52-d-and-71-financial-statement-december-2025', 'performance_report', 'Section 52(d) and 71 financial statement, December 2025', '2025/26', null, 'Quarterly and monthly budget statement.', 'published'),
  ('bids-awarded-july-to-september-2024', 'procurement', 'Bids awarded, July to September 2024', '2024/25', null, 'Register of awarded bids for the quarter.', 'published'),
  ('spatial-development-framework-2025', 'strategic_plan', 'Spatial Development Framework 2025', null, '2026-03-27', 'Where and how the municipality is expected to grow.', 'published'),
  ('local-economic-development-plan', 'strategic_plan', 'Local Economic Development Plan', null, '2026-03-27', 'Plan for jobs, enterprise and investment.', 'published'),
  ('housing-sector-plan-2025', 'strategic_plan', 'Housing Sector Plan 2025', null, '2026-03-27', 'Housing demand, land and delivery plans.', 'published'),
  ('long-term-financial-plan', 'strategic_plan', 'Long Term Financial Plan', null, '2026-03-27', 'Outlook for municipal finances.', 'published'),
  ('electricity-master-plan', 'strategic_plan', 'Electricity Master Plan', null, '2026-03-27', 'Network capacity and planned upgrades.', 'published'),
  ('water-services-development-plan-2025', 'strategic_plan', 'Water Services Development Plan 2025', null, '2026-03-27', 'Water and sanitation planning.', 'published'),
  ('integrated-transport-plan-2017-to-2022', 'strategic_plan', 'Integrated Transport Plan 2017 to 2022', null, '2026-03-27', 'Transport network and public transport planning.', 'published'),
  ('disaster-management-plan-2017', 'strategic_plan', 'Disaster Management Plan 2017', null, '2026-03-27', 'Preparation for and response to disasters.', 'published');
insert into public.document_versions (document_id, version, external_url, size_bytes, mime_type) values
  ((select id from public.documents where slug = 'integrated-development-plan-review-2026-27'), 1, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 7170878, 'application/pdf'),
  ((select id from public.documents where slug = 'idp-budget-and-pms-process-plan-2027-to-2032'), 1, 'https://www.rustenburg.gov.za/Documents/IDP%20Budget%20and%20PMS%20Process%20Plan%20for%202027%20-%202032.pdf', 643235, 'application/pdf'),
  ((select id from public.documents where slug = 'integrated-development-plan-review-2025-26'), 1, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%2020252026%20APPROVED%20PER%20ITEM%2098%20OF%2029%20MAY%202025.pdf', 6689436, 'application/pdf'),
  ((select id from public.documents where slug = 'annual-report-2024-25'), 1, 'https://www.rustenburg.gov.za/Documents/RLM%20ANNUAL%20REPORT%20-%202024-25.docx%20.pdf', 24431932, 'application/pdf'),
  ((select id from public.documents where slug = 'annual-report-2023-24'), 1, 'https://www.rustenburg.gov.za/Documents/RLM%202023-24%20ANNUAL%20REPORT.pdf', 32210124, 'application/pdf'),
  ((select id from public.documents where slug = 'oversight-report-on-the-2023-24-annual-report'), 1, 'https://www.rustenburg.gov.za/Documents/RLM_OVERSIGHT_REPORT_-_2023-24_ANNUAL_REPORT.pdf', 1272890, 'application/pdf'),
  ((select id from public.documents where slug = 'annual-report-2022-23'), 1, 'https://www.rustenburg.gov.za/Documents/RLM-Annual-Report-2022-2023-Final.pdf', 14947340, 'application/pdf'),
  ((select id from public.documents where slug = 'budget-speech-2026-27'), 1, 'https://www.rustenburg.gov.za/Documents/BUDGET%202026%20FINAL.pdf', 547965, 'application/pdf'),
  ((select id from public.documents where slug = 'final-medium-term-budget-2026-27'), 1, 'https://www.rustenburg.gov.za/Documents/Item%20285%20Final%20MTREF%2026%2027%20Agenda.pdf', 38395546, 'application/pdf'),
  ((select id from public.documents where slug = 'budget-speech-2025-26'), 1, 'https://www.rustenburg.gov.za/Documents/2025%20BUDGET%20SPEECH.pdf', 381777, 'application/pdf'),
  ((select id from public.documents where slug = 'adjustment-budget-2025-26'), 1, 'https://www.rustenburg.gov.za/Documents/Item%20111%20Adjustment%20Budget%2025%2026%20Agenda.pdf', 28742781, 'application/pdf'),
  ((select id from public.documents where slug = 'adjustment-budget-2024-25'), 1, 'https://www.rustenburg.gov.za/Documents/Item%2012%20Adjustment%20Budget%2024%2025%20Agenda.pdf', 6329923, 'application/pdf'),
  ((select id from public.documents where slug = 'top-layer-sdbip-2026-27'), 1, 'https://www.rustenburg.gov.za/Documents/RLM%20Top%20Layer%20SDBIP%202026-2027.pdf', 2248787, 'application/pdf'),
  ((select id from public.documents where slug = 'amended-top-layer-sdbip-2025-26'), 1, 'https://www.rustenburg.gov.za/Documents/Amended%20RLM%202025%20-%202026%20Top%20Layer%20SDBIP%20-%20Final11.pdf', 1299257, 'application/pdf'),
  ((select id from public.documents where slug = 'supply-chain-management-policy'), 1, 'https://www.rustenburg.gov.za/Documents/RLM-Supply-Chain-Management-Policy.pdf', 1535433, 'application/pdf'),
  ((select id from public.documents where slug = 'indigent-policy'), 1, 'https://www.rustenburg.gov.za/Documents/RLM-Indigent-Policy.pdf', 716891, 'application/pdf'),
  ((select id from public.documents where slug = 'gift-policy'), 1, 'https://www.rustenburg.gov.za/Documents/RLM-Gift-Policy.pdf', 751062, 'application/pdf'),
  ((select id from public.documents where slug = 'liquidity-policy'), 1, 'https://www.rustenburg.gov.za/Documents/RLM-Liquidity-Policy.pdf', 710393, 'application/pdf'),
  ((select id from public.documents where slug = 'cellphone-and-data-policy-2025'), 1, 'https://www.rustenburg.gov.za/Documents/RLM%20Cellphone%20and%20Data%20Policy%202025.pdf', 544214, 'application/pdf'),
  ((select id from public.documents where slug = 'water-supply-and-waste-water-by-law'), 1, 'https://www.rustenburg.gov.za/Documents/Water-Supply-and-Waste-Water-By-law.pdf', 4416076, 'application/pdf'),
  ((select id from public.documents where slug = 'community-facilities-by-law'), 1, 'https://www.rustenburg.gov.za/Documents/Community-facilities-By-Law.pdf', 359057, 'application/pdf'),
  ((select id from public.documents where slug = 'street-trees-management-by-law'), 1, 'https://www.rustenburg.gov.za/Documents/Street-Trees-Management-By-Law.pdf', 163254, 'application/pdf'),
  ((select id from public.documents where slug = 'rules-of-order-by-law'), 1, 'https://www.rustenburg.gov.za/Documents/Rules-of-Order-By-Law.pdf', 684394, 'application/pdf'),
  ((select id from public.documents where slug = 'draft-fireworks-by-law'), 1, 'https://www.rustenburg.gov.za/Documents/DRAFT-FIREWORKS-BY-LAWS.pdf', 880627, 'application/pdf'),
  ((select id from public.documents where slug = 'draft-electricity-by-law'), 1, 'https://www.rustenburg.gov.za/Documents/ELECTRICITY-BY-LAWS-DRAFT-2017.pdf', 760426, 'application/pdf'),
  ((select id from public.documents where slug = 'inaugural-council-minutes-24-november-2026'), 1, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf', 5579266, 'application/pdf'),
  ((select id from public.documents where slug = 'special-council-minutes-27-november-2026'), 1, 'https://www.rustenburg.gov.za/Documents/Special%20Council%20Minutes%2027%20Novemeber%202026.pdf', 2744309, 'application/pdf'),
  ((select id from public.documents where slug = 'paia-manual'), 1, 'https://www.rustenburg.gov.za/Documents/Promotion%20of%20Access%20to%20Information%20Act%20Manual.pdf', 3697268, 'application/pdf'),
  ((select id from public.documents where slug = 'notice-41-of-2026-idp-process-plan'), 1, 'https://www.rustenburg.gov.za/Documents/Notice%20no%2041-2026%20-%20Process%20Plan%20for%20development%20of%20a%20five-year%20IDP%202027-2032.pdf', 76727, 'application/pdf'),
  ((select id from public.documents where slug = 'municipal-manager-performance-agreement-2026-27'), 1, 'https://www.rustenburg.gov.za/Documents/Municipal%20Manager%20Performance%20Agreement%202026-2027.pdf', 740519, 'application/pdf'),
  ((select id from public.documents where slug = 'technical-and-infrastructure-services-performance-plan-2026-27'), 1, 'https://www.rustenburg.gov.za/Documents/DTIS%20-%20Performance%20Plan%202026-2027.pdf', 1832956, 'application/pdf'),
  ((select id from public.documents where slug = 'section-52-d-and-71-financial-statement-december-2025'), 1, 'https://www.rustenburg.gov.za/Documents/Item%20102%20-%20Quarterly%20and%20Monthly%20Statement%20in%20terms%20of%20Section%2052d%20and%2071%20-%20December%202025.pdf', 25602870, 'application/pdf'),
  ((select id from public.documents where slug = 'bids-awarded-july-to-september-2024'), 1, 'https://www.rustenburg.gov.za/Documents/BIDS%20AWARDED%20JULY-SEPTEMBER%202024.pdf', 1166833, 'application/pdf'),
  ((select id from public.documents where slug = 'spatial-development-framework-2025'), 1, 'https://www.rustenburg.gov.za/Documents/Rustenburg%20Spatial%20Development%20Framework%20-%20Final%20%202025.pdf', 22694092, 'application/pdf'),
  ((select id from public.documents where slug = 'local-economic-development-plan'), 1, 'https://www.rustenburg.gov.za/Documents/Local%20Economic%20Development%20Plan%20-%20Final.pdf', 5215238, 'application/pdf'),
  ((select id from public.documents where slug = 'housing-sector-plan-2025'), 1, 'https://www.rustenburg.gov.za/Documents/Housing%20Sector%20Plan%20-%20July%202025.pdf', 35342822, 'application/pdf'),
  ((select id from public.documents where slug = 'long-term-financial-plan'), 1, 'https://www.rustenburg.gov.za/Documents/Long%20Term%20Financial%20Plan.pdf', 1557421, 'application/pdf'),
  ((select id from public.documents where slug = 'electricity-master-plan'), 1, 'https://www.rustenburg.gov.za/Documents/Electricity%20Master%20Plan.pdf', 5719346, 'application/pdf'),
  ((select id from public.documents where slug = 'water-services-development-plan-2025'), 1, 'https://www.rustenburg.gov.za/Documents/Water%20Services%20Development%20Plan-2025%20Rev%20(002).pdf', 3775533, 'application/pdf'),
  ((select id from public.documents where slug = 'integrated-transport-plan-2017-to-2022'), 1, 'https://www.rustenburg.gov.za/Documents/Integrated%20Transport%20Plan%202017-2022.pdf', 11993250, 'application/pdf'),
  ((select id from public.documents where slug = 'disaster-management-plan-2017'), 1, 'https://www.rustenburg.gov.za/Documents/Disaster%20Management%20Plan%202017%20(1).pdf', 88313422, 'application/pdf');

-- Editable website settings
insert into public.site_settings (key, value, label, setting_group, sort_order) values
  ('hero_title', 'Welcome to Rustenburg', 'Homepage heading', 'Homepage', 0),
  ('hero_intro', 'Municipal services, council decisions and public opportunities for the people of Rustenburg, in one place.', 'Homepage introduction', 'Homepage', 1),
  ('announcement', '', 'Announcement across the top of the homepage. Leave empty to hide it.', 'Homepage', 2),
  ('switchboard', '014 590 3111', 'Switchboard', 'Contact', 3),
  ('customer_care', '014 590 3111', 'Customer care (option 2)', 'Contact', 4),
  ('emergency_fire', '014 590 3232', 'Fire, emergency and disaster', 'Contact', 5),
  ('emergency_law', '014 590 3304', 'Law enforcement', 'Contact', 6),
  ('emergency_traffic', '014 590 3221', 'Traffic', 'Contact', 7),
  ('emergency_water', '014 590 3324', 'Water faults', 'Contact', 8),
  ('fraud_hotline', '0800 701 701', 'National anti-corruption hotline', 'Contact', 9),
  ('address', 'Missionary Mpheni House, corner of Beyers Naudé and Nelson Mandela Drive, Rustenburg, 0300', 'Street address', 'Contact', 10),
  ('postal_address', 'PO Box 16, Rustenburg, 0300', 'Postal address', 'Contact', 11),
  ('facebook_url', 'https://www.facebook.com/profile.php?id=100088086721287', 'Facebook page', 'Social media', 12),
  ('x_url', 'https://x.com/RustenburgLM', 'X profile', 'Social media', 13),
  ('linkedin_url', 'https://www.linkedin.com/company/rustenburg-local-municipality/about/', 'LinkedIn page', 'Social media', 14);

-- Start the audit trail clean: loading content is not staff activity.
truncate public.audit_logs restart identity;
