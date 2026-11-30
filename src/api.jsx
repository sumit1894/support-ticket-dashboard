
//!  Given database. 
let tickets = [
    { id: 101, title: "Invoice PDF fails to download", status: "Open" },
    { id: 102, title: "Update billing contact", status: "In progress" },
    { id: 103, title: "Duplicate confirmation email", status: "Resolved" },
];


//! so the very first save always fails.
let hasFailedOnce = false;


//! wait function to simulate network latency
function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

//! fetch all tickets from the database [ GET /tickets ]
export const fetchTickets = async () => {
    await wait(800);
    return tickets;
}



//! update/patch the status of a specific ticket [ PUT /tickets/:id ]
export const updateTicketStatus = async (id, newStatus) => {
  await wait(600);

  // fail once to simulate a network error
  if (!hasFailedOnce) {
    hasFailedOnce = true;
    throw new Error("Could not save the status. Please try again.");
  }

  // update the ticket status in the database
  tickets = tickets.map((ticket) =>
    ticket.id === id ? { ...ticket, status: newStatus } : ticket
  );

  return tickets.find((ticket) => ticket.id === id);
}



