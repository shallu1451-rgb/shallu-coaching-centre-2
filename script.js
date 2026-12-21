/* ==========================================================
   Shallu Coaching Centre — Interactive Behaviors
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* --------------------------------------------------------
     1. Footer Year
     -------------------------------------------------------- */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* --------------------------------------------------------
     2. Sticky Header Shadow & Mobile Navigation
     -------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");

  const handleScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });

  const closeNav = () => {
    if (!primaryNav || !menuToggle) return;
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeNav();
        closeFab();
      }
    });
  }

  /* --------------------------------------------------------
     3. Program Filter Tabs & Quick Sidebar Jump
     -------------------------------------------------------- */
  const filterTabs = document.querySelectorAll(".filter-tab");
  const programCards = document.querySelectorAll(".program-card");

  const applyProgramFilter = (filterValue) => {
    filterTabs.forEach((tab) => {
      const active = tab.dataset.filter === filterValue;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    programCards.forEach((card) => {
      const show = filterValue === "all" || card.dataset.category === filterValue;
      card.hidden = !show;
    });
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => applyProgramFilter(tab.dataset.filter));
  });

  document.querySelectorAll("[data-jump-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      applyProgramFilter(link.dataset.jumpFilter);
    });
  });

  /* --------------------------------------------------------
     4. Curriculum Spotlight Switcher
     -------------------------------------------------------- */
  const spotlightData = {
    jee: {
      img: "assets/jee-lab.jpg",
      alt: "Students solving IIT-JEE physics and mathematics problems at Shallu Coaching Centre",
      badge: "Engineering Track",
      badgeClass: "badge badge--amber",
      title: "Analytical Depth for IIT-JEE Aspirants",
      desc: "Our JEE classrooms break intimidating multi-concept questions into clean logical steps. Students move smoothly from school-level fundamentals to timed JEE Main precision and multi-correct JEE Advanced reasoning.",
      points: [
        "Graded modules: Level 1 (NCERT & Boards), Level 2 (JEE Main), Level 3 (JEE Advanced)",
        "Dedicated doubt sessions after class so backlogs never pile up",
        "Full-syllabus computer-style mock tests with question-level time review",
        "Balanced pacing that supports Class 11 & 12 school exams alongside prep",
      ],
      course: "IIT-JEE (Main & Advanced)",
    },
    neet: {
      img: "assets/neet-biology.jpg",
      alt: "Medical stream students preparing for NEET UG with biology notebooks and microscope",
      badge: "Medical Track",
      badgeClass: "badge badge--amber",
      title: "High-Accuracy Prep for NEET (UG)",
      desc: "Scoring high in NEET requires crisp NCERT retention paired with calm Physics and Chemistry speed. Every lecture reinforces diagrams, high-yield exceptions, and negative-marking discipline.",
      points: [
        "Line-by-line NCERT Botany & Zoology mastery with assertion-reason drills",
        "Concept-simplified Physics numericals tailored for medical aspirants",
        "Weekly OMR timed testing to build stamina and accuracy",
        "Structured rapid-revision sheets before board & NEET examinations",
      ],
      course: "NEET (UG) Preparation",
    },
    foundation: {
      img: "assets/foundation-class10.jpg",
      alt: "Teacher mentoring a small group of Class 10 students in mathematics and science",
      badge: "Foundation & Boards",
      badgeClass: "badge badge--teal",
      title: "Confidence-Building Foundation for Class 10",
      desc: "Class 10 sets the tone for future science streams. We blend strong CBSE/ICSE board writing practice with intuitive problem solving so students enter Class 11 feeling prepared—not pressured.",
      points: [
        "Complete Mathematics, Science, English, and Social Studies support",
        "NCERT + Exemplar exercises plus board-pattern mock papers",
        "Individual notebook checks and gentle analytical reasoning warm-ups",
        "Small 20-student batches ensuring every student speaks up freely",
      ],
      course: "Class 10 Foundation & Boards",
    },
  };

  const spotlightTabs = document.querySelectorAll(".spotlight-tab");
  const spotlightImg = document.getElementById("spotlightImg");
  const spotlightBadge = document.getElementById("spotlightBadge");
  const spotlightTitle = document.getElementById("spotlightTitle");
  const spotlightDesc = document.getElementById("spotlightDesc");
  const spotlightPoints = document.getElementById("spotlightPoints");
  const spotlightCta = document.getElementById("spotlightCta");
  let activeSpotlightCourse = spotlightData.jee.course;

  spotlightTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.spotlight;
      const item = spotlightData[key];
      if (!item) return;

      spotlightTabs.forEach((t) => {
        const selected = t === tab;
        t.classList.toggle("is-active", selected);
        t.setAttribute("aria-selected", String(selected));
      });

      if (spotlightImg) {
        spotlightImg.style.opacity = "0.25";
        setTimeout(() => {
          spotlightImg.src = item.img;
          spotlightImg.alt = item.alt;
          spotlightImg.style.opacity = "1";
        }, 120);
      }
      if (spotlightBadge) {
        spotlightBadge.textContent = item.badge;
        spotlightBadge.className = item.badgeClass;
      }
      if (spotlightTitle) spotlightTitle.textContent = item.title;
      if (spotlightDesc) spotlightDesc.textContent = item.desc;
      if (spotlightPoints) {
        spotlightPoints.innerHTML = item.points.map((pt) => `<li>${pt}</li>`).join("");
      }
      activeSpotlightCourse = item.course;
    });
  });

  if (spotlightCta) {
    spotlightCta.addEventListener("click", () => prefillCourse(activeSpotlightCourse));
  }

  /* --------------------------------------------------------
     5. Pre-select Course & Smooth Scroll to Enquiry Form
     -------------------------------------------------------- */
  const courseSelect = document.getElementById("course");
  const nameInput = document.getElementById("studentName");
  const contactSection = document.getElementById("contact");

  const prefillCourse = (courseName) => {
    if (courseSelect && courseName) {
      courseSelect.value = courseName;
    }
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        if (nameInput && formSuccess && formSuccess.hidden) {
          nameInput.focus({ preventScroll: true });
        }
      }, 500);
    }
  };

  document.querySelectorAll(".enquire-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      prefillCourse(btn.dataset.course);
    });
  });

  /* --------------------------------------------------------
     6. Testimonials Highlight Carousel Controls
     -------------------------------------------------------- */
  const reviewCards = Array.from(document.querySelectorAll(".review-card"));
  const prevReviewBtn = document.getElementById("prevReview");
  const nextReviewBtn = document.getElementById("nextReview");
  let activeReview = 0;

  const setActiveReview = (index) => {
    if (!reviewCards.length) return;
    activeReview = (index + reviewCards.length) % reviewCards.length;
    reviewCards.forEach((card, i) => {
      card.classList.toggle("is-highlighted", i === activeReview);
    });
  };

  if (prevReviewBtn && nextReviewBtn && reviewCards.length) {
    prevReviewBtn.addEventListener("click", () => setActiveReview(activeReview - 1));
    nextReviewBtn.addEventListener("click", () => setActiveReview(activeReview + 1));
    setActiveReview(1);
  }

  /* --------------------------------------------------------
     7. Enquiry Form Validation & Confirmation
     -------------------------------------------------------- */
  const enquiryForm = document.getElementById("enquiryForm");
  const formSuccess = document.getElementById("formSuccess");
  const errName = document.getElementById("errName");
  const errPhone = document.getElementById("errPhone");
  const errCourse = document.getElementById("errCourse");
  const confirmName = document.getElementById("confirmName");
  const confirmCourse = document.getElementById("confirmCourse");
  const whatsappConfirmLink = document.getElementById("whatsappConfirmLink");
  const resetFormBtn = document.getElementById("resetFormBtn");

  if (enquiryForm && formSuccess) {
    enquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const studentName = document.getElementById("studentName").value.trim();
      const rawPhone = document.getElementById("phone").value.replace(/\D/g, "");
      const course = document.getElementById("course").value;
      const slot = document.getElementById("preferredSlot").value;
      const message = document.getElementById("message").value.trim();

      let valid = true;

      if (studentName.length < 2) {
        errName.textContent = "Please enter the student's name.";
        document.getElementById("studentName").classList.add("is-invalid");
        valid = false;
      } else {
        errName.textContent = "";
        document.getElementById("studentName").classList.remove("is-invalid");
      }

      if (rawPhone.length < 10) {
        errPhone.textContent = "Please enter a valid 10-digit mobile number.";
        document.getElementById("phone").classList.add("is-invalid");
        valid = false;
      } else {
        errPhone.textContent = "";
        document.getElementById("phone").classList.remove("is-invalid");
      }

      if (!course) {
        errCourse.textContent = "Please select a program.";
        document.getElementById("course").classList.add("is-invalid");
        valid = false;
      } else {
        errCourse.textContent = "";
        document.getElementById("course").classList.remove("is-invalid");
      }

      if (!valid) return;

      confirmName.textContent = studentName;
      confirmCourse.textContent = course;

      const waText = [
        `Hello Shallu Coaching Centre (SCO 12, Sector 34, Chandigarh),`,
        `I would like to book a free demo class.`,
        `Name: ${studentName}`,
        `Phone: ${rawPhone}`,
        `Program: ${course}`,
        `Preferred Slot: ${slot}`,
        message ? `Note: ${message}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      if (whatsappConfirmLink) {
        whatsappConfirmLink.href = `https://wa.me/919876543210?text=${encodeURIComponent(waText)}`;
      }

      enquiryForm.hidden = true;
      formSuccess.hidden = false;
      formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener("click", () => {
        enquiryForm.reset();
        enquiryForm.hidden = false;
        formSuccess.hidden = true;
      });
    }
  }

  /* --------------------------------------------------------
     8. Copy Address Helper
     -------------------------------------------------------- */
  const copyAddressBtn = document.getElementById("copyAddressBtn");
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener("click", async () => {
      const address = "Shallu Coaching Centre, SCO 12, Sector 34, Chandigarh";
      const originalLabel = copyAddressBtn.textContent;
      try {
        await navigator.clipboard.writeText(address);
        copyAddressBtn.textContent = "Address Copied!";
      } catch {
        copyAddressBtn.textContent = "SCO 12, Sec 34";
      }
      setTimeout(() => {
        copyAddressBtn.textContent = originalLabel;
      }, 2200);
    });
  }

  /* --------------------------------------------------------
     9. Expandable Floating Contact Widget
     -------------------------------------------------------- */
  const contactFab = document.getElementById("contactFab");
  const fabToggle = document.getElementById("fabToggle");
  const fabMenu = document.getElementById("fabMenu");
  const fabDemoLink = document.getElementById("fabDemoLink");

  const closeFab = () => {
    if (!contactFab || !fabToggle || !fabMenu) return;
    contactFab.classList.remove("is-open");
    fabToggle.setAttribute("aria-expanded", "false");
    fabMenu.setAttribute("aria-hidden", "true");
  };

  if (contactFab && fabToggle && fabMenu) {
    fabToggle.addEventListener("click", () => {
      const open = contactFab.classList.toggle("is-open");
      fabToggle.setAttribute("aria-expanded", String(open));
      fabMenu.setAttribute("aria-hidden", String(!open));
    });

    if (fabDemoLink) {
      fabDemoLink.addEventListener("click", closeFab);
    }

    document.addEventListener("click", (event) => {
      if (!contactFab.contains(event.target)) {
        closeFab();
      }
    });
  }
});
