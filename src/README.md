# Support Ticket Dashboard

A small Support Ticket Dashboard built using React.js and Vite for the RSVR Technologies ReactJS Development Internship assignment.

## Features

- Load and display tickets using a mock API.
- Filter tickets by Open, In Progress and Resolved status.
- Update ticket status using a dropdown.
- Handle failed save attempts with an error message.
- Retry saving the status successfully.
- Keyboard-friendly buttons and dropdowns.

## Starting Ticket Data

| ID | Title | Status |
|---|---|---|
| 101 | Invoice PDF fails to download | Open |
| 102 | Update billing contact | In Progress |
| 103 | Duplicate confirmation email | Resolved |

## How to Run

Make sure Node.js is installed.


npm install
npm run dev

Open the local URL shown in the terminal (usually http://localhost:5173).

## How to Test Failed Save and Retry

1. Open the application.
2. Change ticket 101 status from Open to In Progress.
3. Click Save. The first attempt will fail intentionally.
4. An error message will appear, and the saved status will remain Open.
5. Click Retry. The status will now be updated to In Progress.
6. Check the filters to verify the updated status.

**Note:** Reloading the page resets the failed save test.


## AI Tool Usage

- **ChatGPT:** Used to understand the project requirements and plan the implementation.
- **Claude:** Used for coding guidance and improving the CSS design.
- My original CSS is commented out in the code for reference.

I manually checked the main features, including ticket loading, filtering, status updates, failed save handling and retry functionality.