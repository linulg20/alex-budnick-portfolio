/* Replace these values with Alex's real links and featured YouTube video ID. */
const SITE = {
  email: "alex@example.com",
  youtubeChannel: "https://www.youtube.com/",
  featuredVideoId: ""
};

document.querySelector("#year").textContent = new Date().getFullYear();
const emailLink = document.querySelector("#email-link");
emailLink.href = `mailto:${SITE.email}`;
const youtubeLink = document.querySelector("#youtube-link");
youtubeLink.href = SITE.youtubeChannel;

// With a real video ID, play a muted looping preview in the page and open
// Alex's channel when the visitor selects “Click to view the movie.”
if (SITE.featuredVideoId) {
  const screen = document.querySelector("#film-screen");
  document.querySelector("#film-placeholder").remove();
  const videoId = encodeURIComponent(SITE.featuredVideoId);
  const frame = document.createElement("iframe");
  frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&playsinline=1&rel=0`;
  frame.title = "Featured short film preview by Alex Budnick";
  frame.allow = "autoplay; encrypted-media; picture-in-picture";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  screen.prepend(frame);
}
