import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            <span className="text-warning">◆</span> AMARA BAY
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#rooms">Rooms</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#facilities">Facilities</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#gallery">Gallery</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
            <a href="#book" className="btn btn-warning ms-lg-3">Book Now</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="vh-100 d-flex align-items-center text-white position-relative"
        style={{ marginTop: '-56px' }}
      >
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.5)',
            zIndex: -1,
          }}
        />
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <span className="badge bg-warning text-dark mb-3">
                ★★★★★ Luxury Beachfront Resort, Uluwatu, Bali
              </span>
              <h1 className="display-1 fw-bold mb-4">
                Escape to Paradise
                <br />
                <span className="text-warning">Amara Bay Hotel</span>
              </h1>
              <p className="lead mb-4">
                120 rooms and villas overlooking the Indian Ocean, rooftop infinity pool,
                and sunsets that arrive on time, every time.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <a href="#book" className="btn btn-warning btn-lg px-4">
                  Book Now
                </a>
                <a href="#rooms" className="btn btn-outline-light btn-lg px-4">
                  View Rooms
                </a>
              </div>
              <p className="small text-white-50 mt-4">
                Starting from IDR 1,850,000/night • Breakfast for 2 • 24/7 Reception
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="py-5 bg-light">
        <div className="container py-4">
          <div className="text-center mb-5">
            <p className="text-warning text-uppercase small fw-semibold">Our Rooms</p>
            <h2 className="display-5 fw-bold">Your Dream Stay</h2>
            <p className="text-muted">
              All rates include breakfast for 2 and full access to resort facilities
            </p>
          </div>
          <div className="row g-4">
            {[
              {
                name: 'Deluxe Room',
                size: '35 m²',
                price: 'IDR 1,850,000',
                desc: 'Garden-view room with king bed, balcony, and rain shower bathroom',
                img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
              },
              {
                name: 'Ocean View Suite',
                size: '55 m²',
                price: 'IDR 3,200,000',
                desc: 'Spacious suite with full ocean panorama, sitting area, and sunset-facing bathtub',
                img: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80',
              },
              {
                name: 'Family Suite',
                size: '70 m²',
                price: 'IDR 4,100,000',
                desc: 'Two connected bedrooms, perfect for families. Kids under 6 stay free',
                img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
              },
              {
                name: 'Private Pool Villa',
                size: '90 m²',
                price: 'IDR 5,500,000',
                desc: 'Private villa with plunge pool, garden, and 24-hour butler service',
                img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
              },
            ].map((room) => (
              <div key={room.name} className="col-md-6 col-lg-3">
                <div className="card h-100 shadow-sm border-0">
                  <div className="position-relative" style={{ height: '220px' }}>
                    <Image
                      src={room.img}
                      alt={room.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-fit-cover"
                    />
                    <span className="position-absolute top-0 end-0 m-3 badge bg-dark">
                      {room.size}
                    </span>
                  </div>
                  <div className="card-body">
                    <h5 className="card-title fw-bold">{room.name}</h5>
                    <p className="card-text small text-muted">{room.desc}</p>
                    <p className="h5 text-warning mb-0">
                      {room.price}
                      <span className="small text-muted fw-normal"> /night</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="py-5 bg-white">
        <div className="container py-4">
          <div className="text-center mb-5">
            <p className="text-info text-uppercase small fw-semibold">Facilities</p>
            <h2 className="display-5 fw-bold">Everything You Need</h2>
          </div>
          <div className="row g-4">
            {[
              {
                icon: '🏖️',
                title: 'Private Beach',
                desc: 'Direct access to pristine Uluwatu white sand',
              },
              {
                icon: '🌊',
                title: 'Infinity Pool',
                desc: '25-meter rooftop pool overlooking Indian Ocean',
              },
              {
                icon: '🍽️',
                title: 'Amara Restaurant',
                desc: 'Fresh seafood and local cuisine, 6am-11pm',
              },
              {
                icon: '💆',
                title: 'Oceanside Spa',
                desc: 'Traditional Balinese treatments, 9am-9pm',
              },
              {
                icon: '🧘',
                title: 'Yoga Deck',
                desc: 'Free sunrise yoga classes every morning',
              },
              {
                icon: '🚐',
                title: 'Shuttle Service',
                desc: 'Free shuttle to Uluwatu area and airport',
              },
            ].map((f) => (
              <div key={f.title} className="col-md-6 col-lg-4">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-body">
                    <div className="fs-1 mb-3">{f.icon}</div>
                    <h5 className="card-title fw-bold">{f.title}</h5>
                    <p className="card-text text-muted">{f.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-5 bg-light">
        <div className="container py-4">
          <div className="text-center mb-5">
            <p className="text-warning text-uppercase small fw-semibold">Gallery</p>
            <h2 className="display-5 fw-bold">A Day at Amara Bay</h2>
          </div>
          <div className="row g-3">
            <div className="col-md-6">
              <div className="position-relative" style={{ height: '400px' }}>
                <Image
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80"
                  alt="Beach sunset"
                  fill
                  sizes="50vw"
                  className="object-fit-cover rounded"
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="row g-3">
                {[
                  'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80',
                  'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80',
                  'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
                  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
                ].map((img, i) => (
                  <div key={i} className="col-6">
                    <div className="position-relative" style={{ height: '195px' }}>
                      <Image
                        src={img}
                        alt={`Gallery ${i + 1}`}
                        fill
                        sizes="25vw"
                        className="object-fit-cover rounded"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact/CTA Section */}
      <section id="contact" className="py-5 bg-warning bg-opacity-10">
        <div className="container py-4">
          <div className="text-center">
            <h2 className="display-5 fw-bold mb-4">Ready for Your Getaway?</h2>
            <p className="lead text-muted mb-4">
              Book directly and get our best rate guarantee.
              <br />
              Payment upon check-in.
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap mb-4">
              <a
                href="mailto:reservation@amarabay.id"
                className="btn btn-warning btn-lg px-4"
              >
                Book via Email
              </a>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success btn-lg px-4"
              >
                WhatsApp Us
              </a>
            </div>
            <div className="row text-muted small mt-5">
              <div className="col-md-4 mb-2">
                📍 Jl. Pantai Amara No. 8, Uluwatu, Bali
              </div>
              <div className="col-md-4 mb-2">
                🕐 Check-in 2pm • Check-out 12pm
              </div>
              <div className="col-md-4 mb-2">☎️ +62 812 3456 7890 (24/7)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white-50 py-4">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 small">
            <p className="mb-0">
              © {new Date().getFullYear()} Amara Bay Hotel. Uluwatu, Bali.
            </p>
            <div className="d-flex gap-4">
              <a href="#" className="text-white-50 text-decoration-none">
                Instagram
              </a>
              <a href="#" className="text-white-50 text-decoration-none">
                TikTok
              </a>
              <a
                href="mailto:hello@amarabay.id"
                className="text-white-50 text-decoration-none"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
