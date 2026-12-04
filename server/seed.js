const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const Admin = require('./models/Admin');
const College = require('./models/College');
const Session = require('./models/Session');
const ComplaintType = require('./models/complaintType');
const User = require('./models/User');
const Complaint = require('./models/Complaint');
const Forum = require('./models/Forum');
const bcrypt = require('bcryptjs');

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for seeding...");

        // 1. Seed or Update Admins
        // Week 5: seed the admin passwords hashed, matching the bcrypt
        // hashing now done at registration (routes/adminRoute.js).
        const adminPassword = await bcrypt.hash("12345", 10);
        const universityAdminPassword = await bcrypt.hash("admin123", 10);

        const existingAdmin = await Admin.findOne({ email: "admin@gmail.com" });
        if (!existingAdmin) {
            await Admin.create({
                name: "Administrator",
                email: "admin@gmail.com",
                password: adminPassword
            });
            console.log("Created default admin: admin@gmail.com / 12345");
        } else {
            console.log("Admin admin@gmail.com already exists.");
        }

        const universityAdmin = await Admin.findOne({ email: "admin@university.edu" });
        if (!universityAdmin) {
            await Admin.create({
                name: "Dean of Student Welfare",
                email: "admin@university.edu",
                password: universityAdminPassword
            });
            console.log("Created secondary admin: admin@university.edu / admin123");
        }

        // 2. Clean up junk colleges and seed realistic colleges
        await College.deleteMany({ status: "delete" });
        await College.deleteMany({ name: { $in: ["bullying", "ayush", "aryan", "gb hunj"] } });

        const collegesData = [
            {
                name: "Delhi Technological University (DTU)",
                description: "Premier engineering university recognized for excellence in technical education and research.",
                status: "active"
            },
            {
                name: "Netaji Subhas University of Technology (NSUT)",
                description: "Autonomous university renowned for engineering, technology, and management programs.",
                status: "active"
            },
            {
                name: "Indraprastha Institute of Information Technology (IIIT-Delhi)",
                description: "State university with strong focus on computer science, AI, and research.",
                status: "active"
            },
            {
                name: "Faculty of Technology, University of Delhi",
                description: "Central university engineering wing offering advanced degree programs.",
                status: "active"
            },
            {
                name: "Maharaja Agrasen Institute of Technology (MAIT)",
                description: "Affiliated technical institute known for high placements and industry collaborations.",
                status: "active"
            },
            {
                name: "C. N. B. College",
                description: "Comprehensive undergraduate and postgraduate multidisciplinary college.",
                status: "active"
            },
            {
                name: "CM Science College",
                description: "Eminent institution offering honors courses in physics, chemistry, and mathematics.",
                status: "active"
            }
        ];

        for (const c of collegesData) {
            await College.findOneAndUpdate(
                { name: c.name },
                { $set: c },
                { upsert: true, new: true }
            );
        }
        console.log("Colleges seeded/updated.");

        // 3. Clean up junk sessions and seed realistic cohorts
        await Session.deleteMany({ status: "delete" });
        await Session.deleteMany({ name: { $in: ["bullying", "aryan"] } });

        const sessionsData = [
            { name: "2023-2027", status: "active" },
            { name: "2024-2028", status: "active" },
            { name: "2025-2029", status: "active" },
            { name: "2026-2030", status: "active" },
            { name: "2026-27", status: "active" }
        ];

        for (const s of sessionsData) {
            await Session.findOneAndUpdate(
                { name: s.name },
                { $set: s },
                { upsert: true, new: true }
            );
        }
        console.log("Sessions seeded/updated.");

        // 4. Clean up junk complaint types and seed standard categories
        await ComplaintType.deleteMany({ status: "delete" });
        await ComplaintType.deleteMany({ name: { $in: ["bullying"] } });

        const complaintTypesData = [
            {
                name: "Academic & Examinations",
                description: "Issues regarding grading, examination scheduling, syllabus coverage, and faculty evaluation.",
                status: "active"
            },
            {
                name: "Hostel & Accommodation",
                description: "Complaints related to hostel maintenance, room allocation, cleanliness, and facilities.",
                status: "active"
            },
            {
                name: "Campus Infrastructure & Wi-Fi",
                description: "Network connectivity, classroom air-conditioning, smart board, and lab infrastructure problems.",
                status: "active"
            },
            {
                name: "Library & E-Resources",
                description: "Availability of core textbooks, reference editions, digital journals, and library environment.",
                status: "active"
            },
            {
                name: "Canteen & Food Hygiene",
                description: "Quality of food, dining hygiene, pricing standards, and cafeteria cleanliness.",
                status: "active"
            },
            {
                name: "Water Supply & Sanitation",
                description: "Issues concerning drinking water coolers, washroom sanitation, and water availability.",
                status: "active"
            },
            {
                name: "Transport & Parking",
                description: "University shuttle routes, student vehicle parking, and bus scheduling grievances.",
                status: "active"
            }
        ];

        for (const ct of complaintTypesData) {
            await ComplaintType.findOneAndUpdate(
                { name: ct.name },
                { $set: ct },
                { upsert: true, new: true }
            );
        }
        console.log("Complaint types seeded/updated.");

        // Fetch references for colleges, sessions, and complaint types
        const dtu = await College.findOne({ name: /DTU/i });
        const nsut = await College.findOne({ name: /NSUT/i });
        const iiitd = await College.findOne({ name: /IIIT/i });
        const mait = await College.findOne({ name: /MAIT/i });
        const cnb = await College.findOne({ name: /C. N. B./i });

        const session24 = await Session.findOne({ name: "2024-2028" });
        const session23 = await Session.findOne({ name: "2023-2027" });
        const session25 = await Session.findOne({ name: "2025-2029" });

        const ctAcademic = await ComplaintType.findOne({ name: /Academic/i });
        const ctHostel = await ComplaintType.findOne({ name: /Hostel/i });
        const ctInfra = await ComplaintType.findOne({ name: /Infrastructure/i });
        const ctLibrary = await ComplaintType.findOne({ name: /Library/i });
        const ctCanteen = await ComplaintType.findOne({ name: /Canteen/i });
        const ctWater = await ComplaintType.findOne({ name: /Water/i });
        const ctTransport = await ComplaintType.findOne({ name: /Transport/i });

        // 5. Seed Users
        const usersData = [
            {
                name: "Dev Singh",
                father: "Rajesh Singh",
                email: "dev2@gmail.com",
                mobile: "9876543210",
                gender: "Male",
                dob: "2005-01-15",
                password: "2004",
                sessionId: session24._id,
                collegeId: dtu._id,
                course: "B.Tech Computer Science",
                enrollment: "DTU/2024/CS/104",
                address: "Flat 402, Rohini Sector 9, New Delhi",
                status: "active"
            },
            {
                name: "Aarav Sharma",
                father: "Vikram Sharma",
                email: "aarav.sharma@gmail.com",
                mobile: "9811223344",
                gender: "Male",
                dob: "2004-06-20",
                password: "12345",
                sessionId: session23._id,
                collegeId: nsut._id,
                course: "B.Tech Information Technology",
                enrollment: "NSUT/2023/IT/042",
                address: "House 18, Dwarka Sector 3, New Delhi",
                status: "active"
            },
            {
                name: "Ananya Verma",
                father: "Suresh Verma",
                email: "ananya.verma@gmail.com",
                mobile: "9822334455",
                gender: "Female",
                dob: "2005-09-12",
                password: "12345",
                sessionId: session24._id,
                collegeId: iiitd._id,
                course: "B.Tech AI & Data Engineering",
                enrollment: "IIITD/2024/AI/019",
                address: "Pocket C, Okhla Phase III, New Delhi",
                status: "active"
            },
            {
                name: "Rohan Gupta",
                father: "Manish Gupta",
                email: "rohan.gupta@gmail.com",
                mobile: "9833445566",
                gender: "Male",
                dob: "2004-11-05",
                password: "12345",
                sessionId: session23._id,
                collegeId: mait._id,
                course: "B.Tech Electronics & Communication",
                enrollment: "MAIT/2023/ECE/088",
                address: "B-4, Pitampura, New Delhi",
                status: "active"
            },
            {
                name: "Priya Nair",
                father: "K. R. Nair",
                email: "priya.nair@gmail.com",
                mobile: "9844556677",
                gender: "Female",
                dob: "2003-03-25",
                password: "12345",
                sessionId: session25._id,
                collegeId: cnb._id,
                course: "MBA Business Analytics",
                enrollment: "CNB/2025/MBA/015",
                address: "C-12, Vasant Kunj, New Delhi",
                status: "active"
            }
        ];

        // Week 5: hash the seed users' passwords, matching the bcrypt
        // hashing now done at registration. The plain passwords below
        // are still the login credentials printed at the end of this
        // script. (Re-seeding re-hashes them, which is harmless: each
        // run stores a fresh hash of the same password.)
        for (const u of usersData) {
            u.password = await bcrypt.hash(u.password, 10);
        }

        const seededUsers = [];
        for (const u of usersData) {
            const user = await User.findOneAndUpdate(
                { email: u.email },
                { $set: u },
                { upsert: true, new: true }
            );
            seededUsers.push(user);
        }
        console.log("Users seeded/updated:", seededUsers.length);

        // 6. Seed Complaints across all statuses (Pending, In Progress, Closed, Not Proceed)
        await Complaint.deleteMany({}); // Reset complaints for clean analytics demo

        const complaintsData = [
            {
                userId: seededUsers[0]._id,
                complaintTypeId: ctInfra._id,
                title: "Malfunctioning Air Conditioner in Computer Lab 3",
                description: "The central split AC unit in Lab 3 (Block B) has been malfunctioning for two weeks, causing developer workstations to overheat during practical lab sessions.",
                status: "Closed",
                adminReply: "Maintenance team replaced the cooling compressor and serviced both split AC units. Workstation temperatures are verified stable."
            },
            {
                userId: seededUsers[0]._id,
                complaintTypeId: ctHostel._id,
                title: "Frequent Wi-Fi Disconnections in Hostel Block C",
                description: "Internet signal drops intermittently every 15-20 minutes on the 2nd and 3rd floors of Hostel Block C, disrupting academic research and online submissions.",
                status: "In Progress",
                adminReply: "Campus IT networking team has been deployed to reconfigure access points and replace the faulty PoE switchboard on floor 2."
            },
            {
                userId: seededUsers[1]._id,
                complaintTypeId: ctLibrary._id,
                title: "Shortage of Reference Books for Advanced Algorithms (CS402)",
                description: "Only 2 copies of Introduction to Algorithms (CLRS 4th Edition) are available in the reserved reference section for a cohort of 140 students.",
                status: "Pending",
                adminReply: ""
            },
            {
                userId: seededUsers[2]._id,
                complaintTypeId: ctCanteen._id,
                title: "Overcharging on Packaged Beverages at South Cafeteria",
                description: "Vendors at the South Cafeteria are charging 15% above printed MRP on sealed bottled water and dairy cartons without providing printed bills.",
                status: "Closed",
                adminReply: "Canteen management committee inspected the stall, issued a formal penalty notice, and enforced mandatory electronic POS receipts."
            },
            {
                userId: seededUsers[2]._id,
                complaintTypeId: ctAcademic._id,
                title: "Internal Assessment Mark Discrepancy in DBMS Course",
                description: "My Mid-Semester assignment score was officially recorded as 13/30 instead of 27/30 as confirmed on my physically evaluated answer sheet.",
                status: "In Progress",
                adminReply: "Course coordinator has been notified; the grade sheet re-verification is underway with the department evaluation cell."
            },
            {
                userId: seededUsers[3]._id,
                complaintTypeId: ctWater._id,
                title: "Water Dispenser on Ground Floor Dispensing Lukewarm Water",
                description: "The RO drinking water cooler near Lecture Hall LH-101 has not been cooling water properly during peak afternoon temperatures.",
                status: "Closed",
                adminReply: "Facility team cleaned the water filter cartridges and replaced the thermostat coil. Clean cold drinking water restored."
            },
            {
                userId: seededUsers[3]._id,
                complaintTypeId: ctHostel._id,
                title: "Request for high-wattage induction cookers inside individual hostel rooms",
                description: "Requesting university permission to operate personal electric cooking appliances and high-wattage induction plates in individual rooms.",
                status: "Not Proceed",
                adminReply: "Declined as per University Student Safety Regulation 14.3 due to electrical wiring load safety limits and fire hazard protocols."
            },
            {
                userId: seededUsers[4]._id,
                complaintTypeId: ctTransport._id,
                title: "Morning University Shuttle #6 Delay at Metro Station",
                description: "Bus #6 regularly arrives 25 minutes behind scheduled departure at the Dwarka Mor Metro junction, causing students to be late for 8:45 AM classes.",
                status: "Closed",
                adminReply: "Transport committee modified the feeder route schedule: departure shifted 20 minutes earlier from the terminal starting this Monday."
            },
            {
                userId: seededUsers[1]._id,
                complaintTypeId: ctInfra._id,
                title: "Projector Display Flickering in Seminar Hall 2",
                description: "The ceiling HDMI projector flickers continuously during faculty guest lectures and capstone presentations.",
                status: "Pending",
                adminReply: ""
            }
        ];

        await Complaint.insertMany(complaintsData);
        console.log("Complaints seeded:", complaintsData.length);

        // 7. Seed Discussion Forum
        await Forum.deleteMany({}); // Reset forum posts for clean demo

        const forumData = [
            {
                userId: seededUsers[0]._id,
                title: "Can the Central Library Reading Hall remain open 24/7 during End-Sem Exams?",
                message: "With final exams starting next week, many day-scholars and hostel residents need a quiet, well-lit study environment late at night. Can the ground floor reading hall stay open overnight?",
                reply: "Yes, approved! The Ground Floor Reading Hall will remain open 24/7 starting this Monday through the end of the examination period. Security guards will verify student IDs at entry.",
                replyDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
            },
            {
                userId: seededUsers[1]._id,
                title: "Process and deadlines for Merit-cum-Means University Scholarship 2026",
                message: "Where can we find the prescribed verification forms and income criteria checklist for applying to the annual university merit scholarship?",
                reply: "Detailed guidelines and application forms have been uploaded to the university portal under Downloads > Student Aid. Hard copies can be submitted to Room 104 by November 30.",
                replyDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
            },
            {
                userId: seededUsers[2]._id,
                title: "AI & Robotics Lab Weekend Access for Smart India Hackathon Teams",
                message: "Our capstone team has qualified for the national round of SIH. Can we get lab access and high-performance GPU server access over the upcoming weekend?",
                reply: "Congratulations on qualifying! Please submit your faculty advisor's sign-off slip to the Department Lab Administrator by Thursday 4 PM for biometric weekend access.",
                replyDate: new Date()
            },
            {
                userId: seededUsers[3]._id,
                title: "Gymnasium Evening Timings and Fitness Trainer Availability",
                message: "Could the Sports Council provide the updated morning and evening schedules for the student gymnasium and badminton courts?",
                reply: "",
                replyDate: null
            }
        ];

        await Forum.insertMany(forumData);
        console.log("Forum discussions seeded:", forumData.length);

        console.log("\n========================================================");
        console.log(" Database successfully seeded with realistic GRS data!");
        console.log("========================================================");
        console.log("Admin Credentials:");
        console.log("  Email:    admin@gmail.com (or admin@university.edu)");
        console.log("  Password: 12345           (or admin123)");
        console.log("\nStudent User Credentials:");
        console.log("  1) Email: dev2@gmail.com          | Password: 2004");
        console.log("  2) Email: aarav.sharma@gmail.com  | Password: 12345");
        console.log("  3) Email: ananya.verma@gmail.com  | Password: 12345");
        console.log("========================================================\n");

        process.exit(0);
    } catch (err) {
        console.error("Error seeding database:", err);
        process.exit(1);
    }
}

seedDatabase();
