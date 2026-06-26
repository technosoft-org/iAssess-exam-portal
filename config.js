/* ==========================================
   ⚙️ EXAM CONFIGURATION SETTINGS
   ========================================== */

const CONFIG = {
    // 🔐 CREDENTIALS
    correctID: "NTC980320",      // User ID
    correctOTEP: "20031998",     // Password

    // ⚡ FORCE LIVE MODE (Overrides Schedule)
    // "enable"  = Exam is OPEN NOW (ignores Date & Time below).
    // "disable" = Exam follows the Date & Time strictly.
    forceLiveMode: "disable",

    // 📸 PHOTO SECURITY SETTINGS
    // "enable"  = Photo capture is MANDATORY to sign in.
    // "disable" = Photo capture is HIDDEN and NOT required.
    photoCapture: "enable",

    // 🔗 EXAM LINKS
    examLink: "https://gemini.google.com/share/b8355d5230b3?skid=7fe7e049-e173-409c-a278-ec4de95cf011",

    // 🗓️ SCHEDULE (Format: YYYY-MM-DDTHH:MM:SS)
    // Make sure to use military time (24-hour format)
    startDateTime: "2026-07-26T09:00:00",
    endDateTime: "2026-07-26T11:00:00",

    // ⏳ DURATION (in minutes)
    examDurationMinutes: 120,

    // 📝 DISPLAY DETAILS (These appear on the screen)
    examName: "Engineering Eligibility Examination",
    examCode: "EEE002",
    examDateText: "26 July 2026",
    examTimeText: "09:00 AM to 11:00 AM"
};