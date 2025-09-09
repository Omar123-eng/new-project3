import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./App.css";

const products = [
  {
    id: 1,
    name: "iPhone 14 Pro",
    brand: "Apple",
    description: "شاشة Super Retina XDR 6.1 بوصة، كاميرا 48MP، معالج A16 Bionic",
    image: "data:image/webp;base64,UklGRrAIAABXRUJQVlA4IKQIAABwMgCdASqVALgAPp1AnEolo6whqND+OYATiWcG+ByQ79fehT1Dr7bZlNlziX01WPf0Rf+X/M+hL6x/7PuIfrZ/x/W69gf7Oeyf+zABpfnU6Re8r1m7zL/1pF7t0uYoxkSGa6Ja9+5yp+oGsLX21qqOE47wgnYjwoIdYyCISMQcjDNA5hQPzFuQLFWg+mQuOcFqc9QFpKSzCBqDsPKAo9vfKn1CpMt3Zpc+nSCVj6/+Gt56uGRS3J6xJkernngyTTmBe+sJvBhAeY3iPsXV2YOv4X0l5Wm8tpmUxm33xGkprPr4Gi/6lsjfKPa/32vsddOIk6NrXm6vAgGugOs9RBZdzQM3r6SJ5QPAaHgmByvo7g1m5XiC0GSsrV6qFbaoIu73x5Hn5olg5UAXAgXE1CLn8UPqrkUYdLBGfEhaweC6gaCVbxqLK91SRbQi9jbCEMOZpMEhlpHH68i9suFbUnNtGYrHOtWPDbyfYc2oc9DRuKV8wmi39+EZFaicRIiL38rBGamwlVDUrpyk/yBxyoYGi4f4B/AjOumb+6AAAP76rcFDCjFtYeV5+p9tdbv71lMYTBgXacrFVlVakQOxhRNlN9qJc8jF7/mi29SsYLzbnHs3QLO8NEQ4bGvOBKW6NYa8Gi2WqQz+640l426Px0yB1TWO92jlrWEphYCPI7aVmhLNhS4axcz4WgXaQOGPs4To/z10qa5B1CEJtEuBu5zjGuD1NIwM5PHnBpSjy3eQ7AZbHUMEtKePl9BBFZKMggdRYKZT0vnwxv/JLgU7sE1ex3TdMy45E2ws1CCyKlK+rbrSj1xOVX9G0SpAEgrVBtMKHEy/2jKqKD7GC7qso6Y83xTlXA/9szfkkxwE8BusqXRRT61Ype9NVk7cg8JM7nYsHNwMSazDy6Qi+mKUNVzQ4rJamLWdlPFdZcg4+APwKR2qJWEgcNHS3kchgmf9hInnhwQVzohjhUpBjH4B28+poXSgYN6Gpb+63crBTdbtf0bt7zwS23Dwvz4exv8bvkRCCdxQ/ivvQSl2IC78xEv+jCLLHNKepkjmd4AudXFmRYnKWCHasEo2KVC1k+HSRGJUTUb2aTx3qA3chBydtFCgVASaLeLVRX7eg1l8vkYC1Ye5Kyc9fCD/lWXmgJ17bnEGovREBK24N/HWakYdav6U1nFBwjZYiY0GCX9rojgZw6iC8fzdrHjc3QYOdHty43sAW5/RjQ3IzOTvk+o43EQp4BA0xnoJbkTPhWN6bvheQxXmjMQdlCj/RryzRO7ijXXnW7dQ3COuF35chz4KcFDV1v7RwTMa4yw2rlgSbpV0vYxOPwTvnCtRkFfgSnPwJvty4MD/AHxNaxoCmXGX3Ix939WyyZdgLsvu5gIwbAbS79aEw4Pd/7WWtuYFN1t6D6ETVQvqkB/Vb9GJGqV0eCodZ18AuliVbDnM/BOT9WUMuayTgII29T7re3VeRUQaqU2CuaW7xbxUtoIdE0uM5FLlI6soAH63YgTE9f6GNWMST2VVYH4TCOcXiPpM8AfO3g0m1JEBfUtb0M03aBby8hNyxmGWWpTkpFAfCKWFIniLRrXQqQ1ewCTKxpqrEd2CXL/i8ljAAnat1AGQFPO4i6tteYBr28gXeo3n9r4LWbk8FvpiF1RTxrFdv/fPZfr4qcTTuRvBJcjf+3KNDIzMk94n6BEGOHnJvgDTrzgB0X0T7aFmwISIIwvGk7uzUW6/FqFviqGKf+VwPNQWqvfKAga3pm2MvvoBNz8SiiatNSG58akEEAOyEuOsedvib/LJaKBtB9VgflPhsMcNFmpbmkBBoxyiAmG73X00V1Yfe37PWz1XoIG7U6P6sYIjjBsQD15h2bjTZsXcehAze25rKIX0j9hxEt59t2qFGZeNcV1BfKWb+eavTE52u3FnnEZT+MTp7+qimfurGWIAaLcxr6qTeccX1bkfv34uIvAQe8N4/0p9YAAvgnPrCkLyG+J3jhAhvh7JdNvi+8wpz7e6zKIBg1Rkb5itf+jDHUVKAj3cOEgVqmT7QIe8/2yStDMifKyQL9nHzyT2eVqWV9aUAv0TyNZ22CQhu0zBpvdrTFk09UN5TzyW0nqQSX/qYYONInVSeNSCatJicF3OjElBggLon8E78jIZ85+K6U//Vhlo0apEqZvPIDn9EB9mX1RL22fnDAlg9Yi/p0POyzDiE9FQmtpX8lw9EPgfucQLHsl9CQtMIxyxvVL8C1Lye3MXu5OVojDL7kLcvDcLwFw4d2eH3S4hZGLcdsMbAeVUQJWqKEaM7Ea70l6d7h63Ip39YIf9h03GaMbeeNCQ+4BnOS0LaF+ncE59U9aDvWcGqu31Ly7Q1T8ZXZNnmRRzA7zMw9VVYRFPe3nNTIXFpk0gKzmmXjhUAdJoAXgEyGCAw8ZPnAo5JnlOF9GX+FcD9KUp0buC5JGG7E3MQkb7am2Aoqc37plNDAsCw2sLrAVG4dMe1y8rFGe3Azo2BytHGgcH5BEJUvZvQHk+TVDoQOU72C0nkcG7dYE3PQmvjoeNHdEBaRh+EVZmsj4/pvpkGSN+h3dbdUGHOHUwwHRRPo79L/DS7qaHZk13Tryr8Sq/iFHi8pbZIGmGA7sA/tix1aFqF3dpLd0AhTTLBwaLdZmZd1S1EU88JJY3wtoEQrKnVsENQh9xf+EhohXrxeGRgjsMR7AFEasG6NiWHnI0HigxdhBXvhh19a1/5XCz1+cxQzgPPuxQWkV5lA7w4qW3KEQWjYG/yCargHxO0sSRhshvgL9bG/qP2+Yl4lhAVNtjso77XpT/SOOZ3sYFy9UNhq8cwrsevOjsiEI7aTs+FU9VDrSzFWrbFH1sVuPbX32xzkX4qODBR1E6L1TKyW0wiEwqZEyPZ9Lf+JooD5ysZmmHmFsP3e9Lf8kKtmwTWud4iVgq3XnLgZyhtDEfecMVovbtUXTCkAAA",
    price: "$1099",
  },
  {
    id: 2,
    name: "Samsung Galaxy S23 Ultra",
    brand: "Samsung",
    description: "شاشة 6.8 Dynamic AMOLED، كاميرا 200MP، بطارية 5000mAh",
    image: "https://tse1.mm.bing.net/th/id/OIP.w5GiHuDqaMbTRes9YiRlpwHaHa?r=0&cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3",
    price: "$1199",
  },
  {
    id: 3,
    name: "PlayStation 5",
    brand: "Sony",
    description: "جيل جديد من الألعاب، دعم 4K، وحدة تحكم DualSense مبتكرة",
    image: "https://tse4.mm.bing.net/th/id/OIP.HrKiS9Nm4uQmK6se6M1BDgHaEK?r=0&cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3",
    price: "$499",
  },
  {
    id: 4,
    name: "MacBook Air M2",
    brand: "Apple",
    description: "معالج Apple M2، شاشة 13.6 Retina، بطارية حتى 18 ساعة",
    image: "https://tse4.mm.bing.net/th/id/OIP.Pn_i_EHyTV7m_m4Hznse4QHaEK?r=0&cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3",
    price: "$1299",
  },
  {
    id: 5,
    name: "Sony WH-1000XM5",
    brand: "Sony",
    description: "سماعات لاسلكية مع إلغاء ضوضاء متطور، بطارية 30 ساعة",
    image: "https://tse4.mm.bing.net/th/id/OIP.OyDkaG1nOKJv--fWEMAriAHaEw?r=0&cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3",
    price: "$399",
  },
  {
    id: 6,
    name: "Nintendo Switch OLED",
    brand: "Nintendo",
    description: "شاشة OLED بحجم 7 بوصة، تصميم محمول وهجين",
    image: "https://th.bing.com/th/id/R.4d19d17441c3b378eb1adaa5e28da272?rik=TL3%2bmpAcFCSdlQ&pid=ImgRaw&r=0",
    price: "$349",
  },
  {
    id: 7,
    name: "Dell XPS 13 Plus",
    brand: "Dell",
    description: "شاشة InfinityEdge، معالج Intel 12th Gen، تصميم أنيق",
    image: "https://images.hothardware.com/contentimages/article/3229/content/16x9_2133x1200_highres-dell-xps-13-plus-2022.jpg",
    price: "$1399",
  },
];

export default function App() {
  return (
    <div className="app">
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={30}
        slidesPerView={3}
        centeredSlides={true}
        loop={true}
        grabCursor={true}
        style={{ padding: "20px", maxWidth: "1200px", margin: "auto" }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="custom-slide">
            <div className="post-card">
              <div className="price">{product.price}</div>
              <img src={product.image} alt={product.name} className="post-img" />
              <h3>{product.name}</h3>
              <p className="brand">{product.brand}</p>
              <div className="post-text">{product.description} </div>
             <div className="reactions">
            <span>👍 {product.likes}</span>
            <span>❤ {product.loves}</span>
            <span>😂 {product.funnies}</span>
  </div>

              <div className="post-actions">
                <button>Like</button>
                <button>Comment</button>
                <button>Share</button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}