/**
 * Sunny Raye: public gig feed for musicbysunny.com
 *
 * Reads Sunny's private GIGS calendar and publishes ONLY what the website may show:
 *   - every gig:  date + city + "Private event"
 *   - a gig whose notes contain the word PUBLIC: also the venue name and address, start and end time,
 *     and a Google Maps link
 *     (the website turns those into a shareable flyer by itself)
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
var MAX_SHOWS = 20;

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
    shows.push(publicShow({
      title: e.getTitle(),
      location: e.getLocation(),
      notes: e.getDescription(),
      date: Utilities.formatDate(start, TIME_ZONE, 'yyyy-MM-dd'),
      time: e.isAllDayEvent() ? '' : Utilities.formatDate(start, TIME_ZONE, 'h:mm a'),
      end: e.isAllDayEvent() ? '' : Utilities.formatDate(e.getEndTime(), TIME_ZONE, 'h:mm a'),
    }));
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
    show.time = timeRange(ev.time, ev.end);
    show.address = addressOf(ev.location);
    // A gig type word in the notes (e.g. "PUBLIC BREWERY") picks the flyer photo.
    var kind = String(ev.notes || '').match(/\b(brewery|bar|restaurant|winery|cidery|market|festival|cafe|coffee|hotel)\b/i);
    if (kind) show.kind = kind[1].toLowerCase();
    // "TICKETS" in the notes adds "Tickets required"; a link in the notes becomes the ticket link.
    if (/\btickets?\b/i.test(ev.notes || '')) {
      show.tickets = true;
      var link = String(ev.notes).match(/https:\/\/[^\s"<>]+/);
      if (link) show.ticketUrl = link[0];
    }
    var place = String(ev.location || '').replace(/\s*\n\s*/g, ', ').trim();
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

/** "5:30 PM" + "8:30 PM" -> "5:30 – 8:30 PM"; "11:00 AM" + "1:00 PM" -> "11:00 AM – 1:00 PM". */
function timeRange(start, end) {
  if (!start) return '';
  if (!end || end === start) return start;
  var a = start.split(' '), b = end.split(' ');
  return (a[1] === b[1] ? a[0] : start) + ' – ' + end;
}

/** Street address for PUBLIC gigs: the location without the place name and country. */
function addressOf(location) {
  var lines = String(location || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
  if (lines.length > 1 && !/\d/.test(lines[0])) lines.shift();
  return lines.join(', ')
    .replace(/,?\s*(United States|USA)$/i, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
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
