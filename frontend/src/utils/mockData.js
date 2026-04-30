export const mockOrders = [
    {
        id: "ORD-1001",
        customer: "Rahul Sharma",
        phone: "+91 98765 43210",
        address: "123, Metro Heights, Sector 45",
        area: "Gurugram",
        status: "Pending",
        paymentType: "COD",
        amount: 450,
        timestamp: "10 mins ago",
        employee: null,
    },
    {
        id: "ORD-1002",
        customer: "Amit Verma",
        phone: "+91 87654 32109",
        address: "Flat 402, Green Valley Apartments",
        area: "Delhi Cantt",
        status: "Picked up",
        paymentType: "Prepaid",
        amount: 1200,
        timestamp: "25 mins ago",
        employee: "EMP-001",
    },
    {
        id: "ORD-1003",
        customer: "Siddharth Malhotra",
        phone: "+91 76543 21098",
        address: "H-45, Lajpat Nagar III",
        area: "South Delhi",
        status: "Delivered",
        paymentType: "Prepaid",
        amount: 890,
        timestamp: "1 hour ago",
        employee: "EMP-003",
    },
    {
        id: "ORD-1004",
        customer: "Priya Singh",
        phone: "+91 65432 10987",
        address: "B-12, Rohini Sector 11",
        area: "North Delhi",
        status: "Cancelled",
        paymentType: "COD",
        amount: 550,
        timestamp: "2 hours ago",
        employee: "EMP-002",
    }
];

export const mockEmployees = [
    {
        id: "EMP-001",
        name: "Vikram Malhotra",
        status: "Online",
        photo: "https://i.pravatar.cc/150?u=EMP-001",
        rating: 4.8,
        deliveries: 154,
        earnings: 45000,
        incentives: 5200,
        role: "Rider",
        lastLocation: { lat: 28.6139, lng: 77.2090 }
    },
    {
        id: "EMP-002",
        name: "Sunil Kumar",
        status: "Offline",
        photo: "https://i.pravatar.cc/150?u=EMP-002",
        rating: 4.5,
        deliveries: 112,
        earnings: 32000,
        incentives: 2100,
        role: "Rider",
        lastLocation: { lat: 28.5355, lng: 77.3910 }
    },
    {
        id: "EMP-003",
        name: "Deepak Rawat",
        status: "Online",
        photo: "https://i.pravatar.cc/150?u=EMP-003",
        rating: 4.9,
        deliveries: 210,
        earnings: 58000,
        incentives: 6500,
        role: "Rider",
        lastLocation: { lat: 28.7041, lng: 77.1025 }
    }
];

export const stats = [
    { label: "Total Orders", value: "1,284", change: "+12.5%", trend: "up" },
    { label: "Active Deliveries", value: "48", change: "+5.2%", trend: "up" },
    { label: "Online Employees", value: "32", change: "-2.1%", trend: "down" },
    { label: "Total Revenue", value: "₹4.2L", change: "+18.7%", trend: "up" }
];
