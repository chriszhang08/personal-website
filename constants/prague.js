// Supported block types: header | title | subtitle | paragraph | image | link-card | iframe
const prague = {
  id: "prague",
  label: "Prague",
  lat: 50.08,
  lon: 14.42,
  kind: "travel",
  accent: "#99ddc8",
  blocks: [
    {
      type: "header",
      text: "Prague, Czech Republic · 2024",
    },
    {
      type: "title",
      text: "IFSA Butler",
    },
    {
      type: "subtitle",
      text: "Sokolská 1792/52, 120 00 Nové Město, Prague 2",
    },
    {
      type: "paragraph",
      text: `Was privileged to study abroad in Prague, immersing myself in the 
        local culture and learning to appreciate the diversity of culture which
        exists in the world, and how it shapes our understanding of global issues.`,
    },
    {
      type: "image",
      src: "travelpics/prague-film.jpg",
      alt: "Me directing a short film in Prague",
    },
    {
      type: "paragraph",
      text: `Fun fact about Prague: huge film presence. So many movies are filmed here
      (pretty much whenever the story calls for a European city, Prague is the go-to). 
      So I decided to make a short film while I was here.
      It's not really meant for a wide audience, but here's a picture of me directing the set.`,
    },
    {
      type: "gallery",
      eyebrow: "Creative gallery",
      items: [
        { src: "movieposter/fmrfox.png", title: "Fantastic Mr. Fox" },
        { src: "movieposter/coco.png", title: "Coco" },
        { src: "movieposter/rat.png", title: "Ratatouille" },
        { src: "movieposter/soul.png", title: "Soul" },
      ],
      caption:
        "Movie posters I designed on the side. Fantastic Mr. Fox was my first: my favorite Wes Anderson film, so I centered the tree per his framing.",
    },
    {
      type: "note",
      eyebrow: "Travel note · Sweden",
      text: `Maby Park and Hotel, Sweden — the kind of design choice you only notice on a layover. Shower and toilet detached from the room. Shower water shuts off after 20 seconds. Door handle so high you'd struggle if you were under 5'4". More sustainable than any comparable US facility, and I genuinely enjoyed it more.`,
    },
  ],
};

export default prague;
