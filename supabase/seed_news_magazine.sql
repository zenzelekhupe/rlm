-- Magazine details for the news stories: category, photo, photo label and links. Safe to run again.
-- The facts in the stories stay as they were. Photos that do not show the event are marked as file photos.
update public.news set category = 'Municipal News', is_featured = true, image_path = '/images/people/rampou.jpg', image_alt = 'Portrait of Executive Mayor Thabang Rampou wearing the mayoral chain',
  image_caption = 'Executive Mayor Thabang Rampou. Official portrait, Rustenburg Local Municipality.', image_shape = 'portrait', image_is_archive = false,
  links = '[{"label": "Meet the municipal leadership", "href": "/about/leadership"}, {"label": "Council and ward councillors", "href": "/about/council"}, {"label": "Council minutes", "href": "/documents?category=council_document"}]'
  where slug = 'thabang-rampou-elected-executive-mayor-of-rustenburg';
update public.news set category = 'Municipal News', is_featured = true, image_path = '/images/gallery/mpheni-house.jpg', image_alt = 'Missionary Mpheni House, the municipal office tower, seen from the street',
  image_caption = 'Missionary Mpheni House, the head office of the municipality.', image_is_archive = true,
  links = '[{"label": "LED Connect", "href": "https://rustenburgconnect.com/index.php"}, {"label": "Business and investment", "href": "/business"}]'
  where slug = 'led-connect-brings-business-licensing-online';
update public.news set category = 'Events', image_path = '/images/people/rampou.jpg', image_alt = 'Portrait of Executive Mayor Thabang Rampou wearing the mayoral chain',
  image_caption = 'Executive Mayor Thabang Rampou. Official portrait, Rustenburg Local Municipality.', image_shape = 'portrait', image_is_archive = false, links = '[{"label": "Business and investment", "href": "/business"}]'
  where slug = 'executive-mayor-meets-business-owners-at-the-old-town-hall';
update public.news set category = 'Projects & Development', is_featured = true, image_path = '/images/gallery/road-marking.jpg', image_alt = 'Newly painted pedestrian crossing on a municipal road',
  image_caption = 'A newly painted crossing on a municipal road.', image_is_archive = true,
  links = '[{"label": "Report a pothole or damaged road", "href": "/customer-care/report"}, {"label": "Development projects", "href": "/projects"}]'
  where slug = 'lethabong-residents-meet-internal-roads-maintenance-contractor';
update public.news set category = 'Projects & Development', is_featured = true, image_path = '/images/magaliesberg-mist.jpg', image_alt = 'Red gravel road leading to the Magaliesberg under low cloud',
  image_caption = 'The Magaliesberg near Rustenburg.', image_is_archive = true,
  links = '[{"label": "Integrated Development Plan", "href": "/idp"}, {"label": "Public participation", "href": "/participation"}]'
  where slug = 'council-starts-work-on-the-2027-to-2032-integrated-development-plan';
