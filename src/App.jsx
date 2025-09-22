import React, { useEffect } from 'react';

function App() {
  useEffect(() => {
    const cartButtons = document.querySelectorAll('.cart-button');
    cartButtons.forEach(button => {
      button.addEventListener('click', function () {
        const isActive = this.getAttribute('data-active') === 'true';
        this.classList.toggle('active', !isActive);
        this.setAttribute('data-active', !isActive);
      });
    });

    const saveButtons = document.querySelectorAll('.save-button');
    saveButtons.forEach(button => {
      button.addEventListener('click', function () {
        const isActive = this.getAttribute('data-active') === 'true';
        this.classList.toggle('active', !isActive);
        this.setAttribute('data-active', !isActive);
      });
    });

    return () => {
      cartButtons.forEach(button => {
        button.replaceWith(button.cloneNode(true));
      });
      saveButtons.forEach(button => {
        button.replaceWith(button.cloneNode(true));
      });
    };
  }, []);

  return (
    <>
      <header>
        <div className="header1">
          <a href="#">CHAT</a>
          <a href="#">EMAIL</a>
          <a href="#">08103964305</a>
          <a href="#" className="right">REGISTER</a>
          <a href="#">LOGIN</a>
          <a href="#">
            SAVED <img src="https://cdn-icons-png.flaticon.com/512/1077/1077035.png" alt="saved icon" />
          </a>
          <a href="#">
            CART <img src="https://cdn-icons-png.flaticon.com/512/107/107831.png" alt="cart icon" />
          </a>
        </div>

        <div className="header2">
          <div className="company-name">PAUL AJAYI</div>
          <nav className="list">
            <ul>
              <li>STYLES</li>
              <li>SIZES</li>
              <li>FAVORITES</li>
              <li>BUILDER</li>
              <li>REGION</li>
              <li>REVIEW</li>
              <li>PROJECT IDEA</li>
              <li>BLOG</li>
            </ul>
          </nav>
          <div className="search">
            <input type="text" placeholder="Search plan #, name or style" />
          </div>
        </div>
      </header>

      {/* BANNER */}
      <section className="banner">
        <div className="transparent-input">
          <h3 className="main-filter-heading">Find Your Perfect House Plan</h3>

          {/* FILTERS */}
          <div className="filter-grid">
            {[
              { icon: 'fa-bed', label: 'BEDROOM', options: ['1', '2', '3', '4', '5', '6+'] },
              { icon: 'fa-bath', label: 'BATHROOM', options: ['1', '1.5', '2', '2.5', '3', '3.5', '4+'] },
              { icon: 'fa-stairs', label: 'FLOOR', options: ['1', '2', '3', '4+'] },
              { icon: 'fa-warehouse', label: 'GARAGE', options: ['1', '2', '3', '4+'] }
            ].map((filter, i) => (
              <div className="filter-section" key={i}>
                <div className="filter-label">
                  <i className={`fa-solid ${filter.icon}`}></i>
                  <p>{filter.label}</p>
                </div>
                <div className="filter-options">
                  {filter.options.map((opt, j) => (
                    <button className={`filter-button ${j === 0 ? 'active' : ''}`} key={j}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Square Footage */}
            <div className="filter-section square-footage-section">
              <div className="filter-label">
                <i className="fa-solid fa-ruler-combined"></i>
                <p className="square-footage-label">SQUARE FOOTAGE</p>
              </div>
              <div className="square-footage-inputs">
                <input type="number" className="square-footage-input" defaultValue="0" min="0" max="20000" />
                <input type="range" className="square-footage-slider" min="0" max="20000" defaultValue="0" />
                <input type="number" className="square-footage-input" defaultValue="20000" min="0" max="20000" />
                <span className="custom-sq-ft-text">CUSTOM SQ FT</span>
              </div>
            </div>
            <button className="search-button">SEARCH</button>
          </div>

          <div className="what-we-offer-container">
            <h4 className="section-heading">WHAT WE OFFER</h4>
            <p className="content-paragraph">
              Lorem ipsum dolor sit amet consectetur. Ex dignissimi nihil sed euismod ipsum integer suspendisse.
              Cursus vel neque purus nulla nisl velit. Vestibulum mollis led volutpat elementum facilisis viverra
              scelerisque velit. Mattis adipiscing suscipit nullam in. Mattis facilisi elit dui consectetur passare id penatibus.
              Arno matea massa eget facilisis donec integer at proin morbi.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED HOUSES */}
      <section>
        <h3 className="section-heading" style={{ color: 'black', fontSize: 'large' }}>FEATURED HOUSES</h3>
        <div className="featured-houses">
          {[
            { img: 'https://i.pinimg.com/1200x/7d/22/93/7d22936111b9733ea3f6088c063e1106.jpg', price: '$1,250,000' },
            { img: 'https://i.pinimg.com/736x/71/33/59/7133597d0655cf34c837e41a5868e7e1.jpg', price: '$1,250,000' },
            { img: 'https://i.pinimg.com/736x/fb/62/a8/fb62a898895ca047c5aa2db0a0dba718.jpg', price: '$1,350,000' },
            { img: 'https://i.pinimg.com/1200x/42/4e/fa/424efa097267d6cdaff19c7d8b32ae9d.jpg', price: '$1,450,000' },
            { img: 'https://i.pinimg.com/736x/7a/17/7c/7a177c6103ea17f5a697c900d5b2dd4b.jpg', price: '$1,550,000' },
            { img: 'https://i.pinimg.com/736x/2b/62/6f/2b626f6020cefee23babf261dea2430e.jpg', price: '$4,250,000' },
            { img: 'https://i.pinimg.com/736x/77/78/00/77780044adfe3fce68723581b20fb562.jpg', price: '$1,950,000' },
            { img: 'https://i.pinimg.com/736x/5f/b9/92/5fb99221cbcf40d115dd7af4b3eb1229.jpg', price: '$1,850,000' },
            { img: 'https://i.pinimg.com/736x/36/5b/db/365bdb974f0e789ed081dc8d3f72c8a7.jpg', price: '$8,250,000' }
          ].map((house, i) => (
            <div className="houses" key={i}>
              <img src={house.img} alt={`House design ${i + 1}`} />
              <div className="house-price">{house.price}</div>
              <div className="house-actions">
                <button className="action-button cart-button" data-active="false">
                  <i className="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button className="action-button save-button" data-active="false">
                  <i className="fas fa-heart"></i> Save
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT US + SPONSORS + FOOTER */}
      <main>
        <div className="intro-section">
          <h4>ABOUT US</h4>
          <p>
            We are dedicated to delivering innovative, high-quality solutions that meet the needs of our clients.
            Our team combines expertise, creativity, and attention to detail to ensure every project is completed with excellence.
          </p>
        </div>
        <img className="divider-image" src="Frame 117 (1).png" alt="Decorative divider" />
        <h4 className="section-title">TESTIMONIES AND RATINGS</h4>
        <div className="top-ratings">
          {[...Array(4)].map((_, i) => (
            <img key={i} src="Group 13.png" alt="Star rating icon" />
          ))}
        </div>
        <h4 className="section-title">Meet the team</h4>
        <div className="image-container">
          <img className="main-image" src="Frame 109.png" alt="Main promotional image" />
        </div>
        <div className="sponsors-section">
          <h4>Sponsors</h4>
          <div className="sponsor-logos">
            <img src="https://play-lh.googleusercontent.com/AMjT99Lt2UZL8tf_44F6ldSMrLOz4VCckz4Mt-Kr6Vcf880MBbWSHqNganyWHRPGZoE" alt="Sponsor 1" />
            <img src="https://png.pngtree.com/png-clipart/20250429/original/pngtree-red-and-silver-stylized-liver-bird-logo-representing-the-liverpool-football-png-image_20899950.png" alt="Sponsor 2" />
            <img src="https://tasued.edu.ng/web/wp-content/uploads/2023/03/management.jpg" alt="Sponsor 3" />
            <img src="https://upload.wikimedia.org/wikipedia/en/thumb/5/53/Arsenal_FC.svg/800px-Arsenal_FC.svg.png" alt="Sponsor 4" />
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/about">About Us</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/policy">Privacy Policy</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Us</h4>
            <p>123 Code Street, Dev City</p>
            <p>Email: <a href="mailto:contact@example.com">contact@example.com</a></p>
            <p>Phone: <a href="tel:+1234567890">+1 234 567 890</a></p>
          </div>
          <div className="footer-section">
            <h4>FAQ</h4>
            <ul>
              <li><a href="/faq/shipping">Shipping</a></li>
              <li><a href="/faq/returns">Returns</a></li>
              <li><a href="/faq/payment">Payment Options</a></li>
            </ul>
          </div>
        </div>
        <div className="social-container">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><img src="facebook.png" alt="Facebook" /></a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer"><img src="x.png" alt="X/Twitter" /></a>
          <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer"><img src="pins.png" alt="Pinterest" /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><img src="instagram.png" alt="Instagram" /></a>
        </div>
      </footer>
    </>
  );
}

export default App;
