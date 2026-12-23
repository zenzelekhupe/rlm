# Facebook photos in the homepage slideshow

The slideshow beside "A platinum city at the foot of the Magaliesberg" can take its pictures from the municipality's Facebook page. **Until `FACEBOOK_PAGE_TOKEN` is set, it shows photographs of the gallery only and the website does not contact Facebook.** The connection was tested with a stand-in for Facebook, not yet with the real page.

## How it works

- The server asks Facebook for the photos that the page uploaded, at most once every 15 minutes. The newest 24 are used, with at most three from one post.
- With fewer than 12 Facebook photos, gallery photographs fill up the slideshow.
- The order is different on every visit. New photos come up more often. Two photos of the same post or the same day never follow each other while there is another choice. For gallery photographs the places are listed in `src/content/photo-places.ts`.
- The caption is the first sentence of the post, with a link to the photo on Facebook.
- Photos reach visitors through `/files/facebook/<id>`, so their browsers do not contact Facebook.
- If Facebook does not answer or refuses the token, the reason is in the server log and the gallery photographs are shown.

**Everything that the page posts as a photo appears on the homepage, without approval.** A photo that is deleted on Facebook leaves the slideshow within about 15 minutes. To stop the feed, remove the variable and deploy again.

## What Meta requires

Reading the page needs a Page access token, requested by a person who manages the page, with the permissions `pages_read_engagement` and `pages_show_list`. Reading a page that you do not manage needs the feature Page Public Content Access, with App Review and business verification. Sources: [Page photos](https://developers.facebook.com/docs/graph-api/reference/page/photos), [Page Public Content Access](https://developers.facebook.com/documentation/development/features-reference/page-public-content-access).

## Connect the page

1. A person who manages the page creates an app at https://developers.facebook.com/apps and gives it the two permissions above.
2. They get a [long-lived Page access token](https://developers.facebook.com/docs/facebook-login/guides/access-tokens/get-long-lived). Meta gives it no expiry date, but it can still be cancelled, for example when that person changes their password or loses their role.
3. In Vercel, add it to Production as `FACEBOOK_PAGE_TOKEN` and mark it as sensitive. Never put it in a chat, an email or this repository.
4. Deploy again, open the homepage and look for captions that say "On Facebook".
