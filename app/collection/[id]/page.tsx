import collections from "../../../public/collections.json";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CollectionPage(props: PageProps) {
  const params = await props.params;
  // Convert string param to number
  const collectionId = Number(params.id);

  const collection = collections.collections.find((c) => c.id === collectionId);

  if (!collection) return <p>Collection not found</p>;
  // Convert your AMP HTML to a string
  const html = `
  <!doctype html>
  <html amp lang="en">
  <head>
    <meta charset="utf-8">
    <title>${collection.name}</title>
    <link rel="canonical" href="/collection/${collection.id}">
    <meta name="viewport" content="width=device-width,minimum-scale=1,initial-scale=1">
    <script async src="https://cdn.ampproject.org/v0.js"></script>
    <script async custom-element="amp-story" src="https://cdn.ampproject.org/v0/amp-story-1.0.js"></script>
  </head>
  <body>
    <amp-story
      standalone
      title="${collection.name}"
      publisher="${collection.name}"
      publisher-logo-src="logo.png"
      poster-portrait-src="poster.jpg"
      layout="fixed"
      height="640"
    >
      ${collection.stories.map(story => `
        <amp-story-page id="page-${story.id}">
          <amp-story-grid-layer template="fill">
            <amp-video autoplay loop layout="fixed" height="640" src="${story.url}" poster="poster.jpg"></amp-video>
          </amp-story-grid-layer>
          <amp-story-grid-layer template="vertical">
            <h2></h2>
          </amp-story-grid-layer>
        </amp-story-page>
      `).join('')}
    </amp-story>
  </body>
  </html>
  `;

  // Render the HTML string as-is
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
