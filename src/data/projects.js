export const projects = [
  {
    slug: "scan-and-dine",
    name: "Scan&Dine",
    category: "QR restaurant management",
    status: "In development",
    summary:
      "I’m building a QR-based restaurant management system so guests can order at their own pace and waiters know which table each dish goes to.",
    stack: "React · Node.js · Express · MongoDB",
    repo: "Sukh767/scan-and-dine-v2",
    media: [
      "dining",
      "Scan&Dine landing page overlooking a lakeside restaurant terrace",
    ],
    video: {
      src: "/videos/scan-dine-intro.mp4",
      caption:
        "A guest explores the landing page, browses nearby restaurants and opens a restaurant profile. The tour ends in light mode.",
      duration: "0:37",
    },
    screens: [
      [
        "tables",
        "Table management",
        "Owners can see which tables are available, occupied or reserved across the restaurant.",
      ],
      [
        "menu",
        "Menu editor",
        "Owners can update dishes and mark an item unavailable without deleting it.",
      ],
      [
        "restaurants",
        "Restaurant discovery",
        "Guests can narrow the restaurant list by city and cuisine before opening a profile.",
      ],
      [
        "hours",
        "Opening hours",
        "The onboarding prototype lets an owner set opening and closing times for each day.",
      ],
    ],
    flowTitle: "How dining will work",
    flow: [
      "Scan at the table",
      "Register and browse",
      "Place the first order",
      "Track your order",
      "Settle the bill",
    ],
    steps: [
      "Each table has its own printed QR code. Scan it to open the restaurant’s page with your table number already selected.",
      "New to Scan&Dine? Register once and the menu opens for the table you scanned. Browse the menu and add dishes to your cart at your own pace.",
      "The first order starts a dining session and marks the table occupied. If you add drinks or dessert later, they go on the same bill.",
      "Follow each dish from “Preparing” to “Ready to serve” to “Served.” The waiter sees the order and the table number together.",
      "Pay online, by card or in cash. The table stays occupied until the payment is confirmed, then it becomes available for the next group.",
    ],
    notes: [
      [
        "“Could we have five more minutes?”",
        "I’ve asked a waiter that question, only to find we were still deciding when they came back. That’s where Scan&Dine started. I wanted guests to take their time and send an order the moment they’re ready, without making a waiter keep checking back.",
      ],
      [
        "Where does this dish go?",
        "Picture two tables ordering the same dish. When the kitchen marks one ready, the waiter needs to know which table it belongs to. I designed the order record to link each dish to a table and a dining session. The plan is to show staff “Table 4 · Ready to serve” while diners follow the same order on their phones.",
      ],
      [
        "One printed code, a changing menu",
        "I put a table link in the QR code and kept the menu on the server. That lets an owner change a price or mark a dish unavailable without reprinting every code. The table number tells staff where to go. A separate session ID keeps today’s lunch bill apart from the next group’s orders.",
      ],
      [
        "A separate dashboard for owners",
        "Guests browse restaurants in one React app. Owners manage categories, dishes and tables in another. I kept the two apps in a pnpm monorepo so they can share authentication and API code. An Express backend stores the data in MongoDB. I’m planning employee management and a live order queue for the owner dashboard.",
      ],
      [
        "When should a table count as occupied?",
        "I’ve built QR previews and a Start Session control for owners. The current menu API requires an active session, which marks the table occupied before anyone orders. My next step is to let registered guests browse first and start the session with the first order. Live tracking and payment confirmation are planned.",
      ],
    ],
  },
  {
    slug: "appointment-system",
    name: "Healthcare management system",
    category: "Healthcare software",
    status: "Java-stack project",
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
    archived: true,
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
export const featured = projects.filter((project) => !project.archived);
export const archive = [
  ...projects
    .filter((project) => project.archived)
    .map((p) => [p.name, p.category, p.stack, "/work/" + p.slug + "/"]),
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
