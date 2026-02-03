// Initialize Particles.js
document.addEventListener("DOMContentLoaded", function () {
  // Particles.js configuration
  particlesJS("particles-js", {
    particles: {
      number: {
        value: 80,
        density: {
          enable: true,
          value_area: 800,
        },
      },
      color: {
        value: ["#00d9ff", "#6c63ff", "#00ff9d"],
      },
      shape: {
        type: "circle",
        stroke: {
          width: 0,
          color: "#000000",
        },
        polygon: {
          nb_sides: 5,
        },
      },
      opacity: {
        value: 0.5,
        random: true,
        anim: {
          enable: true,
          speed: 1,
          opacity_min: 0.1,
          sync: false,
        },
      },
      size: {
        value: 3,
        random: true,
        anim: {
          enable: true,
          speed: 2,
          size_min: 0.1,
          sync: false,
        },
      },
      line_linked: {
        enable: true,
        distance: 150,
        color: "#00d9ff",
        opacity: 0.2,
        width: 1,
      },
      move: {
        enable: true,
        speed: 1,
        direction: "none",
        random: false,
        straight: false,
        out_mode: "out",
        bounce: false,
        attract: {
          enable: false,
          rotateX: 600,
          rotateY: 1200,
        },
      },
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: {
          enable: true,
          mode: "grab",
        },
        onclick: {
          enable: true,
          mode: "push",
        },
        resize: true,
      },
      modes: {
        grab: {
          distance: 140,
          line_linked: {
            opacity: 0.5,
          },
        },
        bubble: {
          distance: 400,
          size: 40,
          duration: 2,
          opacity: 8,
          speed: 3,
        },
        repulse: {
          distance: 200,
          duration: 0.4,
        },
        push: {
          particles_nb: 4,
        },
        remove: {
          particles_nb: 2,
        },
      },
    },
    retina_detect: true,
  });

  // Header scroll effect
  const header = document.querySelector("header");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });

  // Animate statistics counters
  function animateCounters() {
    const counters = document.querySelectorAll(".counter");
    const speed = 50; // Make animation faster

    counters.forEach((counter) => {
      const target = +counter.getAttribute("data-target");
      let count = 0;

      // Force immediate start of counter animation
      const updateCount = () => {
        const increment = target / speed;

        if (count < target) {
          count += increment;
          counter.innerText = Math.ceil(count);
          requestAnimationFrame(updateCount); // Use requestAnimationFrame for smoother animation
        } else {
          counter.innerText = target;
        }
      };

      // Start immediately
      updateCount();
    });
  }

  // Trigger counter animations immediately when About section is visible
  if (document.getElementById("about")) {
    const statCounters = document.querySelectorAll(".stat-number");

    // Set initial display of counters to "95", "40", "85" instead of "0"
    statCounters.forEach((counter) => {
      counter.textContent = counter.getAttribute("data-target");
    });

    // Then trigger the animation when in view
    const aboutObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateCounters();
          aboutObserver.unobserve(entries[0].target);
        }
      },
      { threshold: 0.3 }
    );

    aboutObserver.observe(document.getElementById("about"));
  }

  // Progress bar animation
  function animateProgressBars() {
    const progressBars = document.querySelectorAll(".progress-bar");

    progressBars.forEach((bar) => {
      const width = bar.getAttribute("data-width");
      bar.style.width = width + "%";
    });
  }

  // Reveal animations on scroll
  const revealImage = document.querySelector(".reveal-image");
  const svgFallbacks = document.querySelectorAll(".svg-fallback");
  const techCards = document.querySelectorAll(".tech-card");

  // Intersection Observer for animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (
            entry.target.classList.contains("reveal-image") ||
            entry.target.classList.contains("svg-fallback")
          ) {
            entry.target.classList.add("reveal");
          } else if (entry.target.classList.contains("tech-card")) {
            entry.target.classList.add("reveal");
          }

          // Trigger counter animations when About section is visible
          if (entry.target.id === "about") {
            animateCounters();
          }

          // Trigger progress bar animations when Technology section is visible
          if (entry.target.id === "technology") {
            setTimeout(animateProgressBars, 500);
          }

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  // Observe elements for animations
  if (revealImage) observer.observe(revealImage);
  svgFallbacks.forEach((svgFallback) => observer.observe(svgFallback));
  techCards.forEach((card) => observer.observe(card));

  // Observe sections for specific animations
  const aboutSection = document.getElementById("about");
  const technologySection = document.getElementById("technology");
  if (aboutSection) observer.observe(aboutSection);
  if (technologySection) observer.observe(technologySection);

  // Neural network animation
  function animateNeuralNetwork() {
    const neurons = document.querySelectorAll(".neural-network .neuron");

    // Create glowing connections between neurons
    neurons.forEach((neuron, index) => {
      setTimeout(() => {
        neuron.classList.add("active");

        // Pulsate neurons in a wave pattern
        const pulseDuration = 1000 + Math.random() * 1000;
        setInterval(() => {
          neuron.style.boxShadow =
            "0 0 20px rgba(0, 217, 255, 0.9), 0 0 40px rgba(0, 217, 255, 0.6)";
          setTimeout(() => {
            neuron.style.boxShadow =
              "0 0 10px rgba(0, 217, 255, 0.7), 0 0 20px rgba(0, 217, 255, 0.5), 0 0 30px rgba(0, 217, 255, 0.3)";
          }, pulseDuration / 2);
        }, pulseDuration);

        // Add hover effect for neurons
        neuron.addEventListener("mouseover", () => {
          neuron.style.backgroundColor = "#00ff9d";
          neuron.style.boxShadow =
            "0 0 30px rgba(0, 255, 157, 0.9), 0 0 50px rgba(0, 255, 157, 0.6)";
        });

        neuron.addEventListener("mouseout", () => {
          neuron.style.backgroundColor = "";
          neuron.style.boxShadow = "";
        });
      }, index * 150);
    });
  }

  // Start neural network animation when tech visualization is in view
  const techVisualization = document.querySelector(".tech-visualization");
  if (techVisualization) {
    const visualizationObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateNeuralNetwork();
          visualizationObserver.unobserve(techVisualization);

          // Add title for the neural network visualization
          const visualizationTitle = document.createElement("div");
          visualizationTitle.classList.add("visualization-title");
          visualizationTitle.innerHTML = "Interactive Neural Network Model";
          visualizationTitle.style.position = "absolute";
          visualizationTitle.style.top = "10px";
          visualizationTitle.style.left = "0";
          visualizationTitle.style.width = "100%";
          visualizationTitle.style.textAlign = "center";
          visualizationTitle.style.color = "var(--primary-color)";
          visualizationTitle.style.fontSize = "1.2rem";
          visualizationTitle.style.fontWeight = "bold";
          techVisualization.appendChild(visualizationTitle);
        }
      },
      { threshold: 0.5 }
    );

    visualizationObserver.observe(techVisualization);
  }

  // Create dynamic neural network connections
  function createNeuralConnections() {
    const neuralNetwork = document.querySelector(".neural-network");

    if (!neuralNetwork) return;

    const layers = neuralNetwork.querySelectorAll(".layer");

    // Add data transmission animation
    const addDataParticle = (startX, startY, endX, endY, parentElement) => {
      const particle = document.createElement("div");
      particle.classList.add("data-particle");
      particle.style.width = "6px";
      particle.style.height = "6px";
      particle.style.backgroundColor = "var(--accent-color)";
      particle.style.borderRadius = "50%";
      particle.style.position = "absolute";
      particle.style.left = `${startX}px`;
      particle.style.top = `${startY}px`;
      particle.style.boxShadow = "0 0 10px var(--accent-color)";
      particle.style.zIndex = "10";

      parentElement.appendChild(particle);

      // Animate particle
      const duration = 600 + Math.random() * 400;

      // Use Web Animation API for smoother animation
      particle.animate(
        [
          { left: `${startX}px`, top: `${startY}px`, opacity: 0.8 },
          { left: `${endX}px`, top: `${endY}px`, opacity: 0 },
        ],
        {
          duration: duration,
          easing: "cubic-bezier(0.42, 0, 0.58, 1)",
        }
      ).onfinish = () => {
        particle.remove();
      };
    };

    // Create connections between layers
    for (let i = 0; i < layers.length - 1; i++) {
      const currentLayer = layers[i];
      const nextLayer = layers[i + 1];

      const currentNeurons = currentLayer.querySelectorAll(".neuron");
      const nextNeurons = nextLayer.querySelectorAll(".neuron");

      for (let j = 0; j < currentNeurons.length; j++) {
        for (let k = 0; k < nextNeurons.length; k++) {
          const connection = document.createElement("div");
          connection.classList.add("connection");

          // Set connection position and style
          const currentRect = currentNeurons[j].getBoundingClientRect();
          const nextRect = nextNeurons[k].getBoundingClientRect();

          const networkRect = neuralNetwork.getBoundingClientRect();

          const startX =
            currentRect.left + currentRect.width / 2 - networkRect.left;
          const startY =
            currentRect.top + currentRect.height / 2 - networkRect.top;
          const endX = nextRect.left + nextRect.width / 2 - networkRect.left;
          const endY = nextRect.top + nextRect.height / 2 - networkRect.top;

          const length = Math.sqrt(
            Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2)
          );
          const angle =
            (Math.atan2(endY - startY, endX - startX) * 180) / Math.PI;

          connection.style.width = `${length}px`;
          connection.style.left = `${startX}px`;
          connection.style.top = `${startY}px`;
          connection.style.transform = `rotate(${angle}deg)`;

          // Add animation delay
          connection.style.animationDelay = `${(j + k) * 0.1}s`;
          connection.dataset.startX = startX;
          connection.dataset.startY = startY;
          connection.dataset.endX = endX;
          connection.dataset.endY = endY;

          neuralNetwork.appendChild(connection);

          // Periodically send data particles through the connections
          setInterval(() => {
            if (Math.random() > 0.7) {
              // Only send data through some connections occasionally
              addDataParticle(startX, startY, endX, endY, neuralNetwork);
            }
          }, 2000 + Math.random() * 4000); // Random interval between 2-6 seconds
        }
      }
    }

    // Add explanation note
    const explanationNote = document.createElement("div");
    explanationNote.classList.add("explanation-note");
    explanationNote.textContent = "Hover over neurons to interact";
    explanationNote.style.position = "absolute";
    explanationNote.style.bottom = "10px";
    explanationNote.style.left = "0";
    explanationNote.style.width = "100%";
    explanationNote.style.textAlign = "center";
    explanationNote.style.color = "rgba(244, 244, 248, 0.6)";
    explanationNote.style.fontSize = "0.8rem";

    techVisualization.appendChild(explanationNote);
  }

  // Add form animations and validation
  const formGroups = document.querySelectorAll(".form-group");
  formGroups.forEach((group) => {
    const input = group.querySelector("input, textarea");
    const label = group.querySelector("label");

    if (input && label) {
      // Initial check for pre-filled inputs
      if (input.value !== "") {
        label.classList.add("active");
      }

      // Focus and blur events
      input.addEventListener("focus", () => {
        label.classList.add("active");
      });

      input.addEventListener("blur", () => {
        if (input.value === "") {
          label.classList.remove("active");
        }
      });
    }
  });

  // Form submission
  const contactForm = document.querySelector(".contact-form form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form values
      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const subjectSelect = document.getElementById("subject");
      const messageTextarea = document.getElementById("message");

      // Simple validation
      let isValid = true;

      if (!nameInput.value.trim()) {
        highlightError(nameInput);
        isValid = false;
      }

      if (!emailInput.value.trim() || !isValidEmail(emailInput.value)) {
        highlightError(emailInput);
        isValid = false;
      }

      if (!messageTextarea.value.trim()) {
        highlightError(messageTextarea);
        isValid = false;
      }

      if (isValid) {
        // Here you would normally send the form data to a server
        // For demo purposes, we'll just clear the form and show a success message
        const formButton = contactForm.querySelector('button[type="submit"]');
        const originalText = formButton.innerText;

        formButton.innerText = "Sending...";
        formButton.disabled = true;

        setTimeout(() => {
          contactForm.reset();
          formButton.innerText = "Message Sent!";

          setTimeout(() => {
            formButton.innerText = originalText;
            formButton.disabled = false;
          }, 2000);
        }, 1500);
      }
    });
  }

  // Email validation helper
  function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  // Error highlighting helper
  function highlightError(input) {
    input.style.borderColor = "#ff3860";
    input.style.boxShadow = "0 0 10px rgba(255, 56, 96, 0.3)";

    input.addEventListener("focus", function onFocus() {
      input.style.borderColor = "";
      input.style.boxShadow = "";
      input.removeEventListener("focus", onFocus);
    });
  }

  // Add a typing effect to the main title
  function typeWriterEffect() {
    const mainTitle = document.querySelector(".hero-content h1");
    if (!mainTitle) return;

    const text = mainTitle.getAttribute("data-text");
    const glitchText = mainTitle.textContent;

    // Create a span for typing effect
    const typingSpan = document.createElement("span");
    typingSpan.classList.add("typing-text");
    mainTitle.appendChild(typingSpan);

    let i = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentText = text.substring(0, i);
      typingSpan.textContent = currentText;

      if (!isDeleting && i < text.length) {
        // Typing
        i++;
        typingSpeed = 100 - Math.random() * 50;
      } else if (isDeleting && i > 0) {
        // Deleting
        i--;
        typingSpeed = 50 - Math.random() * 25;
      } else {
        // Change direction
        isDeleting = !isDeleting;
        typingSpeed = isDeleting ? 1000 : 500;
      }

      setTimeout(type, typingSpeed);
    }

    // Start typing effect with a delay
    setTimeout(type, 1500);
  }

  // Mobile menu toggle
  const mobileToggle = document.createElement("div");
  mobileToggle.classList.add("mobile-toggle");
  mobileToggle.innerHTML = "<span></span><span></span><span></span>";

  const nav = document.querySelector("nav");
  const header = document.querySelector("header");

  if (nav && header) {
    header.appendChild(mobileToggle);

    mobileToggle.addEventListener("click", () => {
      mobileToggle.classList.toggle("active");
      nav.classList.toggle("active");
    });
  }

  // Add CSS for mobile toggle
  const style = document.createElement("style");
  style.textContent = `
        @media screen and (max-width: 768px) {
            nav {
                position: fixed;
                top: 0;
                right: -100%;
                width: 70%;
                height: 100vh;
                background: rgba(18, 18, 18, 0.95);
                backdrop-filter: blur(10px);
                display: flex;
                flex-direction: column;
                justify-content: center;
                transition: right 0.3s ease;
                z-index: 999;
            }
            
            nav.active {
                right: 0;
            }
            
            nav ul {
                flex-direction: column;
                align-items: center;
            }
            
            nav ul li {
                margin: 1.5rem 0;
            }
            
            .mobile-toggle {
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                width: 30px;
                height: 21px;
                cursor: pointer;
                z-index: 1000;
                position: relative;
            }
            
            .mobile-toggle span {
                display: block;
                width: 100%;
                height: 3px;
                background: var(--light-color);
                border-radius: 3px;
                transition: all 0.3s ease;
            }
            
            .mobile-toggle.active span:nth-child(1) {
                transform: translateY(9px) rotate(45deg);
            }
            
            .mobile-toggle.active span:nth-child(2) {
                opacity: 0;
            }
            
            .mobile-toggle.active span:nth-child(3) {
                transform: translateY(-9px) rotate(-45deg);
            }
            
            .connection {
                display: none;
            }
        }
        
        @media screen and (min-width: 769px) {
            .mobile-toggle {
                display: none;
            }
        }
    `;

  document.head.appendChild(style);

  // Create placeholder images if user doesn't have actual images
  function createPlaceholderImages() {
    // Use SVG fallbacks when images fail to load
    const heroImg = document.querySelector(".hero-image img");
    const heroSvgFallback = document.querySelector(".hero-image .svg-fallback");

    if (heroImg) {
      if (heroSvgFallback) {
        heroImg.style.display = "none";
        heroSvgFallback.style.display = "block";
      }

      heroImg.onerror = function () {
        if (heroSvgFallback) {
          heroImg.style.display = "none";
          heroSvgFallback.style.display = "block";
        }
      };
    }

    const aboutImg = document.querySelector(".about-image img");
    const aboutSvgFallback = document.querySelector(
      ".about-image .svg-fallback"
    );

    if (aboutImg) {
      if (aboutSvgFallback) {
        aboutImg.style.display = "none";
        aboutSvgFallback.style.display = "block";
      }

      aboutImg.onerror = function () {
        if (aboutSvgFallback) {
          aboutImg.style.display = "none";
          aboutSvgFallback.style.display = "block";
        }
      };
    }
  }

  createPlaceholderImages();

  // Initialize neural network after a delay to ensure DOM is fully rendered
  setTimeout(() => {
    // Force layout recalculation before creating neural connections
    document.querySelector(".tech-visualization").style.display = "flex";
    document.querySelector(".neural-network").style.display = "flex";

    createNeuralConnections();

    // Make neurons and connections visible
    document.querySelectorAll(".neuron").forEach((neuron) => {
      neuron.style.opacity = "1";
    });

    document.querySelectorAll(".connection").forEach((conn) => {
      conn.style.opacity = "0.4";
    });
  }, 1500);

  // Initialize Agriculture Data Visualization
  function initAgricultureDataVisualization() {
    const dataPanels = document.querySelectorAll(".data-panel");
    const dataCenter = document.querySelector(".data-center");

    // Make panels visible with animation delay
    dataPanels.forEach((panel, index) => {
      setTimeout(() => {
        panel.style.opacity = "1";
        panel.style.transform = "scale(1)";
      }, 200 * index);

      // Add connection lines to the center
      const connection = document.createElement("div");
      connection.classList.add("data-connection");
      connection.style.position = "absolute";
      connection.style.zIndex = "-1";
      connection.style.background = `linear-gradient(to center, var(--primary-color), transparent)`;
      connection.style.opacity = "0.3";

      // Add pulsing data points
      const dataPoints = Math.floor(Math.random() * 3) + 2; // 2-4 data points per panel
      for (let i = 0; i < dataPoints; i++) {
        const dataPoint = document.createElement("div");
        dataPoint.classList.add("data-point");
        dataPoint.style.position = "absolute";
        dataPoint.style.width = "8px";
        dataPoint.style.height = "8px";
        dataPoint.style.borderRadius = "50%";
        dataPoint.style.background = "var(--accent-color)";
        dataPoint.style.boxShadow = "0 0 10px var(--accent-color)";

        // Random position along connection line
        const angle = Math.random() * Math.PI * 2;
        const distance = 50 + Math.random() * 100;
        dataPoint.style.left = `calc(50% + ${Math.cos(angle) * distance}px)`;
        dataPoint.style.top = `calc(50% + ${Math.sin(angle) * distance}px)`;

        // Animation
        dataPoint.style.animation = `pulse ${
          1 + Math.random()
        }s infinite alternate`;

        document
          .querySelector(".agriculture-data-visualization")
          .appendChild(dataPoint);
      }
    });

    // Make data-connections visible
    const dataConnections = document.querySelectorAll(".data-connection");
    dataConnections.forEach((connection, index) => {
      setTimeout(() => {
        connection.style.opacity = "0.3";
      }, 1000 + 200 * index);
    });

    // Add interactive hover effects
    dataPanels.forEach((panel) => {
      panel.addEventListener("mouseenter", () => {
        panel.style.backgroundColor = "rgba(25, 25, 35, 0.9)";
        panel.style.borderColor = "var(--accent-color)";

        const icon = panel.querySelector(".panel-icon i");
        icon.style.color = "var(--accent-color)";
        icon.style.transform = "scale(1.2)";

        dataCenter.style.borderColor = "var(--accent-color)";
        dataCenter.style.boxShadow = "0 0 20px var(--accent-color)";
      });

      panel.addEventListener("mouseleave", () => {
        panel.style.backgroundColor = "rgba(18, 18, 18, 0.8)";
        panel.style.borderColor = "var(--primary-color)";

        const icon = panel.querySelector(".panel-icon i");
        icon.style.color = "var(--primary-color)";
        icon.style.transform = "scale(1)";

        dataCenter.style.borderColor = "var(--primary-color)";
        dataCenter.style.boxShadow = "none";
      });
    });
  }

  // Observe the about section for animations
  if (aboutSection) {
    const aboutObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          initAgricultureDataVisualization();
          animateCounters();
          aboutObserver.unobserve(aboutSection);
        }
      },
      { threshold: 0.3 }
    );

    aboutObserver.observe(aboutSection);
  }
});
