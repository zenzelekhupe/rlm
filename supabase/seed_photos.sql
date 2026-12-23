-- Photographs supplied for the website in December 2026, and the festive season message of the Executive Mayor.
-- They came without captions, so the words say only what each picture shows. Safe to run again: pages that staff gave another photo are left alone.
insert into public.photos (title, album, image_path, image_alt, width, height, credit, rights_confirmed, sort_order, status)
select v.title, v.album, v.path, v.alt, v.width, v.height, v.credit, false, v.sort_order, 'published' from (values
  ('Festive season message', 'Council and community', '/images/municipal/festive-message.jpg', 'Festive season message poster with golden stars, pine branches and a picture of Executive Mayor Thabang Rampou', 1206, 1696, 'Rustenburg Local Municipality', 50),
  ('Around the table', 'Council and community', '/images/municipal/meeting-room.jpg', 'People in discussion around a large square of tables in a wood-panelled meeting room', 2048, 1366, 'Hot Ice Productions', 51),
  ('New school shoes', 'Council and community', '/images/municipal/school-shoes.jpg', 'Four people holding new school shoes in front of a municipal banner, with more pairs on boxes before them', 1600, 1066, null, 52),
  ('A meeting in a hall', 'Council and community', '/images/municipal/meeting-in-hall.jpg', 'Speaker in a reflective vest seen from behind, facing people seated at tables in a hall', 1280, 854, null, 53),
  ('Cllr Reneilwe Modikoe', 'Council and community', '/images/municipal/speaker-modikoe.jpg', 'Portrait of Cllr Reneilwe Modikoe, Speaker of Council, in a green and gold gown', 616, 924, null, 54),
  ('Group photo at the municipal banner', 'Council and community', '/images/municipal/group-at-banner.jpg', 'Eight people smiling in front of a Rustenburg Local Municipality banner', 2048, 1366, 'Hot Ice Productions', 55),
  ('Making a point', 'Council and community', '/images/municipal/making-a-point.jpg', 'Person in navy work clothes speaking and gesturing at a meeting table', 1366, 2048, 'Hot Ice Productions', 56),
  ('At a municipal event', 'Council and community', '/images/municipal/municipal-panel.jpg', 'Three people seated at a table in front of a Rustenburg Local Municipality banner', 1600, 1066, null, 57),
  ('Cllr Zenzele Xhinela', 'Council and community', '/images/municipal/single-whip-xhinela.jpg', 'Portrait of Cllr Zenzele Xhinela, Single Whip of Council, in a blue patterned shirt', 626, 940, null, 58),
  ('Speaking at a municipal event', 'Council and community', '/images/municipal/speaker-with-microphone.jpg', 'Speaker in a reflective vest holding a microphone in front of a municipal banner', 1066, 1600, null, 59),
  ('In the meeting room', 'Council and community', '/images/municipal/seated-in-meeting-room.jpg', 'Person in a dark suit seated at a table in the meeting room, looking to one side', 1600, 1066, null, 60),
  ('Listening', 'Council and community', '/images/municipal/listening.jpg', 'Person with glasses and a grey beard listening with folded hands at a meeting table', 1366, 2048, 'Hot Ice Productions', 61),
  ('On the street', 'Council and community', '/images/municipal/street-visit.jpg', 'People talking on a pavement beside a wall, one of them holding bolt cutters', 1066, 1600, null, 62),
  ('With the papers at hand', 'Council and community', '/images/municipal/seated-with-papers.jpg', 'Person in a dark suit seated at a table with papers and a phone', 1366, 2048, 'Hot Ice Productions', 63),
  ('Road surfacing', 'Infrastructure and service delivery', '/images/municipal/road-roller.jpg', 'Road roller on fresh tar in a residential street while two people look on', 1600, 1066, null, 64),
  ('Walking a newly surfaced road', 'Infrastructure and service delivery', '/images/municipal/newly-surfaced-road.jpg', 'Five people walking down a freshly tarred street towards a truck', 1600, 1066, null, 65)
) as v (title, album, path, alt, width, height, credit, sort_order)
where not exists (select 1 from public.photos p where p.image_path = v.path);

-- The words of the message are those of the published poster.
insert into public.news (slug, title, summary, body, category, published_at, image_path, image_alt, image_caption, image_shape, image_is_archive, is_featured, links, status) values
  ('festive-season-message-from-the-executive-mayor', 'Festive season message from the Executive Mayor', 'Executive Mayor Thabang Rampou wishes residents a blessed Christmas and a safe festive season, and asks everyone to celebrate responsibly.', 'As we approach Christmas and prepare to usher in the New Year, I wish to extend my warmest festive season greetings to the residents of Rustenburg, the business community and all visitors to our beautiful Platinum City. The festive season is a special time of the year that brings families, friends and communities together. It is a time for reflection, gratitude, reconciliation and renewed hope. It also presents us with an opportunity to embrace the spirit of Ubuntu by extending kindness, generosity and compassion to those who are less fortunate.

As we celebrate, I appeal to everyone to do so responsibly, with due consideration for the safety, dignity and well-being of others. Let us guard against the abuse of alcohol and the devastating consequences it can have on individuals, families and communities. I urge all motorists to obey the rules of the road, refrain from drinking and driving, and prioritise the safety of fellow road users. Every life matters, and every family deserves to welcome their loved ones home safely.

We must also remain steadfast in our collective fight against gender-based violence and femicide. Let us ensure that our homes and communities are places of love, peace and safety, particularly for women and children. Violence and abuse have no place in our society, and we all have a responsibility to speak out against them.

I further appeal to residents to refrain from the irresponsible and unlawful use of fireworks during the festive season. Let us be considerate of our neighbours, the elderly, young children and, importantly, our animals. I encourage residents to take the necessary precautions to protect their pets and other animals from harm and unnecessary distress. As we enjoy the festivities, let us remember that the true spirit of this season lies not only in celebration but also in how we care for one another.

As your Executive Mayor, I am fully aware of the challenges facing our municipality and the aspirations of our communities. Through our 100 Days Programme, we have embarked on a journey to turn Rustenburg around, with a renewed focus on accelerated service delivery, infrastructure improvement, good governance, public safety and meaningful stakeholder engagement.

Our commitment to serving the people of Rustenburg does not take a holiday. We remain committed to addressing the needs of our communities throughout the festive season and beyond. As we look ahead to 2027, I do so with renewed determination, optimism and confidence in what we can achieve together. Building a better Rustenburg requires collective effort, mutual respect, active citizenry and a shared commitment to the future of our city.

Let us enter the New Year united in purpose and determined to build a Rustenburg that is cleaner, safer, economically vibrant and responsive to the needs of all its residents.

On behalf of the Mayoral Committee, Council, administration and the entire Rustenburg Local Municipality, I wish you and your loved ones a blessed and Merry Christmas, a peaceful and safe festive season, and a happy and prosperous New Year. May 2027 bring renewed hope, good health, meaningful progress and abundant opportunities to every household.

Let us celebrate responsibly, care for one another and continue working together towards a brighter future.

Together, we are turning Rustenburg around!', 'Municipal News', '2026-12-23 12:00+02', '/images/municipal/festive-message.jpg', 'Festive season message poster with golden stars, pine branches and a picture of Executive Mayor Thabang Rampou', 'The festive season message as the municipality published it. The full text is on this page.', 'portrait', false, true,
  '[{"label": "Meet the municipal leadership", "href": "/about/leadership"}, {"label": "Emergency numbers", "href": "/contact/directory?topic=Emergencies"}]', 'published')
on conflict (slug) do nothing;

-- File photos of the older stories, and the pages about roads.
update public.news set image_path = '/images/municipal/road-roller.jpg', image_alt = 'Road roller on fresh tar in a residential street while two people look on', image_caption = 'Road surfacing in a residential street.'
  where slug = 'lethabong-residents-meet-internal-roads-maintenance-contractor' and image_path = '/images/gallery/road-marking.jpg';
update public.news set image_path = '/images/municipal/meeting-room.jpg', image_alt = 'People in discussion around a large square of tables in a wood-panelled meeting room', image_caption = 'A meeting at the municipality.'
  where slug = 'council-starts-work-on-the-2027-to-2032-integrated-development-plan' and image_path = '/images/magaliesberg-mist.jpg';
update public.departments set image_path = '/images/municipal/road-roller.jpg', image_alt = 'Road roller on fresh tar in a residential street while two people look on'
  where name = 'Roads and Transport' and image_path = '/images/gallery/road-marking.jpg';
update public.services set image_path = '/images/municipal/newly-surfaced-road.jpg', image_alt = 'Five people walking down a freshly tarred street towards a truck'
  where slug = 'roads' and image_path = '/images/gallery/road-marking.jpg';
