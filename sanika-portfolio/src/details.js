export const details = {
  'Nigrani.AI': [
    ['Architecture', ['ShopSmart services (Spring Boot, React)', 'Pipeline masks personal data in logs', 'Nigrani.AI service on AWS: PII engine, consent checks, Isolation Forest', 'Browser dashboard with findings and readiness score']],
    ['Problem', 'Businesses must account for personal data under India’s DPDP Act, but yearly audits describe policy, not what systems really do.'],
    ['How it works', 'Masks personal data in logs, reads the shop database read-only, checks consent and retention, flags unusual activity with Isolation Forest and explains findings.'],
    ['Team results', '43,179 log lines scanned with 0 unmasked leaks found (not the same as 100% recall). 25 unit tests passed.'],
    ['My part', 'Log processing, PII detection and data masking, plus ShopSmart, the Java and Spring Boot demo organisation. Team of three.']
  ],
  'KrushiMitra': [
    ['Problem', 'Farm advice, weather, schemes and mandi prices are scattered and often not in the farmer’s language.'],
    ['Planned modules', 'Cited multilingual assistant, leaf disease screening, weather and scheme information, and mandi ranking by price and transport cost.'],
    ['Status', 'Academic project for 2026–27 by a team of four. Planned modules may not be finished yet.']
  ],
  'ROBONAV': [
    ['Architecture', ['Say or type a department', 'Confirm the destination', 'Backend sends the command', 'ESP32 follows the line, checks obstacles and stops']],
    ['How it works', 'Say or type a department, confirm it, and the ESP32 robot follows a black line and stops at that department’s set distance.'],
    ['Safety', 'Stops for obstacles and stops by itself after 3 seconds without a backend message.'],
    ['Testing and team', 'Team project, also called Doraemon. The four controls were checked with a wheels-off test.']
  ]
};
