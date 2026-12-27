/* Who represents you? From the Madison city council to Congress.
   City and county layers cover Madison and Dane County, state layers cover all
   of Wisconsin, and federal layers show Wisconsin or, by choice, every state.
   Names live in js/data/officials.js and js/data/us-officials.js. */
(function () {
    'use strict';

    // ---------- The levels of government, most local first ----------
    var LEVELS = [
        {
            key: 'alder', extent: 'city', color: '#0b6fa8', weight: 1.1,
            define: 'Madison\'s lawmakers, called alders. They pass city laws and the city budget.',
            name: 'City Council (Alders)', short: 'Alder', level: 'City of Madison',
            title: function (id) { return 'Alder, District ' + id; },
            sub: '20 districts in the City of Madison',
            does: 'The Common Council passes city laws and the city budget. With the mayor, it shapes police and fire service, streets, parks, buses, water, housing and zoning.',
            facts: [['Seats', '20 alders, plus a mayor elected citywide'], ['Term', '2 years for alders, 4 for the mayor'], ['Party', 'Nonpartisan'], ['Elected', 'April. Odd districts in odd years, even in even years'], ['People per seat', 'About 13,500']],
            askFor: 'a pothole, a bus route, or a new building on your block'
        },
        {
            key: 'supervisor', extent: 'county', color: '#2f7d32', weight: 1.4,
            define: 'The county\'s lawmakers, called supervisors. They set the budget for services like human services, the jail and county parks.',
            name: 'County Board (Supervisors)', short: 'County', level: 'Dane County',
            title: function (id) { return 'County Supervisor, District ' + id; },
            sub: '37 districts across Dane County',
            does: 'The County Board sets the county budget and policy. The county runs human services, the jail, 911 dispatch, county highways and parks, the airport, and work to protect the lakes.',
            facts: [['Seats', '37 supervisors, plus a county executive'], ['Term', '2 years for supervisors, 4 for the executive'], ['Party', 'Nonpartisan'], ['Elected', 'April of even years for supervisors'], ['People per seat', 'About 15,200']],
            askFor: 'mental health services, a county park, or lake cleanup'
        },
        {
            key: 'school', extent: 'county', color: '#8a6100', weight: 1.5, dash: '9 6',
            define: 'Each district has an elected school board that sets the budget and policy for its public schools.',
            name: 'School Districts', short: '', level: 'Public schools',
            title: function (id) { return id; },
            sub: 'Lines differ from city limits',
            does: 'Each school board hires the superintendent, approves the budget and sets policy for its public schools. Part of your property tax goes to your school district.',
            facts: [['Seats', '7 on the Madison board'], ['Term', '3 years'], ['Party', 'Nonpartisan'], ['Elected', 'April. The whole district votes on every Madison seat']],
            askFor: 'school start times, a school budget, or a building referendum'
        },
        {
            key: 'assembly', extent: 'state', color: '#b3420e', weight: 1.7,
            define: 'The larger half of the state legislature, which writes Wisconsin\'s laws. It has 99 representatives who serve 2 years.',
            name: 'State Assembly', short: 'Assembly', level: 'State of Wisconsin',
            title: function (id) { return 'State Representative, Assembly District ' + id; },
            sub: '99 districts across Wisconsin',
            does: 'The Assembly is one half of the state legislature. It writes state laws and the state budget, covering taxes, school funding, the UW System, health care and highways.',
            facts: [['Seats', '99 statewide'], ['Term', '2 years'], ['Party', 'Partisan'], ['Elected', 'November of even years'], ['People per seat', 'About 59,500']],
            askFor: 'a state law, school funding, or help with a state agency'
        },
        {
            key: 'senate', extent: 'state', color: '#a01f5d', weight: 2.1,
            define: 'The smaller half of the state legislature. It has 33 senators who serve 4 years. A bill must pass both halves to reach the governor.',
            name: 'State Senate', short: 'Senate', level: 'State of Wisconsin',
            title: function (id) { return 'State Senator, District ' + id; },
            sub: '33 districts across Wisconsin',
            does: 'The Senate is the other half of the state legislature. A bill must pass both halves before it goes to the governor. The Senate also confirms many of the governor\'s appointees.',
            facts: [['Seats', '33 statewide'], ['Term', '4 years'], ['Party', 'Partisan'], ['Elected', 'November. Half the seats every 2 years'], ['People per seat', 'About 178,600']],
            askFor: 'a state law, the state budget, or a state appointment'
        },
        {
            key: 'congress', extent: 'nation', color: '#5b3a9b', weight: 2.4, national: true,
            define: 'The larger half of Congress, which writes federal law. States get seats by population: Wisconsin has 8 of 435.',
            name: 'U.S. House of Representatives', short: 'U.S. House', level: 'United States',
            title: function (id) { return 'U.S. Representative, ' + districtName(id); },
            sub: '8 districts in Wisconsin', subAll: '435 districts in 50 states',
            does: 'The House is one half of Congress. It writes federal law and sets federal spending: Social Security, Medicare, immigration, defense and national taxes. All of Dane County is in Wisconsin\'s 2nd District.',
            facts: [['Seats', '435 nationwide, 8 from Wisconsin'], ['Term', '2 years'], ['Party', 'Partisan'], ['Elected', 'November of even years'], ['People per seat', 'About 737,000 in Wisconsin']],
            askFor: 'Social Security, a passport problem, or a federal law'
        },
        {
            key: 'ussenate', extent: 'nation', color: '#1f3f77', weight: 2.7, national: true,
            define: 'The smaller half of Congress. Every state has 2 senators, who serve 6 years. They also vote on federal judges and cabinet members.',
            name: 'U.S. Senate', short: '', level: 'United States',
            title: function (id) { return 'U.S. Senator, ' + STATE_NAMES[id]; },
            sub: 'Two senators for all of Wisconsin', subAll: 'Two senators for every state',
            does: 'The Senate is the other half of Congress. It votes on federal laws, and it alone confirms Supreme Court justices, federal judges and cabinet members, and approves treaties.',
            facts: [['Seats', '100, two for each state'], ['Term', '6 years'], ['Party', 'Partisan'], ['Elected', 'November. About a third of seats every 2 years']],
            askFor: 'a federal law, a treaty, or a judicial nominee'
        },
        {
            key: 'municipal', extent: 'county', color: '#3f4d58', weight: 1.1, dash: '3 5', reference: true,
            define: 'Everyone in Wisconsin lives in a city, a village or a town. Each elects its own council or board.',
            name: 'Cities, Villages and Towns', short: '', level: 'Local boundaries',
            title: function (id) { return id; },
            sub: 'Boundaries in Dane County',
            does: 'Everyone in Wisconsin lives in a city, a village or a town. Each has its own elected council or board. This map names the officials for the City of Madison only.',
            facts: [['In Dane County', BOUNDARIES.municipal.features.length + ' cities, villages and towns, including some shared with other counties']]
        }
    ];
    var ICONS = {
        alder: 'M4 21V8l7-4v17M11 21h9V11h-9M3 21h18M7.5 10v0M7.5 14v0M15.5 15v0',
        supervisor: 'M12 21v-5M12 3l5 6.5h-2.5L18.5 16h-13l4-6.5H7z',
        school: 'M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6',
        assembly: 'M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-3.5 2.5-6 6-6s6 2.5 6 6M16 5.3a3 3 0 010 5.4M17.5 14.5c2 .8 3.5 2.8 3.5 5.5',
        senate: 'M6 3h9l4 4v14H6zM15 3v4h4M9.5 12h6M9.5 16h6',
        congress: 'M3 21h18M5 21v-6h14v6M7 15a5 5 0 0110 0M12 10V4M9.5 21v-3M14.5 21v-3',
        ussenate: 'M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3.1 1.2-6.2L3 9.6l6.3-.8z',
        municipal: 'M9 4L3 6.5V20l6-2.5 6 2.5 6-2.5V4l-6 2.5zM9 4v13.5M15 6.5V20',
        phone: 'M5 3h4l2 5-2.5 1.8a12 12 0 005.7 5.7L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z',
        mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
        web: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6'
    };
    function icon(k) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONS[k] + '"/></svg>'; }
    var BY_KEY = {};
    LEVELS.forEach(function (l) { BY_KEY[l.key] = l; });

    function districtName(id) {
        var p = id.split('-');
        return STATE_NAMES[p[0]] + (p[1] === '0' ? ' (whole state)' : ' District ' + p[1]);
    }
    // What to call a district in headings, lists and tooltips
    function idName(l, id) {
        return l.key === 'congress' ? districtName(id) : l.key === 'ussenate' ? STATE_NAMES[id] : l.short ? 'District ' + id : id;
    }

    // ---------- Dates: decides who is in office today ----------
    // Add ?date=2027-01-04 to the address to preview the map on another day.
    function todayIso() {
        var asked = new URLSearchParams(location.search).get('date');
        if (/^\d{4}-\d{2}-\d{2}$/.test(asked || '')) { return asked; }
        var d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
    var TODAY = todayIso();

    function fmtDate(iso, monthOnly) {
        var p = iso.split('-');
        return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString('en-US',
            monthOnly ? { month: 'long', year: 'numeric' } : { month: 'long', day: 'numeric', year: 'numeric' });
    }

    function seat(holders) {
        var now = null, next = null;
        (holders || []).forEach(function (h) {
            if (h.from && h.from > TODAY) { next = next || h; }
            else if (!h.until || TODAY < h.until) { now = h; }
        });
        var expired = !now;
        if (!now && holders && holders.length) {
            now = holders.filter(function (h) { return h !== next; }).pop() || null;
        }
        return { now: now, next: next, expired: expired };
    }

    // ---------- HTML helpers ----------
    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    var $ = function (id) { return document.getElementById(id); };
    var PARTY = { D: 'Democrat', R: 'Republican', I: 'Independent' };

    function initials(name) {
        var w = name.replace(/\b(Jr|Sr)\.?$/, '').trim().split(/\s+/);
        return (w[0][0] + w[w.length - 1][0]).toUpperCase();
    }

    function link(url, text) {
        return '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(text) + '</a>';
    }

    function personCard(title, holders, color) {
        var s = seat(holders), p = s.now;
        if (!p) { return ''; }
        var meta = [];
        if (p.party) { meta.push(PARTY[p.party]); }
        if (p.role && !(p.roleUntil && TODAY >= p.roleUntil)) { meta.push(p.role); }
        if (p.until && !s.expired) { meta.push('Term ends ' + fmtDate(p.until, true)); }
        var contacts = [];
        if (p.phone) { contacts.push('<a href="tel:+1' + p.phone.replace(/\D/g, '') + '">' + icon('phone') + esc(p.phone) + '</a>'); }
        if (p.email) { contacts.push('<a href="mailto:' + esc(p.email) + '" title="' + esc(p.email) + '" aria-label="Email ' + esc(p.name) + '">' + icon('mail') + 'Email</a>'); }
        if (p.url) { contacts.push('<a href="' + esc(p.url) + '" target="_blank" rel="noopener" aria-label="Official page for ' + esc(p.name) + '">' + icon('web') + 'Official page</a>'); }
        if (p.vacant) {
            return '<div class="person" style="--c:#52616d"><div class="avatar" aria-hidden="true">&ndash;</div><div class="person-main"><div class="person-title">' + esc(title) +
                '</div><div class="person-name">Vacant</div>' + (s.next ? '<div class="change"><b>' + esc(s.next.name) + '</b> (' + PARTY[s.next.party] + ') takes office ' + fmtDate(s.next.from) + '.</div>' : '') +
                (p.note ? '<div class="change">' + esc(p.note) + '</div>' : '') + '</div></div>';
        }
        var html = '<div class="person" style="--c:' + color + '"><div class="avatar" aria-hidden="true">' + esc(initials(p.name)) + '</div><div class="person-main">' +
            '<div class="person-title">' + esc(title) + '</div><div class="person-name">' + esc(p.name) + '</div>';
        if (meta.length) { html += '<div class="person-meta">' + esc(meta.join(', ')) + '</div>'; }
        if (contacts.length) { html += '<div class="contacts">' + contacts.join('') + '</div>'; }
        if (s.next) {
            html += '<div class="change"><b>' + esc(s.next.name) + '</b>' + (s.next.party ? ' (' + PARTY[s.next.party] + ')' : '') +
                ' takes office ' + fmtDate(s.next.from) + '.</div>';
        } else if (s.expired) {
            html += '<div class="change">This term ended ' + fmtDate(p.until) + ', so this name may be out of date. Please check the official page.</div>';
        }
        if (p.note) { html += '<div class="change">' + esc(p.note) + '</div>'; }
        return html + '</div></div>';
    }

    function atLarge(list, color) {
        return list.map(function (o) { return personCard(o.title, o.holders, color); }).join('');
    }

    function holderName(key, id) {
        var h = (OFFICIALS.districts[key] || {})[id];
        if (!h) { return ''; }
        return (key === 'ussenate' ? h : [h]).map(function (x) { var s = seat(x); return s.now ? s.now.name : ''; }).filter(Boolean).join(', ');
    }

    // ---------- Map ----------
    var map = L.map('map', { zoomControl: false, minZoom: 3, maxZoom: 18, zoomSnap: 0.5, scrollWheelZoom: false, doubleClickZoom: false, zoomAnimationThreshold: 6 });

    // Smooth wheel and trackpad zoom: the map glides toward a target zoom and
    // keeps the point under the cursor in place. (Leaflet's own handler jumps
    // in steps and drops any that arrive while it is still animating.)
    var glide = null;       // { goal, zoom, at, point, frame } while the wheel is in use
    map.getContainer().addEventListener('wheel', function (e) {
        e.preventDefault();
        var px = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1) * (e.ctrlKey ? 6 : 1);
        px = Math.max(-120, Math.min(120, px));
        var point = map.mouseEventToContainerPoint(e);
        if (!glide) {
            if (map._animatingZoom) { return; }
            map._stop();       // not stop(), which would also snap the zoom
            map._moveStart(true, false);
            glide = { goal: map.getZoom(), zoom: map.getZoom() };
            glide.frame = requestAnimationFrame(glideStep);
        }
        glide.point = point;
        glide.at = map.containerPointToLatLng(point);
        // At most 1.5 levels ahead, so a hard swipe cannot run away
        glide.goal = Math.max(glide.zoom - 1.5, Math.min(glide.zoom + 1.5, glide.goal - px / 200));
        glide.goal = Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), glide.goal));
    }, { passive: false });
    function glideStep() {
        var g = glide, left = g.goal - g.zoom, done = Math.abs(left) < 0.01;
        g.zoom = done ? g.goal : g.zoom + left * 0.22;
        var center = map.unproject(map.project(g.at, g.zoom).subtract(g.point.subtract(map.getSize().divideBy(2))), g.zoom);
        map._move(center, g.zoom, done ? undefined : { flyTo: true });
        if (done) { glide = null; map._moveEnd(true); } else { g.frame = requestAnimationFrame(glideStep); }
    }
    // Any other movement (a button, a drag, the tour) takes over from the wheel
    map.on('movestart', function () { if (glide) { cancelAnimationFrame(glide.frame); glide = null; } });
    $('zoom-in').addEventListener('click', function () { map.zoomIn(1); });
    $('zoom-out').addEventListener('click', function () { map.zoomOut(1); });

    var CALM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Leaflet ignores a move that is asked for during a zoom, so hold the latest one until it ends
    var waiting = null;
    function whenStill(move) {
        if (!map._animatingZoom) { move(); return; }
        if (!waiting) { map.once('zoomend', function () { var m = waiting; waiting = null; m(); }); }
        waiting = move;
    }
    function goBounds(b, opts) {
        // One direct zoom. (flyToBounds swoops out and back in, which feels like several.)
        whenStill(function () { map.fitBounds(b, Object.assign({ padding: [15, 15], animate: !CALM }, opts)); });
    }
    L.control.scale({ position: 'bottomleft', metric: false }).addTo(map);
    map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a> | <button type="button" data-about>About</button>');

    var ESRI = 'https://services.arcgisonline.com/ArcGIS/rest/services/';
    function esri(path, opts) { return L.tileLayer(ESRI + path + '/MapServer/tile/{z}/{y}/{x}', Object.assign({ maxZoom: 19, attribution: '&copy; Esri' }, opts)); }
    var basemaps = {
        'Streets': esri('World_Street_Map', { className: 'soft-tiles' }),
        // Plain and nearly label-free for the overview; streets take over up close
        'Simple': L.layerGroup([
            esri('Canvas/World_Light_Gray_Base', { maxZoom: 13, className: 'plain-tiles' }),
            esri('World_Street_Map', { minZoom: 14, className: 'soft-tiles' })
        ]),
        'Topographic': esri('World_Topo_Map'),
        'Satellite': esri('World_Imagery', { attribution: '&copy; Esri, Maxar' })
    };
    var basemap = 'Streets';
    map.on('baselayerchange', function (e) { basemap = e.name; styleLayers(); });
    basemaps.Streets.addTo(map);
    L.control.layers(basemaps, null, { position: 'topright' }).addTo(map);

    // Larger areas are drawn underneath smaller ones
    var STACK = ['ussenate', 'congress', 'municipal', 'senate', 'assembly', 'school', 'supervisor', 'alder'];
    STACK.forEach(function (k, i) { map.createPane('p-' + k).style.zIndex = 410 + i; });
    map.createPane('p-pick').style.zIndex = 430;
    map.getPane('p-pick').classList.add('picked');

    var visible = {};       // key -> true when the layer is switched on
    var focus = null;       // the one layer that is shaded; others are outlines
    var labels = L.layerGroup().addTo(map);
    var picks = L.layerGroup().addTo(map);
    var picked = null;      // { found, latlng } or { only: key, id }

    LEVELS.forEach(function (l) {
        var pane = 'p-' + l.key, many = l.national || l.extent === 'state';
        l.renderer = many ? L.canvas({ pane: pane, padding: 0.3 }) : L.svg({ pane: pane, padding: 0.3 });
        l.layer = L.geoJSON(null, { pane: pane, renderer: l.renderer, interactive: false });
        l.features = [];
        if (!l.national) { addShapes(l, BOUNDARIES[l.key]); }
    });
    function addShapes(l, fc) {
        l.layer.addData(fc);
        l.features = l.features.concat(fc.features);
        l.all = l.features;     // every feature, even when only Wisconsin is drawn
        l.layer.eachLayer(function (fl) { fl.feature.bounds = fl.getBounds(); });
    }

    // Federal layers draw Wisconsin only, until someone asks for all states
    var allStates = false;
    function extentOf(l) { return l.national && !allStates ? 'state' : l.extent; }
    function applyScope() {
        LEVELS.forEach(function (l) {
            if (!l.national) { return; }
            l.features = (l.all || []).filter(function (f) { return allStates || /^WI/.test(f.properties.id); });
            l.layer.clearLayers();
            l.layer.addData(l.features);
            document.querySelector('[data-row="' + l.key + '"] .layer-sub').textContent = allStates ? l.subAll : l.sub;
        });
        document.querySelectorAll('[data-scope]').forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.scope === 'all') === allStates); });
        buildLists();
    }
    function setScope(all) {
        if (all === allStates) { return; }
        allStates = all;
        // Do not leave another state's district selected on a Wisconsin map
        if (!all && picked && picked.only && BY_KEY[picked.only].national && !/^WI/.test(picked.id)) { picked = null; renderReps(); }
        applyScope();
        styleLayers();
    }

    // National files are large, so they load after the local map is on screen
    var nationReady = false;
    function loadScript(src) {
        return new Promise(function (ok, bad) {
            var el = document.createElement('script');
            el.src = src; el.onload = ok; el.onerror = bad;
            document.head.appendChild(el);
        });
    }
    function loadNation() {
        var newMap = TODAY >= '2027-01-03';
        return Promise.all([loadScript('js/data/us-districts.js'), loadScript('js/data/us-districts-' + (newMap ? '120' : '119') + '.js')]).then(function () {
            addShapes(BY_KEY.congress, BOUNDARIES.congress);
            addShapes(BY_KEY.congress, BOUNDARIES.congressChanged);
            addShapes(BY_KEY.ussenate, BOUNDARIES.states);
            nationReady = true;
            applyScope();
            styleLayers();
            if (picked && picked.latlng) { pickPoint(picked.latlng, picked.label); }
        }).catch(function () { $('search-status').textContent = 'The national districts did not load. Refresh the page to try again.'; });
    }
    (function () {
        var redrawn = TODAY >= '2027-01-03' ? CONGRESS.house120 : CONGRESS.house119;
        OFFICIALS.districts.congress = Object.assign({}, CONGRESS.house, redrawn);
        OFFICIALS.districts.ussenate = CONGRESS.ussenate;
    }());

    var cityBounds = BY_KEY.alder.layer.getBounds();
    var EXTENTS = {
        city: cityBounds,
        county: L.geoJSON(BOUNDARIES.county).getBounds(),
        state: BY_KEY.senate.layer.getBounds(),
        nation: L.latLngBounds([24.4, -125], [49.4, -66.9])
    };
    // Lines get thinner as the map zooms out
    function lineScale() { var z = map.getZoom(); return z <= 5 ? 0.25 : z <= 7 ? 0.45 : z <= 9 ? 0.7 : 1; }
    var lastScale = 1;

    // Give neighbouring districts different tints, like a classic political map.
    // The tints only tell districts apart; they do not stand for a party.
    var TINTS = ['#d9692a', '#f0c02c', '#93c76a', '#6a4bb0', '#f2adcc', '#2592a3'];
    function tint(l) {
        var at = {}, near = l.features.map(function () { return {}; });
        l.features.forEach(function (f, i) {
            var polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
            polys.forEach(function (rings) { rings.forEach(function (ring) { ring.forEach(function (c) {
                var k = c[0] + ',' + c[1], seen = at[k] || (at[k] = []);
                if (seen.indexOf(i) < 0) { seen.forEach(function (n) { near[n][i] = near[i][n] = 1; }); seen.push(i); }
            }); }); });
        });
        var uses = TINTS.map(function () { return 0; });
        l.features.forEach(function (f, i) {
            var taken = Object.keys(near[i]).map(function (n) { return l.features[n].tint; }), best = 0, low = Infinity;
            TINTS.forEach(function (c, t) { if (taken.indexOf(t) < 0 && uses[t] < low) { low = uses[t]; best = t; } });
            f.tint = best;
            uses[best]++;
        });
        l.tinted = l.features.length;
    }

    // The active layer has black lines; other layers keep their own color
    var LINE = '#111';
    // How strong the district color is. Lighter when people need what is underneath:
    // street names up close, or the lines of other layers.
    function fillNow() { return map.getZoom() >= 13.5 ? 0.42 : Object.keys(visible).length > 1 ? 0.5 : basemap === 'Simple' ? 0.8 : 0.65; }
    var lastFill = 1;
    function styleLayers() {
        lastFill = fillNow();
        lastScale = lineScale();
        LEVELS.forEach(function (l) {
            if (visible[l.key]) { l.layer.addTo(map); } else { l.layer.remove(); }
            // The shaded layer comes to the front with a heavier line
            var front = l.key === focus;
            map.getPane('p-' + l.key).classList.toggle('lifted', front);
            map.getPane('p-' + l.key).style.zIndex = front ? 425 : 410 + STACK.indexOf(l.key);
            if (front && l.tinted !== l.features.length) { tint(l); }
            l.layer.setStyle(function (f) {
                return {
                    color: front ? LINE : l.color, weight: Math.max(0.8, l.weight * lastScale) + (front && lastScale < 1 && Object.keys(visible).length > 1 ? 1 : 0),
                    opacity: 0.95, dashArray: l.dash || null, fillColor: TINTS[f.tint || 0], fillOpacity: front ? lastFill : 0
                };
            });
        });
        drawPicks();
        drawLabels();
    }

    function setVisible(keys, focusKey) {
        visible = {};
        keys.forEach(function (k) { visible[k] = true; });
        focus = focusKey || keys[keys.length - 1] || null;
        syncSwitches();
        styleLayers();
    }

    function toggle(key, on) {
        if (on) { visible[key] = true; focus = key; }
        else {
            delete visible[key];
            if (focus === key) {
                var left = LEVELS.filter(function (l) { return visible[l.key]; });
                focus = left.length ? left[0].key : null;
            }
        }
        syncSwitches();
        styleLayers();
    }

    // Labels: place the shaded layer first, then skip any label that would overlap
    function drawLabels() {
        labels.clearLayers();
        // During the slides, labels grow with the screen so an audience can read them
        var k = touring() ? Math.max(1, Math.min(1.7, map.getSize().x / 1300)) : 1;
        map.getContainer().style.setProperty('--k', k);
        var taken = [], size = map.getSize();
        function free(b) { return !taken.some(function (t) { return b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1]; }); }
        var order = LEVELS.filter(function (l) { return visible[l.key]; });
        order.sort(function (a, b) { return (b.key === focus) - (a.key === focus); });
        order.forEach(function (l) {
            l.features.forEach(function (f) {
                var id = f.properties.id;
                var text = l.key === 'congress' ? (allStates ? id.replace('-0', '') : (order.length > 1 ? 'U.S. House ' : 'District ') + id.slice(3)) : l.key === 'ussenate' ? STATE_NAMES[id]
                    : l.short ? (order.length > 1 ? l.short + ' ' : '') + id
                    : id.replace(/ (Community |Metropolitan |Area )*School District$/, ' Schools');
                // Milwaukee's district is too small for a label on the state view, so it sits just offshore
                var offshore = id === 'WI-4' && !allStates && map.getZoom() < 9;
                var at = offshore ? L.latLng(43.2, -87.15) : L.latLng(f.properties.label[1], f.properties.label[0]), pt = map.latLngToContainerPoint(at);
                if (pt.x < 0 || pt.y < 0 || pt.x > size.x || pt.y > size.y) { return; }
                var w = (text.length * 4 + 9) * k, box = [pt.x - w, pt.y - 11 * k, pt.x + w, pt.y + 11 * k];
                if (!free(box)) { return; }
                taken.push(box);
                L.marker(at, {
                    interactive: false, keyboard: false,
                    icon: L.divIcon({ className: 'pill-wrap', iconSize: [0, 0], html: '<span class="pill" style="--c:' + l.color + '">' + esc(text) + '</span>' })
                }).addTo(labels);
            });
        });
    }

    // ---------- Which district is this point in? ----------
    function inRing(x, y, ring) {
        var inside = false;
        for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
            var a = ring[i], b = ring[j];
            if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) { inside = !inside; }
        }
        return inside;
    }
    function inGeometry(x, y, g) {
        var polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
        return polys.some(function (rings) {
            return inRing(x, y, rings[0]) && !rings.slice(1).some(function (hole) { return inRing(x, y, hole); });
        });
    }
    function districtAt(key, ll, drawnOnly) {
        return (drawnOnly ? BY_KEY[key].features : BY_KEY[key].all || []).find(function (f) {
            return f.bounds.contains(ll) && inGeometry(ll.lng, ll.lat, f.geometry);
        });
    }

    // ---------- Choosing a place or a district ----------
    function pickPoint(ll, label) {
        var found = {};
        LEVELS.forEach(function (l) { found[l.key] = districtAt(l.key, ll); });
        picked = { found: found, latlng: ll, label: label, lead: label ? null : focus, inCounty: inGeometry(ll.lng, ll.lat, BOUNDARIES.county.features[0].geometry) };
        drawPicks();
        renderReps();
    }

    function pickDistrict(key, id) {
        var f = BY_KEY[key].features.find(function (x) { return x.properties.id === id; });
        if (!visible[key]) { toggle(key, true); } else { focus = key; styleLayers(); }
        picked = { only: key, id: id, found: {} };
        picked.found[key] = f;
        drawPicks();
        // Alaska crosses the date line, so its raw bounds would span the globe
        goBounds(/^AK/.test(id) ? L.latLngBounds([52, -170], [71.5, -130]) : f.bounds, { padding: [30, 30], maxZoom: 14 });
        renderReps();
        showTab('reps');
    }

    function drawPicks() {
        picks.clearLayers();
        if (!picked) { return; }
        LEVELS.forEach(function (l) {
            var f = picked.found[l.key];
            if (!f || !visible[l.key]) { return; }
            L.geoJSON(f, {
                pane: 'p-pick', interactive: false,
                style: { color: l.key === focus ? LINE : l.color, weight: l.weight * lastScale + 1.4, fillColor: TINTS[f.tint || 0], fillOpacity: l.key === focus ? lastFill : 0 }
            }).addTo(picks);
        });
        if (picked.latlng) {
            L.circleMarker(picked.latlng, { pane: 'markerPane', interactive: false, radius: 9, color: '#fff', weight: 3, fillColor: '#16232e', fillOpacity: 1 }).addTo(picks);
        }
    }

    // ---------- Representatives panel ----------
    function section(name, body, key) {
        return body ? '<div class="level" style="--c:' + BY_KEY[key].color + '"><h3><span class="tile">' + icon(key) + '</span>' + esc(name) + '</h3><div class="level-body">' + body + '</div></div>' : '';
    }
    function districtCard(key, f) {
        if (!f) { return ''; }
        var id = f.properties.id, l = BY_KEY[key], holders = (OFFICIALS.districts[key] || {})[id];
        if (!holders) { return ''; }
        return (key === 'ussenate' ? holders : [holders]).map(function (h) { return personCard(l.title(id), h, l.color); }).join('') +
            (key === 'congress' && TODAY < '2027-01-03' && CONGRESS.house119[id] ? '<div class="change">' + esc(STATE_NAMES[id.slice(0, 2)]) + ' redrew its districts. New lines and members take effect January 3, 2027, and this map will switch over that day.</div>' : '');
    }
    function schoolBody(f) {
        if (!f) { return ''; }
        var id = f.properties.id, color = BY_KEY.school.color, site = SCHOOL_SITES[id];
        var html = '<p class="person-name" style="margin:9px 0 0">' + esc(id) + '</p>';
        if (id === 'Madison Metropolitan School District') {
            html += '<details' + (picked.only ? ' open' : '') + '><summary>See the 7 board members</summary>' + atLarge(OFFICIALS.schoolBoard, color) + '</details>';
        } else {
            html += '<p class="hint">This district elects its own board.</p>';
        }
        return html + (site ? '<div class="contacts">' + link(site, 'District website') + '</div>' : '');
    }

    function renderReps() {
        var el = $('view-reps'), html = '';
        if (!picked) {
            el.innerHTML = '<div class="empty"><p class="place">Pick a spot on the map</p><p>Click anywhere, or enter an address above. You will see who represents that place and how to reach them.</p>' +
                '<button type="button" class="btn-primary" id="try-capitol">Try the State Capitol</button></div>' +
                '<p class="hint">City and county officials cover Madison and Dane County. State officials cover all of Wisconsin. For Congress, you can click any state.</p>';
            return;
        }
        var f = picked.found;
        if (picked.only) {
            var l = BY_KEY[picked.only];
            html = '<p class="place">' + esc(l.short || l.national ? l.name + ': ' + idName(l, picked.id) : picked.id) + '</p><p class="hint">Click the map to see every level at one spot.</p>';
            html += l.key === 'school' ? schoolBody(f.school)
                : l.key === 'municipal' ? '<p>' + esc(l.does) + '</p>'
                : districtCard(l.key, f[l.key]);
            if (l.askFor) { html += '<p class="hint">Contact this office about ' + esc(l.askFor) + '.</p>'; }
        } else if (nationReady && !f.ussenate && !f.assembly) {
            html = '<p class="place">No districts here</p><p>That spot is over water or outside the 50 states. Try clicking on land.</p>';
        } else {
            var muni = f.municipal && f.municipal.properties.id, inCity = muni === 'City of Madison' || f.alder;
            var inWisconsin = !!f.assembly, stateName = f.ussenate ? STATE_NAMES[f.ussenate.properties.id] : inWisconsin ? 'Wisconsin' : '';
            var where = muni || (picked.inCounty ? 'Dane County' : stateName);
            html = '<p class="place">' + esc(picked.label || where) + '</p><p class="hint">' +
                (picked.label && where ? esc(where) + '. ' : '') + 'These people represent this spot.</p>';
            // After a click on the map, the layer being looked at comes first
            var lead = picked.lead && f[picked.lead] && ['alder', 'municipal'].indexOf(picked.lead) < 0 ? picked.lead : '';
            var card = function (key) { return key === lead ? '' : districtCard(key, f[key]); };
            if (lead) {
                html += '<div class="lead">' + section(BY_KEY[lead].name, lead === 'school' ? schoolBody(f.school) : districtCard(lead, f[lead]), lead) + '</div>' +
                    '<h3 class="also">Also representing this spot</h3>';
            }
            if (picked.inCounty) {
                html += section(inCity ? 'City of Madison' : 'Local government', inCity
                    ? districtCard('alder', f.alder) + atLarge(OFFICIALS.atLarge.city, BY_KEY.alder.color)
                    : '<p>' + esc(muni || 'This area') + ' has its own elected board or council, not listed on this map.</p>', 'alder');
                html += section('Dane County', card('supervisor') + atLarge(OFFICIALS.atLarge.county, BY_KEY.supervisor.color), 'supervisor');
                html += section('Public schools', lead === 'school' ? '' : schoolBody(f.school), 'school');
            }
            if (inWisconsin) {
                html += section('State of Wisconsin', card('assembly') + card('senate') +
                    '<details><summary>Governor and other statewide offices</summary>' + atLarge(OFFICIALS.atLarge.state, '#52616d') + '</details>', 'assembly');
            }
            html += section('United States', (nationReady ? '' : '<p class="hint">Loading members of Congress...</p>') +
                card('congress') + card('ussenate') +
                '<details><summary>President and vice president</summary>' + atLarge(OFFICIALS.atLarge.federal, '#52616d') + '</details>', 'congress');
            if (!picked.inCounty) {
                html += '<p class="hint">City and county officials are listed only for Madison and Dane County' + (inWisconsin ? '' : ', and state officials only for Wisconsin') + '.</p>';
            }
            html += '<div class="notice">District lines here are simplified for learning' + (inWisconsin ? '' : ', and are less exact outside Wisconsin') + '. To confirm your districts and ballot, use ' +
                (inWisconsin ? link('https://myvote.wi.gov', 'MyVote Wisconsin') : link('https://www.house.gov/representatives/find-your-representative', 'house.gov')) + '.</div>';
        }
        el.innerHTML = html;
    }

    $('view-reps').addEventListener('click', function (e) {
        if (e.target.id === 'try-capitol') { goTo(CAPITOL, 'State Capitol'); }
    });

    // ---------- Layers panel ----------
    function layerRow(l) {
        return '<div class="layer" data-row="' + l.key + '" style="--c:' + l.color + '"><label class="switch"><span class="tile">' + icon(l.key) + '</span>' +
            '<span class="layer-text"><span class="layer-name">' + esc(l.name) + '</span><span class="layer-sub">' + esc(l.sub) + '</span></span>' +
            '<input type="checkbox" role="switch" data-layer="' + l.key + '"><span class="track"></span></label>' +
            '<p class="layer-def">' + esc(l.define) + ' <button type="button" class="btn-link" data-more="' + l.key + '" aria-label="Learn more: ' + esc(l.name) + '">Learn more</button></p>' +
            '<div class="layer-tools"><button type="button" class="btn-link" data-all="' + l.key + '" aria-label="Show whole area: ' + esc(l.name) + '">Show whole area</button>' +
            '<details><summary>' + (l.short || l.national ? 'Find by name' : 'Browse the list') + '</summary>' +
            (l.extent === 'state' || l.national ? '<input type="search" class="filter" placeholder="Type a name or place" aria-label="Filter ' + esc(l.name) + '">' : '') +
            '<ul class="browse" data-list="' + l.key + '"></ul></details></div></div>';
    }
    $('layer-list').innerHTML = [['Madison and Dane County', ['city', 'county'], 'Local', '#0b5f91', 'Runs streets, parks, schools and local services.'], ['State of Wisconsin', ['state'], 'State', '#a13a0c', 'Makes laws for everyone in Wisconsin.'], ['United States', ['nation'], 'Federal', '#4b2e83', 'Makes laws for the whole country.']].map(function (g) {
        return '<section class="gov" style="--g:' + g[3] + '"><h2 class="group">' + g[0] + '<span>' + g[2] + '</span></h2><p class="gov-about">' + g[4] + '</p><div class="gov-body">' + (g[1][0] === 'nation' ? '<div class="scope" role="group" aria-label="Which states to show"><button type="button" data-scope="wi" aria-pressed="true">Wisconsin only</button><button type="button" data-scope="all" aria-pressed="false">All 50 states</button></div>' : '') + LEVELS.filter(function (l) { return g[1].indexOf(l.extent) >= 0; }).map(layerRow).join('') + '</div></section>';
    }).join('');

    function buildLists() {
        document.querySelectorAll('.filter').forEach(function (i) { i.value = ''; });
        LEVELS.forEach(function (l) {
            var ids = l.features.map(function (f) { return f.properties.id; }).sort(function (a, b) {
                // Wisconsin first in the national lists
                return (/^WI/.test(b) - /^WI/.test(a)) * (l.national ? 1 : 0) || a.localeCompare(b, 'en', { numeric: true });
            });
            document.querySelector('[data-list="' + l.key + '"]').innerHTML = ids.map(function (id) {
                return '<li><button type="button" data-key="' + l.key + '" data-id="' + esc(id) + '"' + (l.national ? ' data-place="' + esc(idName(l, id)) + '"' : '') + '>' +
                    (l.short || l.national ? '<b>' + esc(id.replace('-0', '')) + '</b> ' + esc(holderName(l.key, id)) : esc(id)) + '</button></li>';
            }).join('') || '<li class="hint">Loading...</li>';
        });
    }
    buildLists();
    $('layer-list').addEventListener('input', function (e) {
        if (!e.target.classList.contains('filter')) { return; }
        var q = e.target.value.trim().toLowerCase();
        e.target.parentNode.querySelectorAll('.browse li').forEach(function (li) {
            var b = li.querySelector('button');
            li.hidden = !!b && (b.textContent + ' ' + (b.dataset.place || '')).toLowerCase().indexOf(q) < 0;
        });
    });

    function syncSwitches() {
        document.querySelectorAll('[data-layer]').forEach(function (i) {
            i.checked = !!visible[i.dataset.layer];
            i.closest('.layer').classList.toggle('on', i.checked);
        });
    }
    $('layer-list').addEventListener('change', function (e) {
        var k = e.target.dataset.layer;
        if (!k) { return; }
        toggle(k, e.target.checked);
        if (e.target.checked) { fitLevel(k); }     // always show the whole layer
    });
    $('layer-list').addEventListener('click', function (e) {
        var scope = e.target.dataset.scope;
        if (scope) {
            setScope(scope === 'all');
            var on = LEVELS.filter(function (l) { return l.national && visible[l.key]; }), k = !on.length || visible.congress && focus !== 'ussenate' ? 'congress' : 'ussenate';
            if (visible[k]) { focus = k; styleLayers(); } else { toggle(k, true); }
            fitLevel(k);
            return;
        }
        var more = e.target.dataset.more;
        if (more) { startTour(STEPS.findIndex(function (s) { return s.level === more; }), e.target); return; }
        var all = e.target.dataset.all;
        if (all) { if (visible[all]) { focus = all; styleLayers(); } else { toggle(all, true); } fitLevel(all); return; }
        var b = e.target.closest('button[data-id]');
        if (b) { pickDistrict(b.dataset.key, b.dataset.id); }
    });
    $('all-on').addEventListener('click', function () { setVisible(LEVELS.map(function (l) { return l.key; }), 'alder'); });
    $('all-off').addEventListener('click', function () { setVisible([]); });

    // ---------- Learn panel ----------
    function factList(l) {
        return '<dl>' + l.facts.map(function (x) { return '<dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') + '</dl>';
    }
    var nextElection = TODAY <= '2027-04-06'
        ? '<div class="notice"><b>Next election: Tuesday, April 6, 2027.</b> Madison votes for mayor, alders in odd-numbered districts, and School Board seats 1 and 2.</div>' : '';
    $('view-learn').innerHTML = '<h2>One address, many governments</h2><p>If you live in Madison, you are represented by a city, a county, a school district, a state and a country at the same time. Each one does a different job, and each draws its own district lines.</p>' + nextElection +
        LEVELS.map(function (l) {
            return '<article id="learn-' + l.key + '" style="--c:' + l.color + '"><h3><span class="tile">' + icon(l.key) + '</span>' + esc(l.name) + '</h3><p>' + esc(l.does) + '</p>' + factList(l) +
                (l.askFor ? '<p>Contact them about ' + esc(l.askFor) + '.</p>' : '') +
                '<button type="button" class="btn-link" data-show="' + l.key + '">Show on the map</button></article>';
        }).join('');
    $('view-learn').addEventListener('click', function (e) {
        var k = e.target.dataset.show;
        if (k) { setVisible([k]); fitLevel(k); }
    });

    function fitLevel(k) {
        goBounds(EXTENTS[extentOf(BY_KEY[k])]);
    }
    document.querySelectorAll('[data-zoom]').forEach(function (b) {
        b.addEventListener('click', function () {
            // "Wisconsin" and "U.S." also set how much of the federal layers is drawn
            if (b.dataset.zoom === 'state') { setScope(false); }
            if (b.dataset.zoom === 'nation') { setScope(true); }
            goBounds(EXTENTS[b.dataset.zoom]);
        });
    });

    // ---------- About window ----------
    $('about-checked').textContent = fmtDate(OFFICIALS.verified);
    document.addEventListener('click', function (e) {
        if (e.target.closest('[data-about]')) { $('about').showModal(); }
        else if (e.target === $('about') || e.target.closest('[data-close]')) { $('about').close(); }
    });

    // ---------- Tabs ----------
    var TABS = ['layers', 'reps', 'learn'];
    function showTab(name) {
        TABS.forEach(function (t) {
            var on = t === name;
            $('tab-' + t).setAttribute('aria-selected', on);
            $('tab-' + t).tabIndex = on ? 0 : -1;
            $('view-' + t).hidden = !on;
        });
        $('views').scrollTop = 0;
        if (window.matchMedia('(max-width: 760px)').matches && name === 'reps') {
            document.body.classList.remove('big-map');
            syncExpand();
            document.querySelector('#panel .tabs').scrollIntoView();
        }
    }
    TABS.forEach(function (t, i) {
        $('tab-' + t).addEventListener('click', function () { showTab(t); });
        $('tab-' + t).addEventListener('keydown', function (e) {
            var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
            if (step) { var n = TABS[(i + step + 3) % 3]; showTab(n); $('tab-' + n).focus(); }
        });
    });

    // ---------- Map events ----------
    map.on('click', function (e) { pickPoint(e.latlng); if (!touring()) { showTab('reps'); } });
    map.on('moveend', drawLabels);
    map.on('zoomend', function () { if (lineScale() !== lastScale || fillNow() !== lastFill) { styleLayers(); } });

    if (window.matchMedia('(hover: hover)').matches) {
        var tip = L.tooltip({ className: 'district-tip', direction: 'top', offset: [0, -10] });
        map.on('mousemove', function (e) {
            var f = focus && districtAt(focus, e.latlng, true);
            if (!f) { tip.remove(); return; }
            var l = BY_KEY[focus], id = f.properties.id, who = holderName(focus, id);
            tip.setLatLng(e.latlng).setContent('<b>' + esc((l.short && !l.national ? l.short + ' ' : '') + idName(l, id)) + '</b>' + (who ? '<br>' + esc(who) : ''));
            if (!map.hasLayer(tip)) { tip.addTo(map); }
        });
        map.on('mouseout', function () { tip.remove(); });
    }

    new ResizeObserver(function () { map.invalidateSize({ pan: false }); drawLabels(); }).observe($('map'));

    function syncExpand() {
        var big = document.body.classList.contains('big-map');
        $('expand').textContent = big ? 'Smaller map' : 'Bigger map';
        $('expand').setAttribute('aria-pressed', big);
    }
    $('expand').addEventListener('click', function () { document.body.classList.toggle('big-map'); syncExpand(); });

    // ---------- Address search ----------
    var status = $('search-status');
    function goTo(ll, label) {
        pickPoint(ll, label);
        whenStill(function () { map.setView(ll, 14, { animate: !CALM }); });
        showTab('reps');
    }
    function chooseResult(r) {
        var a = r.address || {}, street = [a.house_number, a.road].filter(Boolean).join(' ');
        var asked = /^\s*\d/.test($('address').value);
        status.textContent = asked && !a.house_number ? 'We could not find that house number, so this shows the middle of the street. Districts can change along a street.' : '';
        goTo(L.latLng(+r.lat, +r.lon), street || r.name || r.display_name.split(',')[0]);
    }
    $('search').addEventListener('submit', function (e) {
        e.preventDefault();
        var q = $('address').value.trim();
        if (!q) { $('address').focus(); return; }
        status.textContent = 'Searching...';
        function lookup(localOnly) {
            var ask = { q: q, format: 'jsonv2', addressdetails: 1, limit: 5, countrycodes: 'us', viewbox: '-89.84,43.30,-89.00,42.84' };
            if (localOnly) { ask.bounded = 1; }
            return fetch('https://nominatim.openstreetmap.org/search?' + new URLSearchParams(ask)).then(function (r) {
                if (!r.ok) { throw new Error(r.status); }
                return r.json();
            });
        }
        // Look in Dane County first, then anywhere in the country
        lookup(true).then(function (list) { return list.length ? list : lookup(false); }).then(function (list) {
            if (!list.length) { status.textContent = 'No match. Try a street number, street name and city, or click the map.'; return; }
            if (list.length === 1 || (list[0].address && list[0].address.house_number)) { chooseResult(list[0]); return; }
            status.textContent = 'Which one did you mean?';
            list.forEach(function (r) {
                var b = document.createElement('button');
                b.type = 'button';
                b.textContent = r.display_name.replace(/, Dane County, Wisconsin.*$/, '').replace(/, United States$/, '');
                b.addEventListener('click', function () { chooseResult(r); });
                status.appendChild(b);
            });
        }).catch(function () { status.textContent = 'Address search is not responding. You can still click the map.'; });
    });
    $('locate').addEventListener('click', function () {
        if (!navigator.geolocation) { status.textContent = 'Your browser cannot share a location. Try an address instead.'; return; }
        status.textContent = 'Finding you...';
        navigator.geolocation.getCurrentPosition(function (p) {
            status.textContent = '';
            goTo(L.latLng(p.coords.latitude, p.coords.longitude), 'Your location');
        }, function () { status.textContent = 'We could not get your location. Try an address instead.'; }, { timeout: 10000 });
    });

    // ---------- Guided tour ----------
    var CAPITOL = L.latLng(43.07472, -89.38417);
    function factTiles(l) {
        return '<dl class="tiles">' + l.facts.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>';
    }
    // Header color and tag for a slide, matching the blocks in the left panel
    function slideLevel(key) {
        var e = key && BY_KEY[key].extent;
        return !e ? ['', '#0a4a60'] : e === 'nation' ? ['Federal', '#4b2e83'] : e === 'state' ? ['State', '#a13a0c'] : ['Local', '#0b5f91'];
    }
    function levelStep(key, extra, keys) {
        var l = BY_KEY[key];
        return { level: key, title: l.name, show: keys || [key], focus: key, fit: l.national ? 'state' : l.extent, body: '<p>' + esc(l.does) + '</p>' + (extra ? '<p class="note">' + extra + '</p>' : '') + factTiles(l) };
    }
    var STEPS = [
        { title: 'Who Represents You?', show: ['alder'], fit: 'city', body: '<p>Everyone in Madison is represented by several governments at once. We will start with the one closest to home and work outward.</p>' },
        levelStep('alder'),
        levelStep('supervisor'),
        levelStep('school', 'Look closely: the Madison school district is not the same shape as the city.', ['alder', 'school']),
        levelStep('municipal'),
        levelStep('assembly'),
        levelStep('senate', 'Every Senate district is built from three Assembly districts.', ['assembly', 'senate']),
        levelStep('congress', 'Wisconsin has 8 of the 435 seats. The other 427 belong to the other 49 states.'),
        levelStep('ussenate', 'Every state gets two senators, no matter how many people live there. That is why Wyoming and California have the same number.'),
        { title: 'One spot, every level', show: ['alder', 'supervisor', 'assembly', 'senate'], focus: 'alder', at: CAPITOL, body: capitolBody },
        { title: 'Now find yours', show: ['alder'], fit: 'city', body: '<p>Close this card, then search your address or click the map to see who represents you and how to reach them.</p>' + nextElection }
    ];
    function capitolBody() {
        return '<p>This dot is the State Capitol. People living here would be represented by:</p><dl class="people">' +
            ['alder', 'supervisor', 'assembly', 'senate', 'congress', 'ussenate'].map(function (k) {
                var f = districtAt(k, CAPITOL);
                if (!f) { return ''; }
                var id = f.properties.id;
                return '<dt>' + esc(k === 'ussenate' ? 'U.S. Senate' : BY_KEY[k].short + ' ' + id.replace('WI-', '')) + '</dt><dd>' + esc(holderName(k, id)) + '</dd>';
            }).join('') + '</dl><p>They also share a mayor, a county executive, a governor and a president.</p>';
    }
    var step = -1, before = null;
    function touring() { return step >= 0; }

    function showStep(i) {
        // The card slides in from the side you are heading toward
        var card = $('tour');
        card.classList.remove('from-right', 'from-left');
        void card.offsetWidth;      // restarts the animation
        card.classList.add(i < step ? 'from-left' : 'from-right');
        step = i;
        var s = STEPS[i];
        var tag = slideLevel(s.level);
        card.style.setProperty('--g', tag[1]);
        $('tour-level').textContent = tag[0];
        $('tour-icon').innerHTML = s.level ? icon(s.level) : '';
        $('tour-bar').style.width = (i + 1) / STEPS.length * 100 + '%';
        $('tour-count').textContent = (i + 1) + ' of ' + STEPS.length;
        $('tour-title').textContent = s.title;
        $('tour-body').innerHTML = typeof s.body === 'function' ? s.body() : s.body;
        $('tour-body').scrollTop = 0;
        $('tour-prev').disabled = i === 0;
        $('tour-next').textContent = i === STEPS.length - 1 ? 'Finish' : 'Next';
        picked = null;
        setVisible(s.show, s.focus);
        map.invalidateSize({ pan: false });
        // Keep the districts clear of the tour card
        var size = map.getSize(), box = card.getBoundingClientRect(), wide = size.x > 760;
        var pad = wide ? { paddingTopLeft: [box.width + 45, 20], paddingBottomRight: [20, 45] } : { paddingTopLeft: [10, 10], paddingBottomRight: [10, box.height + 65] };
        if (s.at) {
            pickPoint(s.at, 'State Capitol');
            whenStill(function () { map.fitBounds(s.at.toBounds(7000), pad); });
        } else {
            whenStill(function () { map.fitBounds(EXTENTS[s.fit], pad); });
        }
        $('tour-title').focus({ preventScroll: true });
    }
    function endTour() {
        step = -1;
        $('tour').hidden = true;
        document.body.classList.remove('touring');
        picked = before.picked;
        renderReps();
        setScope(before.allStates);
        setVisible(before.keys, before.focus);
        map.invalidateSize({ pan: false });
        var b = before;
        // "Learn more" goes back to the view people left; the full tour ends on the city
        whenStill(function () {
            if (b.view) { map.setView(b.view.center, b.view.zoom, { animate: false }); } else { map.fitBounds(cityBounds, { padding: [15, 15] }); }
        });
        b.opener.focus();
    }
    // Opens the slides at any step: the tour button starts at 0, "Learn more" at its own level
    function startTour(i, opener) {
        before = {
            keys: Object.keys(visible), focus: focus, allStates: allStates, picked: i ? picked : null, opener: opener,
            view: i ? { center: map.getCenter(), zoom: map.getZoom() } : null
        };
        setScope(false);
        document.body.classList.add('touring');
        $('tour').hidden = false;
        showStep(i);
    }
    $('tour-start').addEventListener('click', function () { startTour(0, $('tour-start')); });
    $('tour-next').addEventListener('click', function () { if (step === STEPS.length - 1) { endTour(); } else { showStep(step + 1); } });
    $('tour-prev').addEventListener('click', function () { showStep(step - 1); });
    $('tour-close').addEventListener('click', endTour);
    document.addEventListener('keydown', function (e) {
        if (!touring() || $('about').open) { return; }
        if (e.key === 'ArrowRight' && step < STEPS.length - 1) { e.preventDefault(); showStep(step + 1); }
        if (e.key === 'ArrowLeft' && step > 0) { e.preventDefault(); showStep(step - 1); }
        if (e.key === 'Escape') { endTour(); }
    }, true);
    L.DomEvent.disableClickPropagation($('tour'));

    // ---------- Start ----------
    map.fitBounds(cityBounds, { padding: [15, 15] });
    setVisible(['alder']);
    renderReps();
    loadNation();
}());
