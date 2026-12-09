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
    //examLink: "https://share.gemini.google/5CqSElskwFF0",

    // 🗓️ SCHEDULE (Format: YYYY-MM-DDTHH:MM:SS)
    // Make sure to use military time (24-hour format)
    startDateTime: "2026-12-31T09:00:00",
    endDateTime: "2026-12-31T11:00:00",

    // ⏳ DURATION (in minutes)
    examDurationMinutes: 120,

    // 📝 DISPLAY DETAILS (These appear on the screen)
    examName: "Engineering Eligibility Examination",
    examCode: "EEE002",
    examDateText: "31 December 2026",
    examTimeText: "09:00 AM to 11:00 AM"
};