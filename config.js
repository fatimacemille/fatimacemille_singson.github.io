/* EDIT THIS FILE to personalize your website.
   Keep the quotes. Leave a value as "" if you don't have it yet. */
const CONFIG = {
  name: "Fatima Cemille M. Singson",
  photo: "photo.jpg",
  email: "singson.fatimacemille@gmail.com",
  linkedin: "",    // full link, starting with https://
  onlinejobs: "",  // full link, starting with https://

  /* Certificates: put the image (JPG or PNG, not PDF) in this folder, then add one line below.
     { image: "my-certificate.jpg", title: "Course name", details: "Issuer, month and year" },
     Cover signatures or ID numbers before adding it. */
  certificates: [
    { image: "certificate-va-course.jpg", title: "Ultimate VA Course, Certificate of Completion", details: "Kurso.ph, December 25, 2026." },
    { image: "evidence-zppsu.jpg", title: "On-the-Job Training, Certificate of Completion", details: "ZPPSU Guidance Counseling and Testing Services Office. 493 hours, February 10 to June 4, 2026." },
    { image: "evidence-shoporama.jpg", title: "On-the-Job Training, Certificate of Completion", details: "Shop-O-Rama Group of Companies, MIS Office. 243 hours, July 17 to August 30, 2024." }
  ],

  /* Evidence for each project. Put image files in this folder, then list them, e.g.
     hyperwash: [ { image: "hyperwash-summary.png", caption: "Recreated sales summary with sample data" } ]
     For a link instead of an image:  { link: "https://...", caption: "Sample inventory sheet" }
     Never upload real customer, student or business data. */
  evidence: {
    hyperwash: [ { image: "evidence-hyperwash.png", caption: "Monthly sales collection, expense and summary sheet in Google Sheets. Private details are hidden." } ],
    koolits: [
      { image: "evidence-koolits-stocks.png", caption: "Used stocks record with items, quantities, amounts and totals. Contents are blurred." },
      { image: "evidence-koolits-sales.png", caption: "Monthly tracking sheet for sales, expenses and cup sizes. Contents are blurred." }
    ],
    zppsu: [ { image: "evidence-zppsu.jpg", caption: "Certificate of Completion: 493 OJT hours, February 10 to June 4, 2026." } ],
    shoporama: [ { image: "evidence-shoporama.jpg", caption: "Certificate of Completion: 243 OJT hours, July 17 to August 30, 2024." } ]
  }
};
