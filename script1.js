gsap.registerPlugin(ScrollTrigger);

// Headline animation
gsap.from(".headline span", {
  y: 80,
  opacity: 0,
  stagger: 0.06,
  duration: 1.2,
  ease: "power4.out"
});

// Stats animation
gsap.from(".stat", {
  y: 40,
  opacity: 0,
  stagger: 0.25,
  delay: 0.8,
  duration: 1,
  ease: "power3.out"
});

// Premium scroll timeline
let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "+=150%",
    scrub: 2,
    pin: true
  }
});

tl.to(".car", {
  y: -250,
  scale: 1.2,
  ease: "none"
}, 0)

.to(".headline", {
  scale: 1.3,
  opacity: 0.3,
  ease: "none"
}, 0);