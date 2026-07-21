/**
 * @file routesData.js
 * @description Dataset containing all 15 official college bus routes, stop sequences, geographic coordinates, 
 * timing benchmarks, assigned driver info, and student/faculty capacity metrics.
 * 
 * FUTURE DEVELOPERS: To add or edit a route, add an entry to the `COLLEGE_BUS_ROUTES` array.
 * Ensure each stop has valid `lat`, `lng`, `stopName`, `estimatedMinutesFromStart`, and `sequenceOrder`.
 */

export const COLLEGE_NAME = "Apex University of Technology";
export const ALLOWED_EMAIL_DOMAIN = "@college.edu";

/**
 * Central Campus GPS Coordinates (Destination hub for all buses)
 */
export const CAMPUS_HUB = {
  name: "Main Campus Central Hub",
  lat: 12.9716,
  lng: 77.5946
};

/**
 * List of 15 Comprehensive College Bus Routes
 */
export const COLLEGE_BUS_ROUTES = [
  {
    id: "route-01",
    routeNumber: "Bus #01",
    routeName: "North Suburban Express",
    driverName: "Rajesh Kumar",
    driverPhone: "+91 98765 43210",
    busRegistration: "KA-01-EQ-1001",
    totalStudents: 48,
    totalFaculty: 5,
    capacity: 55,
    status: "active", // active | inactive | completed
    isDriverOnline: false, // Updated dynamically when driver presses Start Trip
    stops: [
      { id: "s-101", stopName: "Yelahanka Junction", lat: 13.1007, lng: 77.5963, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-102", stopName: "Kogilu Cross", lat: 13.0850, lng: 77.6010, sequenceOrder: 2, estimatedMinutesFromStart: 8 },
      { id: "s-103", stopName: "Hebbal Flyover", lat: 13.0358, lng: 77.5970, sequenceOrder: 3, estimatedMinutesFromStart: 20 },
      { id: "s-104", stopName: "RT Nagar Post Office", lat: 13.0210, lng: 77.5950, sequenceOrder: 4, estimatedMinutesFromStart: 28 },
      { id: "s-105", stopName: "Mekhri Circle", lat: 13.0070, lng: 77.5850, sequenceOrder: 5, estimatedMinutesFromStart: 35 },
      { id: "s-106", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 6, estimatedMinutesFromStart: 48 }
    ]
  },
  {
    id: "route-02",
    routeNumber: "Bus #02",
    routeName: "East Tech Corridor",
    driverName: "Suresh Babu",
    driverPhone: "+91 98765 43211",
    busRegistration: "KA-01-EQ-1002",
    totalStudents: 52,
    totalFaculty: 4,
    capacity: 60,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-201", stopName: "Whitefield ITPL Main Gate", lat: 12.9857, lng: 77.7330, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-202", stopName: "Marathahalli Bridge", lat: 12.9562, lng: 77.7019, sequenceOrder: 2, estimatedMinutesFromStart: 15 },
      { id: "s-203", stopName: "HAL Airport Road", lat: 12.9610, lng: 77.6530, sequenceOrder: 3, estimatedMinutesFromStart: 28 },
      { id: "s-204", stopName: "Indiranagar 100ft Road", lat: 12.9784, lng: 77.6408, sequenceOrder: 4, estimatedMinutesFromStart: 40 },
      { id: "s-205", stopName: "MG Road Metro Station", lat: 12.9756, lng: 77.6066, sequenceOrder: 5, estimatedMinutesFromStart: 50 },
      { id: "s-206", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 6, estimatedMinutesFromStart: 60 }
    ]
  },
  {
    id: "route-03",
    routeNumber: "Bus #03",
    routeName: "South Tech City",
    driverName: "Venkatesh Murthy",
    driverPhone: "+91 98765 43212",
    busRegistration: "KA-01-EQ-1003",
    totalStudents: 45,
    totalFaculty: 6,
    capacity: 55,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-301", stopName: "Electronic City Toll", lat: 12.8452, lng: 77.6602, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-302", stopName: "Silk Board Signal", lat: 12.9172, lng: 77.6228, sequenceOrder: 2, estimatedMinutesFromStart: 18 },
      { id: "s-303", stopName: "BTM Layout 2nd Stage", lat: 12.9166, lng: 77.6101, sequenceOrder: 3, estimatedMinutesFromStart: 27 },
      { id: "s-304", stopName: "Jayanagar 4th Block", lat: 12.9299, lng: 77.5826, sequenceOrder: 4, estimatedMinutesFromStart: 38 },
      { id: "s-305", stopName: "Lalbagh West Gate", lat: 12.9507, lng: 77.5848, sequenceOrder: 5, estimatedMinutesFromStart: 46 },
      { id: "s-306", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 6, estimatedMinutesFromStart: 55 }
    ]
  },
  {
    id: "route-04",
    routeNumber: "Bus #04",
    routeName: "West Highway Connect",
    driverName: "Mohammed Rizwan",
    driverPhone: "+91 98765 43213",
    busRegistration: "KA-01-EQ-1004",
    totalStudents: 49,
    totalFaculty: 3,
    capacity: 55,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-401", stopName: "Kengeri Satellite Town", lat: 12.9090, lng: 77.4800, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-402", stopName: "Rajarajeshwari Nagar Gate", lat: 12.9270, lng: 77.5180, sequenceOrder: 2, estimatedMinutesFromStart: 12 },
      { id: "s-403", stopName: "Nayana Halli", lat: 12.9450, lng: 77.5350, sequenceOrder: 3, estimatedMinutesFromStart: 22 },
      { id: "s-404", stopName: "Vijayanagar Bus Station", lat: 12.9650, lng: 77.5350, sequenceOrder: 4, estimatedMinutesFromStart: 32 },
      { id: "s-405", stopName: "Majestic City Railway Station", lat: 12.9780, lng: 77.5690, sequenceOrder: 5, estimatedMinutesFromStart: 42 },
      { id: "s-406", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 6, estimatedMinutesFromStart: 50 }
    ]
  },
  {
    id: "route-05",
    routeNumber: "Bus #05",
    routeName: "Bannerghatta Residential",
    driverName: "Anand Swamy",
    driverPhone: "+91 98765 43214",
    busRegistration: "KA-01-EQ-1005",
    totalStudents: 50,
    totalFaculty: 2,
    capacity: 55,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-501", stopName: "Gottigere Signal", lat: 12.8590, lng: 77.5930, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-502", stopName: "Arekere Mico Layout", lat: 12.8880, lng: 77.5980, sequenceOrder: 2, estimatedMinutesFromStart: 10 },
      { id: "s-503", stopName: "IIM Bangalore Main Gate", lat: 12.8980, lng: 77.6010, sequenceOrder: 3, estimatedMinutesFromStart: 18 },
      { id: "s-504", stopName: "Dairy Circle", lat: 12.9370, lng: 77.6020, sequenceOrder: 4, estimatedMinutesFromStart: 30 },
      { id: "s-505", stopName: "Shanti Nagar Bus Stand", lat: 12.9550, lng: 77.5960, sequenceOrder: 5, estimatedMinutesFromStart: 40 },
      { id: "s-506", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 6, estimatedMinutesFromStart: 48 }
    ]
  },
  {
    id: "route-06",
    routeNumber: "Bus #06",
    routeName: "HSR & Sarjapur Ring",
    driverName: "Prakash Nayak",
    driverPhone: "+91 98765 43215",
    busRegistration: "KA-01-EQ-1006",
    totalStudents: 47,
    totalFaculty: 5,
    capacity: 55,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-601", stopName: "Sarjapur Wipro Gate", lat: 12.9100, lng: 77.6850, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-602", stopName: "HSR BDA Complex", lat: 12.9120, lng: 77.6380, sequenceOrder: 2, estimatedMinutesFromStart: 15 },
      { id: "s-603", stopName: "Agara Lake Park", lat: 12.9230, lng: 77.6470, sequenceOrder: 3, estimatedMinutesFromStart: 25 },
      { id: "s-604", stopName: "Koramangala 5th Block", lat: 12.9350, lng: 77.6200, sequenceOrder: 4, estimatedMinutesFromStart: 35 },
      { id: "s-605", stopName: "Richmond Town Circle", lat: 12.9600, lng: 77.6000, sequenceOrder: 5, estimatedMinutesFromStart: 45 },
      { id: "s-606", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 6, estimatedMinutesFromStart: 52 }
    ]
  },
  {
    id: "route-07",
    routeNumber: "Bus #07",
    routeName: "Kalyan Nagar & HRBR Link",
    driverName: "Devadas Shetty",
    driverPhone: "+91 98765 43216",
    busRegistration: "KA-01-EQ-1007",
    totalStudents: 44,
    totalFaculty: 4,
    capacity: 50,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-701", stopName: "Kalyan Nagar Bus Depot", lat: 13.0280, lng: 77.6390, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-702", stopName: "Banaswadi Railway Station", lat: 13.0080, lng: 77.6260, sequenceOrder: 2, estimatedMinutesFromStart: 12 },
      { id: "s-703", stopName: "Lingarajapuram Bridge", lat: 13.0010, lng: 77.6150, sequenceOrder: 3, estimatedMinutesFromStart: 20 },
      { id: "s-704", stopName: "Frazer Town Mosque", lat: 12.9900, lng: 77.6080, sequenceOrder: 4, estimatedMinutesFromStart: 30 },
      { id: "s-705", stopName: "Commercial Street Cross", lat: 12.9800, lng: 77.6020, sequenceOrder: 5, estimatedMinutesFromStart: 38 },
      { id: "s-706", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 6, estimatedMinutesFromStart: 45 }
    ]
  },
  {
    id: "route-08",
    routeNumber: "Bus #08",
    routeName: "Malleshwaram & Rajajinagar",
    driverName: "Narasimha Rao",
    driverPhone: "+91 98765 43217",
    busRegistration: "KA-01-EQ-1008",
    totalStudents: 51,
    totalFaculty: 4,
    capacity: 58,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-801", stopName: "Yeshwanthpur Railway Station", lat: 13.0230, lng: 77.5500, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-802", stopName: "Malleshwaram 18th Cross", lat: 13.0090, lng: 77.5680, sequenceOrder: 2, estimatedMinutesFromStart: 10 },
      { id: "s-803", stopName: "Rajajinagar 1st Block", lat: 12.9950, lng: 77.5550, sequenceOrder: 3, estimatedMinutesFromStart: 20 },
      { id: "s-804", stopName: "Basaveshwaranagar Water Tank", lat: 12.9830, lng: 77.5400, sequenceOrder: 4, estimatedMinutesFromStart: 30 },
      { id: "s-805", stopName: "Okalipuram Signal", lat: 12.9780, lng: 77.5630, sequenceOrder: 5, estimatedMinutesFromStart: 40 },
      { id: "s-806", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 6, estimatedMinutesFromStart: 48 }
    ]
  },
  {
    id: "route-09",
    routeNumber: "Bus #09",
    routeName: "JPL & Bellandur Belt",
    driverName: "Kishore Gowda",
    driverPhone: "+91 98765 43218",
    busRegistration: "KA-01-EQ-1009",
    totalStudents: 46,
    totalFaculty: 5,
    capacity: 55,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-901", stopName: "Bellandur EcoSpace", lat: 12.9260, lng: 77.6800, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-902", stopName: "Kadubeesanahalli Signal", lat: 12.9350, lng: 77.6950, sequenceOrder: 2, estimatedMinutesFromStart: 12 },
      { id: "s-903", stopName: "Domlur Flyover", lat: 12.9600, lng: 77.6380, sequenceOrder: 3, estimatedMinutesFromStart: 26 },
      { id: "s-904", stopName: "Trinity Circle", lat: 12.9730, lng: 77.6160, sequenceOrder: 4, estimatedMinutesFromStart: 38 },
      { id: "s-905", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 5, estimatedMinutesFromStart: 45 }
    ]
  },
  {
    id: "route-10",
    routeNumber: "Bus #10",
    routeName: "Electronic City Phase 2 Direct",
    driverName: "Sunil Dutt",
    driverPhone: "+91 98765 43219",
    busRegistration: "KA-01-EQ-1010",
    totalStudents: 43,
    totalFaculty: 3,
    capacity: 50,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-1001", stopName: "Biocon Park E-City Phase 2", lat: 12.8340, lng: 77.6780, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-1002", stopName: "Bommanahalli Junction", lat: 12.9080, lng: 77.6250, sequenceOrder: 2, estimatedMinutesFromStart: 20 },
      { id: "s-1003", stopName: "Madivala Checkpost", lat: 12.9240, lng: 77.6180, sequenceOrder: 3, estimatedMinutesFromStart: 28 },
      { id: "s-1004", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 4, estimatedMinutesFromStart: 40 }
    ]
  },
  {
    id: "route-11",
    routeNumber: "Bus #11",
    routeName: "Peenya Industrial & Jalahalli",
    driverName: "Harish Chandra",
    driverPhone: "+91 98765 43220",
    busRegistration: "KA-01-EQ-1011",
    totalStudents: 49,
    totalFaculty: 2,
    capacity: 55,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-1101", stopName: "Jalahalli Cross Metro", lat: 13.0470, lng: 77.5250, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-1102", stopName: "Peenya 1st Stage", lat: 13.0290, lng: 77.5180, sequenceOrder: 2, estimatedMinutesFromStart: 10 },
      { id: "s-1103", stopName: "Goraguntepalya Flyover", lat: 13.0180, lng: 77.5450, sequenceOrder: 3, estimatedMinutesFromStart: 20 },
      { id: "s-1104", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 4, estimatedMinutesFromStart: 42 }
    ]
  },
  {
    id: "route-12",
    routeNumber: "Bus #12",
    routeName: "KR Puram & Ramamurthy Nagar",
    driverName: "Manjunath Prasad",
    driverPhone: "+91 98765 43221",
    busRegistration: "KA-01-EQ-1012",
    totalStudents: 47,
    totalFaculty: 4,
    capacity: 55,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-1201", stopName: "KR Puram Hanging Bridge", lat: 13.0030, lng: 77.6780, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-1202", stopName: "Ramamurthy Nagar Underpass", lat: 13.0150, lng: 77.6650, sequenceOrder: 2, estimatedMinutesFromStart: 10 },
      { id: "s-1203", stopName: "TC Palya Gate", lat: 13.0200, lng: 77.6800, sequenceOrder: 3, estimatedMinutesFromStart: 18 },
      { id: "s-1204", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 4, estimatedMinutesFromStart: 45 }
    ]
  },
  {
    id: "route-13",
    routeNumber: "Bus #13",
    routeName: "Basavanagudi & VV Puram",
    driverName: "Subramaniam V",
    driverPhone: "+91 98765 43222",
    busRegistration: "KA-01-EQ-1013",
    totalStudents: 50,
    totalFaculty: 5,
    capacity: 58,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-1301", stopName: "Bull Temple Road", lat: 12.9420, lng: 77.5680, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-1302", stopName: "VV Puram Food Street", lat: 12.9500, lng: 77.5750, sequenceOrder: 2, estimatedMinutesFromStart: 8 },
      { id: "s-1303", stopName: "Corporation Circle", lat: 12.9650, lng: 77.5880, sequenceOrder: 3, estimatedMinutesFromStart: 18 },
      { id: "s-1304", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 4, estimatedMinutesFromStart: 25 }
    ]
  },
  {
    id: "route-14",
    routeNumber: "Bus #14",
    routeName: "Hebbal Outer Ring Road Express",
    driverName: "Ganesh Hegde",
    driverPhone: "+91 98765 43223",
    busRegistration: "KA-01-EQ-1014",
    totalStudents: 46,
    totalFaculty: 3,
    capacity: 52,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-1401", stopName: "Nagavara Lake Junction", lat: 13.0420, lng: 77.6100, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-1402", stopName: "Manyata Tech Park Gate 1", lat: 13.0450, lng: 77.6220, sequenceOrder: 2, estimatedMinutesFromStart: 8 },
      { id: "s-1403", stopName: "Hennur Cross", lat: 13.0250, lng: 77.6320, sequenceOrder: 3, estimatedMinutesFromStart: 18 },
      { id: "s-1404", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 4, estimatedMinutesFromStart: 38 }
    ]
  },
  {
    id: "route-15",
    routeNumber: "Bus #15",
    routeName: "Central City & MG Road Express",
    driverName: "Tariq Mahmood",
    driverPhone: "+91 98765 43224",
    busRegistration: "KA-01-EQ-1015",
    totalStudents: 48,
    totalFaculty: 6,
    capacity: 55,
    status: "active",
    isDriverOnline: false,
    stops: [
      { id: "s-1501", stopName: "Ulsoor Lake Circle", lat: 12.9810, lng: 77.6180, sequenceOrder: 1, estimatedMinutesFromStart: 0 },
      { id: "s-1502", stopName: "Mayo Hall Junction", lat: 12.9730, lng: 77.6090, sequenceOrder: 2, estimatedMinutesFromStart: 10 },
      { id: "s-1503", stopName: "Cubbon Park Metro", lat: 12.9770, lng: 77.5950, sequenceOrder: 3, estimatedMinutesFromStart: 20 },
      { id: "s-1504", stopName: "Main Campus Central Hub", lat: 12.9716, lng: 77.5946, sequenceOrder: 4, estimatedMinutesFromStart: 28 }
    ]
  }
];
