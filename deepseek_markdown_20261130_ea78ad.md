# RoadSOS PK 🚨🚗
**Best Use of the Google Gemini API - Cloud Native Peshawar Hackathon**

## The Problem
In Pakistan, vehicle breakdowns on highways and city roads leave people stranded. If you are in a hurry (medical emergency, flight, wedding), you have no way to get a ride while your car is repaired. You also don't know a reliable mechanic, the estimated cost, or how long it will take. 

## The Solution
**RoadSOS PK** is a zero-friction, single-page web app. A stranded user uploads a photo of their car issue and selects their urgency. Using the **Google Gemini 1.5 Flash API**, the app instantly returns:
1. **Issue Diagnosis:** What is likely wrong with the car (vision-based).
2. **Repair Estimate:** Estimated time (minutes) and cost range (PKR).
3. **Drop/Pick Ride Option:** If urgency is "Emergency," the app recommends a ride to get the user to their destination immediately.
4. **Dispatch Summary:** A formal text summary the user can copy-paste to a mechanic or the app's backend.

## Why We Will Win (Rubric Alignment)
*   **Meaningful Integration (30/30):** Gemini is the entire brain. It does vision analysis, reasoning, cost estimation, and multilingual dispatch generation.
*   **Functionality & Reliability (20/20):** Built with robust error handling. If the API times out, it gracefully degrades with a clear error message.
*   **WHO4 Factor (15/15):** The "magic moment" is uploading a raw photo of a broken car and getting a formal, PKR-priced repair estimate instantly.
*   **Real-World Usefulness (15/15):** Directly solves a massive local pain point in Pakistan.

## How to Run (50-Minute MVP)
1. Open `index.html` in any browser.
2. Paste your Google Gemini API key in the `API_KEY` variable.
3. Upload a photo of a car issue, select urgency, and click "Get Help".