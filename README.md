# Mission 5 | Advanced Full Stack Developer

**Learner:** Shubhada Deshmukh  
**Project:** Mission 5, Phase 1 and Phase 2  
**Phase 2 application:** Z Journey Hub  
**Purpose:** Submission overview and evidence guide for the Mission 5 assessment.

## 1. Project overview

Mission 5 involved independent backend development in Phase 1 and collaborative application development in Phase 2. The work demonstrates React, Node.js/Express, MongoDB/Mongoose, GitHub collaboration, Agile delivery, UX feedback, testing and ethical decision-making.

- **Phase 1:** Build a MongoDB-backed auction-data CLI and keyword-search API.
- **Phase 2:** Build one complete frontend-and-backend screen based on the UX prototype. My assigned screen was **Station Details** in Z Journey Hub.

## 2. Source code repositories

- [Phase 1 repository](https://github.com/shubha1994-dev/Mission5-Phase1.git)
- [Phase 2 shared team repository](https://github.com/annaramezoni/Mission-5-phase-2.git)

The Phase 2 repository is a team project. Individual contributions can be traced through pull requests, reviews and commits. The original working branch was named `shubhada-frontend` and was later renamed to `shubhada-station-details` to reflect both frontend and backend work.

## 3. Phase 1: MongoDB auction API

### Requirements and implementation

- Installed MongoDB Community Edition and MongoDB Compass locally.
- Created a Mongoose auction model with `title`, `description`, `start_price` and `reserve_price`.
- Built a Node.js command-line seeding tool to insert and delete sample auction records.
- Built an Express API to search similar auction items by keyword.
- Tested data seeding, MongoDB connectivity and API responses using Postman and browser requests.

### Key evidence

See **Mission5-phase1** evidence and the Phase 1 repository for schema, seed tool, route, local MongoDB and API testing screenshots.

## 4. Phase 2: Z Journey Hub Station Details

### Requirements

Create a mobile Station Details page based on the UX Figma design, with frontend and backend functionality, dynamic station data from MongoDB, navigation, fuel prices, services and a location map.

### My implementation

**Frontend:**
- `M5-frontend/src/pages/StationDetails/StationDetails.jsx`
- `M5-frontend/src/pages/StationDetails/StationDetails.module.css`
- Breadcrumb and Back to Results navigation.
- Dynamic station name, address, opening hours, fuel prices, services and last-updated time.
- Distance passed from Station Results through React Router navigation state.
- Compare navigation and Directions link to Google Maps.
- Shared StationMap integration with a single station marker and page-specific presentation options.

**Backend:**
- `M5-backend/controllers/detailsController.js`
- `M5-backend/routes/details.js`
- Station model and MongoDB station data.
- **Endpoint:** `GET /api/stations/:id`

The frontend reads the `:id` route parameter and requests the matching station record. The endpoint returns station details such as name, address, hours, prices, price update time, services and location. The same page can therefore display different stations without hardcoded station-specific content.

### Shared components and collaboration

- Developed and maintained reusable Buttons variants and Chips for consistent interactions and filtering.
- Reused team components including navigation, footer and StationMap.
- Worked with teammates on shared map presentation and navigation integration rather than duplicating map code.
- Updated seed data for Z Station 1 to include LPG swap as required by the UX design.

### Defensive error handling

Some station records have missing fuel prices, for example `zxPremium: null` on Z U-GO Mount Wellington. Calling `.toFixed(2)` on null originally caused a runtime error. I added null checks and a clear **Not available** fallback, allowing the rest of the station information to remain visible. This is also the subject of my ethical decision-making reflection.

### Testing performed

- Verified MongoDB connectivity and `GET /api/stations/:id` responses.
- Tested multiple station IDs and dynamic rendering.
- Verified fuel prices, services, opening hours, address and updated timestamp.
- Checked navigation from Station Results, Compare and Directions actions.
- Verified shared map rendering and station marker placement.
- Reproduced and fixed the null fuel-price crash using Auckland station data.

## 5. Agile, Design Thinking and teamwork

The team used Jira for task tracking, daily stand-ups, sprint planning, GitHub pull requests and code reviews, and sprint retrospectives. We chose the Agile values **working software over comprehensive documentation** and **responding to change**, and applied **Agile retrospectives** as an additional practice.

For Design Thinking, we used prototype review and iterative developer-to-UX feedback. Examples included navigation clarification, map/list behaviour, page structure, branding, privacy microcopy and shared-component feasibility.

Daily stand-up and sprint planning records are separate evidence. The retrospective honestly notes that some stand-ups exceeded the brief's 15-minute limit and records the team's improvement actions.

## 6. Ethical and legal considerations

The project documents consideration of:
- Transparent handling of missing fuel prices without inventing values.
- Example/demo fuel prices and avoiding misleading representations.
- Optional user location and privacy implications.
- OpenStreetMap attribution, branding/licensing and student-project disclaimers.
- Human review of AI-assisted work.

My individual ethical reflection applies **Rights**, **Utilitarian** and **Justice/Fairness** lenses to the missing fuel-price issue and considers the New Zealand Fair Trading Act 1986. These are considerations and learning evidence, not a legal compliance certification.

## 7. Evidence index

Attach or link the following files in the Mission Submission Form as appropriate:

| Evidence | What it demonstrates |
| --- | --- |
| `Mission5-phase1.docx` / Phase 1 PDF | MongoDB installation, auction model, CLI, API and tests |
| `Mission5-phase21ST.docx` / Phase 2 PDF | Station Details implementation, dynamic features and testing |
| `Mission-5_Agile_Values_and_Practice.pdf` | Two Agile values, retrospective practice, PRs and reviews |
| `Mission-5_Design_Thinking_Prototyping.pdf` | Prototype feedback, UX responses and iteration |
| `Mission 5 Phase 2 Sprint Planning (1).pdf` | Assigned screens, shared-component ownership and team workflow |
| `Mission 5 Phase 1 Sprint Retrospective Updated (1).pdf` | Phase 1 review and improvement commitments |
| `Mission-5_Retrospective.pdf` | Phase 2 retrospective and follow-up improvements |
| `Mission-5_UX_Concerns_and_Suggestions.pdf` | Developer feasibility feedback to UX |
| `ethics-and-law.pdf` | Team-level ethics, privacy, copyright and transparency review |
| `Mission 5 – Ethical Decision-Making Reflection` | Individual ethical lenses and missing-price bug evidence |
| `Mission 5 – Phase 1 & Phase 2.pptx` | Show and Tell presentation material |
| Daily stand-up records and Jira screenshots | Agile meeting and task tracking evidence |
| GitHub pull requests and reviews | Individual contribution, peer review and version control |

## 8. Assessment tasks and submission checklist

- [x] Task 1: Jira task management evidence prepared.
- [x] Task 2: Daily stand-up records available; check required dates, start/end times and blockers.
- [x] Task 3: Agile values, retrospective and Design Thinking evidence prepared.
- [x] Tasks 4–6: Phase 1 local MongoDB, CLI and API evidence prepared.
- [x] Tasks 7–8: UX feasibility input and prototype walkthrough evidence prepared.
- [x] Task 9: Phase 2 Station Details frontend/backend implementation and tests documented.
- [x] Task 10: Show and Tell presentation material prepared.
- [ ] Task 11: Confirm the Mission Submission Form was submitted and save confirmation.
- [ ] Task 12: Confirm the individual Project Review Form was submitted and save confirmation.

**Important documentation checks:** In any older Phase 2 documents/slides, correct the endpoint to `GET /api/stations/:id`; list fuel prices as **Z91, ZX Premium and Diesel** (LPG swap is a service); describe the Details map as showing the selected station's location and fuel-price marker rather than a cheapest badge.

## 9. Running the application locally

Prerequisites: Node.js/npm and a valid MongoDB connection. Keep database credentials in local `.env` files; never commit secrets.

From the repository root:

```bash
cd M5-backend
npm install
npm run dev
```

In a second terminal:

```bash
cd M5-frontend
npm install
npm run dev
```

Open the local frontend URL printed by Vite. The Vite development proxy forwards `/api` requests to the backend at `http://127.0.0.1:5000`. Open Station Results and select a station to navigate to its dynamic Station Details route. Production deployment depends on the team's configured frontend routing and backend URL.

## 10. Submission note

This README is an index and overview. It does not replace the required **Mission Submission Form** or **individual Project Review Form**. Attach the underlying evidence, source-code links and authentic team records as required by the assessment instructions. Ensure statements and screenshots reflect the final committed code.
