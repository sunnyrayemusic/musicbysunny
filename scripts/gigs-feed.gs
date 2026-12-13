/**
 * Sunny Raye: public gig feed for musicbysunny.com
 *
 * Reads Sunny's private GIGS calendar and publishes ONLY what the website may show:
 *   - every gig:  date + city + "Private event"
 *   - a gig whose notes contain the word PUBLIC: also the venue name, start time, a Google Maps link,
 *     and a photo if the notes hold a Google Drive photo link (the script makes that one photo viewable)
 * Client names, addresses, notes and guests never leave this script.
 *
 * Setup (once, in the sunnyrayemusic Google account):
 *   script.google.com > New project > paste this file > Deploy > New deployment >
 *   Web app, Execute as: Me, Who has access: Anyone > Deploy > Authorize.
 *   Put the Web app URL in src/data/site.js (gigsFeed).
 */

var GIGS_CALENDAR_ID =
  'd4ddec5468a21fd9ce4f1cee4acbc997c23ad9212d295e0001ca5268b8110e07@group.calendar.google.com';
var TIME_ZONE = 'America/Los_Angeles';
var MONTHS_AHEAD = 12;
var MAX_SHOWS = 12;

function doGet() {
  var cache = CacheService.getScriptCache();
  var cached = cache.get('shows');
  if (cached) return json_(cached);

  var now = new Date();
  var until = new Date(now.getTime());
  until.setMonth(until.getMonth() + MONTHS_AHEAD);

  var events = CalendarApp.getCalendarById(GIGS_CALENDAR_ID).getEvents(now, until);
  var shows = [];
  for (var i = 0; i < events.length && shows.length < MAX_SHOWS; i++) {
    var e = events[i];
    var start = e.getStartTime();
    var show = publicShow({
      title: e.getTitle(),
      location: e.getLocation(),
      notes: e.getDescription(),
      date: Utilities.formatDate(start, TIME_ZONE, 'yyyy-MM-dd'),
      time: e.isAllDayEvent() ? '' : Utilities.formatDate(start, TIME_ZONE, 'h:mm a'),
    });
    if (show.photo) {
      try {
        var file = DriveApp.getFileById(show.photo);
        if (file.getSharingAccess() !== DriveApp.Access.ANYONE_WITH_LINK) {
          file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        }
        show.photo = 'https://drive.google.com/thumbnail?id=' + show.photo + '&sz=w400';
      } catch (err) {
        delete show.photo; // not a file Sunny owns, or not found
      }
    }
    shows.push(show);
  }
  var body = JSON.stringify({ shows: shows });
  cache.put('shows', body, 600); // 10 minutes
  return json_(body);
}

function json_(body) {
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}

/** Turn one private calendar event into the few fields the website may show. */
function publicShow(ev) {
  var isPublic = /\bpublic\b/i.test(ev.notes || '') && !/\bnot\s+public\b/i.test(ev.notes || '');
  var show = { date: ev.date, city: cityOf(ev.location), title: 'Private event' };
  if (isPublic) {
    show.title = venueOf(ev.title, ev.location);
    show.time = ev.time || '';
    var place = String(ev.location || '').replace(/\s*\n\s*/g, ', ').trim();
    var photo = String(ev.notes || '').match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([\w-]{20,})/);
    if (photo) show.photo = photo[1];
    if (place) show.map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place);
  }
  return show;
}

/**
 * City = the part of the address just before the state ("..., San Mateo, CA 94403, United States").
 * No state in the address means no city is shown, so a street or venue name can't slip through.
 */
function cityOf(location) {
  var parts = String(location || '')
    .split(/[\n,]/)
    .map(function (p) { return p.trim(); })
    .filter(function (p) { return p && !/^(united states|usa|us)$/i.test(p); });
  for (var i = parts.length - 1; i > 0; i--) {
    if (/^(CA|California)(\s+\d{5}(-\d{4})?)?$/i.test(parts[i])) {
      var city = parts[i - 1];
      return /\d/.test(city) ? '' : city;
    }
  }
  return '';
}

/** Venue for PUBLIC gigs: the place name Google adds on the first line, else the title. */
function venueOf(title, location) {
  var lines = String(location || '').split('\n');
  if (lines.length > 1 && lines[0].trim() && !/\d/.test(lines[0])) return lines[0].trim();
  var t = String(title || '').trim();
  if (t === t.toUpperCase()) {
    t = t.toLowerCase().replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); });
  }
  return t;
}

if (typeof module !== 'undefined') module.exports = { publicShow: publicShow, cityOf: cityOf };
