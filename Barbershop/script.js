document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // 2. Services Category Filter
  const serviceFilterBtns = document.querySelectorAll("#serviceFilters .filter-btn");
  const serviceItems = document.querySelectorAll(".service-item");
  serviceFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      serviceFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;

      serviceItems.forEach((item) => {
        const categories = item.dataset.category.split(" ");
        if (filter === "all" || categories.includes(filter)) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  // 3. Gallery Category Filter & Lightbox Modal
  const galleryFilterBtns = document.querySelectorAll("#galleryFilters .filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      galleryFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;

      galleryItems.forEach((item) => {
        if (filter === "all" || item.dataset.category === filter) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeLightbox = document.getElementById("closeLightbox");

  if (lightbox) {
    galleryItems.forEach((item) => {
      item.addEventListener("click", () => {
        const img = item.querySelector("img");
        lightboxImg.src = img.src;
        lightboxCaption.textContent = item.dataset.title || img.alt;
        lightbox.classList.add("open");
      });
    });

    closeLightbox.addEventListener("click", () => lightbox.classList.remove("open"));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.classList.remove("open");
    });
  }

  // 4. Pre-fill Service or Barber from URL Query Parameters
  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get("service");
  const barberParam = params.get("barber");
  const serviceSelect = document.getElementById("serviceSelect");
  const barberSelect = document.getElementById("barberSelect");

  if (serviceParam && serviceSelect) serviceSelect.value = serviceParam;
  if (barberParam && barberSelect) barberSelect.value = barberParam;

  // 5. Booking Form Submission & LocalStorage Persistence
  const bookingForm = document.getElementById("bookingForm");
  const savedBookingsList = document.getElementById("savedBookingsList");

  function renderBookings() {
    if (!savedBookingsList) return;
    const bookings = JSON.parse(localStorage.getItem("noirBookings") || "[]");
    if (bookings.length === 0) {
      savedBookingsList.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem;">No appointments booked yet.</p>`;
      return;
    }
    savedBookingsList.innerHTML = bookings
      .map(
        (b) => `
        <div class="saved-booking">
          <strong>${b.service}</strong><br>
          <span style="color: var(--text-secondary);">With ${b.barber} • ${b.date} at ${b.time}</span><br>
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--accent-silver);">Client: ${b.name}</span>
        </div>`
      )
      .join("");
  }

  renderBookings();

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const newBooking = {
        name: document.getElementById("clientName").value,
        phone: document.getElementById("clientPhone").value,
        service: serviceSelect.value,
        barber: barberSelect.value,
        date: document.getElementById("bookingDate").value,
        time: document.getElementById("bookingTime").value,
      };

      const existing = JSON.parse(localStorage.getItem("noirBookings") || "[]");
      existing.unshift(newBooking);
      localStorage.setItem("noirBookings", JSON.stringify(existing));
      renderBookings();
      bookingForm.reset();
    });
  }
});