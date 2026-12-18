// Supported block types: header | title | subtitle | paragraph | image | link-card | iframe | gallery | note
const bhutan = {
  id: "bhutan",
  label: "Bhutan",
  lat: 27.47,
  lon: 89.64,
  kind: "travel",
  accent: "#99ddc8",
  blocks: [
    {
      type: "header",
      text: "Bhutan · Travel",
    },
    {
      type: "title",
      text: "Bridging the Energy Divide",
    },
    {
      type: "subtitle",
      text: "Notes on carbon-negative development",
    },
    {
      type: "paragraph",
      text: `What carbon-negative development looks like up close, and how far it
      sits from the way the average American uses electricity.`,
    },
    {
      type: "link-card",
      href: "https://open.substack.com/pub/chriszhang3/p/bridging-the-energy-divide-sustainable?r=17stkd&utm_campaign=post&utm_medium=web",
      eyebrow: "From my Substack",
      title: "Bridging the Energy Divide",
      description:
        "The average person in the United States consumes ~12,000 kWh of electricity in a year. Per day, that comes down to 33 kWh, which is enough for ~10 full dryer loads...",
      cta: "Read on Substack →",
    },
  ],
};

export default bhutan;
