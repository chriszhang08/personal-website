// Supported block types: header | title | subtitle | paragraph | image | link-card | iframe
const jupiter = {
  id: "jupiter",
  label: "Jupiter",
  lat: 26.93,
  lon: -80.1,
  kind: "work",
  accent: "#99ddc8",
  blocks: [
    {
      type: "header",
      text: "Jupiter, Florida · 2022",
    },
    {
      type: "title",
      text: "NextEra Energy",
    },
    {
      type: "subtitle",
      text: "Power Delivery IT Intern",
    },
    {
      type: "paragraph",
      text: `My first internship ever, in the Sunshine State, working at NextEra Energy —
      the largest renewable energy provider in the U.S. Worked on the Storm Damage Model — 
      a .NET application that predicts resource allocation during hurricane season. 
      Sounds boring. It's not. When a hurricane hits, this tool tells NextEra where to send crews, 
      what equipment they need, and how to recover the grid fastest.`,
    },
    {
      type: "paragraph",
      text: `I always look back on this internship fondly. I met so many amazing people, inspiring 
      people who were all so kind and passionate about their jobs. 
      At FPL, we all recognized that we were doing an important public service — keeping the
     lights on for millions of people during hurricane season.
      Our work was meaningful, and it was a privilege to be a part of it.`,
    },
  ],
};

export default jupiter;
