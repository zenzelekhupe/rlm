set search_path = public, extensions;
-- Content brought over from www.rustenburg.gov.za and the municipality's published documents on
-- 23 December 2026. It adds to seed.sql. Rows marked needs_confirmation differ between official
-- sources, or could not be confirmed, and must be checked by the municipality (docs/to-confirm.md).
-- Safe to run again: it does not overwrite records that staff have added.

-- Wards. Areas follow the 2026/27 Integrated Development Plan, table 7 (2021 demarcation).
update wards w set areas = v.areas from (values
  (1, 'Phatsima, Boshoek, Boekenhoutfontein, Rasimone, Mafenya, Rafredi'),
  (2, 'Chaneng and Robega'),
  (3, 'Bafokeng North Mine, Impala, Luka Mogono, Rathibedi, Tau, Ralesobesobe, Ratshwene, Impala Number 6 Hostel'),
  (4, 'Luka; Phokeng: Windsor, old police station, Punodung section'),
  (5, 'Phokeng: Lemenong to Kgale, Lenatong, Punodung, Segema'),
  (6, 'Phokeng: Tshwara to Kotokoto, Saron, Dithabaneng, Masosobane, Masosobane 2, Salema, Mosetlha and Radiala, Ntsweng and Pitso, Greenside and Riverside, Makgokgwane, Ratshufi'),
  (7, 'Bubuanja, Lefaragatlhe, Matlhasi Marwane, Letlhaneng, Raphafana, Bethel, Mahosana and Ngeneng sections; Tlhabane: Lekwakwa Primary School, Mashao Street'),
  (8, 'Tlhabane West 15th to 24th Avenue, Geelhout View 24th to 37th Avenue, part of Mountain Ridge, Geelhoutpark 6 and 9, Mmilo Drive, Geelhoutpark phases 1 and 2'),
  (9, 'Tlhabane: Mokgethi Street, Bester, Monareng, Lebone, Glycerine to Spar, G.G 11, 14, 16, 17 and 18, Rauwane, Phomolong'),
  (10, 'Tlhabane: from Monareng Street, Foxlake, Lebone, RTB North to Plight, Sundown, Oukasie'),
  (11, 'Tlhabane: Mokgethi, Mogotsi; Zinniaville: Gousblou; Industrial side'),
  (12, 'Meriting extension 1, phases 1, 2 and 3; Boitekong extensions 13, 14 and 23; Lusikisiki'),
  (13, 'Tlhabane: Oukasie, Sidzumo, Motsatsi, Lebone up to Dikgabong, Foxlake; Rustenburg North: Benoni, Homer, Byron, Napoleon, Scott, Burns, Rietz, Snel, Oxford, Johnson, Foord, Schuiding and Berry; Noord Park and part of the taxi rank'),
  (14, 'Geelhoutpark extension 4, Protea Park, Bo-dorp, Cashan 1 and 2, Safari Gardens 2, 3, 5 and 8, Rustenburg North from Benoni to Impala'),
  (15, 'Protea Park, Safari Tuine'),
  (16, 'Mooka Farm, Geelhoutpark extension 5, Protea Park, Rietvlei'),
  (17, 'Cashan 3, 4 and 28, Azaleapark, parts of Safari Tuine 4, 5, 7, 13 and 15, Schoongezicht'),
  (18, 'Rustenburg East, Rustenburg North and the central business district'),
  (19, 'Paardekraal extension 1, Sunrise Park extension 9, Sunrise View phases 1 and 2'),
  (20, 'Boitekong extensions 2 and 4'),
  (21, 'Boitekong'),
  (22, 'Kanana Hostel, Sunrise 10 and 11, Leshibidung, Mpho Khunou, Popo Molefe, Skierlik, Mzanzi, Siza, Plot 45, Powerline and Majozi View'),
  (23, 'Kanana, Mafika, Chachalaza'),
  (24, 'Freedom Park'),
  (25, 'Monnakato, Kopman, Rooikraal, part of Chaneng'),
  (26, 'Tantanana, Mamerotse, Tlaseng, Tsitsing, Mogajane, Impala Hostel'),
  (27, 'Lethabong'),
  (28, 'Lethabong'),
  (29, 'Mabitse, Maumong, Makolokwe, Barseba, Rankelenyane and Lekgalong View'),
  (30, 'Modikwe, Bethanie'),
  (31, 'Marikana, Marikana CBD, Skierlik, Storm Huis, Brampie, Big House, Group Five, Burnley, RDP, Mahumapelo 1 and 2, Mabomvaneng and Marasmas'),
  (32, 'Wagkraal, Suurplaat, Mmaditlhokwa, Marikana West, Retief, Mabomvaneng, Lapologang, New Stands, part of Marasmas, Phase 1 RDP and rental flats'),
  (33, 'Nkaneng, Bleskop Hostel, Ngawana Hostel'),
  (34, 'Mfidikwe, Zakhele, Hostel, Bokamoso'),
  (35, 'Matebeleng, Ikemeleng, Phuane, Lenvus Bayer, Lekotjaneng, Bolane, Waterval, Dinie Estate'),
  (36, 'Cyferbult, Breedtsvlei, Vlakdrift, Sandfontein, Manharand, Donkerhoek, Mathopestad, Boons, Molote, Moderfontein, Sparkling Waters, Olifantsnek, Boschfontein, Naauwpoort'),
  (37, 'Jabula, Sondela and Million Dollar'),
  (38, 'Freedom Park, New Freedom Park, Meriting extensions 4 and 5'),
  (39, 'Ramotshanana, Tsumani section phase 2, D4 section E2 and E5'),
  (40, 'Boitekong extensions 1, 2 and 8, Paardekraal, Flats extension 23, Plot 14 portion 50, Yizoyizo, Abu Dhabi, part of Million Dollar and New Stands'),
  (41, 'Seraleng RDP'),
  (42, 'Waterfall East, central business district, extension 5'),
  (43, 'Seraleng, Jabula, Zinniaville, Karlienpark, part of Rustenburg North (Burns, Johnson, Snel, Middle, Haarhoff and Witt streets)'),
  (44, 'Lekgalong, Ikageng, Mosenthal, Serutube, Lesung, Marakana'),
  (45, 'Photsaneng, Thekwana, Karee Mine')
) as v (number, areas) where w.number = v.number;

-- Council sworn in on 24 November 2026. The earlier list on the official website was the previous council.
-- Names: inaugural council minutes. Wards and parties: results of the elections of 4 November 2026.
delete from councillors where source_url = 'https://www.rustenburg.gov.za/speaker.php';
insert into councillors (full_name, seat, ward_number, party, needs_confirmation, confirmation_note, source_url)
select * from (values
  ('Cllr Ofentse Goodwill Mzelem'::text, 'ward'::text, 1::integer, 'ANC'::text, true, 'The ward and the party come from election results that list this seat without a full match to the council minutes.'::text, 'https://esp.info/elections/local/2026/north-west/rustenburg'::text),
  ('Cllr Clearance Keorapetse Mekgoe', 'ward', 2, 'ANC', true, 'The ward and the party come from election results that list this seat without a full match to the council minutes.', 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Marea Tumelo', 'ward', 3, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Goodwill Thuso Tlhapane', 'ward', 4, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Tshepiso David Senne', 'ward', 5, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Terry Arloos Bogopane', 'ward', 6, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Itumeleng David Magano', 'ward', 7, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Keabetswe Paul Bogatsu', 'ward', 8, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Lesiba Patrick Morake', 'ward', 9, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Matthews Johannes Wolmarans', 'ward', 10, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Katlego Mokalane', 'ward', 11, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Suzan Reneilwe Modikoe', 'ward', 12, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Sophy Loiloi Sentsho', 'ward', 13, 'ANC', true, 'The ward and the party come from election results that list this seat without a full match to the council minutes.', 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Anthony Talbot Bridger', 'ward', 14, 'DA', true, 'The ward and the party come from election results that list this seat without a full match to the council minutes.', 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Andre van Dyk', 'ward', 15, 'DA', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Frederik Hendrik Coetzee', 'ward', 16, 'DA', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Tanya Rothman', 'ward', 17, 'DA', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Jacobus Johannes Nortje', 'ward', 18, 'DA', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Abner Mawisile Joka', 'ward', 19, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Abissai Seleka', 'ward', 20, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Thabang David Rampou', 'ward', 21, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr William Boikie Melanzi', 'ward', 22, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Letlhogonolo Phillip Sambo', 'ward', 23, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Molebogeng Ernestina Molefe', 'ward', 24, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Kagiso Johannes Seleke', 'ward', 25, 'SLK26', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Tshepo Masego Christinah Tlhapane', 'ward', 26, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Fanie Laka', 'ward', 27, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Kedumetse Israel Monaise', 'ward', 28, 'EFF', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Kevin Karabo Phutu', 'ward', 29, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Keolebogile Harrinton Malao', 'ward', 30, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Raserole Shilboy Mashamaite', 'ward', 31, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Mabutana Nkosinathi Delman', 'ward', 32, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Justice Molefe', 'ward', 33, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Bonga Dlawu', 'ward', 34, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Ntshimane Jeffrey Putu', 'ward', 35, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Jean Willem Dearlove Keyser', 'ward', 36, 'DA', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Aphiwe Silimela', 'ward', 37, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Mandla Hamilton Mazibuko', 'ward', 38, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Phuthaditshaba Mighty Mogale', 'ward', 39, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Joseph Qobeka', 'ward', 40, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Zenzele Xhinela', 'ward', 41, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr John Charles Boardman', 'ward', 42, 'DA', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Johannes Molefi', 'ward', 43, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Titus Kamogelo Mokate', 'ward', 44, 'ANC', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr Thabiso George Molefe', 'ward', 45, 'MKP', false, null, 'https://esp.info/elections/local/2026/north-west/rustenburg'),
  ('Cllr G.D. Balepile', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr L. Budani', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr J.M. De Beer', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr M.I. Gaonakala', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr A.S. Grove', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr I.A. Holtzhausen', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr J.D. Jansen van Rensburg', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr O.J. Kombe', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr P.O.L. Lebethe', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr Eucalia Bongeka Magadla', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr P.A. Malan', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr G.O. Mangena', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr E.S. Manyaku', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr B.B. Marekoa', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr K.D. Mashiakgomo', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr M.P. Mekgwe', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr M.A. Moatshe', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr C.T. Mokapi', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr N.E. Mokhaba', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr C.M.E. Mokone', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr R.P. Molatlhegi', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr T. Molwantwa', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr O.J. Mothibedi', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr T. Motingwe', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr D.A.S. Mpete', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr B.J. Mpolokeng', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr V.N. Myoli', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr B.V. Nageng', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr P.L. Namane', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr D.W. Nel', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr X. Ngobe', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr N. Nhacuangue', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr P.K. Nikani', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr B.I. Ntsimane', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr M.D. Phalole', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr A.P. Pitsoe', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr W. Pretorius', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr P.M. Rampa', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr M.S. Sepadile', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr L.B. Snyders', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr P.M. Tabane', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr P.S. Tshapo', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr D. Veldsman', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr B. Xhego', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf'),
  ('Cllr K.M. Zimba', 'proportional', null, null, false, null, 'https://www.rustenburg.gov.za/Documents/Inaugural%20Council%20Minutes%2024%20November%202026.pdf')
) as v where not exists (select 1 from councillors);

-- Leadership: official portraits, short biographies and corrected spellings.
update leaders set image_path = '/images/people/rampou.jpg', biography = 'Elected unopposed as Executive Mayor at the inaugural council meeting on 24 November 2026, held at the Rustenburg Civic Centre. Cllr Rampou also represents ward 21 in Boitekong.' where full_name = 'Cllr Thabang David Rampou';
update leaders set image_path = '/images/people/modikoe.jpg', biography = 'Elected Speaker on 24 November 2026 with 70 votes. The Speaker presides over council meetings and leads the public participation and ward committee programme. Cllr Modikoe also represents ward 12, which includes Meriting.' where full_name = 'Cllr Reneilwe Modikoe';
update leaders set image_path = '/images/people/xhinela.jpg', biography = 'Elected unopposed as Single Whip on 24 November 2026. The Whip coordinates the work of the political parties represented in council. Cllr Xhinela also represents ward 41 in Seraleng.' where full_name = 'Cllr Zenzele Xhinela';
update leaders set full_name = 'Cllr Tshepo Masego Tlhapane', image_path = '/images/people/tlhapane.jpg', biography = 'Ward councillor for ward 26.', needs_confirmation = false, confirmation_note = null where full_name = 'Cllr Tshepo Masego Tlhapane';
update leaders set full_name = 'Cllr Eucalia Bongeka Magadla', image_path = '/images/people/magadla.jpg', biography = 'Proportional representation councillor.', needs_confirmation = false, confirmation_note = null where full_name = 'Cllr Eucalia Bongeka Magadla';
update leaders set full_name = 'Cllr Mokete Moatshe', image_path = '/images/people/moatshe.jpg', biography = 'Proportional representation councillor.', needs_confirmation = false, confirmation_note = null where full_name = 'Cllr Mokete Moatshe';
update leaders set full_name = 'Cllr Ntshimane Jeffrey Putu', image_path = '/images/people/putu.jpg', biography = 'Ward councillor for ward 35.', needs_confirmation = true, confirmation_note = 'The surname is spelled differently on the official home page and in the council minutes and election results. The spelling in the minutes is used here.' where full_name = 'Cllr Ntshimane Jeffrey Phutu';
update leaders set full_name = 'Cllr Kedumetse Israel Monaise', image_path = '/images/people/monaise.jpg', biography = 'Ward councillor for ward 28 in Lethabong.', needs_confirmation = true, confirmation_note = 'The surname is spelled differently on the official home page and in the council minutes and election results. The spelling in the minutes is used here.' where full_name = 'Cllr Kedumetse Israel Monaisa';
update leaders set full_name = 'Cllr Abissai Seleka', image_path = '/images/people/seleka.jpg', biography = 'Ward councillor for ward 20 in Boitekong.', needs_confirmation = true, confirmation_note = 'The surname is spelled differently on the official home page and in the council minutes and election results. The spelling in the minutes is used here.' where full_name = 'Cllr Abissai Seleke';
update leaders set full_name = 'Cllr Sophy Sentsho', image_path = '/images/people/sentsho.jpg', biography = 'Ward councillor for ward 13.', needs_confirmation = false, confirmation_note = null where full_name = 'Cllr Sophy Sentsho';
update leaders set full_name = 'Cllr Molebogeng Ernestina Molefe', image_path = '/images/people/molefe.jpg', biography = 'Ward councillor for ward 24 in Freedom Park.', needs_confirmation = true, confirmation_note = 'The first names are spelled Ernistina on the official home page and Ernestina in the election results.' where full_name = 'Cllr Molebogeng Ernistina Molefe';
update leaders set full_name = 'Cllr Mirranda Zumba', image_path = '/images/people/zimba.jpg', biography = null, needs_confirmation = true, confirmation_note = 'The official home page prints Mirranda Zumba. The council minutes list Cllr K.M. Zimba and no councillor named Zumba.' where full_name = 'Cllr Mirranda Zumba';
update leaders set full_name = 'Cllr Keolebogile Harrinton Malao', image_path = '/images/people/malao.jpg', biography = 'Ward councillor for ward 30, Modikwe and Bethanie.', needs_confirmation = true, confirmation_note = 'The first name is spelled Kelebogile on the official home page and Keolebogile in the election results.' where full_name = 'Cllr Kelebogile Harrinton Malao';
update leaders set image_path = '/images/people/khuduge.jpg', biography = 'Head of the administration and accounting officer of the municipality. The Municipal Manager is responsible for the budget, the staff and carrying out the decisions of council.', department_id = (select id from departments where code = 'OMM') where full_name = 'Adv Ashmar Khuduge';
update leaders set image_path = '/images/people/maape.jpg', biography = 'Holds a BA and a BA Honours in Public Administration from the University of Pretoria, and has completed management programmes at UNISA.', department_id = (select id from departments where code = 'CSS') where full_name = 'Mpolai Precious Maape';
update leaders set image_path = '/images/people/ditsele.jpg', biography = 'A chartered accountant, CA(SA), with a BCom in Accounting from North-West University and a BCom Honours from UNISA.', department_id = (select id from departments where code = 'BTO') where full_name = 'Godfrey Gaadise Ditsele';
update leaders set image_path = '/images/people/ncube.jpg', biography = 'Holds a National Diploma in Civil Engineering and a BTech in Water Engineering.', department_id = (select id from departments where code = 'DTIS') where full_name = 'Tshepiso William Ncube';
update leaders set image_path = '/images/people/mahlangu.jpg', biography = 'Holds a National Diploma in Civil Engineering and a BTech in Urban Engineering, and is a candidate engineering technologist.', department_id = (select id from departments where code = 'DRT') where full_name = 'Godfrey Mahlangu';
update leaders set image_path = '/images/people/jele.jpg', biography = 'Holds a diploma in human resources, a Bachelor of Social Science in Social Work, a BA Honours in Psychology and a master''s degree in Public Administration, and is studying towards an LLB.', department_id = (select id from departments where code = 'DCD') where full_name = 'Linda George Jele';
update leaders set image_path = '/images/people/nchefu.jpg', biography = 'Holds a traffic diploma and a BTech from Tshwane University of Technology, and is studying towards a master''s degree at the University of Pretoria.', department_id = (select id from departments where code = 'DPS') where full_name = 'Phepheng William Nchefu';
update leaders set image_path = '/images/people/sehloho.jpg', biography = 'Holds a BCom in Economics with Statistics from the University of Pretoria, and an MBA and postgraduate diploma from MANCOSA.', department_id = (select id from departments where code = 'LED') where full_name = 'Tebogo Isaac Sehloho';
insert into leaders (full_name, position, leadership_group, image_path, phone, sort_order, needs_confirmation, confirmation_note, source_url, department_id)
select 'Desmond Maake', 'Director: Planning and Human Settlement', 'administration', '/images/people/maake.jpg', '014 590 3310', 21, true, 'The official portrait names this director, but the directors page of the official website leaves out the directorate.', 'https://www.rustenburg.gov.za/pages/directors.php', (select id from departments where code = 'DPHS')
where not exists (select 1 from leaders where full_name = 'Desmond Maake');

-- Departments: what each one does, every published office number and a photograph where an official one exists.
update departments set units = '[{"name": "Office of the Director", "phone": "014 590 3306"}, {"name": "Human Resources", "phone": "014 590 3989", "note": "Alternative number 014 590 3048"}, {"name": "Information Technology", "phone": "014 590 3157", "note": "Alternative number 014 590 3159"}, {"name": "Administration", "phone": "014 590 3026", "note": "Alternative number 014 590 3024"}, {"name": "Occupational Health and Safety", "phone": "014 590 3030"}]'::jsonb, description = 'Corporate Support Services gives the other directorates the people, records and systems they need. It recruits and trains staff, keeps the council''s records and agendas, runs the computer network, and looks after health and safety at work.

## For the public

- Job advertisements and application forms for employment.
- Requests for municipal records under the Promotion of Access to Information Act.
- Agendas and minutes of council meetings.' where code = 'CSS';
update departments set units = '[{"name": "Office of the Chief Financial Officer", "phone": "014 590 3129"}, {"name": "Billing enquiries", "phone": "014 590 3476"}, {"name": "Account payment queries", "phone": "014 590 3477"}, {"name": "Revenue", "phone": "014 590 3125", "note": "Alternative number 014 590 3366"}, {"name": "Supply Chain Management", "phone": "014 590 3541"}, {"name": "Financial Control", "phone": "014 590 3466"}, {"name": "Financial Management", "phone": "014 590 3451", "note": "Alternative number 014 590 3092"}]'::jsonb, description = 'The Budget and Treasury Office prepares the municipal budget, sends out accounts, collects revenue, pays suppliers and reports to council and National Treasury.

## For the public

- Municipal accounts, meter queries and payment arrangements.
- Indigent support for low-income households.
- Property rates and valuation enquiries.
- Tenders and quotations, through Supply Chain Management.' where code = 'BTO';
update departments set units = '[{"name": "Water faults", "phone": "014 590 3324", "note": "Alternative number 014 590 3521"}, {"name": "Water, sanitation and electricity offices", "phone": "014 590 3079"}, {"name": "Mechanical and Engineering", "phone": "014 590 3572"}]'::jsonb, image_path = '/images/gallery/water-pumps.jpg', image_alt = 'Large blue water pipes inside a municipal pump station', description = 'Technical and Infrastructure Services supplies water and electricity, maintains the sewer network and wastewater treatment works, and looks after street lights and municipal vehicles and equipment.

## What the network includes

- Drinking water bought from Rand Water and Magalies Water, and treated at the Bospoort and Kloof works.
- Wastewater treatment works at Boitekong, Rustenburg, Lethabong and Monnakato.
- The municipal electricity network, including substations, high-mast lights and street lights.' where code = 'DTIS';
update departments set units = '[{"name": "Office of the Director", "phone": "014 590 3725"}, {"name": "Roads and Stormwater", "phone": "014 590 3066"}, {"name": "Rustenburg Rapid Transport", "phone": "014 590 3035"}]'::jsonb, image_path = '/images/gallery/road-marking.jpg', image_alt = 'Newly painted pedestrian crossing on a municipal road', description = 'Roads and Transport maintains 1 911 kilometres of municipal road, of which 1 360 kilometres are paved and 551 kilometres are gravel. It also maintains stormwater drains and runs the Rustenburg Rapid Transport programme and its Yarona bus service.

## Main tasks

- Pothole repairs, resurfacing and grading.
- Road markings, signs and traffic signals.
- Stormwater pipes, channels and bridges.
- Public transport planning.' where code = 'DRT';
update departments set units = '[{"name": "Waste Management", "phone": "014 590 3671", "note": "Alternative numbers 014 590 3101 and 014 590 3108"}, {"name": "Parks and Cemeteries", "phone": "014 590 3459"}, {"name": "Library and Information Services", "phone": "014 590 3704", "note": "Alternative number 014 590 3705"}, {"name": "Civil Facilities", "phone": "014 590 3427"}, {"name": "Sport and Recreation", "phone": "014 590 3334"}, {"name": "Environmental Management", "phone": "014 590 3075", "note": "Alternative number 014 590 3185"}, {"name": "Community Services", "phone": "014 590 3104"}]'::jsonb, image_path = '/images/gallery/community-meeting.jpg', image_alt = 'Residents gathered outdoors for a community meeting', description = 'Community Development looks after the places and services that people use every day. It collects refuse, runs the landfill site, and maintains parks, cemeteries, libraries, halls, sports grounds and swimming pools.

## In numbers

- More than 100 000 refuse collection points.
- 14 libraries, 24 halls and 78 sports facilities.
- 17 parks, 14 cemeteries and 5 swimming pools.

These totals come from the Integrated Development Plan 2026/27.' where code = 'DCD';
update departments set units = '[{"name": "Office of the Director", "phone": "014 590 3208"}, {"name": "Fire, Emergency and Disaster Management", "phone": "014 590 3232", "note": "Alternative number 014 590 3444"}, {"name": "Traffic", "phone": "014 590 3221", "note": "Alternative number 014 590 3210"}, {"name": "Law Enforcement and Security", "phone": "014 590 3304"}, {"name": "Licensing and Testing", "phone": "014 590 3205", "note": "Alternative numbers 014 590 3346 and 014 590 3639"}]'::jsonb, image_path = '/images/gallery/road-safety-team.jpg', image_alt = 'Traffic and public safety officers in uniform at a road safety operation', description = 'Public Safety protects lives and property. Its fire and rescue service works from stations in Rustenburg, Marikana and Phatsima, with a 24-hour control room.

## Main tasks

- Fire fighting, rescue and disaster management.
- Traffic law enforcement, escorts, point duty and accident response.
- Road safety education in schools and communities.
- Driver and vehicle licensing and testing.
- By-law enforcement and security at municipal property.' where code = 'DPS';
update departments set units = '[{"name": "Office of the Director", "phone": "014 590 3310"}, {"name": "Development Planning", "phone": "014 590 3089", "note": "Alternative numbers 014 590 3074 and 014 590 3083"}, {"name": "Building Control", "phone": "014 590 3072"}, {"name": "Housing", "phone": "014 590 3504", "note": "Alternative number 014 590 3505"}, {"name": "Estates and Land Sales", "phone": "014 590 3038"}]'::jsonb, description = 'Planning and Human Settlement guides where and how the city grows. It considers land use applications, approves building plans, administers housing projects and manages municipal land.

## For the public

- Rezoning, consent use, subdivision and township applications.
- Building plan approval and inspections.
- Housing subsidies and beneficiary records.
- Lease and sale of municipal property.' where code = 'DPHS';
update departments set units = '[{"name": "Office of the Director", "phone": "014 590 3528"}, {"name": "Enterprise Development", "phone": "014 590 3054"}, {"name": "Rural Development", "phone": "014 590 3095"}, {"name": "Policy and Research", "phone": "014 590 3394"}]'::jsonb, description = 'Local Economic Development helps businesses to start, register and grow, and promotes tourism, agriculture and investment.

## Strategic goals

- Policy and economic research that support a sustainable local economy.
- A good business environment for tourism, investment and trade.
- Growth through skills and enterprise development.
- Partnerships between government and the private sector.
- Efficient systems and good use of resources.' where code = 'LED';
update departments set units = '[{"name": "Secretary to the Municipal Manager", "phone": "014 590 3551"}, {"name": "Integrated Development Plan", "phone": "014 590 3251"}, {"name": "Performance Management", "phone": "014 590 3263"}, {"name": "Legal Services", "phone": "014 590 3397"}, {"name": "Internal Audit", "phone": "014 590 3126"}, {"name": "Risk Management", "phone": "014 590 3847"}, {"name": "Project Management Unit", "phone": "014 590 3535"}]'::jsonb, description = 'The Office of the Municipal Manager leads the administration. It coordinates the Integrated Development Plan, measures the performance of each directorate, and gives legal, audit and risk advice.' where code = 'OMM';

-- Municipal services. Sources: official service pages, by-laws, policies and public notices.
insert into services (slug, name, icon, service_group, department_id, summary, intro, body, contacts, links, report_category, image_path, image_alt, source_url, sort_order, status)
select v.slug, v.name, v.icon, v.service_group, d.id, v.summary, v.intro, v.body, v.contacts, v.links, v.report_category::complaint_category, v.image_path, v.image_alt, v.source_url, v.sort_order, 'published'::publish_status from (values
  ('water', 'Water supply', 'droplets', 'Water and energy', 'DTIS', 'Water faults, burst pipes, interruptions and low pressure.', 'Technical and Infrastructure Services supplies drinking water and maintains the pipes, reservoirs and meters that bring it to your property.', '## Report a water fault

- Note the street address or the nearest intersection.
- For a burst pipe that is flooding a road or property, phone the water fault line immediately.
- For low pressure or a leaking meter, log the problem online or phone customer care. Keep your reference number.

## When supply is interrupted

- Check service alerts for planned maintenance and reported interruptions.
- Most of the water comes from Rand Water and Magalies Water, so a problem at a bulk supplier can affect several areas at once.
- Keep some clean drinking water in closed containers for emergencies.

## Pipes on your property

Pipes and leaks inside your boundary are normally the owner''s responsibility. Confirm with the water office if you are unsure.', '[{"name": "Water faults", "phone": "014 590 3324"}, {"name": "Water, alternative number", "phone": "014 590 3521"}]'::jsonb, '[{"label": "Water Supply and Waste Water By-law", "href": "/documents/water-supply-and-waste-water-by-law"}, {"label": "Water Services Development Plan", "href": "/documents/water-services-development-plan-2025"}, {"label": "Service alerts", "href": "/service-alerts"}]'::jsonb, 'water', '/images/gallery/water-pumps.jpg', 'Large blue water pipes inside a municipal pump station', 'https://www.rustenburg.gov.za/', 0),
  ('new-connections', 'New water and electricity connections', 'plug', 'Water and energy', 'BTO', 'Open a municipal services account and ask for a connection.', 'The owner of a property applies for municipal services on the official application form. Once the municipality approves the application, it becomes the service agreement and your account is opened.', '## Before you apply

- Ask the Billing office for the application form and the documents you need.
- A deposit is payable when an account is opened. Registered indigent households follow a separate process.
- For a new electricity connection, or more capacity, ask Technical Services about bulk contributions and technical requirements.
- Some areas are supplied directly by Eskom. In those areas, apply to Eskom for electricity.

## Moving or selling

Tell the municipality when you leave a property, so that the meters can be read and the account closed. You stay responsible for the account until then.

The amounts are set in the tariffs that council approves each year.', '[{"name": "Billing enquiries", "phone": "014 590 3476"}, {"name": "Technical services", "phone": "014 590 3079"}]'::jsonb, '[{"label": "Water Supply and Waste Water By-law", "href": "/documents/water-supply-and-waste-water-by-law"}, {"label": "Electricity Supply By-laws", "href": "/documents/electricity-supply-by-laws"}, {"label": "Electricity Engineering Contributions Policy", "href": "/documents/rlm-electricity-engineering-contributions-policy-01"}, {"label": "Tariff Policy", "href": "/documents/rlm-tariff-policy"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 1),
  ('electricity', 'Electricity faults', 'zap', 'Water and energy', 'DTIS', 'Power failures and unsafe electrical equipment.', 'Technical and Infrastructure Services maintains the municipal electricity network. Some areas are supplied directly by Eskom, so check your bill to see who supplies you.', '## If your power is off

- Check your main switch and ask a neighbour if they have power.
- If only your property is affected, note your meter number.
- Report the failure with your street address and a contact number.

## Stay safe

- Never touch an open electricity box, fallen line or exposed cable.
- Keep other people away and phone the emergency number.

Vandalism, cable theft and illegal connections are crimes. Report them to the police on 10111.', '[{"name": "Technical services", "phone": "014 590 3079"}, {"name": "Mechanical and Engineering", "phone": "014 590 3572"}, {"name": "Fire and emergency", "phone": "014 590 3232"}]'::jsonb, '[{"label": "Electricity Supply By-laws", "href": "/documents/electricity-supply-by-laws"}, {"label": "Electricity Master Plan", "href": "/documents/electricity-master-plan"}]'::jsonb, 'electricity', null, null, 'https://www.rustenburg.gov.za/', 2),
  ('prepaid-electricity', 'Prepaid electricity', 'card', 'Water and energy', 'BTO', 'Prepaid meter help and the meter update steps.', 'Every prepaid meter has to be updated with two key change tokens before it accepts new tokens. If your meter still rejects tokens, follow these steps.', '## Update your prepaid meter

- Enter all unused tokens first. Old tokens stop working after the update and are not refunded.
- Enter key change token 1 from your slip, then wait a few seconds for the meter to accept it.
- Enter key change token 2 from the same slip, and wait again.
- If you qualify for indigent support, enter your free token.
- Enter your new credit token.

You will find the key change tokens on the slip you receive when you buy electricity.

## Avoid fraud

The municipality never asks for payment or proof of payment through WhatsApp.', '[{"name": "Prepaid call centre", "phone": "014 590 3006", "note": "Alternative numbers 014 590 3045 and 014 590 3838"}, {"name": "Prepaid office", "phone": "014 590 3429", "note": "Alternative number 014 590 3423"}]'::jsonb, '[{"label": "Prepaid meter guide", "href": "/documents/update-your-prepaid-meter-master"}, {"label": "Prepaid meter guide in Setswana", "href": "/documents/update-your-prepaid-meter-simple-tswana"}, {"label": "Scam alert", "href": "/notices/scam-alert-false-requests-for-payment"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 3),
  ('sanitation', 'Sewer and sanitation', 'waves', 'Water and energy', 'DTIS', 'Blocked sewers, overflowing manholes and wastewater.', 'The sanitation unit maintains the public sewer network and the wastewater treatment works at Boitekong, Rustenburg, Lethabong and Monnakato.', '## Report a sewer problem

- Keep children and pets away from the spill.
- Give the street address, or the nearest corner to the manhole.
- Say whether sewage is entering a building or a stream.

## Prevent blockages

- Do not flush nappies, wipes, cloth or newspaper.
- Do not pour cooking oil or fat into a drain.
- Rainwater must not be led into the sewer.', '[{"name": "Technical services", "phone": "014 590 3079"}, {"name": "Water and sanitation", "phone": "014 590 3324"}]'::jsonb, '[{"label": "Water Supply and Waste Water By-law", "href": "/documents/water-supply-and-waste-water-by-law"}]'::jsonb, 'sewerage', null, null, 'https://www.rustenburg.gov.za/', 4),
  ('streetlights', 'Streetlights', 'lightbulb', 'Water and energy', 'DTIS', 'Street lights that are off, damaged or on all day.', 'Report street and high-mast lights that are not working. A pole number, if there is one, helps the team find the light.', '## What to include

- The street name and nearest house number.
- The number on the pole, if you can see it.
- How many lights are affected.', '[{"name": "Technical services", "phone": "014 590 3079"}]'::jsonb, '[]'::jsonb, 'streetlights', null, null, 'https://www.rustenburg.gov.za/', 5),
  ('waste', 'Refuse collection', 'recycle', 'Waste and environment', 'DCD', 'Weekly collection, bins and what may go in them.', 'Household refuse is collected at least once a week. Businesses can ask in writing for more collections, at the prescribed fee.', '## On collection day

- Put your bin outside your entrance before 07h00. Some seasonal notices ask for 06h30, so earlier is safer.
- Take it back inside before sunset.
- Mark the bin with your stand number and keep the lid closed.

## What may not go in the bin

- Hot ash, unwrapped glass, liquids and bulky items.
- Fluorescent lights, batteries, motor oil, paint, poisons and electronic waste.
- Garden and building waste. See waste disposal.

## Bins

Each home is supplied with one 240 litre bin. You can ask in writing for more, at the prescribed fee. A lost or damaged bin is replaced on written request.

## Our service standard

- Calls returned within 24 hours or one working day.
- Odour complaints investigated within 24 hours or on the next working day.
- A first reply to a letter within 14 days, and matters resolved within 30 working days.', '[{"name": "Waste Management", "phone": "014 590 3671", "note": "Alternative numbers 014 590 3101 and 014 590 3108"}]'::jsonb, '[{"label": "Waste disposal and landfill", "href": "/services/waste-disposal"}, {"label": "Waste Management By-law", "href": "/documents/waste-management-by-law-and-other-community-development-by-laws"}]'::jsonb, 'waste', null, null, 'https://www.rustenburg.gov.za/', 6),
  ('waste-disposal', 'Waste disposal and landfill', 'trash', 'Waste and environment', 'DCD', 'Landfill hours, garden and building waste, and illegal dumping.', 'Waterval Landfill Site is the municipality''s licensed disposal site for general waste. The Strumosa garden site accepts garden waste.', '## Waterval Landfill Site hours

- Monday to Saturday: 07h00 to 18h00.
- Sundays and public holidays: 08h00 to 17h00.
- Closed on Christmas Day.

## Using the landfill

- Household, business, garden, building and general industrial waste is accepted.
- Hazardous waste, tyres, scrap metal, old vehicles and electronic waste are not accepted.
- Residents may dispose of a set volume of general waste free of charge. Other loads are charged by type and volume.
- Farm owners and occupiers can use the site with municipal coupons.

## Garden, bulky and building waste

- The municipality can remove garden waste and bulky items by special request, at the prescribed fee.
- Bulky waste must be removed within 14 days.
- Building waste must be kept on the building site and included in your building plan application.

## Businesses that transport waste

Anyone who collects or transports waste commercially needs a municipal licence, renewed every year. Applications are considered within 30 days.

## Illegal dumping

Dumping on open land, streets, drains or streams is an offence. Fines range from R500 to R3 500. Burning waste needs permission from the Chief Fire Officer.', '[{"name": "Waste Management", "phone": "014 590 3671", "note": "Alternative numbers 014 590 3101 and 014 590 3108"}]'::jsonb, '[{"label": "Find a waste site", "href": "/facilities?kind=waste"}, {"label": "Report illegal dumping", "href": "/customer-care/report?category=illegal_dumping"}]'::jsonb, 'illegal_dumping', null, null, 'https://www.rustenburg.gov.za/', 7),
  ('environmental-management', 'Air quality and environment', 'trees', 'Waste and environment', 'DCD', 'Air and noise pollution, street trees and nature.', 'The Environmental Management unit monitors air quality, cares for natural areas and deals with pollution complaints.', '## Contact the unit about

- Smoke, dust and other air pollution.
- Pollution of a stream or wetland.
- Trees on pavements that are dangerous or need care.', '[{"name": "Environmental Management", "phone": "014 590 3075", "note": "Alternative number 014 590 3185"}]'::jsonb, '[{"label": "Air Pollution By-law", "href": "/documents/air-pollution-by-law"}, {"label": "Street Trees Management By-law", "href": "/documents/street-trees-management-by-law"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 8),
  ('roads', 'Road maintenance', 'cone', 'Roads and transport', 'DRT', 'Potholes, damaged signs, road markings and gravel roads.', 'Roads and Transport maintains 1 911 kilometres of municipal road, of which 551 kilometres are gravel. National and provincial roads are maintained by other authorities.', '## Report a road problem

- Give the street name and the nearest intersection or landmark.
- Describe the size of the damage and whether it is dangerous to traffic.
- Add a photo only if it is safe to stop.

## Roads of other authorities

The N4 is managed by SANRAL and its concession holder. The R24, R510 and R565 are provincial or national routes.', '[{"name": "Roads and Stormwater", "phone": "014 590 3066"}]'::jsonb, '[{"label": "Development projects", "href": "/projects"}]'::jsonb, 'roads', '/images/gallery/road-marking.jpg', 'Newly painted pedestrian crossing on a municipal road', 'https://www.rustenburg.gov.za/', 9),
  ('stormwater', 'Stormwater drains', 'rain', 'Roads and transport', 'DRT', 'Blocked drains, flooding and damaged channels.', 'Stormwater drains carry rainwater away from roads and properties. They are separate from the sewer.', '## Before and during heavy rain

- Report blocked or broken drains early, with the street and nearest corner.
- Keep litter, garden waste and building sand out of drains and channels.
- Never walk or drive through flooded roads or low bridges.

If water is entering homes or someone is in danger, phone the emergency number.', '[{"name": "Roads and Stormwater", "phone": "014 590 3066"}, {"name": "Fire and emergency", "phone": "014 590 3232"}]'::jsonb, '[]'::jsonb, 'roads', null, null, 'https://www.rustenburg.gov.za/', 10),
  ('public-transport', 'Public transport', 'bus', 'Roads and transport', 'DRT', 'Yarona buses and the Rustenburg Rapid Transport network.', 'Yarona is the bus service of the Rustenburg Rapid Transport programme. The first route, between the city centre and Waterfall Mall, was launched in November 2024.', '## Plan a trip

- Check the current route map, timetable and fares on the Yarona website.
- Visit the Yarona kiosk in front of Missionary Mpheni House for help and travel cards.
- Phone the Rustenburg Rapid Transport office with questions about stations and construction.

## Taxis and other operators

Taxi ranks and public passenger vehicles are regulated by municipal by-laws.', '[{"name": "Rustenburg Rapid Transport", "phone": "014 590 3035"}]'::jsonb, '[{"label": "Yarona bus service", "href": "https://yaronabus.org.za/"}, {"label": "Yarona launch statement", "href": "/documents/yarona-rustenburg-launch-statement"}, {"label": "Integrated Transport Plan", "href": "/documents?category=sector_plan"}]'::jsonb, null, '/images/gallery/yarona-bus.jpg', 'Orange Yarona bus passing Missionary Mpheni House', 'https://www.rustenburg.gov.za/', 11),
  ('wayleaves', 'Wayleaves', 'map', 'Roads and transport', 'DRT', 'Permission to dig or lay services in a road reserve.', 'Anyone who wants to dig, lay pipes or cables, or build in a municipal road reserve needs an approved wayleave first.', '## How to apply

- Find out which services and owners are affected, and get their consent.
- Complete the wayleave application form with an application fee.
- Send four sets of technical drawings with the application.
- Do not start work before the permit has been issued.
- Tell the municipality when the work is finished, so that it can be inspected.', '[{"name": "Roads and Stormwater", "phone": "014 590 3066"}]'::jsonb, '[{"label": "Draft Wayleave Policy with application form", "href": "/documents/rlm-wayleave-policy-draft-oct-2020"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 12),
  ('accounts', 'Municipal accounts', 'receipt', 'Accounts and property', 'BTO', 'Billing enquiries, meter readings and account queries.', 'The Budget and Treasury Office handles municipal accounts. This website does not show account balances and does not take payments.', '## Before you call

- Have your municipal account number ready.
- For a meter query, take a photo of the current reading.
- Tell the municipality at once if your address or the owner of the property changes.

## If you disagree with your account

Log a query with the Billing office and keep the reference number. Go on paying the part of the account that is not in dispute.

## Avoid fraud

The municipality never asks for payment or proof of payment through WhatsApp. Never share your banking password or a one-time PIN.', '[{"name": "Billing enquiries", "phone": "014 590 3476"}, {"name": "Account payment queries", "phone": "014 590 3477"}, {"name": "Revenue office", "phone": "014 590 3125"}]'::jsonb, '[{"label": "Arrange to pay arrears", "href": "/services/payment-arrangements"}, {"label": "Credit Control and Debt Collection Policy", "href": "/documents/rlm-credit-control-and-debt-collection-policy-2016-draft-review"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 13),
  ('payment-arrangements', 'Payment arrangements', 'hand', 'Accounts and property', 'BTO', 'Pay arrears on your account in monthly instalments.', 'If your account is in arrears, you can ask the municipality for a written arrangement to pay it off. Ask early, before services are limited or cut off.', '## How it works

- Only the account holder, or a person authorised in writing for a company, can sign an arrangement.
- You sign an acknowledgement of debt and agree on a monthly instalment.
- You keep paying your current account at the same time.
- An arrangement normally runs for no more than 36 months.
- You may be asked to prove your income or to sign a debit order.

## If you miss a payment

The full amount becomes due at once, and services can be limited or cut off without further notice. A new arrangement is only considered in exceptional cases.

These rules come from the Credit Control and Debt Collection Policy published in 2016. Confirm the current terms with the Revenue office.', '[{"name": "Account payment queries", "phone": "014 590 3477"}, {"name": "Revenue office", "phone": "014 590 3125"}]'::jsonb, '[{"label": "Credit Control and Debt Collection Policy", "href": "/documents/rlm-credit-control-and-debt-collection-policy-2016-draft-review"}, {"label": "Indigent support", "href": "/services/indigent-support"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 14),
  ('indigent-support', 'Indigent support', 'hand', 'Accounts and property', 'BTO', 'Free basic services for low-income households.', 'Households with a low income can register for free basic water and electricity, and a rebate on rates and refuse.', '## What registered households receive

- 6 kilolitres of water a month.
- 50 kilowatt-hours of electricity a month.
- A full rebate on property rates and refuse removal.

## Who can apply

The registration drive of January 2025 was open to households with a total income of up to R8 840 a month. Ask for the current limit before you apply.

## What to bring

- Certified copies of the identity documents of the household members.
- Proof of income, or an affidavit if you have none.
- Your latest municipal account.', '[{"name": "Revenue office", "phone": "014 590 3125"}, {"name": "Account payment queries", "phone": "014 590 3477"}]'::jsonb, '[{"label": "Indigent Policy", "href": "/documents/indigent-policy"}, {"label": "Indigent registration media release", "href": "/documents/media-release-indigent-registration-drive"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 15),
  ('property-rates', 'Property rates and valuations', 'house', 'Accounts and property', 'BTO', 'How rates are worked out, rebates and the valuation roll.', 'Property rates are based on the market value of your property in the municipal valuation roll and on the tariff that council approves each year.', '## Rebates and exemptions

- Part of the value of a home is not rated.
- Pensioners and people with disabilities can apply for a rebate on the home they own and live in.
- Some public benefit organisations can apply for an exemption.

## Check your valuation

- Look up your property in the published valuation rolls.
- You can object to a value while a roll is open for inspection. The dates and the form are published in a notice.
- After that, you can ask for a supplementary valuation if the property has changed.

This is based on the Rates Policy in the document library. Confirm current amounts with the Revenue office.', '[{"name": "Revenue office", "phone": "014 590 3125"}, {"name": "Billing enquiries", "phone": "014 590 3476"}]'::jsonb, '[{"label": "Rates Policy", "href": "/documents/rlm-rates-policy"}, {"label": "Valuation rolls", "href": "/documents?category=valuation_roll"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 16),
  ('building-plans', 'Building plans', 'building', 'Planning and business', 'DPHS', 'Building plan approval and inspections.', 'You need approved building plans before you build, extend or change a building.', '## Plan your application

- Check the zoning and building lines of the property with Development Planning first.
- Ask Building Control for the forms, the number of copies and the fees.
- Have the plans prepared by a registered professional.
- Say in the application how building waste will be handled.

## While you build

- Do not start before your plans have been approved.
- Arrange inspections with Building Control during the work.
- Get an occupation certificate before the building is used.', '[{"name": "Building Control", "phone": "014 590 3072"}, {"name": "Development Planning", "phone": "014 590 3089"}]'::jsonb, '[{"label": "Land use applications", "href": "/services/land-use"}, {"label": "Spatial Development Framework", "href": "/documents/spatial-development-framework-2025"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 17),
  ('land-use', 'Land use applications', 'map', 'Planning and business', 'DPHS', 'Rezoning, consent use, subdivision and township applications.', 'Development Planning considers applications to change how land may be used, under the Spatial Planning and Land Use Management By-law.', '## Types of application

- Rezoning, which changes the land use rights of a property.
- Special, written or temporary consent use.
- Removal of a restrictive condition in a title deed.
- Subdivision and consolidation.
- Township establishment.

## How it works

- Speak to Development Planning before you apply.
- Complete the form for your type of application. The forms, checklists and examples are in the document library.
- Pay the application fee first and attach the proof. Fees are not refunded.
- The application is advertised so that neighbours can comment or object.
- Larger or opposed applications go to the Municipal Planning Tribunal.', '[{"name": "Development Planning", "phone": "014 590 3089", "note": "Alternative numbers 014 590 3074 and 014 590 3083"}, {"name": "Planning", "phone": "014 590 3460"}]'::jsonb, '[{"label": "Spatial Planning and Land Use Management By-law", "href": "/documents/splum-by-law-2018-proclaimed"}, {"label": "Application forms", "href": "/documents/final-draft-reviewed-forms-splum-by-law"}, {"label": "Spatial Development Framework", "href": "/documents/spatial-development-framework-2025"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 18),
  ('housing', 'Housing', 'house', 'Planning and business', 'DPHS', 'Housing projects, beneficiary records and municipal land.', 'The Housing unit administers housing projects and beneficiary records. Estates and Land Sales deals with the lease and sale of municipal property.', '## If you have been approved for a house

Keep your contact details up to date at the municipal housing office. Approved beneficiaries who cannot be reached can lose their subsidy.

## Protect yourself from fraud

- Deal only with the municipal housing office.
- Report anyone who asks for money in return for a house or a place on a list.', '[{"name": "Housing", "phone": "014 590 3504", "note": "Alternative number 014 590 3505"}, {"name": "Estates and Land Sales", "phone": "014 590 3038"}]'::jsonb, '[{"label": "Housing Sector Plan", "href": "/documents/housing-sector-plan-2025"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 19),
  ('business-licensing', 'Business licences', 'store', 'Planning and business', 'LED', 'Register your business and apply for licences on LED Connect.', 'Business licence and permit applications are made on LED Connect, the municipality''s online business support platform. This includes spaza shops and other food outlets.', '## How to apply

- Go to LED Connect and create a profile for your business.
- Choose the licence or permit you need and follow the steps.
- Phone Enterprise Development if you need help. Paper forms are also available at the municipal offices and Regional Community Centres.

## Documents you need

- Certified identity document.
- Company registration documents and a tax clearance certificate with a PIN.
- Zoning certificate and approved building plans.
- Fire safety compliance certificate, issued after an inspection.
- Health acceptability certificate, for businesses that handle food.
- Lease agreement or title deed, and proof of residence.
- An affidavit and identity document of the stand owner, if you trade from someone else''s property.
- A valid work or business permit, if the owner is not South African.', '[{"name": "Enterprise Development", "phone": "014 590 3054"}, {"name": "Local Economic Development", "phone": "014 590 3528"}]'::jsonb, '[{"label": "Open LED Connect", "href": "https://rustenburgconnect.com/index.php"}, {"label": "Business licensing registration form", "href": "/documents/business-licencing-registration-form"}, {"label": "Business and investment", "href": "/business"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 20),
  ('street-trading', 'Street trading and stalls', 'store', 'Planning and business', 'LED', 'Trading permits, municipal stalls and informal trade.', 'Local Economic Development manages street trading permits and municipal trading stalls, such as the stalls in Boitekong.', '## Before you trade

- Ask which streets and stands are open for trading.
- Ask what permit you need and what it costs.
- Read the Street Trading By-law, which sets out the rules.

## Municipal stalls

Stalls are advertised in public notices. In the 2024 allocation for Boitekong, preference was given to residents of the area, young people, women and people with disabilities.', '[{"name": "Local Economic Development", "phone": "014 590 3528"}, {"name": "Enterprise Development", "phone": "014 590 3054"}]'::jsonb, '[{"label": "Street Trading By-law", "href": "/documents/street-trading"}, {"label": "Draft Informal Trading By-laws", "href": "/documents/draft-informal-trading-by-laws"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 21),
  ('outdoor-advertising', 'Outdoor advertising', 'map', 'Planning and business', 'LED', 'Permission for billboards, signs and posters.', 'Billboards, signs, posters and banners that can be seen from a public road need approval from the municipality.', '## Before you put up a sign

- Ask Local Economic Development for the application form and the fee.
- Wait for approval before you put up the sign.
- The by-law sets the rules for size, position and removal.', '[{"name": "Outdoor advertising", "phone": "014 590 3300", "note": "Alternative numbers 014 590 3528 and 014 590 3435"}]'::jsonb, '[{"label": "Outdoor Advertising By-law", "href": "/documents/outdoor-advertising-by-law"}, {"label": "Draft review of the by-law", "href": "/documents/2019-rlm-outdoor-advertising-by-law-draft-review-2024"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 22),
  ('traffic-licensing', 'Driver and vehicle licensing', 'badge', 'Safety and licensing', 'DPS', 'Learner and driving licences, renewals and vehicle testing.', 'The Licensing and Testing office of Public Safety serves drivers, vehicle owners and dealers.', '## Services

- Bookings for learner and driving licence tests.
- Renewal of driving licences.
- Registration and licensing of vehicles, and licence renewals.
- Dealer stock of purchased vehicles.
- Roadworthy testing of vehicles.

## Before you visit

- Phone the office to confirm hours, documents and fees.
- Take your identity document and proof of address with you.', '[{"name": "Licensing", "phone": "014 590 3639"}, {"name": "Licensing and Testing", "phone": "014 590 3205", "note": "Alternative number 014 590 3346"}]'::jsonb, '[{"label": "Traffic services", "href": "/services/traffic"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 23),
  ('traffic', 'Traffic services', 'car', 'Safety and licensing', 'DPS', 'Accidents, traffic law enforcement and road safety education.', 'Traffic officers enforce the National Road Traffic Act, attend to accidents and make roads safer.', '## What the traffic unit does

- Patrols and point duty.
- Response to accidents.
- Escort duty.
- Road safety education in schools and communities.
- Advice on signs, speed humps and other changes at dangerous places.

## After an accident

- Phone the emergency number first if anyone is hurt.
- Give the location and the nearest landmark or intersection.', '[{"name": "Traffic", "phone": "014 590 3221", "note": "Alternative number 014 590 3210"}, {"name": "Emergency from a cellphone", "phone": "112"}]'::jsonb, '[{"label": "Parking By-laws", "href": "/documents/2018-parking-by-laws-rlm"}]'::jsonb, null, '/images/gallery/road-safety-team.jpg', 'Traffic and public safety officers in uniform at a road safety operation', 'https://www.rustenburg.gov.za/', 24),
  ('fire-emergency', 'Fire and emergency', 'flame', 'Safety and licensing', 'DPS', 'Fire, rescue and disaster management.', 'In an emergency, phone first. Do not use the online form to report a fire, an injury or a danger to life.', '## When you phone

- Say what has happened and whether anyone is hurt.
- Give the address and the nearest landmark.
- Stay on the line until the operator has everything they need.

## Fire safety for business

Businesses need a fire safety compliance certificate, issued after an inspection. Phone the fire service to arrange one.

## Fire stations

The service works from stations in Rustenburg, Marikana and Phatsima, with a 24-hour control room.', '[{"name": "Fire and emergency", "phone": "014 590 3232"}, {"name": "Fire, alternative number", "phone": "014 590 3444"}, {"name": "From a cellphone", "phone": "112"}, {"name": "Law enforcement", "phone": "014 590 3304"}]'::jsonb, '[{"label": "Fire Brigade By-law", "href": "/documents/fire-brigade-by-law"}, {"label": "Disaster Management Plan", "href": "/documents/disaster-management-plan-2017"}, {"label": "Fire stations", "href": "/facilities?kind=fire_station"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 25),
  ('law-enforcement', 'By-law enforcement', 'shield', 'Safety and licensing', 'DPS', 'Illegal dumping, noise, illegal trading and other by-law offences.', 'Law enforcement officers make sure that municipal by-laws are followed and protect municipal property.', '## Report

- Vandalism or theft of municipal property.
- Illegal occupation of municipal land or buildings.
- Illegal dumping, noise and nuisance.

For crime in progress, phone the police on 10111. To report corruption in the municipality, phone the anti-corruption hotline.', '[{"name": "Law enforcement", "phone": "014 590 3304"}, {"name": "Anti-corruption hotline", "phone": "0800 701 701"}]'::jsonb, '[{"label": "Municipal by-laws", "href": "/documents?category=by_law"}]'::jsonb, 'municipal_property', null, null, 'https://www.rustenburg.gov.za/', 26),
  ('parks-cemeteries', 'Cemeteries and parks', 'flower', 'Community', 'DCD', 'Burials, cemeteries, parks and open spaces.', 'Community Development maintains municipal cemeteries and parks.', '## Burials

- Phone the cemeteries office before you confirm a date, because not every cemetery has open graves.
- Ask which documents and fees are needed. A burial order is always required.
- Families who cannot afford a burial can ask about help.

## Parks and trees

Report a dangerous or fallen tree, damaged play equipment or overgrown grass in a municipal park.', '[{"name": "Cemeteries and Parks", "phone": "014 590 3459"}]'::jsonb, '[{"label": "Cemeteries", "href": "/facilities?kind=cemetery"}, {"label": "Parks", "href": "/facilities?kind=park"}, {"label": "Street Trees Management By-law", "href": "/documents/street-trees-management-by-law"}]'::jsonb, 'municipal_property', null, null, 'https://www.rustenburg.gov.za/', 27),
  ('libraries-facilities', 'Libraries', 'library', 'Community', 'DCD', 'Borrow books, study, use the internet and join programmes.', 'The library service runs 14 libraries, from the main library in the city to community and school libraries in the villages.', '## Join a library

- Ask for the membership form at any library.
- Bring your identity document and proof of address.
- A parent or guardian signs for a child.

## At the library

- Books, magazines and newspapers for adults and children.
- Study space and reference material.
- Story hours, talks, literacy training and life skills programmes.
- E-books.', '[{"name": "Library and Information Services", "phone": "014 590 3704", "note": "Alternative number 014 590 3705"}]'::jsonb, '[{"label": "All libraries and hours", "href": "/libraries"}, {"label": "Introduction to e-books", "href": "/documents/rustenburg-libraries-introduction-of-e-books"}, {"label": "Draft Library By-laws", "href": "/documents/library-by-laws-draft-2018-finalised-24-jan-2019"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 28),
  ('community-facilities', 'Halls, sport and swimming pools', 'hall', 'Community', 'DCD', 'Hire a community hall, find a sports ground or a swimming pool.', 'The municipality runs community halls, sports grounds, swimming pools and Regional Community Centres.', '## Hire a hall

- Phone Civil Facilities to check whether the hall is open and free on your date.
- Ask for the tariff, the deposit and the rules of use.
- Book in good time, and wait for written confirmation before you advertise your event.

## Swimming pools

The opening dates are announced every season. Check the notices or phone Sport and Recreation before you go.', '[{"name": "Civil Facilities", "phone": "014 590 3427"}, {"name": "Sport and Recreation", "phone": "014 590 3334"}, {"name": "Recreation Centre", "phone": "014 533 3410"}]'::jsonb, '[{"label": "Find a facility", "href": "/facilities"}, {"label": "Community Facilities By-laws", "href": "/documents/community-facilities-by-laws"}]'::jsonb, 'municipal_property', null, null, 'https://www.rustenburg.gov.za/', 29),
  ('bursaries', 'Mayoral bursary', 'education', 'Community', 'OMM', 'Study support for local students.', 'The Executive Mayor''s bursary supports residents of Rustenburg who have been accepted by a South African public tertiary institution. Applications for each academic year are announced in a public notice.', '## Who can apply

- Residents of the 45 wards who have completed Grade 12, or are about to.
- Preference is given to previously disadvantaged applicants, young people with disabilities and high achievers.

## What you need

- Grade 12 results or your latest academic record.
- Certified identity documents of the applicant and of a parent or guardian.
- Proof of admission, and a pro forma invoice from the institution.
- Proof of income, or an affidavit, and proof of residence.

Applications for 2026 closed on 31 October 2025. No newer application period had been published by 23 December 2026.', '[{"name": "Special Projects", "phone": "014 590 3249", "note": "Alternative number 014 590 3319"}]'::jsonb, '[{"label": "Application form for 2026", "href": "/documents/rlm-mayoral-bursary-application-form-2026"}]'::jsonb, null, null, null, 'https://www.rustenburg.gov.za/', 30)
) as v (slug, name, icon, service_group, department, summary, intro, body, contacts, links, report_category, image_path, image_alt, source_url, sort_order)
join departments d on d.code = v.department
on conflict (slug) do nothing;

-- Libraries, halls, sports grounds, parks, cemeteries and other places. Sources: official library list, notice of 25 June 2026 and Integrated Development Plan 2026/27.
insert into facilities (kind, name, area, address, phone, hours, description, features, facility_status, needs_confirmation, confirmation_note, image_path, image_alt, source_url, sort_order, status)
select * from (values
  ('library'::text, 'Rustenburg Library'::text, 'Rustenburg central'::text, 'Stand 1102, corner of Heystek and Thabo Mbeki streets'::text, '014 590 3704'::text, 'Monday to Friday, 09h00 to 14h00. Closed on weekends and public holidays.'::text, 'The main library, opened in January 1984, with 3 234 square metres of space.'::text, array['Books and magazines', 'Study space']::text[], 'open'::text, true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.'::text, null::text, null::text, 'https://www.rustenburg.gov.za/pages/libraries.php'::text, 0::integer, 'published'::publish_status),
  ('library', 'Karlienpark Library', 'Karlienpark and Zinniaville', 'Phlox Street, Karlienpark', '014 590 3873', 'Monday to Friday, 09h00 to 14h00. Closed on weekends and public holidays.', 'Community library opened on 19 July 2006. Alternative number 014 590 3874.', array['Books and magazines']::text[], 'open', true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.', null, null, 'https://www.rustenburg.gov.za/pages/libraries.php', 1, 'published'),
  ('library', 'East End Library', 'Rustenburg East End', 'Corner of Van Belkum and Kruger streets', '014 590 3704', 'Monday, Wednesday and Friday, 09h00 to 13h00. Closed on weekends and public holidays.', 'Community library opened on 1 September 2020. It has no telephone of its own, so phone the main library.', array['Books and magazines']::text[], 'open', true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.', null, null, 'https://www.rustenburg.gov.za/pages/libraries.php', 2, 'published'),
  ('library', 'Boitekong Library', 'Boitekong', 'Stand 3262, Extension 2, Mogwase Crescent', '014 590 3882', 'Monday to Friday, 09h00 to 14h00. Closed on weekends and public holidays.', 'A 1 600 square metre library opened on 23 March 2000. Alternative number 014 590 3883.', array['Books and magazines', 'Study space']::text[], 'open', true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.', null, null, 'https://www.rustenburg.gov.za/pages/libraries.php', 3, 'published'),
  ('library', 'Tlhabane Library', 'Tlhabane', 'Stand 2861, Monareng Street', '014 590 3786', 'Monday to Friday, 09h00 to 14h00. Closed on weekends and public holidays.', 'A 1 190 square metre library opened on 1 August 2009.', array['Books and magazines', 'Study space']::text[], 'open', true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.', null, null, 'https://www.rustenburg.gov.za/pages/libraries.php', 4, 'published'),
  ('library', 'Marikana Library', 'Marikana', 'Stand 317, Marikana community centre', '014 590 3272', 'Monday to Friday, 09h00 to 14h00. Closed on weekends and public holidays.', 'Community library opened in July 2006.', array['Books and magazines', 'Study space']::text[], 'open', true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.', null, null, 'https://www.rustenburg.gov.za/pages/libraries.php', 5, 'published'),
  ('library', 'Kgosi Lebone Molotlegi I Library', 'Phokeng', 'Shop 46A, Phokeng Mall', '014 590 3709', 'Monday to Friday, 09h00 to 14h00. Closed on weekends and public holidays.', 'The Phokeng library, reopened on 9 September 2015.', array['Books and magazines', 'Study space']::text[], 'open', true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.', null, null, 'https://www.rustenburg.gov.za/pages/libraries.php', 6, 'published'),
  ('library', 'Monnakato Library', 'Monnakato', 'Stand 1266, Monnakato', '014 590 3807', 'Monday to Friday, 09h00 to 14h00. Closed on weekends and public holidays.', 'Community library opened on 10 June 2005.', array['Books and magazines', 'Study space']::text[], 'open', true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.', null, null, 'https://www.rustenburg.gov.za/pages/libraries.php', 7, 'published'),
  ('library', 'Phatsima Library', 'Phatsima', 'Stand 1453, Phatsima', '014 590 3805', 'Monday to Friday, 09h00 to 14h00. Closed on weekends and public holidays.', 'Community library opened in 2005.', array['Books and magazines', 'Study space']::text[], 'open', true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.', null, null, 'https://www.rustenburg.gov.za/pages/libraries.php', 8, 'published'),
  ('library', 'Lethabong Library', 'Lethabong', 'Stand 3540, Anna Legoale Clinic', '014 590 3778', 'Monday, Wednesday and Friday, 09h00 to 13h00. Closed on weekends and public holidays.', 'Works from the clinic while a new library is being built.', array['Books and magazines']::text[], 'open', true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.', null, null, 'https://www.rustenburg.gov.za/pages/libraries.php', 9, 'published'),
  ('library', 'Barseba Library', 'Barseba', 'Barseba primary school, Stand 0965', '014 590 3704', 'Monday, Wednesday and Friday, 09h00 to 13h00. Closed on weekends and public holidays.', 'Library at a school. Phone the main library for information.', array['Books and magazines']::text[], 'open', true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.', null, null, 'https://www.rustenburg.gov.za/pages/libraries.php', 10, 'published'),
  ('library', 'Mamerotse Library', 'Mamerotse', 'Motsitle Primary School, Stand 101', '014 590 3704', 'Monday, Wednesday and Friday, 09h00 to 13h00. Closed on weekends and public holidays.', 'Library at a school. Phone the main library for information.', array['Books and magazines']::text[], 'open', true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.', null, null, 'https://www.rustenburg.gov.za/pages/libraries.php', 11, 'published'),
  ('library', 'Charora Library', 'Robega', 'Charora High School, 635 Robega', '014 590 3704', 'Monday, Wednesday and Friday, 09h00 to 13h00. Closed on weekends and public holidays.', 'Library at a school. Phone the main library for information.', array['Books and magazines']::text[], 'open', true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.', null, null, 'https://www.rustenburg.gov.za/pages/libraries.php', 12, 'published'),
  ('library', 'Mathopestad Library', 'Mathopestad', 'Lesele High School, Mathopestad', '014 590 3704', 'Monday, Wednesday and Friday, 09h00 to 13h00. Closed on weekends and public holidays.', 'Library at a school. Phone the main library for information.', array['Books and magazines']::text[], 'open', true, 'The official page describes these hours as adapted for Covid-19. Phone before you visit.', null, null, 'https://www.rustenburg.gov.za/pages/libraries.php', 13, 'published'),
  ('community_centre', 'Tlhabane Regional Community Centre', 'Tlhabane', '1111 Lebone Street, 0299', '014 590 3111', null, 'A municipal service point close to home. You can collect forms, hand in applications and ask for help with municipal services.', array['Forms and applications', 'Municipal enquiries']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/pages/notices.php', 14, 'published'),
  ('community_centre', 'Boitekong Regional Community Centre', 'Boitekong', '3466 Extension 4, Mogwase Crescent, 0299', '014 590 3111', null, 'A municipal service point close to home. You can collect forms, hand in applications and ask for help with municipal services.', array['Forms and applications', 'Municipal enquiries']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/pages/notices.php', 15, 'published'),
  ('community_centre', 'Freedom Park Regional Community Centre', 'Freedom Park', '689/690 Phase 1, 0299', '014 590 3111', null, 'A municipal service point close to home. You can collect forms, hand in applications and ask for help with municipal services.', array['Forms and applications', 'Municipal enquiries']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/pages/notices.php', 16, 'published'),
  ('community_centre', 'Marikana Regional Community Centre', 'Marikana', 'Plot 317, Rooikopies, 0284', '014 590 3111', null, 'A municipal service point close to home. You can collect forms, hand in applications and ask for help with municipal services.', array['Forms and applications', 'Municipal enquiries']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/pages/notices.php', 17, 'published'),
  ('community_centre', 'Ikageng Regional Community Centre', 'Ikageng', '259 Ikageng Section, Mosenthal, 0299', '014 590 3111', null, 'A municipal service point close to home. You can collect forms, hand in applications and ask for help with municipal services.', array['Forms and applications', 'Municipal enquiries']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/pages/notices.php', 18, 'published'),
  ('community_centre', 'Lethabong Regional Community Centre', 'Lethabong', 'No. 12, Lethabong, 0628', '014 590 3111', null, 'A municipal service point close to home. You can collect forms, hand in applications and ask for help with municipal services.', array['Forms and applications', 'Municipal enquiries']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/pages/notices.php', 19, 'published'),
  ('community_centre', 'Monnakato Regional Community Centre', 'Monnakato', 'Stand 1289, Unit A, 0299', '014 590 3111', null, 'A municipal service point close to home. You can collect forms, hand in applications and ask for help with municipal services.', array['Forms and applications', 'Municipal enquiries']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/pages/notices.php', 20, 'published'),
  ('community_centre', 'Rankelenyane Regional Community Centre', 'Rankelenyane', '1a Ramatlama Section, 0299', '014 590 3111', null, 'A municipal service point close to home. You can collect forms, hand in applications and ask for help with municipal services.', array['Forms and applications', 'Municipal enquiries']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/pages/notices.php', 21, 'published'),
  ('community_centre', 'Phatsima Regional Community Centre', 'Phatsima', '1453 Sekunjalo Section, 0299', '014 590 3111', null, 'A municipal service point close to home. You can collect forms, hand in applications and ask for help with municipal services.', array['Forms and applications', 'Municipal enquiries']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/pages/notices.php', 22, 'published'),
  ('office', 'Missionary Mpheni House', 'Rustenburg central', 'Corner of Nelson Mandela Drive and Beyers Naudé Drive, 0300', '014 590 3111', 'Documents can be inspected on weekdays, 07h30 to 16h00.', 'The head office of the municipality, with the offices of the Executive Mayor, the Speaker and the Municipal Manager, and most directorates.', array['Customer care', 'Tender bid box in the foyer']::text[], 'open', false, null, '/images/gallery/mpheni-house.jpg', 'Missionary Mpheni House, the municipal office tower, seen from the street', 'https://www.rustenburg.gov.za/', 23, 'published'),
  ('office', 'Rustenburg Civic Centre', 'Rustenburg', '1 Kloof Road', '014 590 3111', null, 'Council meetings are held in the council chamber on the upper level.', array['Council chamber']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/', 24, 'published'),
  ('office', 'Rustenburg Visitors Information Centre', 'Rustenburg central', '28 Abbey Street, at the entrance to Nelson Mandela Drive', '014 590 3111', null, 'Information for visitors: maps, accommodation, tour operators, places of interest and help for tourism businesses.', array['Maps', 'Accommodation information', 'Help with bookings']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/pages/visitors_information_center.php', 25, 'published'),
  ('hall', 'Old Town Hall', 'Rustenburg central', '159 Nelson Mandela Drive, corner of Beyers Naudé Drive', '014 590 3427', null, 'Used for public meetings, council events and municipal registration drives.', array[]::text[], 'open', true, 'The notice of June 2026 and the Integrated Development Plan give different street corners for the hall.', null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 26, 'published'),
  ('hall', 'WA van Zyl Hall', 'Rustenburg', 'Stand 326, corner of Kremetart and Kloof roads', '014 590 3427', null, 'Closed for renovations from 15 October 2025 (Notice 40/2025).', array[]::text[], 'closed', true, 'No reopening notice had been published by 23 December 2026.', null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 27, 'published'),
  ('hall', 'Zinniaville Community Hall', 'Zinniaville', 'Stand 2370, corner of Sonneblom and Sackville streets', '014 590 3427', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 28, 'published'),
  ('hall', 'Ben Marais Hall', 'Rustenburg', 'Stand 103, Bethlehem Drive', '014 590 3427', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 29, 'published'),
  ('hall', 'Civic Centre halls', 'Cashan', '1 Kloof Road, Extension 1', '014 590 3427', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 30, 'published'),
  ('hall', 'Tlhabane Community Hall', 'Tlhabane', 'Stand 2884, Molao Street', '014 590 3427', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 31, 'published'),
  ('hall', 'Sunrise Park Community Hall', 'Sunrise Park', 'Stand 116, Sunrise Park Extension 1', '014 590 3427', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 32, 'published'),
  ('hall', 'Boitekong Community Hall', 'Boitekong', 'Stand 1714, Boitekong', '014 590 3427', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 33, 'published'),
  ('hall', 'Paardekraal Community Hall', 'Paardekraal', 'Stand 279, Boitekong Extension 23', '014 590 3427', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 34, 'published'),
  ('hall', 'Meriting Community Hall', 'Meriting', 'Stand 127, Meriting Extension 1', '014 590 3427', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 35, 'published'),
  ('hall', 'B. Tause Community Hall', 'Lethabong', 'Stand 228, Lethabong', '014 590 3427', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 36, 'published'),
  ('hall', 'Monnakato Community Hall', 'Monnakato', 'Stand 1266, Monnakato', '014 590 3427', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 37, 'published'),
  ('hall', 'Phatsima Community Hall', 'Phatsima', null, '014 590 3427', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 38, 'published'),
  ('hall', 'Marikana Community Hall', 'Marikana', 'Marikana Regional Community Centre', '014 590 3427', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 39, 'published'),
  ('hall', 'Harry Wulfse Hall', 'Rustenburg', 'Marais Street', '014 590 3427', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 40, 'published'),
  ('sport', 'Olympia Park Stadium', 'Ward 14', null, '014 590 3334', null, 'The main municipal stadium. It was built for 18 000 spectators, of which 7 300 places can be used at present. New high-mast lights were installed in 2025/26 for professional night games.', array['Floodlights', 'Soccer']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 41, 'published'),
  ('sport', 'Monnakato Sports Ground', 'Ward 25', null, '014 590 3334', null, 'In good condition.', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 42, 'published'),
  ('sport', 'Lethabong Sports Ground', 'Ward 27', null, '014 590 3334', null, 'Well maintained.', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 43, 'published'),
  ('sport', 'Old Sports Grounds', 'Ward 42', null, '014 590 3334', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 44, 'published'),
  ('sport', 'Impala Rugby Club', 'Ward 42', null, '014 590 3334', null, 'Club grounds on municipal property.', array['Rugby']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 45, 'published'),
  ('sport', 'Rustenburg Bowling Club', 'Ward 42', null, '014 590 3334', null, 'Club grounds on municipal property.', array['Bowls']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 46, 'published'),
  ('sport', 'Rustenburg Tennis Club', 'Ward 42', null, '014 590 3334', null, 'Club grounds on municipal property.', array['Tennis']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 47, 'published'),
  ('sport', 'East End Sports Ground', 'Ward 18', null, '014 590 3334', null, 'The rugby field is maintained. The Integrated Development Plan 2026/27 records this facility as vandalised. Phone before you plan to use it.', array['Rugby']::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 48, 'published'),
  ('sport', 'Zinniaville Sports Ground', 'Ward 43', null, '014 590 3334', null, 'The change rooms are recorded as vandalised in the Integrated Development Plan 2026/27.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 49, 'published'),
  ('sport', 'New Boitekong Stadium', 'Ward 40', null, '014 590 3334', null, 'The change rooms are recorded as vandalised in the Integrated Development Plan 2026/27.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 50, 'published'),
  ('sport', 'Tlhabane Stadium', 'Tlhabane', null, '014 590 3334', null, 'The Integrated Development Plan 2026/27 records this facility as vandalised. Phone before you plan to use it.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 51, 'published'),
  ('sport', 'Bester Sports Ground', 'Tlhabane', null, '014 590 3334', null, 'The Integrated Development Plan 2026/27 records this facility as vandalised. Phone before you plan to use it.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 52, 'published'),
  ('sport', 'Meriting Sports Ground', 'Meriting', null, '014 590 3334', null, 'The Integrated Development Plan 2026/27 records this facility as vandalised. Phone before you plan to use it.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 53, 'published'),
  ('sport', 'Paardekraal Sports Ground', 'Paardekraal', null, '014 590 3334', null, 'The Integrated Development Plan 2026/27 records this facility as vandalised. Phone before you plan to use it.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 54, 'published'),
  ('sport', 'Tlaseng Sports Ground', 'Tlaseng', null, '014 590 3334', null, 'The Integrated Development Plan 2026/27 records this facility as vandalised. Phone before you plan to use it.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 55, 'published'),
  ('sport', 'Rankelenyane Sports Ground', 'Rankelenyane', null, '014 590 3334', null, 'The Integrated Development Plan 2026/27 records this facility as vandalised. Phone before you plan to use it.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 56, 'published'),
  ('sport', 'Mathopestad Sports Ground', 'Mathopestad', null, '014 590 3334', null, 'The Integrated Development Plan 2026/27 records this facility as vandalised. Phone before you plan to use it.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 57, 'published'),
  ('sport', 'Karlienpark Sports Ground', 'Karlienpark', null, '014 590 3334', null, 'The Integrated Development Plan 2026/27 records this facility as vandalised. Phone before you plan to use it.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 58, 'published'),
  ('pool', 'Municipal swimming pools', 'Rustenburg', null, '014 590 3334', 'Seasonal. The dates are announced each year.', 'The municipality has five swimming pools. Phone Sport and Recreation for the pool nearest to you and its hours.', array[]::text[], 'unknown', true, 'The addresses and the 2026/27 season dates are not published on the official website.', null, null, 'https://www.rustenburg.gov.za/pages/notices.php', 59, 'published'),
  ('park', 'Pule Street Park', 'Ward 11, Tlhabane', null, '014 590 3459', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 60, 'published'),
  ('park', 'Tlhabane Active Park', 'Ward 11, Tlhabane', null, '014 590 3459', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 61, 'published'),
  ('park', 'Bester Park', 'Ward 9, Tlhabane', null, '014 590 3459', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 62, 'published'),
  ('park', 'Noord Park, Kloofspruit', 'Ward 13', null, '014 590 3459', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 63, 'published'),
  ('park', 'Paul Bodenstein Park', 'Ward 14', null, '014 590 3459', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 64, 'published'),
  ('park', 'Joubert Park, Burgers Ford', 'Ward 14', null, '014 590 3459', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 65, 'published'),
  ('park', 'Dawes Street Park', 'Ward 18', null, '014 590 3459', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 66, 'published'),
  ('park', 'Kruisbessie Park', 'Ward 16', null, '014 590 3459', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 67, 'published'),
  ('cemetery', 'Rietvlei Cemetery', 'Ward 16', null, '014 590 3459', null, 'The main active cemetery, with an expansion planned.', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 68, 'published'),
  ('cemetery', 'Zinniaville and Karlienpark Cemetery', 'Ward 43', null, '014 590 3459', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 69, 'published'),
  ('cemetery', 'Phatsima Cemetery', 'Ward 1', null, '014 590 3459', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 70, 'published'),
  ('cemetery', 'Monnakato Cemetery', 'Ward 25', null, '014 590 3459', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 71, 'published'),
  ('cemetery', 'Marikana Cemetery', 'Ward 31', null, '014 590 3459', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 72, 'published'),
  ('cemetery', 'Lethabong Cemeteries 01 and 02', 'Ward 27', null, '014 590 3459', null, '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 73, 'published'),
  ('cemetery', 'Donkerhoek Cemetery', 'Ward 14', null, '014 590 3459', null, 'Reserved graves and reopening of family graves only.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 74, 'published'),
  ('cemetery', 'Motsatsi Cemetery', 'Ward 7', null, '014 590 3459', null, 'Reserved graves and reopening of family graves only.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 75, 'published'),
  ('cemetery', 'Pioneer Cemetery', 'Ward 14', null, '014 590 3459', null, 'Historic cemetery.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 76, 'published'),
  ('cemetery', 'Moraka Cemetery', 'Ward 11', null, '014 590 3459', null, 'No longer used for new burials.', array[]::text[], 'closed', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 77, 'published'),
  ('cemetery', 'Old Boitekong Cemetery', 'Ward 20', null, '014 590 3459', null, 'No longer used for new burials.', array[]::text[], 'closed', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 78, 'published'),
  ('cemetery', 'Old Lethabong Cemetery', 'Ward 28', null, '014 590 3459', null, 'No longer used for new burials.', array[]::text[], 'closed', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 79, 'published'),
  ('cemetery', 'Sunrise Park Cemetery', 'Ward 19', null, '014 590 3459', null, 'Full.', array[]::text[], 'closed', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 80, 'published'),
  ('waste', 'Waterval Landfill Site', 'Waterval', '25°40''26" S, 27°16''58" E', '014 590 3671', 'Monday to Saturday, 07h00 to 18h00. Sundays and public holidays, 08h00 to 17h00. Closed on Christmas Day.', 'Licensed disposal site for general waste. Hazardous waste is not accepted.', array['Household waste', 'Garden waste', 'Building waste']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/pages/waste_management.php', 81, 'published'),
  ('waste', 'Strumosa Garden Site', 'Rustenburg', null, '014 590 3101', null, 'Drop-off site for garden waste. Phone for the hours.', array['Garden waste']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/pages/notices.php', 82, 'published'),
  ('fire_station', 'Rustenburg Fire Station', 'Rustenburg central', null, '014 590 3232', '24 hours', 'The main station, with the emergency control room.', array['24-hour control room']::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 83, 'published'),
  ('fire_station', 'Marikana Fire Station', 'Marikana', null, '014 590 3232', '24 hours', '', array[]::text[], 'open', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 84, 'published'),
  ('fire_station', 'Phatsima Fire Station', 'Phatsima', null, '014 590 3232', null, 'Being refurbished, according to the Integrated Development Plan 2026/27.', array[]::text[], 'limited', false, null, null, null, 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 85, 'published')
) as v where not exists (select 1 from facilities);

-- Contact directory. Source: customer care, directorates and office pages of the official website. Office lines only.
insert into contacts (topic, name, person, phone, alternative_phone, email, hours, note, is_emergency, needs_confirmation, source_url, sort_order, status)
select * from (values
  ('Emergencies'::text, 'Fire, rescue and disaster management'::text, null::text, '014 590 3232'::text, '014 590 3444'::text, null::text, '24 hours'::text, null::text, true, false, 'https://www.rustenburg.gov.za/pages/customer_care.php'::text, 0::integer, 'published'::publish_status),
  ('Emergencies', 'Emergency from a cellphone', null, '112', null, null, '24 hours', null, true, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 1, 'published'),
  ('Emergencies', 'Rustenburg police station', null, '014 590 4100', null, null, null, 'National police emergency number: 10111', true, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 2, 'published'),
  ('Emergencies', 'Law enforcement and security', null, '014 590 3304', null, null, null, null, true, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 3, 'published'),
  ('Emergencies', 'Traffic accidents', null, '014 590 3221', '014 590 3210', null, null, null, true, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 4, 'published'),
  ('Emergencies', 'Water emergencies', null, '014 590 3324', '014 590 3521', null, null, null, true, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 5, 'published'),
  ('Customer care', 'Switchboard and customer care', null, '014 590 3111', null, 'customercare@rustenburg.gov.za', null, 'Press 1 for the switchboard, 2 for customer care or 3 for fire and disaster. In customer care, press 1 for a new complaint or 2 to follow up.', false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 6, 'published'),
  ('Customer care', 'Call centre', null, '014 590 3090', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 7, 'published'),
  ('Customer care', 'WhatsApp', null, '060 543 6563', null, null, null, 'Another municipal notice prints this number as 060 543 6626. The municipality never asks for payment through WhatsApp.', false, true, 'https://www.rustenburg.gov.za/pages/customer_care.php', 8, 'published'),
  ('Customer care', 'Anti-corruption hotline', null, '0800 701 701', null, null, null, 'Free call', false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 9, 'published'),
  ('Water and sanitation', 'Water faults', null, '014 590 3324', '014 590 3521', null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 10, 'published'),
  ('Water and sanitation', 'Water and sanitation offices', null, '014 590 3079', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 11, 'published'),
  ('Electricity', 'Electricity and streetlights', null, '014 590 3079', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 12, 'published'),
  ('Electricity', 'Mechanical and Engineering', null, '014 590 3572', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 13, 'published'),
  ('Electricity', 'Prepaid electricity call centre', null, '014 590 3006', '014 590 3045', null, null, 'Also 014 590 3838', false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 14, 'published'),
  ('Electricity', 'Prepaid electricity office', null, '014 590 3429', '014 590 3423', null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 15, 'published'),
  ('Roads and transport', 'Roads and Stormwater', null, '014 590 3066', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 16, 'published'),
  ('Roads and transport', 'Rustenburg Rapid Transport and Yarona', null, '014 590 3035', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 17, 'published'),
  ('Roads and transport', 'Director: Roads and Transport', null, '014 590 3725', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 18, 'published'),
  ('Roads and transport', 'Provincial Department of Public Works and Roads', null, '014 597 4604', null, null, null, 'For provincial roads', false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 19, 'published'),
  ('Waste and environment', 'Waste Management', null, '014 590 3671', '014 590 3101', 'jnkoana@rustenburg.gov.za', null, 'Also 014 590 3108', false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 20, 'published'),
  ('Waste and environment', 'Environmental Management', null, '014 590 3075', '014 590 3185', null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 21, 'published'),
  ('Accounts and payments', 'Billing enquiries', null, '014 590 3476', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 22, 'published'),
  ('Accounts and payments', 'Account payment queries', null, '014 590 3477', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 23, 'published'),
  ('Accounts and payments', 'Revenue office', null, '014 590 3125', '014 590 3366', null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 24, 'published'),
  ('Accounts and payments', 'Financial Management', null, '014 590 3451', '014 590 3092', null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 25, 'published'),
  ('Accounts and payments', 'Chief Financial Officer', null, '014 590 3129', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 26, 'published'),
  ('Planning, housing and building', 'Development Planning', null, '014 590 3089', '014 590 3083', null, null, 'Also 014 590 3074 and 014 590 3460', false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 27, 'published'),
  ('Planning, housing and building', 'Building Control', null, '014 590 3072', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 28, 'published'),
  ('Planning, housing and building', 'Housing', null, '014 590 3504', '014 590 3505', null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 29, 'published'),
  ('Planning, housing and building', 'Estates and Land Sales', null, '014 590 3038', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 30, 'published'),
  ('Safety and licensing', 'Driver and vehicle licensing', null, '014 590 3639', '014 590 3205', null, null, 'Also 014 590 3346', false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 31, 'published'),
  ('Safety and licensing', 'Traffic office', null, '014 590 3221', '014 590 3210', null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 32, 'published'),
  ('Safety and licensing', 'Director: Public Safety', null, '014 590 3208', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 33, 'published'),
  ('Community and libraries', 'Library and Information Services', null, '014 590 3704', '014 590 3705', null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 34, 'published'),
  ('Community and libraries', 'Cemeteries and Parks', null, '014 590 3459', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 35, 'published'),
  ('Community and libraries', 'Community halls (Civil Facilities)', null, '014 590 3427', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 36, 'published'),
  ('Community and libraries', 'Sport, recreation and swimming pools', null, '014 590 3334', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 37, 'published'),
  ('Community and libraries', 'Recreation Centre', null, '014 533 3410', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 38, 'published'),
  ('Community and libraries', 'Community Services', null, '014 590 3310', '014 590 3104', null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 39, 'published'),
  ('Business, tenders and jobs', 'Supply Chain Management', null, '014 590 3541', null, null, null, 'Tenders and quotations', false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 40, 'published'),
  ('Business, tenders and jobs', 'Central Supplier Database help', null, '014 590 3268', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 41, 'published'),
  ('Business, tenders and jobs', 'Enterprise Development', null, '014 590 3054', null, null, null, 'Business licences and LED Connect', false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 42, 'published'),
  ('Business, tenders and jobs', 'Local Economic Development', null, '014 590 3528', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 43, 'published'),
  ('Business, tenders and jobs', 'Rural Development', null, '014 590 3095', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 44, 'published'),
  ('Business, tenders and jobs', 'Outdoor advertising', null, '014 590 3300', '014 590 3435', null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 45, 'published'),
  ('Business, tenders and jobs', 'Human Resources', null, '014 590 3989', '014 590 3048', null, null, 'Vacancies and applications', false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 46, 'published'),
  ('Council and administration', 'Office of the Executive Mayor', null, '014 590 3004', '014 590 3525', 'executive.mayor@rustenburg.gov.za', null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 47, 'published'),
  ('Council and administration', 'Special Projects and Mayoral bursary', null, '014 590 3249', '014 590 3319', null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 48, 'published'),
  ('Council and administration', 'Communications and media', null, '014 590 3441', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 49, 'published'),
  ('Council and administration', 'Office of the Speaker', null, '014 590 3737', null, 'speaker@rustenburg.gov.za', null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 50, 'published'),
  ('Council and administration', 'Public participation and ward committees', null, '014 590 3866', '014 590 3070', null, null, 'Ward coordinators also on 014 590 3542 and 014 590 3133', false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 51, 'published'),
  ('Council and administration', 'Office of the Single Whip', null, '014 590 3421', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 52, 'published'),
  ('Council and administration', 'Office of the Municipal Manager', null, '014 590 3551', '014 590 3004', 'munman@rustenburg.gov.za', null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 53, 'published'),
  ('Council and administration', 'Integrated Development Plan', null, '014 590 3251', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 54, 'published'),
  ('Council and administration', 'Performance Management', null, '014 590 3263', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 55, 'published'),
  ('Council and administration', 'Legal Services', null, '014 590 3397', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 56, 'published'),
  ('Council and administration', 'Internal Audit', null, '014 590 3126', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 57, 'published'),
  ('Council and administration', 'Risk Management', null, '014 590 3847', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 58, 'published'),
  ('Council and administration', 'Project Management Unit', null, '014 590 3535', null, null, null, null, false, false, 'https://www.rustenburg.gov.za/pages/customer_care.php', 59, 'published')
) as v where not exists (select 1 from contacts);

-- Page text. Staff can change it under Page content.
insert into content_sections (page, title, body, image_path, image_alt, links, source, needs_confirmation, sort_order, status)
select * from (values
  ('about'::text, 'History'::text, 'The present municipality was established by North West Provincial Gazette 5574 of 29 September 2000, under section 12 of the Municipal Structures Act, 117 of 1998. The earlier municipalities in the area were dissolved and joined into one Category B municipality with an Executive Mayor and ward committees. A major restructuring followed in 2001 and 2002.

The town itself dates from 1851. Its oldest church and public buildings still stand around Plein Street, and iron age sites, Anglo-Boer War history and Setswana heritage are found throughout the area.'::text, null::text, null::text, '[{"label": "Heritage places to visit", "href": "/tourism"}]'::jsonb, 'Official website and Integrated Development Plan 2026/27'::text, false, 0::integer, 'published'::publish_status),
  ('about', 'Where we are', 'The municipality covers 3 423 square kilometres in the Bojanala Platinum District of North West. The Magaliesberg forms its southern edge, and most of the area is bushveld with streams that run north to the dams.

The N4 Platinum Corridor crosses the municipality and links it to Pretoria in the east and Botswana in the west. The R24, R510 and R565 connect it to Johannesburg, Thabazimbi and Sun City.

Three protected areas lie wholly or partly inside the municipality: Kgaswane Mountain Reserve, Vaalkop Dam Nature Reserve and the Magaliesberg Protected Environment.', '/images/magaliesberg-mist.jpg', 'Low cloud over the Magaliesberg near Rustenburg', '[{"label": "Street maps", "href": "/documents?category=map"}, {"label": "Spatial Development Framework", "href": "/documents/spatial-development-framework-2025"}]'::jsonb, 'Integrated Development Plan 2026/27', false, 1, 'published'),
  ('about', 'Our communities', '- Formal towns and townships, such as Rustenburg, Tlhabane, Boitekong, Phatsima, Hartbeesfontein, Kroondal and Marikana.
- Villages on the land of the Bafokeng, Bakubung, Bakwena ba Mogopa and Baphalane communities.
- Rural settlements that are not on traditional land.
- 52 informal settlements, mostly along the mining belt, with at least 24 000 households.', null, null, '[{"label": "Find your ward", "href": "/about/council"}]'::jsonb, 'Integrated Development Plan 2026/27', false, 2, 'published'),
  ('about', 'What the municipality is responsible for', 'National law gives the municipality these tasks:

- Water supply, sanitation and electricity distribution.
- Refuse removal, waste disposal and cleaning.
- Municipal roads, stormwater, street lights and public transport.
- Planning, building regulations and land use.
- Fire fighting, disaster management, traffic and licensing.
- Parks, sport, libraries, community facilities and cemeteries.
- Local tourism, street trading, billboards and business licences.

Hospitals, clinics, schools, police and social grants are the responsibility of the provincial and national government.', null, null, '[{"label": "Municipal services", "href": "/services"}, {"label": "Departments", "href": "/departments"}]'::jsonb, 'Integrated Development Plan 2026/27', false, 3, 'published'),
  ('about', 'How the municipality is governed', 'Council is the highest decision-making body. It adopts the budget, the Integrated Development Plan, policies and by-laws. The Speaker chairs its meetings.

The Executive Mayor and the Mayoral Committee give political direction to the administration. The Municipal Manager heads the administration and is supported by the Chief Financial Officer and the directors.

Ward committees, chaired by the ward councillor, bring the needs of each ward to council.', null, null, '[{"label": "Council and committees", "href": "/about/council"}, {"label": "Political leadership", "href": "/about/leadership"}, {"label": "Municipal Manager and directors", "href": "/about/municipal-manager"}]'::jsonb, 'Official website and Integrated Development Plan 2026/27', false, 4, 'published'),
  ('council', 'Committees that oversee council''s work', '- Municipal Public Accounts Committee, which examines spending and the annual report.
- Performance Audit Committee.
- Rules of Order Committee.
- Municipal Planning Tribunal, which decides land use applications.
- Local Labour Forum.

These committees are set up under section 79 of the Municipal Structures Act. The election of the chairperson of the Municipal Public Accounts Committee was deferred at the meetings of November 2026.', null, null, '[{"label": "Council minutes", "href": "/documents?category=council_document"}]'::jsonb, 'Integrated Development Plan 2026/27 and council minutes, November 2026', true, 0, 'published'),
  ('council', 'Portfolio committees', 'Ten portfolio committees advise the Executive Mayor under section 80 of the Municipal Structures Act. Each one follows the work of a directorate:

- Budget and Treasury.
- Community Development.
- Corporate Support Services.
- Integrated Development Plan, performance management and legal services.
- Local Economic Development.
- Planning and Human Settlement.
- Public Safety.
- Roads and Transport.
- Intergovernmental relations and special projects.
- Technical and Infrastructure Services.

The members for the new term will be added when council publishes them.', null, null, '[{"label": "Members of the Mayoral Committee", "href": "/about/leadership"}]'::jsonb, 'Integrated Development Plan 2026/27', true, 1, 'published'),
  ('council', 'Ward committees', 'Every ward has a ward committee, chaired by the ward councillor. Ask your ward coordinator when the next meeting is, or bring a petition or question to the Office of the Speaker.', null, null, '[{"label": "Ward Committee Policy", "href": "/documents/ward-committee-policy"}, {"label": "Contact the Office of the Speaker", "href": "/contact/directory?topic=Council+and+administration"}]'::jsonb, 'Official website', false, 2, 'published'),
  ('mayor', 'What the Office of the Executive Mayor does', 'The Executive Mayor leads the political side of the municipality and reports to council. The office coordinates communication, monitoring and evaluation, intergovernmental relations and special projects, which include the mayoral bursary and support for young people, women, older people and people with disabilities.

The office works towards five objectives:

- Quality basic services and infrastructure.
- Higher and shared economic growth and development.
- Less poverty, and clean, healthy, safe and sustainable communities.
- Participatory democracy and the Batho Pele principles.
- Good governance, financial viability and a capable institution.', null, null, '[{"label": "Mayoral bursary", "href": "/services/bursaries"}, {"label": "Contact the office", "href": "/contact/directory?topic=Council+and+administration"}]'::jsonb, 'Official website', false, 0, 'published'),
  ('speaker', 'What the Office of the Speaker does', 'The Speaker chairs council and makes sure that the public can take part in its work. The office is responsible for:

- Petitions, memorandums and public hearings.
- Public information and awareness.
- Ward committees and their records.
- Tracking whether council resolutions are carried out.
- Oversight of council committees and the rules of order.
- Support to councillors.', null, null, '[{"label": "Public participation", "href": "/participation"}, {"label": "Rules of Order By-law", "href": "/documents/rules-of-order-by-law"}]'::jsonb, 'Official website', false, 0, 'published'),
  ('whip', 'What the Office of the Single Whip does', 'The Single Whip builds working relations and discipline among the parties represented in council. The office helps parties agree on the business of council meetings and on who serves in each committee.', null, null, '[]'::jsonb, 'Official website', false, 0, 'published'),
  ('libraries', 'About the library service', 'The service is a partnership with the North West provincial government. The municipality runs the buildings, the staff and part of the costs. The province supplies the books and pays for new library buildings.

Its aim is to give everyone access to information for study, work and personal growth, and to build a culture of reading.', null, null, '[{"label": "Introduction to e-books", "href": "/documents/rustenburg-libraries-introduction-of-e-books"}]'::jsonb, 'Official website', false, 0, 'published'),
  ('libraries', 'Programmes', '- Story hours and holiday reading for children.
- Literacy training and life skills courses.
- Talks and displays, and World Book Day events.
- Outreach to schools and communities without a library.

Phone your nearest library for dates.', null, null, '[]'::jsonb, 'Official website', false, 1, 'published'),
  ('business', 'The local economy', 'Mining contributes about 61% of the municipality''s gross value added, mostly from platinum. Community services follow with about 11%.

The Integrated Development Plan names these sectors for growth:

- Tourism, arts, culture, sport and heritage.
- Agriculture and agro-processing.
- Manufacturing, logistics and industrial development.
- Mining beneficiation.
- Education and skills development.
- Informal trade and the green economy.', null, null, '[{"label": "Local Economic Development Plan", "href": "/documents/local-economic-development-plan"}]'::jsonb, 'Integrated Development Plan 2026/27', false, 0, 'published'),
  ('business', 'Mining', 'Rustenburg lies on the western limb of the Bushveld Complex, one of the world''s richest sources of platinum group metals. Several large platinum mines operate in and around the municipality, and chrome is mined as well.

Mines pay for community projects through their social and labour plans. These are listed in the Integrated Development Plan, with the wards where they take place.', null, null, '[{"label": "Read the Integrated Development Plan", "href": "/idp"}]'::jsonb, 'Integrated Development Plan 2026/27', false, 1, 'published'),
  ('business', 'What the municipality is working on', '- A diverse economy with industries that add value to local products.
- A good business environment for tourism, investment and trade.
- Support for small, medium and micro enterprises and for broad-based black economic empowerment.
- Stronger township and rural economies.
- Partnerships with local industries.

Farmers can get help at the Farmers'' Production Support Unit, which is due for renovation in 2026/27.', null, null, '[{"label": "Investment incentives policy", "href": "/documents/investment-incentives-policy"}, {"label": "Long Term Financial Plan", "href": "/documents/long-term-financial-plan"}]'::jsonb, 'Integrated Development Plan 2026/27', false, 2, 'published'),
  ('tourism', 'Rustenburg Visitors Information Centre', 'The centre is at the entrance to Nelson Mandela Drive, at 28 Abbey Street. Staff can help you with maps, places to stay, tour operators, vehicle hire, dining, shopping and places of interest.

Tourism businesses can ask for help with grading, road signs, rezoning, tourism associations and registration as a supplier.', null, null, '[{"label": "Plan your visit", "href": "/tourism/plan-your-visit"}]'::jsonb, 'Official website and municipal notice of 25 June 2026', false, 0, 'published')
) as v where not exists (select 1 from content_sections);

-- Vision, mission, values and priorities, as adopted in the Integrated Development Plan 2026/27.
insert into content_sections (page, title, body, source, needs_confirmation, sort_order, status)
select 'strategy', v.title, v.body, 'Integrated Development Plan 2026/27', v.confirm, v.sort_order, 'published' from (values
  ('Vision', 'A smart and environmentally friendly city where all communities enjoy a high quality of life and diversity.', true, 0),
  ('Mission', 'To continuously improve the quality of life of residents by stimulating economic growth, improving the quality of services through best practice, and working sustainably with an inclusive approach to government.', false, 1),
  ('Values', '- Customer first.
- Integrity and transparency.
- Speedy execution.', false, 2),
  ('Strategic priorities', '- Basic services and infrastructure
- Economic growth and jobs
- Financial viability
- A clean, green and safe environment
- Rural development
- Good governance and public participation
- Institutional development', false, 3)
) as v (title, body, confirm, sort_order)
where not exists (select 1 from content_sections c where c.page = 'strategy');


-- Figures. Rows that differ between official sources are marked for confirmation.
insert into statistics (topic, label, value, amount, note, source, needs_confirmation, sort_order, status)
select * from (values
  ('overview'::text, 'people counted in Census 2022'::text, '562 031'::text, null::numeric, null::text, 'Statistics South Africa'::text, false, 0::integer, 'published'::publish_status),
  ('overview', 'municipal area', '3 423 km²', null, null, 'Integrated Development Plan 2026/27', false, 1, 'published'),
  ('overview', 'wards', '45', null, null, 'Integrated Development Plan 2026/27', false, 2, 'published'),
  ('overview', 'councillors', '90', null, null, 'Council minutes, 24 November 2026', false, 3, 'published'),
  ('population', 'Census 2001', '387 096', 387096, null, 'Statistics South Africa', false, 4, 'published'),
  ('population', 'Census 2011', '549 575', 549575, null, 'Statistics South Africa', false, 5, 'published'),
  ('population', 'Census 2022', '562 031', 562031, null, 'Statistics South Africa', false, 6, 'published'),
  ('population', 'Mid-year estimate', '718 943', 718943, 'The development plan gives this figure for 2022 in one place and 2025 in another. It is much higher than the census count.', 'Integrated Development Plan 2026/27', true, 7, 'published'),
  ('population_age', 'Under 15 years', '24.7%', 24.7, null, 'Integrated Development Plan 2026/27', false, 8, 'published'),
  ('population_age', '15 to 64 years', '71.3%', 71.3, null, 'Integrated Development Plan 2026/27', false, 9, 'published'),
  ('population_age', '65 years and older', '4.0%', 4.0, 'Worked out from the other two figures.', 'Integrated Development Plan 2026/27', false, 10, 'published'),
  ('households', 'Households', '239 000', null, 'Estimate for 2020', 'Integrated Development Plan 2026/27', false, 11, 'published'),
  ('households', 'Homes that use electricity for lighting', '94.5%', 94.5, '83% in 2011', 'Integrated Development Plan 2026/27', false, 12, 'published'),
  ('households', 'Households in formal homes', '85.9%', 85.9, null, 'Integrated Development Plan 2026/27', false, 13, 'published'),
  ('water_access', 'Tap inside the home', '108 002', 108002, null, 'Integrated Development Plan 2026/27', false, 14, 'published'),
  ('water_access', 'Tap in the yard', '77 516', 77516, null, 'Integrated Development Plan 2026/27', false, 15, 'published'),
  ('water_access', 'Community tap', '9 691', 9691, null, 'Integrated Development Plan 2026/27', false, 16, 'published'),
  ('water_access', 'No access to piped water', '8 449', 8449, null, 'Integrated Development Plan 2026/27', false, 17, 'published'),
  ('education', 'No schooling', '3.9%', 3.9, '13 856 adults', 'Integrated Development Plan 2026/27', false, 18, 'published'),
  ('education', 'Some primary', '7.2%', 7.2, '25 713 adults', 'Integrated Development Plan 2026/27', false, 19, 'published'),
  ('education', 'Completed primary', '4%', 4, '14 476 adults', 'Integrated Development Plan 2026/27', false, 20, 'published'),
  ('education', 'Some secondary', '33.8%', 33.8, '120 820 adults', 'Integrated Development Plan 2026/27', false, 21, 'published'),
  ('education', 'Grade 12', '42.1%', 42.1, '150 428 adults', 'Integrated Development Plan 2026/27', false, 22, 'published'),
  ('education', 'Higher education', '8.2%', 8.2, '29 300 adults', 'Integrated Development Plan 2026/27', false, 23, 'published'),
  ('education', 'Other', '0.8%', 0.8, '2 890 adults', 'Integrated Development Plan 2026/27', false, 24, 'published'),
  ('economy', 'of economic output comes from mining', '61.1%', 61.1, null, 'Integrated Development Plan 2026/27', false, 25, 'published'),
  ('economy', 'comes from community services', '11.1%', 11.1, null, 'Integrated Development Plan 2026/27', false, 26, 'published'),
  ('infrastructure', 'of municipal road', '1 911 km', null, '1 360 km paved and 551 km gravel', 'Integrated Development Plan 2026/27', false, 27, 'published'),
  ('infrastructure', 'of drinking water used a day', '135 megalitres', null, 'About 90 from Rand Water. The plan lists the other suppliers with figures that do not add up exactly.', 'Integrated Development Plan 2026/27', true, 28, 'published'),
  ('infrastructure', 'refuse collection points', 'More than 100 000', null, null, 'Integrated Development Plan 2026/27', false, 29, 'published'),
  ('infrastructure', 'treat the area''s sewage', '4 wastewater works', null, 'Boitekong, Rustenburg, Lethabong and Monnakato', 'Integrated Development Plan 2026/27', false, 30, 'published'),
  ('health', 'Clinics', '19', 19, null, 'Integrated Development Plan 2026/27', false, 31, 'published'),
  ('health', 'Community health centres', '3', 3, null, 'Integrated Development Plan 2026/27', false, 32, 'published'),
  ('health', 'Public hospital: Job Shimankana Tabane', '1', 1, null, 'Integrated Development Plan 2026/27', false, 33, 'published'),
  ('council_seats', 'ANC', '35', 35, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 34, 'published'),
  ('council_seats', 'DA', '13', 13, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 35, 'published'),
  ('council_seats', 'EFF', '12', 12, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 36, 'published'),
  ('council_seats', 'ActionSA', '6', 6, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 37, 'published'),
  ('council_seats', 'SACP', '4', 4, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 38, 'published'),
  ('council_seats', 'VF Plus', '3', 3, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 39, 'published'),
  ('council_seats', 'MKP', '3', 3, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 40, 'published'),
  ('council_seats', 'Labour Party', '3', 3, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 41, 'published'),
  ('council_seats', 'RPP', '2', 2, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 42, 'published'),
  ('council_seats', 'SLK26', '2', 2, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 43, 'published'),
  ('council_seats', 'Patriotic Alliance', '1', 1, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 44, 'published'),
  ('council_seats', 'ATM', '1', 1, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 45, 'published'),
  ('council_seats', 'Tsogang', '1', 1, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 46, 'published'),
  ('council_seats', 'Lethabong Service Movement', '1', 1, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 47, 'published'),
  ('council_seats', 'Purple Party Ikageng', '1', 1, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 48, 'published'),
  ('council_seats', 'Badiredi Ba Setšhaba', '1', 1, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 49, 'published'),
  ('council_seats', 'Bakanana Pele Campaign', '1', 1, null, 'Local government elections, 4 November 2026. Party figures from municipalities.co.za; 90 seats confirmed by the council minutes.', false, 50, 'published'),
  ('district_seats', 'ANC', '9', 9, null, 'Special council minutes, 27 November 2026', false, 51, 'published'),
  ('district_seats', 'DA', '2', 2, null, 'Special council minutes, 27 November 2026', false, 52, 'published'),
  ('district_seats', 'EFF', '2', 2, null, 'Special council minutes, 27 November 2026', false, 53, 'published'),
  ('district_seats', 'ActionSA', '2', 2, null, 'Special council minutes, 27 November 2026', false, 54, 'published'),
  ('district_seats', 'VF Plus', '1', 1, null, 'Special council minutes, 27 November 2026', false, 55, 'published'),
  ('needs', 'Water', '45 wards', 45, null, 'Integrated Development Plan 2026/27', false, 56, 'published'),
  ('needs', 'Job creation', '45 wards', 45, null, 'Integrated Development Plan 2026/27', false, 57, 'published'),
  ('needs', 'Electricity', '32 wards', 32, null, 'Integrated Development Plan 2026/27', false, 58, 'published'),
  ('needs', 'Housing', '25 wards', 25, null, 'Integrated Development Plan 2026/27', false, 59, 'published'),
  ('needs', 'Roads and stormwater', '21 wards', 21, null, 'Integrated Development Plan 2026/27', false, 60, 'published'),
  ('needs', 'Sanitation', '16 wards', 16, null, 'Integrated Development Plan 2026/27', false, 61, 'published'),
  ('needs', 'Community halls', '11 wards', 11, null, 'Integrated Development Plan 2026/27', false, 62, 'published'),
  ('needs', 'Sidewalks', '10 wards', 10, null, 'Integrated Development Plan 2026/27', false, 63, 'published'),
  ('needs', 'Parks', '8 wards', 8, null, 'Integrated Development Plan 2026/27', false, 64, 'published'),
  ('needs', 'Police stations', '8 wards', 8, null, 'Integrated Development Plan 2026/27', false, 65, 'published'),
  ('needs', 'Municipal buildings and vacant stands', '5 wards', 5, null, 'Integrated Development Plan 2026/27', false, 66, 'published'),
  ('needs', 'Small business support', '5 wards', 5, null, 'Integrated Development Plan 2026/27', false, 67, 'published'),
  ('needs', 'Cemeteries', '4 wards', 4, null, 'Integrated Development Plan 2026/27', false, 68, 'published'),
  ('needs', 'Waste removal', '4 wards', 4, null, 'Integrated Development Plan 2026/27', false, 69, 'published'),
  ('needs', 'Trading stalls', '2 wards', 2, null, 'Integrated Development Plan 2026/27', false, 70, 'published'),
  ('needs', 'Fire services', '1 ward', 1, null, 'Integrated Development Plan 2026/27', false, 71, 'published'),
  ('capital_budget', 'Capital budget 2026/27', 'R482.7 million', null, 'One table in the plan is headed 2025/26, and another paragraph gives a different own-funds amount.', 'Integrated Development Plan 2026/27', true, 72, 'published'),
  ('capital_budget', 'from grants', 'R381 million', null, null, 'Integrated Development Plan 2026/27', false, 73, 'published'),
  ('capital_budget', 'from own funds', 'R101.6 million', null, null, 'Integrated Development Plan 2026/27', true, 74, 'published')
) as v where not exists (select 1 from statistics);

-- Accommodation and tour operators listed by the official Visitors Information Centre. Listing is not an endorsement.
insert into tourism_listings (kind, name, description, location, phone, website, needs_confirmation, source_url, sort_order, status)
select * from (values
  ('accommodation'::text, 'ANEW Resort Hunters Rest'::text, 'Four-star family resort below the Magaliesberg.'::text, 'Rustenburg'::text, null::text, 'https://anewhotels.com/hotels/hunters-rest/'::text, false, 'https://www.rustenburg.gov.za/pages/accomodation.php'::text, 0::integer, 'published'::publish_status),
  ('accommodation', 'Akwaaba Lodge', 'Lodge on a 72 hectare farm.', 'About 19 km from Rustenburg', null, 'https://akwaabalodge.co.za/', false, 'https://www.rustenburg.gov.za/pages/accomodation.php', 1, 'published'),
  ('accommodation', 'Ananda Lodge', 'Lodge on the edge of the city.', 'Outskirts of Rustenburg', null, 'https://anandalodge.co.za/', false, 'https://www.rustenburg.gov.za/pages/accomodation.php', 2, 'published'),
  ('accommodation', 'Kedar Heritage Lodge', 'Lodge and conference venue.', 'Boekenhoutfontein', null, 'https://kedar.co.za/', false, 'https://www.rustenburg.gov.za/pages/accomodation.php', 3, 'published'),
  ('accommodation', 'Kgaswane Country Lodge', 'Country lodge near Kgaswane Mountain Reserve.', 'Rustenburg', null, null, true, 'https://www.rustenburg.gov.za/pages/accomodation.php', 4, 'published'),
  ('accommodation', 'Molokwane Lodge', 'Lodge beside an iron age Bakwena village site.', 'About 22 km west of Rustenburg', null, null, true, 'https://www.rustenburg.gov.za/pages/accomodation.php', 5, 'published'),
  ('accommodation', 'Orion Safari Hotel', 'Hotel and conference centre.', 'Rustenburg', null, 'https://orionhotels.co.za/', false, 'https://www.rustenburg.gov.za/pages/accomodation.php', 6, 'published'),
  ('accommodation', 'Road Lodge Rustenburg', 'Budget hotel of the City Lodge group.', 'Rustenburg', null, 'https://citylodgehotels.com/', false, 'https://www.rustenburg.gov.za/pages/accomodation.php', 7, 'published'),
  ('accommodation', 'Royal Marang Hotel', 'Five-star hotel.', 'Phokeng', null, 'https://www.royalmarang.com/', false, 'https://www.rustenburg.gov.za/pages/accomodation.php', 8, 'published'),
  ('accommodation', 'RTB Boutique Hotel', 'Small hotel with individually decorated rooms.', 'Rustenburg', null, 'https://www.excalibur-rtb.co.za/website/', false, 'https://www.rustenburg.gov.za/pages/accomodation.php', 9, 'published'),
  ('accommodation', 'Sparkling Waters Hotel', 'Hotel on the Krom River in the Magaliesberg.', 'Near Rustenburg', null, 'http://www.sparklinghotels.co.za/', false, 'https://www.rustenburg.gov.za/pages/accomodation.php', 10, 'published'),
  ('accommodation', 'StayEasy Rustenburg', 'Budget hotel.', 'Rustenburg', null, null, true, 'https://www.rustenburg.gov.za/pages/accomodation.php', 11, 'published'),
  ('accommodation', 'Sundown Country Estate', 'Country estate near Pilanesberg.', 'Near Pilanesberg', null, 'https://sundowncountryestate.com/', false, 'https://www.rustenburg.gov.za/pages/accomodation.php', 12, 'published'),
  ('accommodation', 'TMOGro Lodge', 'Mountain lodge.', 'About 10 km from Waterfall Mall', null, null, true, 'https://www.rustenburg.gov.za/pages/accomodation.php', 13, 'published'),
  ('tour_operator', 'Lengau Tours', 'Tailor-made tours and safaris, in business since 2002.', null, null, 'https://lengaulodge.co.za/', false, 'https://www.rustenburg.gov.za/pages/tour_operators.php', 14, 'published'),
  ('tour_operator', 'Maboe Tours and Safaris', 'Tours and transport.', null, null, 'https://www.maboetours.co.za/', false, 'https://www.rustenburg.gov.za/pages/tour_operators.php', 15, 'published'),
  ('tour_operator', 'Mankwe Gametrackers', 'Game drives and outdoor activities.', 'Pilanesberg National Park', null, 'https://mankwegametrackers.co.za/', false, 'https://www.rustenburg.gov.za/pages/tour_operators.php', 16, 'published'),
  ('tour_operator', 'Nare Travel and Tours', 'Travel and tours.', null, null, 'https://nare.am/', false, 'https://www.rustenburg.gov.za/pages/tour_operators.php', 17, 'published'),
  ('tour_operator', 'Tautona Safaris', 'Tours of North West and the rest of South Africa.', null, null, 'https://tautonasafaris.co.za/', false, 'https://www.rustenburg.gov.za/pages/tour_operators.php', 18, 'published'),
  ('tour_operator', 'Tlhago Nature Travellers', 'Passenger transport and nature tours.', null, null, 'https://www.naturetravellers.co.za/', false, 'https://www.rustenburg.gov.za/pages/tour_operators.php', 19, 'published'),
  ('information', 'Rustenburg Visitors Information Centre', 'Maps, accommodation, tour operators and places of interest.', '28 Abbey Street, at the entrance to Nelson Mandela Drive', '014 590 3111', null, false, 'https://www.rustenburg.gov.za/pages/visitors_information_center.php', 20, 'published')
) as v where not exists (select 1 from tourism_listings);

-- More places to visit. within_municipality separates local places from regional ones.
insert into attractions (slug, name, category, summary, description, location, website, within_municipality, sort_order, status) values
  ('vaalkop-dam-nature-reserve', 'Vaalkop Dam Nature Reserve', 'Nature', 'A dam and bushveld reserve north-east of the city with more than 340 recorded bird species.', 'The reserve lies near Beestekraal. It has a variety of bushveld game, and the dam holds many kinds of fish. One part of the dam is set aside for water sports, and an 800 hectare bird sanctuary is closed to the public.

Ask the reserve about gates, permits and fees before you travel.', 'Near Beestekraal', null, true, 20, 'published'),
  ('buffelspoort-dam', 'Buffelspoort Dam', 'Nature', 'A dam at the foot of the Magaliesberg, east of the city, known for fishing and weekends away.', 'Buffelspoort Dam lies between Rustenburg and Mooinooi. Resorts on its shores offer camping, chalets, fishing and picnic places.

Access is through the resorts, so phone before you go.', 'East of Rustenburg', null, true, 21, 'published'),
  ('madikwe-game-reserve', 'Madikwe Game Reserve', 'Wildlife', 'A large malaria-free Big Five reserve on the Botswana border, with guided drives from its lodges.', 'Madikwe is north-west of Rustenburg, near the Botswana border. Visitors stay in one of its lodges and explore the reserve on guided drives.

The reserve is outside the municipal area.', 'Near the Botswana border', null, false, 22, 'published'),
  ('hartbeespoort', 'Hartbeespoort', 'Nature', 'A dam and holiday area in the Magaliesberg between Rustenburg and Pretoria.', 'Hartbeespoort is known for its dam, cableway, markets and restaurants. It lies east of Rustenburg, close to the N4.

The town is outside the municipal area.', 'East of Rustenburg', 'https://hartbeespoortonline.co.za/', false, 23, 'published'),
  ('cradle-of-humankind', 'Cradle of Humankind', 'Heritage', 'The Sterkfontein Caves and the Maropeng visitor centre, in a UNESCO World Heritage Site.', 'Important fossils of early human ancestors have been found in these caves. The Maropeng visitor centre tells their story.

The site is in Gauteng, outside the municipal area.', 'Gauteng', 'https://www.maropeng.co.za/', false, 24, 'published')
on conflict (slug) do nothing;

-- Photographs. The municipality still has to confirm the rights for pictures taken from its website and newsletters.
insert into photos (title, album, image_path, image_alt, width, height, credit, source_url, rights_confirmed, sort_order, status)
select * from (values
  ('Missionary Mpheni House'::text, 'City and municipal buildings'::text, '/images/gallery/mpheni-house.jpg'::text, 'Missionary Mpheni House, the municipal office tower, seen from the street'::text, 1600::integer, 1067::integer, 'Rustenburg Local Municipality'::text, 'https://www.rustenburg.gov.za/assets/img/rusty-news.JPG'::text, false, 0::integer, 'published'::publish_status),
  ('Council chamber', 'Council and community', '/images/gallery/council-chamber.jpg', 'Three officials at the front table of the council chamber during a meeting in April 2023', 1024, 768, 'Rustenburg Local Municipality', 'https://www.rustenburg.gov.za/pages/speaker.php', false, 1, 'published'),
  ('Community meeting', 'Council and community', '/images/gallery/community-meeting.jpg', 'Residents standing in a wide circle at an outdoor community meeting', 1280, 960, 'Rustenburg Local Municipality', 'https://www.rustenburg.gov.za/', false, 2, 'published'),
  ('Road safety operation', 'Council and community', '/images/gallery/road-safety-team.jpg', 'Traffic and public safety officers in uniform at a road safety operation', 1150, 560, 'Rustenburg Local Municipality', 'https://www.rustenburg.gov.za/Documents/Tswelopele%20Official%20RLM%20Newsletter-April%202026%20Issue.pdf', false, 3, 'published'),
  ('Pedestrian crossing', 'Infrastructure and service delivery', '/images/gallery/road-marking.jpg', 'Newly painted pedestrian crossing on a municipal road', 1599, 899, 'Rustenburg Local Municipality', 'https://www.rustenburg.gov.za/', false, 4, 'published'),
  ('Paved road', 'Infrastructure and service delivery', '/images/gallery/road-paving.jpg', 'Block-paved road with traffic cones and a worker in blue overalls', 776, 720, 'Rustenburg Local Municipality', 'https://www.rustenburg.gov.za/', false, 5, 'published'),
  ('Road construction', 'Infrastructure and service delivery', '/images/gallery/road-construction.jpg', 'Earthworks beside a main road at dusk, September 2017', 1200, 723, 'Rustenburg Local Municipality', 'https://www.rustenburg.gov.za/', false, 6, 'published'),
  ('Water pump station', 'Infrastructure and service delivery', '/images/gallery/water-pumps.jpg', 'Large blue water pipes inside a municipal pump station', 830, 505, 'Rustenburg Local Municipality', 'https://www.rustenburg.gov.za/Documents/Official%20RLM%20Newsletter%202026%20-%20Feb%20Issue-01..pdf', false, 7, 'published'),
  ('Flushing a hydrant', 'Infrastructure and service delivery', '/images/gallery/hydrant-flushing.jpg', 'Worker flushing water from a hydrant beside a paved road', 899, 1599, 'Rustenburg Local Municipality', 'https://www.rustenburg.gov.za/', false, 8, 'published'),
  ('Yarona bus in the city', 'Infrastructure and service delivery', '/images/gallery/yarona-bus.jpg', 'Orange Yarona bus passing Missionary Mpheni House', 1600, 715, 'Rustenburg Local Municipality', 'https://www.rustenburg.gov.za/Documents/Official%20RLM%20Newsletter%202026%20-%20Feb%20Issue-01..pdf', false, 9, 'published'),
  ('Yarona fleet', 'Infrastructure and service delivery', '/images/gallery/yarona-fleet.jpg', 'Row of orange Yarona buses photographed from the air', 1200, 733, 'Rustenburg Local Municipality', 'https://www.rustenburg.gov.za/Documents/Larona%20Bulleting%20-%20Q1%202025.pdf', false, 10, 'published'),
  ('Yarona passengers', 'Council and community', '/images/gallery/yarona-passengers.jpg', 'Yarona staff helping a passenger who uses a wheelchair beside a bus', 1024, 768, 'Rustenburg Local Municipality', 'https://www.rustenburg.gov.za/Documents/Larona%20Bulleting%20-%20Q1%202025.pdf', false, 11, 'published'),
  ('Magaliesberg at dawn', 'Tourism and nature', '/images/magaliesberg-mist.jpg', 'Low cloud over the Magaliesberg near Rustenburg', 1920, 1179, 'JMK, CC BY-SA 4.0', 'https://commons.wikimedia.org/', true, 12, 'published'),
  ('Olifantsnek cliffs', 'Tourism and nature', '/images/olifantsnek.jpg', 'Cliffs of the Magaliesberg rising above grassland', 1920, 750, 'Androstachys, CC BY-SA 3.0', 'https://commons.wikimedia.org/', true, 13, 'published'),
  ('Waterfall in the Magaliesberg', 'Tourism and nature', '/images/waterfall.jpg', 'Hikers below a waterfall between rust-coloured cliffs', 1920, 1438, 'South African Tourism, CC BY 2.0', 'https://commons.wikimedia.org/', true, 14, 'published'),
  ('Kgaswane Mountain Reserve', 'Tourism and nature', '/images/kgaswane.jpg', 'Open grassland and hills in Kgaswane Mountain Reserve', 1920, 1280, 'Marco Schmidt, CC BY-SA 3.0', 'https://commons.wikimedia.org/', true, 15, 'published'),
  ('Plein Street', 'Tourism and nature', '/images/plein-street.jpg', 'Historic white gabled building on Plein Street in central Rustenburg', 1920, 1280, 'PHParsons, CC BY-SA 3.0', 'https://commons.wikimedia.org/', true, 16, 'published'),
  ('Royal Bafokeng Stadium', 'Tourism and nature', '/images/royal-bafokeng-stadium.jpg', 'Night match at Royal Bafokeng Stadium in Phokeng', 1920, 1440, '2010 World Cup - Shine 2010, CC BY 2.0', 'https://commons.wikimedia.org/', true, 17, 'published'),
  ('Balloons over Pilanesberg', 'Tourism and nature', '/images/balloons.jpg', 'Hot-air balloons over Pilanesberg National Park', 1920, 1214, 'Derek Keats, CC BY 2.0', 'https://commons.wikimedia.org/', true, 18, 'published')
) as v where not exists (select 1 from photos);

-- Capital projects in the 2026/27 budget. Source: Integrated Development Plan 2026/27, table 68. Budgeted is not the same as started.
insert into projects (slug, title, summary, sector, location, budget_rand, ward_number, financial_year, progress, source_url, sort_order, status) values
  ('bospoort-bulk-water-pipeline', 'Bospoort bulk water pipeline', 'New bulk pipeline from the Bospoort water works, the largest project in the 2026/27 capital budget.', 'water', 'Whole municipality', 100000000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 20, 'published'),
  ('monnakato-water-storage-and-pump-station', 'Monnakato water storage and pump station', 'Water storage and a pump station for Monnakato.', 'water', 'Monnakato', 18342000, 25, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 21, 'published'),
  ('greater-boitekong-water-pipelines', 'Greater Boitekong water pipelines and storage', 'Replacement of bulk pipelines, storage and street pipes in wards 19, 20 and 21.', 'water', 'Boitekong', 15465000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 22, 'published'),
  ('tlhabane-water-pipe-replacement', 'Tlhabane water pipe replacement', 'Replacement of old asbestos cement water pipes in wards 9, 10, 11 and 13.', 'water', 'Tlhabane', 10000000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 23, 'published'),
  ('lethabong-sewer-phase-e', 'Lethabong sewer, phase E', 'Sewer pipes, toilet structures and improvements to the wastewater works in wards 27 and 28.', 'sanitation', 'Lethabong', 10000000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 24, 'published'),
  ('lethabong-sewer-phase-f', 'Lethabong sewer, phase F', 'The next phase of the Lethabong sewer programme in wards 27 and 28.', 'sanitation', 'Lethabong', 10000000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 25, 'published'),
  ('asbestos-cement-sewer-pipe-replacement', 'Tlhabane sewer pipe replacement, new phase', 'Replacement of asbestos cement sewer pipes in wards 9, 10, 11 and 13.', 'sanitation', 'Tlhabane', 5000000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 26, 'published'),
  ('cashan-geelhout-industrial-water-mains', 'New mains from the Cashan reservoir', 'New water mains from the Cashan reservoir to the Geelhout and Industrial reservoirs.', 'water', 'Cashan and Geelhoutpark', 3500000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 27, 'published'),
  ('marikana-pump-station', 'Marikana pump station refurbishment', 'Refurbishment of the pump station that serves wards 31 and 32.', 'water', 'Marikana', 1037000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 28, 'published'),
  ('pendoring-road-crossing', 'Pendoring Road crossing', 'Improvement of the Pendoring Road crossing.', 'roads', 'Ward 14', 2500000, 14, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 29, 'published'),
  ('phala-road-crossing', 'Phala Road crossing', 'Improvement of the Phala Road crossing in wards 19, 20 and 21.', 'roads', 'Boitekong', 1250000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 30, 'published'),
  ('road-marking-machine', 'Road marking machine', 'Purchase of a road marking machine for the maintenance teams.', 'roads', 'Whole municipality', 750000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 31, 'published'),
  ('van-belkum-street-rehabilitation', 'Van Belkum Street rehabilitation', 'First stage of the rehabilitation of Van Belkum Street.', 'roads', 'Rustenburg East', 500000, 18, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 32, 'published'),
  ('vandalised-electricity-network-repairs', 'Repair of vandalised electricity network', 'Repairs to parts of the electricity network damaged by vandalism.', 'electricity', 'Whole municipality', 523000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 33, 'published'),
  ('substation-building-refurbishment', '11 kV substation buildings', 'Refurbishment of substation buildings.', 'electricity', 'Whole municipality', 321000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 34, 'published'),
  ('specialised-vehicles', 'Specialised municipal vehicles', 'Purchase of specialised vehicles for service delivery.', 'other', 'Whole municipality', 7302000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 35, 'published'),
  ('farmers-production-support-unit', 'Farmers'' Production Support Unit', 'Renovation of the unit that supports local farmers.', 'community', 'Whole municipality', 500000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 36, 'published'),
  ('rankelenyane-community-centre-paving', 'Rankelenyane Regional Community Centre paving', 'Paving at the Regional Community Centre.', 'community', 'Rankelenyane', 250000, 29, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 37, 'published'),
  ('lethabong-beehives', 'Lethabong beehives', 'Support for the beekeeping project in wards 27 and 28.', 'community', 'Lethabong', 131000, null, '2026/27', 'planned', 'https://www.rustenburg.gov.za/Documents/IDP%20REVIEW%202026%202027%20FINAL.pdf', 38, 'published')
on conflict (slug) do nothing;

-- Tenders: the erratum of 27 November 2026 and the withdrawal notice of 18 December 2026.
update tenders set tender_status = 'cancelled', closing_at = '2027-01-13 10:00+02',
  description = 'WITHDRAWN. The municipality withdrew this tender in the Rustenburg Herald of 18 December 2026, to clarify the requirements and the preference point system. It expects to advertise it again in January 2027. Bidders who already paid for the document can use the same proof of payment, with reference 112.' || E'\n\n' || 'The original tender was for an on-site integrated financial management and internal control system that complies with the Municipal Standard Chart of Accounts, for a period of five years. An erratum of 27 November 2026 had moved the closing date to 13 January 2027.'
  where reference = 'RLM/BTO/112/2026/27' and tender_status <> 'cancelled';
update tenders set description = description || E'\n\n' || 'An erratum of 27 November 2026 confirmed the closing date of 11 January 2027 at 10h00, removed the CIDB grading requirement and replaced the tender document. Use the version published here.',
  submission_details = submission_details || ' Bids stay valid for 90 days. Objections must be lodged within 14 days of the decision.', contact_technical = 'louisam@rustenburg.gov.za'
  where reference = 'RLM/BTO/0008/2026/27' and description not like '%erratum of 27 November 2026%';
insert into attachments (tender_id, title, external_url, mime_type)
select t.id, v.title, v.url, 'application/pdf' from (values
  ('RLM/BTO/0008/2026/27', 'Erratum of 27 November 2026', 'https://www.rustenburg.gov.za/Documents/Erratum%2027%20November%202026.pdf'),
  ('RLM/BTO/112/2026/27', 'Erratum of 27 November 2026', 'https://www.rustenburg.gov.za/Documents/Erratum%2027%20November%202026.pdf'),
  ('RLM/BTO/112/2026/27', 'Withdrawal notice, 18 December 2026', 'https://www.rustenburg.gov.za/Documents/RHERAL0271812.pdf')
) as v (reference, title, url) join tenders t on t.reference = v.reference
where not exists (select 1 from attachments a where a.tender_id = t.id and a.external_url = v.url);

-- Totals announced in the budget speech, shown on the budgets page.
insert into statistics (topic, label, value, amount, source, sort_order, status)
select 'budget', v.label, v.value, v.amount, 'Budget speech 2026/27', v.sort_order, 'published' from (values
  ('total revenue, 2026/27', 'R7.957 billion', 7957000000, 0), ('operating expenditure, 2026/27', 'R7.093 billion', 7093000000, 1), ('capital budget, 2026/27', 'R449 million', 449000000, 2)
) as v (label, value, amount, sort_order)
where not exists (select 1 from statistics s where s.topic = 'budget');

-- Notices that were missing. Each one links to the signed original.
insert into notices (slug, title, category, notice_number, published_on, expires_on, summary, body, external_url, status) values
  ('scam-alert-false-requests-for-payment', 'Scam alert: false requests for payment', 'General', null, '2025-09-15', null, 'The municipality never asks for payment or proof of payment through WhatsApp.', 'People who pretend to work for the municipality have contacted residents and suppliers to ask for money.

The municipality never asks for payment or proof of payment through WhatsApp. If you receive such a message, do not pay. Phone customer care on 014 590 3111 to check, and report fraud on 0800 701 701.', 'https://www.rustenburg.gov.za/Documents/Public%20Notice%20Scam%20Alert%20.pdf', 'published'),
  ('festive-season-swimming-pool-closures-2025', 'Festive season dates for municipal swimming pools', 'Facilities', '59/2025', '2025-12-12', '2026-01-02', 'Swimming pools were closed on 25 and 26 December 2025 and from 31 December 2025 to 2 January 2026.', 'Municipal swimming pools were closed on 25 and 26 December 2025, and from 31 December 2025 to 2 January 2026. The season ran until 15 April 2026.

No notice about the 2026/27 season had been published by 23 December 2026. Phone Sport and Recreation on 014 590 3334.', 'https://www.rustenburg.gov.za/Documents/Municipal%20Pools%20Operation%20Festive%20Season%20Notice.pdf', 'published'),
  ('licensing-and-testing-services', 'Licensing and testing services', 'Service delivery', null, '2025-12-10', null, 'Services offered by the Licensing and Testing office of Public Safety.', 'The Licensing and Testing office offers:

- Renewal of driving licences.
- Appointments for learner and driving licences.
- Renewal, registration and licensing of motor vehicles.
- Dealer stock of purchased motor vehicles.
- Testing of motor vehicles.

The notice announced that the office would stay open in December 2025. Phone 014 590 3205 for the current hours.', 'https://www.rustenburg.gov.za/Documents/Traffic%20Department%20Public%20Notice.pdf', 'published'),
  ('wa-van-zyl-hall-closed-for-renovations', 'WA van Zyl Hall closed for renovations', 'Facilities', '40/2025', '2025-10-27', null, 'The hall has been closed for renovations since 15 October 2025.', 'WA van Zyl Hall has been closed for renovations since 15 October 2025. No reopening date has been published. Phone Civil Facilities on 014 590 3427 about other halls.', 'https://www.rustenburg.gov.za/Documents/NOTICE%20FOR%20CLOSING%20OF%20WA%20VAN%20ZYL%20HALL%20DUE%20TO%20RENOVATIONS.pdf', 'published'),
  ('review-of-the-outdoor-advertising-by-law', 'Proposed review of the Outdoor Advertising By-law', 'Public participation', '01/2026', '2026-01-29', null, 'The municipality proposed changes to the Outdoor Advertising By-law and invited comments.', 'The municipality gave notice that it plans to review the Outdoor Advertising By-law. The draft review is in the document library. The comment period in the notice has ended.', 'https://www.rustenburg.gov.za/Documents/Signed%20Public%20Notice-%20Proposal%20to%20review%20the%20Rustenburg%20Local%20Municipality%20Outdoor%20Advertising%20By-Law,%20No.%201%20of%202019.pdf', 'published'),
  ('public-participation-on-the-2024-25-annual-report', 'Public participation on the 2024/25 annual report', 'Public participation', null, '2026-02-12', null, 'Residents were invited to comment on the annual report for 2024/25.', 'The municipality invited residents to read and comment on its annual report for 2024/25. The report and the oversight report of the Municipal Public Accounts Committee are in the document library.', 'https://www.rustenburg.gov.za/Documents/Public%20Notice%20-%20Public%20Participation%20on%20the%2020224-25%20ANNUAL%20REPORT.pdf', 'published'),
  ('tender-withdrawn-financial-management-system', 'Tender withdrawn: financial management system', 'General', 'RLM/BTO/112', '2026-12-18', null, 'Tender RLM/BTO/112/2026/27 has been withdrawn and will be advertised again in January 2027.', 'The municipality has withdrawn tender RLM/BTO/112/2026/27 for an on-site integrated financial management and internal control system. The notice appeared in the Rustenburg Herald of 18 December 2026.

The tender is expected to be advertised again in January 2027. Bidders who already paid for the document can use the same proof of payment, with reference 112.', 'https://www.rustenburg.gov.za/Documents/RHERAL0271812.pdf', 'published')
on conflict (slug) do nothing;

-- Events from the official posters of December 2026.
insert into participation_events (title, kind, description, venue, starts_at, status)
select v.title, v.kind, v.description, v.venue, v.starts_at::timestamptz, 'published' from (values
  ('Executive Mayor meets business owners', 'municipal_event', 'Meeting of the Executive Mayor with owners of shops and businesses in the city, under the theme "A Clean, Safe and Working Rustenburg".', 'Old Town Hall, Rustenburg', '2026-12-09 18:00+02'),
  ('IDP Representative Forum and multi-stakeholder meeting', 'idp_forum', 'Start of the Integrated Development Plan for 2027 to 2032. Notice 49/2026.', 'Old Town Hall, Rustenburg', '2026-10-08 10:00+02')
) as v (title, kind, description, venue, starts_at)
where not exists (select 1 from participation_events e where e.starts_at = v.starts_at::timestamptz);
update participation_events set venue = 'Council chamber, Rustenburg Civic Centre' where title = 'Special meeting of council' and venue is null;

-- The site now holds real content, so the examples come off the public pages. Staff can still find them in the admin.
update vacancies set status = 'archived' where is_demo;
update service_alerts set status = 'archived' where is_demo;
