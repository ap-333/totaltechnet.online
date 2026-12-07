export type Pair = { t: string; d: string };
export type Service = {
  slug: string;
  icon: string;
  title: string;
  image: string;
  card: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroTitle: string;
  heroIntro: string;
  overviewTitle: string;
  overview: string[];
  howTitle: string;
  how: string[];
  benefits: Pair[];
  considerations: Pair[];
  who: Pair[];
  availability: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "fiber-internet",
    image: "/images/install.jpg",
    icon: "fiber",
    title: "Fiber Internet",
    card: "Explore fiber-optic connectivity options designed to deliver high-speed internet through fiber network infrastructure.",
    metaTitle: "Fiber Internet Options Explained",
    metaDescription:
      "Learn how fiber internet works, what to consider, and how to explore fiber internet options for your home with independent assistance from Total Tech Net.",
    eyebrow: "Fiber Internet",
    heroTitle: "Explore Fiber Internet Options for Your Home",
    heroIntro:
      "Fiber-optic internet carries data as pulses of light through thin glass strands. If fiber has been built out in your neighborhood, it is one of the connection types worth understanding before you choose a plan.",
    overviewTitle: "What fiber internet is",
    overview: [
      "Fiber internet is a broadband technology that transmits information through hair-thin strands of glass or plastic instead of the copper wiring used by older telephone and cable networks. Because light signals travel through those strands with very little loss over distance, fiber networks are widely used as the backbone of modern communications.",
      "Providers that build fiber all the way to a home or building are often described as offering fiber-to-the-home (FTTH) or fiber-to-the-premises (FTTP). Others bring fiber close to a neighborhood and complete the last stretch over existing copper or coaxial lines, which is sometimes marketed under similar names. Understanding which version a provider actually offers at your address is an important part of comparing options.",
      "Total Tech Net does not build or operate fiber networks. We are an independent assistance business that can talk through your needs and help you explore fiber possibilities that may exist where you live, subject to provider availability.",
    ],
    howTitle: "How the technology works",
    how: [
      "A fiber line begins at a provider facility, where electrical data is converted into pulses of light by a laser or LED transmitter.",
      "Those pulses travel through glass strands bundled into cables that run along poles or underground conduits to your area.",
      "At the home, an optical network terminal (ONT) converts the light back into electrical signals that a router can use to serve your Wi-Fi and wired devices.",
      "Many fiber services can send and receive data at comparable rates, a feature commonly called symmetrical service. Whether a specific plan is symmetrical depends entirely on the provider's offering.",
    ],
    benefits: [
      { t: "Strong fit for data-heavy households", d: "Video calls, cloud backups, gaming and multiple streaming devices all place demands on a connection. Fiber is frequently chosen by households with these usage patterns." },
      { t: "Potential for upload performance", d: "Some fiber plans offer upload capacity closer to download capacity, which can matter for remote work, large file transfers and live streaming." },
      { t: "Less affected by distance from the facility", d: "Compared with older copper technologies, signal quality over fiber is generally less sensitive to how far you are from the provider's equipment." },
      { t: "Room for future needs", d: "Fiber infrastructure is commonly regarded as a forward-looking technology, which some customers consider when planning for years ahead." },
    ],
    considerations: [
      { t: "Availability is address-specific", d: "Fiber has not been built everywhere. One street may have it while the next does not." },
      { t: "Installation may involve a technician visit", d: "Bringing fiber into a home can require scheduling an appointment, and sometimes work at the building exterior. Details vary by provider." },
      { t: "Plan terms differ", d: "Promotional pricing, contract length, equipment fees and speed tiers are set by each provider and can change." },
      { t: "Real-world speeds vary", d: "Wi-Fi quality, home layout, device age and network congestion all affect what you experience, regardless of connection type." },
    ],
    who: [
      { t: "Remote workers and students", d: "Households that rely on video meetings and cloud tools throughout the day." },
      { t: "Households with many devices", d: "Homes with several people streaming, gaming and using smart devices at once." },
      { t: "Content creators", d: "People who regularly upload video, photos or large files." },
    ],
    availability: [
      "Whether a provider has built fiber to your specific address or to your building",
      "Whether you rent or own, and whether a landlord or property manager controls building access",
      "Multi-unit building wiring and existing agreements between the property and providers",
      "Provider construction plans, which can change over time",
      "Service area boundaries that do not always follow city or ZIP code lines",
    ],
    faqs: [
      { q: "Is fiber internet available at my address?", a: "It depends on the providers that have built fiber in your area. Availability is determined at the street and address level by the provider. Call Total Tech Net and tell us your location and what you are looking for, and we can help you explore what may be worth checking." },
      { q: "Is fiber always faster than other connection types?", a: "Not automatically. Fiber technology has high capacity, but the plan you choose, your home network and many other factors shape real-world performance. We do not promise specific speeds, and published speeds are set by each provider." },
      { q: "Does Total Tech Net install fiber?", a: "No. Installation, equipment and ongoing service are handled by the provider you choose unless Total Tech Net has a separate documented arrangement that we disclose to you." },
      { q: "What is the difference between fiber-to-the-home and fiber-to-the-neighborhood?", a: "Fiber-to-the-home runs fiber all the way into the premises. Fiber-to-the-neighborhood stops closer to the street and uses copper or coaxial cable for the final stretch. Ask any provider which approach applies to your address." },
    ],
  },
  {
    slug: "cable-internet",
    image: "/images/switch.jpg",
    icon: "cable",
    title: "Cable Internet",
    card: "Discover cable broadband options for households looking for dependable everyday internet connectivity.",
    metaTitle: "Cable Internet Options Explained",
    metaDescription:
      "Understand how cable internet works, its pros and cons, and how to explore cable broadband options at your address with independent help.",
    eyebrow: "Cable Internet",
    heroTitle: "Understand Cable Internet and Your Options",
    heroIntro:
      "Cable broadband is among the most widely deployed home internet technologies in the United States. Here is how it works, what to weigh, and when it may be worth exploring.",
    overviewTitle: "What cable internet is",
    overview: [
      "Cable internet delivers data over the same type of coaxial cable network that carries cable television. Providers use a standard called DOCSIS to send internet data alongside TV signals, and later versions of that standard have increased the capacity of these networks significantly.",
      "Because cable lines already reach many homes and apartments, cable broadband is frequently one of the first options people encounter when they move or set up service. Many neighborhoods are served by cable, though which provider or providers operate there depends on local franchise history.",
      "Total Tech Net is not a cable company. We offer independent assistance for people who want help understanding whether cable broadband is a sensible option to look into, and what to ask before they enroll.",
    ],
    howTitle: "How the technology works",
    how: [
      "The provider's headend facility receives and processes data from the wider internet.",
      "That data travels over fiber to neighborhood nodes, and then over shared coaxial cable to individual homes.",
      "A cable modem in your home converts the signal into an Ethernet connection for your router, or you may use a combined modem-router gateway.",
      "Because homes on the same neighborhood segment share part of the network, speeds can fluctuate at busy times on some networks. Providers manage this in different ways.",
    ],
    benefits: [
      { t: "Broad availability", d: "Cable infrastructure reaches a large share of American homes, which can make it easier to find at a given address." },
      { t: "A range of plan tiers", d: "Providers often offer several tiers, which can help match a plan to light, moderate or heavy household use." },
      { t: "Familiar setup", d: "Self-installation kits and straightforward modem setup are common, though options vary by provider." },
      { t: "Bundling possibilities", d: "Some providers offer TV or mobile bundles alongside internet. Terms vary, and you should read them carefully." },
    ],
    considerations: [
      { t: "Upload capacity is often lower", d: "Many cable plans offer noticeably less upload than download capacity, which may matter for frequent video calls or uploads." },
      { t: "Shared network segments", d: "Performance can vary at busy times depending on how the local network is built and managed." },
      { t: "Promotional pricing", d: "Introductory rates may change after a promotional period. Always ask about the regular rate, equipment fees and contract terms." },
      { t: "Data policies", d: "Some plans include data allowances or management practices. Ask the provider to explain any limits." },
    ],
    who: [
      { t: "Everyday browsing and streaming households", d: "Homes that stream shows, browse, shop and keep a handful of devices online." },
      { t: "Renters who want a familiar setup", d: "People in apartments and rentals where cable is already wired." },
      { t: "Customers who like bundles", d: "Households interested in combining services with one provider, after reviewing the terms." },
    ],
    availability: [
      "Which cable provider holds service rights in your neighborhood",
      "The condition and capacity of local network equipment",
      "Whether your building is already wired for cable service",
      "Existing property agreements in apartment and condo communities",
      "Plan tiers, which can differ between neighboring service areas",
    ],
    faqs: [
      { q: "How is cable internet different from fiber?", a: "Cable uses coaxial copper lines for the last part of the connection, while fiber uses glass strands carrying light. Each has different strengths, and which makes sense depends on what is offered at your address and what you need." },
      { q: "Do I need to rent a modem?", a: "Policies differ. Some providers rent equipment and others let you use your own compatible modem. Ask the provider about equipment fees before enrolling." },
      { q: "Can Total Tech Net tell me exact cable pricing?", a: "Pricing is set by the provider and varies by location and over time. We can talk through what to ask, but you should confirm all pricing and terms with the provider before enrolling." },
      { q: "Will cable internet work for working from home?", a: "Many people work from home on cable broadband. The right choice depends on your plan, your tasks and how much upload capacity you need. We can help you think through those questions." },
    ],
  },
  {
    slug: "wireless-home-internet",
    image: "/images/tower.jpg",
    icon: "wireless",
    title: "Wireless Home Internet",
    card: "Explore home internet services delivered through wireless network technologies.",
    metaTitle: "Wireless Home Internet Options",
    metaDescription:
      "Learn how wireless home internet works, including fixed wireless and cellular home services, and explore what may be available near you.",
    eyebrow: "Wireless Home Internet",
    heroTitle: "Wireless Home Internet: What It Is and When It Fits",
    heroIntro:
      "Wireless home internet delivers a connection to your house without a cable running to the street. It can be a practical alternative in the right location, and a poor fit in the wrong one.",
    overviewTitle: "What wireless home internet is",
    overview: [
      "Wireless home internet is an umbrella term for services that reach your home over radio signals rather than a physical line. Two common approaches are fixed wireless access, where a provider's tower or transmitter communicates with an antenna at your home, and cellular-based home internet, where a gateway connects to a mobile network.",
      "These services have grown as providers expanded their wireless networks, giving some households a choice where wired options are limited or where they simply want a simpler setup.",
      "Total Tech Net does not own towers or spectrum. We provide independent assistance for people who want to understand how wireless home internet works and whether it may be worth exploring at their address.",
    ],
    howTitle: "How the technology works",
    how: [
      "A provider operates towers, small cells or other radio equipment that transmit and receive signals over licensed or unlicensed spectrum.",
      "A receiver, either a gateway placed inside your home or an antenna mounted on the exterior, connects to the nearest suitable transmitter.",
      "The gateway turns that wireless link into Wi-Fi and wired connections for your devices.",
      "Signal quality depends on distance, line of sight, terrain, building materials and how many people are using the same network sector.",
    ],
    benefits: [
      { t: "Simple setup in many cases", d: "Some services use a plug-in gateway that customers install themselves, with no technician visit." },
      { t: "Another option where wired choices are limited", d: "In some areas, wireless may be available when wired alternatives are not." },
      { t: "Flexible placement", d: "Because the connection is wireless, gateway placement can be adjusted to find better signal." },
      { t: "Straightforward plans", d: "Some providers offer simple plan structures, but terms differ and should always be reviewed." },
    ],
    considerations: [
      { t: "Signal can vary by location inside the home", d: "Walls, windows and distance from the tower affect reception, and a different spot may perform better." },
      { t: "Network capacity is shared", d: "Customers in the same area share capacity, and providers may prioritize traffic in different ways." },
      { t: "Data management policies", d: "Ask whether a plan includes any deprioritization or caps." },
      { t: "Eligibility is location-specific", d: "Providers generally check an address for eligibility, and capacity can limit who can sign up." },
    ],
    who: [
      { t: "People with limited wired options", d: "Households in places where fiber or cable has not been built." },
      { t: "Those who prefer a simple setup", d: "People who want minimal installation and a self-contained gateway." },
      { t: "Short-term or flexible living situations", d: "Renters and movers who want fewer installation hurdles, subject to plan terms." },
    ],
    availability: [
      "Distance and line of sight between your home and the nearest transmitter",
      "Local network capacity and how many customers are already served",
      "Terrain, trees and building materials that affect signal",
      "Provider eligibility checks, which are performed at the address level",
      "Ongoing network expansion, which changes what is available over time",
    ],
    faqs: [
      { q: "What is the difference between fixed wireless and 5G home internet?", a: "Fixed wireless typically uses a dedicated antenna aimed at a provider's transmitter. Cellular-based home internet uses a gateway on a mobile network. Terminology varies across providers, so ask each one what technology it uses at your address." },
      { q: "Do I need a technician to install it?", a: "Some services use customer-installed gateways, and others involve a technician and an exterior antenna. This depends entirely on the provider and plan." },
      { q: "Will weather affect the connection?", a: "Radio-based services can be influenced by environmental conditions to varying degrees depending on the technology. A provider can explain what to expect." },
      { q: "Can Total Tech Net confirm what is available to me?", a: "We can help you explore possibilities and next steps. Final eligibility and terms are determined by the provider at your address." },
    ],
  },
  {
    slug: "high-speed-broadband",
    image: "/images/datacenter.jpg",
    icon: "broadband",
    title: "High-Speed Broadband",
    card: "Learn about broadband options for streaming, working remotely, browsing and everyday connected experiences.",
    metaTitle: "High-Speed Broadband Options",
    metaDescription:
      "Learn what high-speed broadband means, how to think about speed tiers for streaming, remote work and smart homes, and how to explore plans with Total Tech Net.",
    eyebrow: "High-Speed Broadband",
    heroTitle: "Making Sense of High-Speed Broadband",
    heroIntro:
      "Broadband is the category, not a single technology. Understanding what the term covers and how much capacity your household actually needs makes every plan comparison easier.",
    overviewTitle: "What broadband means",
    overview: [
      "Broadband describes always-on, high-capacity internet connectivity, in contrast with older dial-up service. In practice, fiber, cable, wireless, DSL and satellite services can all be called broadband, and each has different characteristics.",
      "When people say high-speed broadband, they usually mean a connection capable of handling streaming, video calls, online learning, gaming and smart-home devices at the same time. What counts as enough capacity depends on how many people live in the home and how they use the internet.",
      "Total Tech Net does not provide broadband service. We provide independent assistance to help you translate your household's habits into questions you can use when exploring plans.",
    ],
    howTitle: "How to think about speed and capacity",
    how: [
      "Download speed affects how quickly content arrives on your devices, such as streaming video or web pages.",
      "Upload speed affects how quickly you can send data out, which matters for video calls, cloud backups and sharing large files.",
      "Latency is the delay in a connection. Lower latency is helpful for real-time activities such as gaming and calls.",
      "Household demand adds up. Several people streaming, working and gaming at once need more capacity than one person browsing.",
      "Your own Wi-Fi setup matters too: router placement, age and the number of devices can limit performance independent of the plan.",
    ],
    benefits: [
      { t: "Support for everyday life", d: "Reliable broadband helps with streaming, schoolwork, remote work, telehealth and staying in touch." },
      { t: "Room for multiple users", d: "A plan sized for your household can reduce slowdowns when several people are online." },
      { t: "Smart-home readiness", d: "Cameras, thermostats and voice assistants all depend on a steady connection." },
      { t: "More plan choices", d: "Understanding your needs lets you compare tiers without overpaying for capacity you will not use." },
    ],
    considerations: [
      { t: "Advertised speeds are typically maximums", d: "Providers often describe speeds as up to a certain rate. Actual results vary." },
      { t: "More is not always better", d: "A higher tier can cost more and may not noticeably improve a light-use household." },
      { t: "Fees and terms", d: "Look at equipment charges, installation fees, contract length, and the price after any promotion ends." },
      { t: "Technology type matters", d: "Two plans with the same advertised speed can behave differently on different technologies." },
    ],
    who: [
      { t: "Anyone comparing plan tiers", d: "People unsure how much speed their home actually needs." },
      { t: "Families and shared households", d: "Homes where many devices and users compete for capacity." },
      { t: "Remote and hybrid workers", d: "Professionals who depend on stable video calls and cloud applications." },
    ],
    availability: [
      "Which broadband technologies are offered at your address",
      "Which speed tiers each provider makes available in your location",
      "Provider promotions, which vary by region and time",
      "Building or property restrictions on installation",
      "Network upgrades that may add new options over time",
    ],
    faqs: [
      { q: "How much speed do I need?", a: "It depends on the number of people and devices, what you do online, and whether you work from home. We can talk through your household and help you decide which questions to ask providers. We do not guarantee any speed result." },
      { q: "Why is my speed lower than advertised?", a: "Advertised speeds are usually maximum or up-to figures. Wi-Fi conditions, device capability, network congestion and wiring all affect real results." },
      { q: "Is broadband the same as fiber?", a: "No. Fiber is one kind of broadband. Cable, fixed wireless, DSL and satellite can also be broadband." },
      { q: "Does Total Tech Net set prices?", a: "No. Providers set their own plans and prices, which can change. Always confirm current terms with the provider before enrolling." },
    ],
  },
  {
    slug: "new-internet-connections",
    image: "/images/house.jpg",
    icon: "new",
    title: "New Internet Connections",
    card: "Get assistance with the steps involved in setting up internet service at a new or newly occupied address.",
    metaTitle: "New Internet Connection Help",
    metaDescription:
      "Moving or setting up a new home? Learn what to prepare, what to ask, and how Total Tech Net can assist you in exploring a new internet connection.",
    eyebrow: "New Internet Connections",
    heroTitle: "Setting Up Internet at a New Address",
    heroIntro:
      "A move or a first apartment comes with plenty to organize. Internet shouldn't be the confusing part. Here is what to prepare and how we can help you get oriented.",
    overviewTitle: "How new connection assistance works",
    overview: [
      "Setting up internet at a new address usually means working out which providers serve that location, which connection types are available, what each plan costs and when installation can happen. These details can differ even between neighboring buildings.",
      "Total Tech Net offers independent assistance for people in this situation. You can call, tell us your situation and preferences, and we will help you explore options and, where applicable, the next steps with a provider's enrollment or connection process.",
      "Final service agreements, installation, billing and technical support are handled by the provider you select unless we disclose a separate documented arrangement.",
    ],
    howTitle: "A practical checklist",
    how: [
      "Confirm your move-in date and full service address, including unit number, as early as you can.",
      "Check whether your lease, HOA or property manager has rules about installation or preferred providers.",
      "Decide how many people and devices will use the connection and what they will do online.",
      "Ask each provider about installation scheduling, equipment, fees, contract length and the regular price after promotions.",
      "Plan for the gap: if your preferred installation date is later than move-in, ask about options, because lead times vary.",
      "Keep written confirmation of the plan terms and installation appointment.",
    ],
    benefits: [
      { t: "One place to start", d: "Rather than searching in every direction, begin with a conversation about your situation." },
      { t: "Better questions", d: "Know what to ask providers about fees, timing and terms." },
      { t: "Time awareness", d: "Understand that installation lead times can vary and plan around your move date." },
      { t: "Plain-English explanations", d: "Get help with unfamiliar terms like ONT, DOCSIS, gateway and data caps." },
    ],
    considerations: [
      { t: "Installation timing is the provider's", d: "Appointment availability is set by the provider and can fill up around busy moving periods." },
      { t: "Existing equipment", d: "A prior tenant's equipment may or may not be usable. Providers have their own rules." },
      { t: "Building rules", d: "Some properties restrict outdoor equipment or wiring changes." },
      { t: "Contracts and credit checks", d: "Some providers may require a credit check or a deposit. Ask in advance." },
    ],
    who: [
      { t: "People moving homes", d: "Households relocating across town or across the country." },
      { t: "First-time renters and buyers", d: "People setting up service for the first time." },
      { t: "Anyone switching providers", d: "Customers considering a change who want to understand the steps." },
    ],
    availability: [
      "The exact service address, including unit or apartment number",
      "Provider service boundaries and construction status",
      "Installation capacity and appointment calendars",
      "Property or landlord permissions",
      "Equipment already present at the location",
    ],
    faqs: [
      { q: "How early should I start looking for internet?", a: "As soon as you know your new address. Installation lead times vary by provider and season, so starting early gives you more flexibility." },
      { q: "Can Total Tech Net schedule my installation?", a: "Installation is performed by the provider. Where applicable, we can assist with the provider's enrollment or connection process, but scheduling is subject to the provider's availability and terms." },
      { q: "Is there a fee for calling Total Tech Net?", a: "Please ask when you call. We will explain how our business works, including how we may be compensated by providers, before you decide on any next step." },
      { q: "What if I need help with an existing account?", a: "For billing, outages, technical support or cancellations on an existing account, contact your provider directly. We are not the official support department of any provider." },
    ],
  },
  {
    slug: "internet-options",
    image: "/images/switch.jpg",
    icon: "options",
    title: "Internet Options Guide",
    card: "Compare connection types side by side and learn which questions to ask before choosing a provider.",
    metaTitle: "Internet Connection Types Compared",
    metaDescription:
      "Compare fiber, cable, fixed wireless, DSL and satellite internet. Learn the strengths and trade-offs of each connection type and how to choose.",
    eyebrow: "Connection Types",
    heroTitle: "Internet Connection Types, Compared",
    heroIntro:
      "Fiber, cable, wireless, DSL and satellite each work differently. This guide lays out the trade-offs in plain language so you can choose what to explore.",
    overviewTitle: "Why connection type matters",
    overview: [
      "The advertised plan name tells you only part of the story. The underlying technology influences upload performance, how consistent the connection feels at busy times, how installation works and which providers are even available at your address.",
      "This page offers a neutral overview. It is general information, not a recommendation of any specific provider, and availability and details vary by location.",
      "If you would like to talk it through, Total Tech Net can help you narrow down what to explore based on your household.",
    ],
    howTitle: "The main connection types",
    how: [
      "Fiber: transmits data as light through glass strands. Often chosen for capacity and upload performance where available.",
      "Cable: uses coaxial lines also used for TV. Widely available, with capacity shared across a neighborhood segment.",
      "Fixed wireless and cellular home internet: reaches your home over radio signals. Setup can be simple, and performance depends on signal and network capacity.",
      "DSL: uses telephone lines. Available in some areas where other options are limited, with performance that typically depends on distance from provider equipment.",
      "Satellite: connects through orbiting satellites. May be an option in remote areas, with characteristics that differ by system and provider.",
    ],
    benefits: [
      { t: "Match tech to habits", d: "Heavy uploaders and video-call-heavy households may weigh upload capacity more than streamers do." },
      { t: "Know the trade-offs", d: "Every technology has strengths and limits. Seeing them together helps cut through marketing." },
      { t: "Ask sharper questions", d: "Use the checklist below when talking with any provider." },
      { t: "Avoid overbuying", d: "Understanding your needs helps avoid paying for capacity you will not use." },
    ],
    considerations: [
      { t: "Questions to ask any provider", d: "What technology reaches my address? What is the monthly price after promotions end? What equipment, installation and activation fees apply? Is there a contract or early termination fee? Are there data limits or network management policies?" },
      { t: "Do not rely on one number", d: "Download speed is just one metric. Upload, latency, consistency and reliability all contribute to how a connection feels." },
      { t: "Prices change", d: "Pricing and promotions vary by provider, region and time. Confirm before enrolling." },
      { t: "Availability changes", d: "Providers expand their networks over time, so options can improve." },
    ],
    who: [
      { t: "First-time shoppers", d: "People who want a clear overview before comparing plans." },
      { t: "People comparing providers", d: "Households choosing between two or three available choices." },
      { t: "Those considering a switch", d: "Customers wondering whether a different technology may suit them better." },
    ],
    availability: [
      "Your exact address, since technologies vary block by block",
      "Which providers have built networks in your area",
      "Whether your property allows new installation",
      "Network capacity at the local level",
      "Seasonal or promotional availability",
    ],
    faqs: [
      { q: "Which connection type is best?", a: "There is no universal best. It depends on what is available at your address, your household's needs and your budget. We can help you think through the trade-offs." },
      { q: "Can I choose any technology I want?", a: "Only those offered at your address. Availability is determined by providers and varies by location." },
      { q: "Do you recommend a specific provider?", a: "Total Tech Net is independent and does not claim to represent any specific provider. Where we may receive compensation for referrals, we say so on our Advertiser Disclosure page." },
      { q: "Where can I check my own account or outage?", a: "Contact your provider directly. We are not an internet service provider and do not provide account-specific support." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
