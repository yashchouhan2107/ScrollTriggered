// Setup GSAP
gsap.registerPlugin(ScrollTrigger);

// 1. Custom Text Splitter (Simple version to wrap words in spans for highlighting)
function splitTextWords(element) {
    const text = element.innerText;
    const words = text.split(" ");
    element.innerHTML = "";
    words.forEach((word) => {
        const span = document.createElement("span");
        span.innerText = word + " ";
        element.appendChild(span);
    });
    return element.querySelectorAll("span");
}

document.addEventListener("DOMContentLoaded", () => {
    
    // 2. Hero Animation
    const heroLines = document.querySelectorAll(".hero-text");
    gsap.to(heroLines, {
        y: "0%",
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        delay: 0.2
    });

    // 3. Text Highlight on Scroll
    const highlightParagraph = document.getElementById("split-text");
    const words = splitTextWords(highlightParagraph);
    
    gsap.to(words, {
        color: "#ffffff",
        stagger: 0.1,
        scrollTrigger: {
            trigger: ".text-highlight",
            start: "top 60%",
            end: "bottom 60%",
            scrub: true,
            // markers: true // for debugging
        }
    });

    // 4. Horizontal Scroll Section
    const horizontalContainer = document.querySelector(".horizontal-container");
    const horizontalPanels = gsap.utils.toArray(".horizontal-panel");
    
    let scrollTween = gsap.to(horizontalPanels, {
        xPercent: -100 * (horizontalPanels.length - 1),
        ease: "none",
        scrollTrigger: {
            trigger: "#horizontal",
            pin: true,
            scrub: 1, // smooth scrubbing
            end: () => "+=" + horizontalContainer.offsetWidth,
        }
    });

    // Parallax effect on horizontal panels images
    horizontalPanels.forEach((panel) => {
        const img = panel.querySelector("img");
        gsap.fromTo(img, 
            { x: "-20vw" }, 
            { x: "20vw", ease: "none",
            scrollTrigger: {
                trigger: panel,
                containerAnimation: scrollTween,
                start: "left right",
                end: "right left",
                scrub: true
            }
        });
    });

    // 5. Parallax Image section (Unmasking the future)
    const parallaxWrapper = document.querySelector(".parallax-image-wrapper");
    const parallaxImage = document.querySelector(".parallax-image");
    const parallaxText = document.querySelector(".parallax-text");

    const tlParallax = gsap.timeline({
        scrollTrigger: {
            trigger: ".parallax-section",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
        }
    });

    // Animate the clip-path to open up
    tlParallax.to(parallaxWrapper, {
        clipPath: "inset(0% 0% 0% 0%)",
        borderRadius: "0px",
        ease: "power2.inOut"
    }, 0);

    // Scale the image down a bit
    tlParallax.to(parallaxImage, {
        scale: 1,
        ease: "power2.inOut"
    }, 0);

    // Move the text up for a parallax effect
    tlParallax.fromTo(parallaxText, {
        y: 100
    }, {
        y: -100,
        ease: "none"
    }, 0);

});
