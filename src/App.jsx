import { useEffect, useState } from "react";
import { fetchTickets, updateTicketStatus } from "./api";
import "./App.css";

const statusOptions = ["Open", "In progress", "Resolved"];

const App = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [savingId, setSavingId] = useState(null);
  const [saveError, setSaveError] = useState(null);


  // Runs once, when the page first loads
  useEffect(() => {

    const loadTickets = async () => {
      const data = await fetchTickets();
      setTickets(data);
      setLoading(false);
    }

    loadTickets();
  }, []);



  //! Called when the user picks a new status for a ticket
  async function handleStatusChange(ticketId, newStatus) {
    setSavingId(ticketId);
    setSaveError(null);

    try {
      const updatedTicket = await updateTicketStatus(ticketId, newStatus);

      setTickets((currentTickets) =>
        currentTickets.map((ticket) =>
          ticket.id === ticketId ? updatedTicket : ticket
        )
      );
    } catch (error) {
      setSaveError({
        ticketId: ticketId,
        newStatus: newStatus,
        message: error.message,
      });
    } finally {
      setSavingId(null);
    }
  }


  //! Retry = run the same save again with the same values
   const handleRetry = () => {
    handleStatusChange(saveError.ticketId, saveError.newStatus);
  }


  //! filter tickets based on the selected status
  const visibleTickets = filter === "All" ? tickets : tickets.filter((ticket) => ticket.status === filter);


  //! loading state
  if (loading) {
    return <p>Loading tickets...</p>;
  }

  return (
    <div className="app">
      <h1>Support Tickets</h1>

      <div className="filter-row">
        <label htmlFor="status-filter">Filter by status: </label>
        <select
          id="status-filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {saveError && (
        <div className="error-box" role="alert">
          <p>
            Ticket #{saveError.ticketId} could not be changed to "
            {saveError.newStatus}". {saveError.message}
          </p>
          <button onClick={handleRetry} disabled={savingId !== null}>
            Retry
          </button>
        </div>
      )}

      {visibleTickets.length === 0 ? (
        <p className="empty-message">No tickets with status "{filter}".</p>
      ) : (
        <ul className="ticket-list">
          {visibleTickets.map((ticket) => (
            <li key={ticket.id} className="ticket">
              <span className="ticket-id">#{ticket.id}</span>
              <span className="ticket-title">{ticket.title}</span>

              {savingId === ticket.id && (
                <span className="saving-text">Saving...</span>
              )}

              <select
                aria-label={`Status for ticket ${ticket.id}`}
                value={ticket.status}
                disabled={savingId === ticket.id}
                onChange={(e) => handleStatusChange(ticket.id, e.target.value)}
              >
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

}

export default App;