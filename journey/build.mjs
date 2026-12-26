import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));

const products = {
  box: {
    title: "SaskOne Box",
    line: "Your data. Safe in your own office.",
    story:
      "Your team works from a server you own. You choose who can open the files, from the next desk or another office. No AI required.",
    example: "One drawing. One working copy.",
    detail:
      "Imagine a drawing changes on Friday. The team works from the approved copy on the Box. A colleague at another location needs permission and a working connection to reach it.",
    check:
      "With power and a working office network, local files stay available during an internet outage. Ask us where a separate backup would live and how we’d test recovery.",
    views: [
      ["view-box-angle", "SaskOne Box"],
      ["view-box-front", "Front door"],
      ["view-box-detail", "Lock detail"],
      ["view-box-back", "Connections"],
    ],
  },
  apps: {
    title: "SaskOne Apps",
    line: "Type it once. Nothing slips.",
    story:
      "Give a job, its deadline and its next step one place on your Box. Everyone with access can see who’s reviewing it.",
    example: "Who’s checking the drawing?",
    detail:
      "Imagine the field team needs a revision by Friday. In Apps, the job shows the working copy, the reviewer and the date together. The next shift can pick up where the first one left off.",
    check:
      "Bring a made-up handoff to your Key Check. We’ll mark where someone has to type the same detail twice and which roles need to see it.",
    views: [
      ["view-apps-0", "Sample review"],
      ["view-apps-1", "Sample workspace 2"],
      ["view-apps-2", "Sample workspace 3"],
      ["view-apps-3", "Sample workspace 4"],
      ["view-apps-4", "Sample workspace 5"],
    ],
  },
  tai: {
    title: "SaskOne Tai",
    line: "On-site AI. Your people serve more clients.",
    story:
      "Add Tai when you’re ready. It works alongside your team, helping people find the details they need in the files they’re allowed to use.",
    example: "What changed since Tuesday?",
    detail:
      "Imagine two versions of a drawing brief. Ask Tai to compare them and point out what changed. Your reviewer can go straight to the original notes before signing off.",
    check:
      "Tai is optional. During your Key Check, we can map which records an assistant could use and where your team needs to review the work.",
    views: [
      ["view-tai-angle", "SaskOne Tai"],
      ["view-tai-front", "Front view"],
      ["view-tai-detail", "Detail"],
      ["view-tai-back", "Connections"],
    ],
  },
};
const home = {
  title: "SaskOne, by SaskIT",
  line: "Who holds the key to your business? <span>You do.</span>",
  story:
    "A server you own. Your files stay in your office, and you choose who can open them.",
  views: [
    ["box-1600", "SaskOne Box"],
    ["front-1200", "Front view"],
    ["key-in-lock-closeup-1200", "Your key"],
    ["view-box-back", "Connections"],
  ],
};
const entries = Object.entries(products);
const arrow =
  '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';
const cta =
  '<a class="action" href="/reserve/">Request a Key Check ' + arrow + "</a>";
const nav = (route) =>
  '<header><div class="wrap bar"><a href="/" aria-label="SaskOne home"><img class="word" src="/SaskOne-Studio.svg" alt="SaskOne"></a><nav aria-label="Products">' +
  entries
    .map(
      ([key, p]) =>
        '<a href="/' +
        key +
        '/" ' +
        (route === key ? 'aria-current="page"' : "") +
        ">" +
        p.title.slice(8) +
        "</a>",
    )
    .join("") +
  "</nav>" +
  (route === "reserve" || route === "pre-order"
    ? '<a class="quiet" href="/">Back to SaskOne</a>'
    : '<a class="quiet" href="/reserve/">Key Check ' + arrow + "</a>") +
  "</div></header>";
const footer =
  '<footer><div class="wrap"><picture><source media="(min-width:840px)" srcset="/media/lockup-dark-horizontal.svg"><img src="/media/lockup-dark-stacked.svg" alt="SaskOne. Sovereign. Secure. Intelligent."></picture><div>Pre-launch. SaskOne is in development.<br>Product images show proposed configurations.<br><a href="/privacy/">Privacy</a> · <a href="https://saskits.ca/">SaskIT Inc.</a></div></div></footer>';
function gallery(p) {
  const [file, label] = p.views[0];
  return `<figure class="stage" aria-label="Product views">
 <div class="plate"><img id="product" fetchpriority="high" src="/media/${file}.webp" alt="${label} preview"></div>
 <figcaption><div class="view-controls"><button type="button" aria-label="Previous view" id="prev">${arrow}</button>
 <div class="dots">${p.views.map(([src, name], i) => `<button type="button" aria-pressed="${i === 0}" data-src="/media/${src}.webp" aria-label="${name}"></button>`).join("")}</div>
 <button type="button" aria-label="Next view" id="next">${arrow}</button></div><span aria-live="polite" id="caption">${label}</span></figcaption></figure>`;
}
function showcase(key, p) {
  const intro = key
    ? `<div class="tier"><img src="/journey/${key}.svg" alt="">${p.title}</div>`
    : '<p class="eyebrow">SaskOne, by SaskIT</p>';
  return `<section class="wrap hero ${key || "home"}"><div class="copy">${intro}<h1>${p.line}</h1><p class="lead">${p.story}</p>
 ${!key ? '<p class="audience">For Canadian teams of 10, 15 or 20+ people, in one office or several.</p>' : ""}
 ${cta}<div class="micro">Free · 30 minutes · One-page map</div></div>${gallery(p)}</section>
 <section class="light" id="example"><div class="wrap">
 ${
   key
     ? `<div class="chapter"><div><p class="eyebrow">A Friday at work · Example</p><h2>${p.example}</h2></div><div><p>${p.detail}</p><p>${p.check}</p></div></div>`
     : `<p class="eyebrow">The SaskOne family</p><h2>Start with the Box. <span>Build up when you're ready.</span></h2>`
 }
 <div class="family">${entries.map(([slug, item]) => `<a href="/${slug}/"><div class="family-art"><img src="/media/${item.views[0][0]}.webp" loading="lazy" alt=""></div><h3>${item.title}${arrow}</h3><p>${item.line}</p></a>`).join("")}</div>
 </div></section>
 <section class="wrap closing"><div><p class="eyebrow">The SaskOne Box has been tested in a real office.</p><h2>Which file would keep you late on Friday?</h2><p>Bring one made-up job. In 30 minutes, we’ll map where the file lives, who can open it and what to check first. You keep the page.</p>${cta}</div><img src="/media/head-1200.webp" loading="lazy" alt="The SaskOne key"></section>`;
}
function request(pre) {
  return `<section class="wrap request"><div class="story"><p class="eyebrow">SaskOne, by SaskIT · Canada</p>
 <h1>Request a Key Check</h1>
 <p class="lead">Bring one made-up job. In 30 minutes, we’ll map where the file lives, who can open it and what to check first. You keep the one-page map.</p>
 <p>We’ll email within one business day to agree on a time. The Key Check is free.</p>
 <img src="/media/key-in-lock-closeup-1200.webp" alt="A key in the SaskOne Box door">
 <details id="self-check"><summary>See a sample map</summary><p>Friday’s drawing · Example</p><p>Working copy — Office folder<br>Access — Designer and reviewer<br>First check — Can the second office open the approved copy?</p></details>
 <a class="more" href="https://saskits.ca/key-check">Use the form on saskits.ca ${arrow}</a></div>
 <div class="paper"><form method="post" action="https://saskits.ca/api/public/key-check" aria-label="Key Check request">
 <fieldset disabled><legend>${pre ? "Pre-booking interest" : "Your office"}</legend>
 <div class="fields">
 <label>Your name<input name="name" required maxlength="150" autocomplete="name"></label>
 <label>Work email<input name="email" type="email" required maxlength="200" autocomplete="email"></label>
 <label>Firm type<input name="firmType" required maxlength="100" placeholder="e.g. Engineering"></label>
 <label>City or town<input name="city" required maxlength="100" autocomplete="address-level2"></label>
 <label>Team size (optional)<select name="team"><option value="">Choose size</option><option>1–9</option><option>10–14</option><option>15–19</option><option>20+</option></select></label>
 <label>Locations (optional)<select name="locations"><option value="">Choose locations</option><option>One</option><option>Several</option></select></label>
 </div><label>Preferred day (optional)<input name="day" maxlength="80" placeholder="e.g. Tuesday morning"></label>
 <div hidden><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
 <label class="interest"><input type="checkbox" name="prebook" ${pre ? "checked" : ""}>I’m interested in pre-booking after I review a quote.</label>
 <p class="terms"><strong>Pre-booking requires a C$1,000 deposit.</strong> It’s fully refundable until the written order and credited to the price. We’re taking requests only. No payment today.</p>
 <p class="notice">SaskIT uses your details and campaign source to handle this request. Please keep real files, passwords and client details private. <a href="/privacy/">Website privacy</a></p>
 <p role="alert" hidden></p><button class="action" type="submit">Request a Key Check ${arrow}</button></fieldset>
 <noscript>Please enable JavaScript to submit or email info@saskits.ca.</noscript></form>
 <div id="thanks" role="status" tabindex="-1" hidden><p class="eyebrow">Request received</p><h2>Thank you.</h2><p id="noted" hidden>We’ve noted your interest in pre-booking.</p><p>SaskIT will email within one business day. Your appointment is still pending. No payment was taken.</p><p class="notice">Enquiry reference<br><strong></strong></p><a href="/">Back to SaskOne</a></div></div></section>`;
}
for (const route of ["", ...Object.keys(products), "reserve", "pre-order"]) {
  const p = products[route] || home;
  const form = ["reserve", "pre-order"].includes(route);
  const path = route ? route + "/" : "";
  const title = form
    ? "Request a Key Check · SaskOne"
    : p.title + " · " + p.line.replace(/<[^>]+>/g, "");
  const desc = form
    ? "Request a free Key Check. Pre-booking requires a refundable C$1,000 deposit after a quote."
    : p.story;
  const html = `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
 <title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="https://saskone.ca/${path}">
 <meta property="og:title" content="${title}"><meta property="og:image" content="https://saskone.ca/media/${form ? "key-in-lock-closeup-1200" : p.views[0][0]}.webp">
 <link rel="preload" as="font" href="/space-grotesk.woff2" type="font/woff2" crossorigin>
 <link rel="stylesheet" href="/journey/site.css"><script src="/journey/site.js" defer></script></head>
 <body><a class="skip" href="#main">Skip to content</a>${nav(route)}<main id="main">${form ? request(route === "pre-order") : showcase(route, p)}</main>${footer}</body></html>`;
  writeFileSync(path + "index.html", html.replace(/^ +$/gm, "") + "\n");
}

const deposit =
  "Pre-booking requires a C$1,000 deposit. It’s fully refundable until the written order and credited to the price.";
for (const [route, title, body] of [
  [
    "pre-order-terms",
    "How pre-booking works",
    `<p>Start with a free Key Check. You can tell us you’re interested in pre-booking on the same form. We’ll reply within one business day.</p><h2>After your quote</h2><p>${deposit} Payment collection is off. An enquiry alone holds no equipment or installation date.</p><p>To withdraw your request or discuss a refund, email info@saskits.ca with your enquiry reference. Keep payment details out of email.</p>`,
  ],
  [
    "privacy",
    "Your request and your privacy",
    `<p>SaskIT Inc. saves your request in SaskIT Leads to arrange a Key Check and follow up on any pre-booking interest. We ask for your name, work email, firm type and city. Team size, locations, preferred day and interest in pre-booking are optional.</p><p>We save the source page and any campaign labels with your enquiry to count responses by ad. We don’t subscribe you to marketing. Keep passwords, client details and real files private.</p><p>To ask about access, corrections or removal, contact info@saskits.ca. Read <a href="https://saskits.ca/privacy">SaskIT’s privacy notice</a>.</p>`,
  ],
]) {
  writeFileSync(
    route + "/index.html",
    `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · SaskOne</title><link rel="stylesheet" href="/journey/site.css"><script defer src="/journey/site.js"></script></head><body>${nav(route)}<main class="wrap policy"><h1>${title}</h1>${body}${cta}</main>${footer}</body></html>\n`,
  );
}
