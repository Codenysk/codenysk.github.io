export const projects = [
  {
    slug: "scan-and-dine",
    name: "Scan & Dine",
    category: "Restaurant platform",
    status: "In development",
    summary:
      "A QR ordering platform built around a dining session, from the first scan to a planned shared bill.",
    stack: "React · Node.js · Express · MongoDB",
    repo: "Codenysk/scan-and-dine",
    media: [
      "dining",
      "Scan & Dine restaurant discovery screen with a search bar and burger photograph",
    ],
    detail: [
      "restaurants",
      "Restaurant listings with table booking controls in the earlier app",
    ],
    caption: "Restaurant discovery in the original team project",
    flow: [
      "Scan QR",
      "Open session",
      "Browse menu",
      "Place orders",
      "Combine bill",
      "Pay",
      "Close session",
    ],
    flowTitle: "Proposed dining journey",
    steps: [
      "The printed code identifies a restaurant and a table. It can stay in place across visits.",
      "Start a new visit or join the active one at this table. The session ID keeps groups separate.",
      "Show the menu for this restaurant while retaining the current session.",
      "Attach each round to the same session, even when different guests order.",
      "Collect the session’s orders into one itemized bill.",
      "Record the payment against that bill and check its status before accepting a retry.",
      "Close the paid visit and release the table for its next group.",
    ],
    notes: [
      [
        "One table, many orders",
        "Imagine ordering a starter, then adding drinks from another phone. The restaurant needs to know which items belong on the same bill. A table number alone is ambiguous as soon as the next group sits down.",
      ],
      [
        "The first version",
        "I worked in a team of three on the original MERN application. We built QR ordering, reservations and a PayPal integration. The screenshots here show that version. The current rebuild starts with a different question. What ties a whole visit together?",
      ],
      [
        "A session per visit",
        "The QR code identifies the table. A dining session represents the visit. In the proposed flow, every order refers to the session, so a bill can include multiple rounds. Closing the session draws a boundary between this group and the next.",
      ],
      [
        "Three views of one service",
        "Guests need a menu, restaurant staff need table and menu controls, and platform administrators need to review restaurants. Separate React apps can share workspace packages and call the same REST API. Controllers handle requests, services apply dining rules and repositories handle MongoDB access.",
      ],
      [
        "Where the build stands",
        "The current code includes authentication, restaurant approval, menus, tables and dining-session services. The frontend direction uses Vite and Tailwind CSS, with React Query for server data and Zustand for local UI state.",
      ],
      [
        "What comes next",
        "The next step is connecting orders to a consolidated bill, then coordinating payment and closure. A useful test is a payment retry after a dropped connection. It should settle the same bill once. Reservations and analytics are also on the roadmap for this version.",
      ],
    ],
  },
  {
    slug: "appointment-system",
    name: "Clinic appointments",
    category: "Healthcare software",
    status: "Full-stack project",
    summary:
      "Patient and doctor dashboards that share one appointment schedule, with different permissions for each side.",
    stack: "React · Spring Boot · Hibernate · MySQL",
    repo: "Sukh767/Healthcare_Appointment_Management_System",
    flow: [
      "Doctor availability",
      "Patient booking",
      "Appointment record",
      "Status update",
    ],
    flowTitle: "Scheduling workflow",
    notes: [
      [
        "Two sides of a booking",
        "A patient needs to find a time and check a booking. A doctor needs to manage availability and see who is scheduled. I built separate React dashboards for the two workflows.",
      ],
      [
        "One source of truth",
        "Both dashboards use Spring Boot REST endpoints for scheduling and status updates. Hibernate maps the appointment records to MySQL, so the views share the same underlying schedule.",
      ],
      [
        "Access by role",
        "I implemented JWT authentication with HttpOnly cookies and role-based authorization. The important boundary is at the API, where a patient request and a doctor request have different permissions.",
      ],
      [
        "A concurrency test",
        "One case I would test under load is two people requesting the last available slot together. Both dashboards should eventually agree on the outcome, even if both users saw an available time.",
      ],
    ],
  },
  {
    slug: "proshop",
    name: "ProShop",
    category: "E-commerce",
    status: "Full-stack project",
    summary:
      "A storefront and admin workspace for browsing products, checking out and tracking orders.",
    stack: "React · Redux · Express · MongoDB",
    repo: "Sukh767/MERN-E-Commerce-Store",
    media: ["store", "ProShop product carousel and latest products"],
    detail: [
      "product",
      "ProShop product details with price, stock and quantity controls",
    ],
    caption: "Storefront and product detail views",
    flow: ["Product search", "Cart", "Checkout", "Order tracking"],
    flowTitle: "Shopping journey",
    notes: [
      [
        "From browsing to buying",
        "I built a searchable product catalog with filters, a shopping cart and checkout. The product view brings the price, stock and quantity controls together at the point of purchase.",
      ],
      [
        "Cart and order state",
        "React and Redux coordinate the cart across screens. The Node.js and Express backend separates product, user and order operations, with MongoDB storing records beyond the current visit.",
      ],
      [
        "After checkout",
        "The admin interface supports order and inventory tracking. One improvement I would prioritize is rechecking stock just before checkout and showing exactly which cart item changed.",
      ],
    ],
  },
];
export const archive = [
  ["Nexify", "Commerce administration", "React · Node.js", "Nexify"],
  [
    "Crop yield prediction",
    "Regression and data preparation",
    "Python · scikit-learn",
    "Crop_yield_prediction",
  ],
  [
    "Music player",
    "Playlists and playback controls",
    "Python",
    "Music-Player-in-Python",
  ],
];
