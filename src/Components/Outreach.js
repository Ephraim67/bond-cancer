import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import image from '../Assets/blacklady.png'
export default function Outreach() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [, forceUpdate] = useState({});

  const products = [
    {
      id: 1,
      title: 'Mortgages',
      description: 'Find a mortgage deal that best suits your needs. Explore and compare our mortgage rates, or apply for a mortgage, online or in our app.',
      buttonText: 'Find your mortgage deals',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Lloyds Premier',
      description: 'Get the account that offers Bupa Family GP and Wellbeing Subscription, Lifestyle Benefits, financial coaching, enhanced rates and offers. Eligibility criteria applies. £15 monthly fee may apply.',
      buttonText: 'Explore Lloyds Premier',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Savings',
      description: 'Whatever it is you want to save for, our range of savings accounts can help. Find the right account for you.',
      buttonText: 'View our savings products',
      image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      title: 'Insurance',
      description: 'Protect what matters most with our range of insurance products. From home to travel, we have you covered.',
      buttonText: 'Explore insurance options',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=300&fit=crop'
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const getVisibleProducts = () => {
    const visible = [];
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    const count = isMobile ? 1 : isTablet ? 2 : 3;
    
    for (let i = 0; i < count; i++) {
      visible.push(products[(currentIndex + i) % products.length]);
    }
    return visible;
  };

  React.useEffect(() => {
    const handleResize = () => forceUpdate({});
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .carousel-container {
          min-height: 100vh;
          background-color: #f9fafb;
          padding: 2rem 1rem;
        }

        .carousel-container > h1 {
          font-size: 22px;
          text-align: center;
          margin-bottom: 40px;
          font-weight: 700;
          color: #111827;
        }

        .carousel-wrapper {
          max-width: 1400px;
          margin: 0 auto;
        }

        .carousel-content {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .left-panel {
          background-color: #0d8bff;
          color: white;
          // padding: 2rem 1.5rem;
          border-radius: 0.5rem;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          min-height: 150px;
        }

        .left-panel .product-card{
          background:transparent;
          box-shadow:none;
        }

        .left-panel .product-image{
          height:750px;
        }

        .left-panel .product-title{
          color:#fff;
        }

        .left-panel .product-description{
          color:#fff;
        }

        .left-panel h2 {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 1.5rem;
          display: none;
        }

        .nav-buttons {
          width:90%;
          margin:auto;
          display: flex;
          gap: 1rem;
          justify-content: end;
          margin-top:10px;
        }

        .nav-button {
          width: 3rem;
          height: 3rem;
          border-radius: 50%;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .nav-button:hover {
          transform: scale(1.05);
        }

        .nav-button.prev {
          background-color: white;
          color: #0d8bff;
        }

        .nav-button.prev:hover {
          background-color: #f3f4f6;
        }

        .nav-button.next {
          background-color: #0d8bff;
          color: white;
          border: 1px solid #fff;
        }

        .nav-button.next:hover {
          background-color: #0a6fcc;
          border: 1px solid #fff;
        }

        .products-container {
          overflow: hidden;
          width: 100%;
        }

        .products-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        .product-card {
          background-color: white;
          border-radius: 0.5rem;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all 0.3s ease;
          width: 100%;
        }

        .product-card:hover {
          box-shadow: 0 20px 25px rgba(0, 0, 0, 0.15);
          transform: translateY(-2px);
        }

        .product-image {
          height: 12rem;
          overflow: hidden;
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .product-content {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .product-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: #111827;
          margin-bottom: 1rem;
        }

        .product-description {
          color: #4b5563;
          font-size: 0.875rem;
          margin-bottom: 1.5rem;
          flex-grow: 1;
          line-height: 1.6;
        }

        .product-button {
          width: 100%;
          padding: 0.75rem 1.5rem;
          border: 2px solid #111827;
          background-color: white;
          color: #111827;
          border-radius: 9999px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.95rem;
        }

        .product-button:hover {
          background-color: #111827;
          color: white;
        }

        /* Tablet - 768px and up */
        @media (min-width: 768px) {
          .carousel-container {
            padding: 2rem 1.5rem;
          }

          .carousel-container > h1 {
            font-size: 28px;
            margin-bottom: 50px;
          }

          .products-grid {
            grid-template-columns: repeat(2, 1fr);
            z-index:6
          }

          .left-panel {
            min-height: 200px;
            // padding: 2.5rem 2rem;
          }

          .left-panel h2 {
            font-size: 2rem;
          }

          // .nav-buttons {
          //   justify-content: flex-start;
          // }
        }

        /* Desktop - 1024px and up */
        @media (min-width: 1024px) {
          .carousel-container {
            padding: 3rem 2rem;
          }

          .carousel-container > h1 {
            font-size: 38px;
            margin-bottom: 60px;
          }

          .carousel-content {
            flex-direction: row;
            position: relative;
            gap: 0;
            align-items: center;
            min-height: 600px;
          }

          .left-panel {
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            width: 290px;
            height: 110%;
            min-height: 650px;
            // padding: 3rem 2rem;
            justify-content: end;
            z-index: 1;
          }

          .left-panel h2 {
            display: block;
            font-size: 2.5rem;
            line-height: 1.2;
          }

          .products-container {
            width: 100%;
            margin-left: auto;
            margin-right: auto;
            padding-left: 300px;
            padding-right: 2rem;
            display: flex;
            justify-content: center;
          }

          .products-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 1.5rem;
            max-width: 1100px;
          }
        }

        /* Large Desktop - 1280px and up */
        @media (min-width: 1280px) {
          .carousel-container > h1 {
            font-size: 38px;
            margin-bottom:30px;
          }

          .left-panel {
            width: 360px;
            // padding: 3.5rem 2.5rem;
            height: 100%;
            // min-height: 750px;
          }

          .left-panel h2 {
            font-size: 3rem;
          }

          .products-container {
            padding-left: 340px;
            padding-right: 3rem;
          }

          .products-grid {
            gap: 1rem;
          }
        }
      `}</style>

      <div className="carousel-container">
        <h1>Explore OUR LATEST OUTREACH Contents</h1>
        <div className="carousel-wrapper">
          <div className="carousel-content">
            {/* Left Panel */}
            <div className="left-panel">
              {/* <h2>Our Products</h2> */}
               <div className="product-card">
                    {/* Product Image */}
                    <div className="product-image">
                      <img
                        src={image} alt='image' />
                    </div>

                    {/* Product Content */}
                    <div className="product-content">
                      <h3 className="product-title">
                        Mortgages
                      </h3>
                      <p className="product-description">
                        Find a mortgage deal that best suits your needs. Explore and compare our mortgage rates, or apply for a mortgage, online or in our app.
                      </p>
                      <button className="product-button">
                        Read Story
                      </button>
                    </div>
                  </div>
              {/* Navigation Buttons */}
              
            </div>

            {/* Product Cards Container */}
            <div className="products-container">
              <div className="products-grid">
                {getVisibleProducts().map((product, index) => (
                  <div
                    key={`${product.id}-${index}`}
                    className="product-card"
                  >
                    {/* Product Image */}
                    <div className="product-image">
                      <img
                        src={product.image}
                        alt={product.title}
                      />
                    </div>

                    {/* Product Content */}
                    <div className="product-content">
                      <h3 className="product-title">
                        {product.title}
                      </h3>
                      <p className="product-description">
                        {product.description}
                      </p>
                      <button className="product-button">
                        Read Story
                      </button>
                    </div>
                  </div>
                ))}
              </div>

             
            </div>
          </div>

            <div className="nav-buttons">
              <button
                onClick={prevSlide}
                className="nav-button prev"
                aria-label="Previous product"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextSlide}
                className="nav-button next"
                aria-label="Next product"
              >
                <ChevronRight size={24} />
              </button>
          </div>
        </div>
      </div>
    </>
  );
}