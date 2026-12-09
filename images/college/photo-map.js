(() => {
  const photos = {
    campus: "images/college/matched/campus-exterior.jpg",
    principal: "images/college/matched/principal-portrait.jpg",
    teachers: "images/college/matched/teacher-group.jpg",
    classroom: "images/college/matched/classroom-students.jpg",
    science: "images/college/matched/science-lab-students.jpg",
    chemistry: "images/college/matched/chemistry-lab.jpg",
    computers: "images/college/matched/computer-lab.jpg",
    library: "images/college/matched/library-reading-room.jpg",
    bookshelves: "images/college/matched/library-bookshelves.jpg",
    cafeteria: "images/college/matched/cafeteria-lunch.jpg",
    basketball: "images/college/matched/basketball-game.jpg",
    soccer: "images/college/matched/soccer-match.jpg",
    volleyball: "images/college/matched/volleyball-match.jpg",
    relay: "images/college/commons/003-annual-sports-meet-photo.jpg",
    sportsDay: "images/college/commons/112-sports-week.jpg",
    tugOfWar: "images/college/matched/tug-of-war.jpg",
    chess: "images/college/matched/chess-tournament.jpg",
    bloodDonation: "images/college/matched/blood-donation.jpg",
    cleanup: "images/college/matched/community-cleanup.jpg",
    cleanWater: "images/college/matched/clean-water-project.jpg",
    conservation: "images/college/matched/youth-conservation.jpg",
    museum: "images/college/matched/museum-field-trip.jpg",
    bus: "images/college/matched/school-bus-trip.jpg",
    artwork: "images/college/matched/student-art-exhibition.jpg",
    dance: "images/college/matched/school-dance-performance.jpg",
    annualDay: "images/college/matched/annual-day-school.jpg",
    drama: "images/college/matched/school-drama.jpg",
    band: "images/college/commons/113-stage-band.jpg",
    scienceFair: "images/college/matched/science-fair.jpg",
    scienceShow: "images/college/commons/027-celebration.jpg",
    debate: "images/college/matched/mock-trial.jpg",
    bookFair: "images/college/matched/book-fair.jpg",
    assembly: "images/college/commons/007-assembly.jpg",
    award: "images/college/commons/009-award-winners.jpg",
    awareness: "images/college/commons/010-awareness-rallies-photo.jpg",
    parentMeeting: "images/college/commons/085-parent-teacher-meeting-photo.jpg",
    alumni: "images/college/commons/002-alumni-photo.jpg",
    auditorium: "images/college/commons/105-seating-area.jpg",
    studentLife: "images/college/commons/114-student-life-photo.jpg",
    sportsCrowd: "images/college/commons/112-sports-week.jpg",
    profiles: [
      "images/college/matched/principal-portrait.jpg",
      "images/college/matched/teacher-group.jpg",
      "images/college/matched/classroom-students.jpg",
      "images/college/commons/002-alumni-photo.jpg",
    ],
    studentPortraits: [
      "images/college/matched/classroom-students.jpg",
      "images/college/matched/science-lab-students.jpg",
      "images/college/matched/computer-lab.jpg",
      "images/college/matched/library-reading-room.jpg",
    ],
    studentVideos: [
      "images/college/matched/classroom-students.jpg",
      "images/college/matched/science-lab-students.jpg",
      "images/college/matched/computer-lab.jpg",
    ],
  };
  const map = {};
  const assign = (image, labels) => {
    labels.forEach((label) => {
      map[label] = photos[image];
    });
  };

  assign("campus", [
    "Campus facilities photo",
    "Campus photo",
    "Hero photograph",
    "Main building",
  ]);
  assign("principal", ["Chairman photo", "Principal photo"]);
  assign("teachers", [
    "Faculty group photo",
    "Leadership council photo",
    "Teachers Day photo",
  ]);
  assign("classroom", [
    "Accounting class",
    "Business seminar",
    "Business visits photo",
    "Case study session",
    "Classroom",
    "Management class photo",
    "Our students",
    "Orientation Program photo",
    "Smart classroom",
    "Smart classrooms photo",
  ]);
  assign("studentPortraits", ["Student photo"]);
  assign("computers", ["Computer lab", "Computer lab photo"]);
  assign("science", [
    "Science lab photo",
    "Science & business clubs photo",
    "Science centre",
  ]);
  assign("chemistry", [
    "Chemistry lab",
    "Physics lab",
    "Science lab",
    "Science labs photo",
  ]);
  assign("scienceFair", ["Science and Business Fair photo", "Science fair"]);
  assign("library", [
    "Group study",
    "Late study",
    "Librarian desk",
    "Library",
    "Library photo",
    "Reading hall",
    "Study corner",
  ]);
  assign("bookshelves", [
    "Book shelves",
    "Newspaper rack",
    "Reference section",
  ]);
  assign("bookFair", ["Book fair"]);
  assign("cafeteria", [
    "Canteen",
    "Canteen photo",
    "Festival food",
    "Fresh snacks",
    "Healthy menu",
    "Kitchen",
    "Lunch break",
    "Lunch stop",
    "Tea counter",
  ]);
  assign("basketball", ["Basketball", "House teams", "Team huddle"]);
  assign("soccer", ["Football final", "Football match", "Sports ground"]);
  assign("volleyball", ["Volleyball"]);
  assign("soccer", ["Sports ground photo"]);
  assign("relay", ["Annual Sports Meet photo", "Relay race"]);
  assign("sportsDay", [
    "Cheering crowd",
    "Long jump",
    "March past",
    "Sports day",
    "Sports photo",
    "Sports week",
    "Table tennis",
    "Warm up",
  ]);
  assign("tugOfWar", ["Tug of war"]);
  assign("chess", ["Chess"]);
  assign("bloodDonation", [
    "Blood Donation Camp photo",
    "Blood donation photo",
    "Health & safety photo",
    "Scouts & Red Cross photo",
  ]);
  assign("cleanup", ["Clean-up drives photo"]);
  assign("cleanWater", ["Clean water"]);
  assign("conservation", [
    "Campfire",
    "Hill walk",
  ]);
  assign("museum", [
    "Annual picnic photo",
    "Educational tours photo",
    "Excursion",
    "Friends together",
    "Group photo",
    "Guide talk",
    "Museum visit",
    "Science trips photo",
  ]);
  assign("bus", ["Bus ride", "Return journey", "Transport photo"]);
  assign("artwork", ["Art & photography photo"]);
  assign("dance", [
    "Farewell",
    "Farewell Program photo",
    "In action",
    "Music & dance photo",
    "Opening dance",
  ]);
  assign("annualDay", [
    "Annual day",
    "Celebration",
    "Cultural fest",
    "Dashain Cultural Program photo",
    "Highlights",
  ]);
  assign("drama", ["Backstage", "Behind the scenes", "Drama"]);
  assign("band", ["Closing song", "Music Fest photo", "Music fest", "Stage band"]);
  assign("scienceShow", ["Audience"]);
  assign("debate", [
    "Debate & public speaking photo",
    "Quiz & journalism photo",
  ]);
  assign("assembly", ["Assembly"]);
  assign("award", ["Award winners", "Medal ceremony", "Prize giving"]);
  assign("awareness", ["Awareness rallies photo"]);
  assign("parentMeeting", ["Parent Teacher Meeting photo"]);
  assign("alumni", ["Alumni photo"]);
  assign("auditorium", ["Seating area"]);
  assign("studentLife", ["Student life photo"]);
  assign("teachers", ["Chief guest", "Guests"]);
  assign("cleanup", ["Community outreach photo"]);
  assign("sportsCrowd", ["Team moment"]);
  assign("classroom", ["Preparation"]);
  assign("profiles", ["Photo"]);
  assign("studentVideos", ["Student video / photo"]);

  window.COLLEGE_PHOTO_MAP = Object.freeze(map);
})();
