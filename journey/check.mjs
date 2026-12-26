import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";
for (const route of ["", "box/", "apps/", "tai/", "reserve/", "pre-order/"]) {
  test("/" + route + " uses the product journey", () => {
    const html = readFileSync(route + "index.html", "utf8");
    assert.ok(html.includes("journey/site.js"));
    assert.equal(html.match(/<h1[ >]/g)?.length, 1);
    assert.doesNotMatch(
      html,
      /Secure Domain|Saskatchewan|founding list|designed to|mailto:.*subject=/i,
    );
    for (const [, url] of html.matchAll(/(?:href|src)="\/(.*?)"/g))
      assert.ok(existsSync(url.split("#")[0] || "."), url);
    if (html.includes("<form")) {
      for (const field of [
        "name",
        "email",
        "team",
        "locations",
        "website",
        "prebook",
      ])
        assert.ok(html.includes('name="' + field + '"'));
      assert.match(html, /one business day/);
      assert.ok(
        html.includes("C$1,000 deposit") &&
          html.includes(
            "fully refundable until the written order and credited to the price",
          ),
      );
    } else assert.ok(html.includes('href="/reserve/"'));
  });
}
