import assert from "node:assert/strict";
import test from "node:test";
import { buildWhatsAppLink } from "../lib/contact.ts";

test("sends every entered field to the specified WhatsApp number", () => {
  const url = new URL(buildWhatsAppLink({
    name: "  Anu & Ravi  ",
    phone: " +91 (90975) 24674 ",
    session: "Speech & language assessment",
    message: "  Patna में समय?\nWeekends only! #help  ",
  }));
  assert.equal(url.origin + url.pathname, "https://wa.me/919097524674");
  assert.deepEqual([...url.searchParams.keys()], ["text"]);
  assert.equal(url.searchParams.get("text"), [
    "Hello Mr. Anand, I’d like to enquire about speech therapy.",
    "",
    "Name: Anu & Ravi",
    "Phone: +91 (90975) 24674",
    "Interested in: Speech & language assessment",
    "",
    "Message: Patna में समय?\nWeekends only! #help",
  ].join("\n"));
});

test("omits a blank optional message", () => {
  const url = new URL(buildWhatsAppLink({
    name: "Anu",
    phone: "1234567890",
    session: "Not sure yet",
    message: "   ",
  }));
  assert.ok(url.searchParams.get("text").endsWith("Interested in: Not sure yet"));
});
