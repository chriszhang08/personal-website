// Supported block types: header | title | subtitle | paragraph | image | link-card | iframe
const houston = {
  id: "houston",
  label: "Houston",
  lat: 29.76,
  lon: -95.37,
  kind: "work",
  accent: "#99ddc8",
  blocks: [
    {
      type: "header",
      text: "Houston, Texas · 2024",
    },
    {
      type: "title",
      text: "Castleton Commodities International",
    },
    {
      type: "subtitle",
      text: "Front Office IT Intern",
    },
    {
      type: "paragraph",
      text: `Spent the summer on the commodities floor — building 
        a full-stack geospatial platform that gave the gas desk 
        real-time visibility into the entire US natural gas network, 
        streamlining their workflows and shipped a tool that traders 
        actually use every day. The work was real, the deadline was real, 
        and watching traders depend on something I built was absolutely 
        surreal for an intern.`,
    },
    {
      type: "paragraph",
      text: `This experience really put into perspective how much I 
      still have to learn about the energy industry. It exposed me to the
      financial and operational risks associated with keeping the lights on - 
      something I think I really took for granted before. Further, it was my
      first time in Texas, and it truly did not disappoint. I was pleasantly surprised
      by how different it was to my home state of Michigan, exposing me to a whole new 
      culture within the United States.`,
    },
  ],
};

export default houston;
