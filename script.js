document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for navigation links
  document.querySelectorAll(".nav-links a").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        window.scrollTo({
          top:
            targetElement.offsetTop -
            document.querySelector(".navbar").offsetHeight,
          behavior: "smooth",
        });
      }
      // Close mobile menu after clicking a link
      if (document.querySelector(".nav-links").classList.contains("active")) {
        document.querySelector(".nav-links").classList.remove("active");
      }
    });
  });

  // Sticky Navbar on scroll
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Mobile Hamburger Menu Toggle
  const hamburgerMenu = document.querySelector(".hamburger-menu");
  const navLinks = document.querySelector(".nav-links");

  hamburgerMenu.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Back to Top Button
  const backToTopButton = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  });

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // Scroll Reveal Animations
  const revealElements = document.querySelectorAll(".reveal");

  const scrollReveal = () => {
    revealElements.forEach((el) => {
      const elementTop = el.getBoundingClientRect().top;
      const viewportHeight = window.innerHeight - 100; // Adjust offset as needed

      if (elementTop < viewportHeight) {
        el.classList.add("active");
      } else {
        el.classList.remove("active");
      }
    });
  };

  window.addEventListener("scroll", scrollReveal);
  scrollReveal(); // Initial check on page load

  // Testimonial Slider
  const testimonialSlider = document.querySelector(".testimonial-slider");
  if (testimonialSlider) {
    let isDown = false;
    let startX;
    let scrollLeft;

    testimonialSlider.addEventListener("mousedown", (e) => {
      isDown = true;
      testimonialSlider.classList.add("active");
      startX = e.pageX - testimonialSlider.offsetLeft;
      scrollLeft = testimonialSlider.scrollLeft;
    });

    testimonialSlider.addEventListener("mouseleave", () => {
      isDown = false;
      testimonialSlider.classList.remove("active");
    });

    testimonialSlider.addEventListener("mouseup", () => {
      isDown = false;
      testimonialSlider.classList.remove("active");
    });

    testimonialSlider.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - testimonialSlider.offsetLeft;
      const walk = (x - startX) * 2; //scroll-fast
      testimonialSlider.scrollLeft = scrollLeft - walk;
    });
  }
});
