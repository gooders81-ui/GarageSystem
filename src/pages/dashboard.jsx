import {
  FaCar,
  FaMoneyBillWave,
  FaUsers,
  FaClipboardList,
} from "react-icons/fa";

const cards = [
  {
    title: "Today's Revenue",
    value: "£2,486",
    icon: <FaMoneyBillWave />,
    colour: "#22c55e",
  },
  {
    title: "Vehicles In",
    value: "8",
    icon: <FaCar />,
    colour: "#3b82f6",
  },
  {
    title: "Open Jobs",
    value: "14",
    icon: <FaClipboardList />,
    colour: "#f97316",
  },
  {
    title: "Technicians",
    value: "5 / 6",
    icon: <FaUsers />,
    colour: "#8b5cf6",
  },
];

export default function Dashboard() {
  return (
    <>
      <h1 style={{ marginBottom: 30 }}>Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: 20,
        }}
      >
        {cards.map((card) => (
          <div
            key={card.title}
            style={{
              background: "white",
              borderRadius: 16,
              padding: 20,
              boxShadow: "0 8px 20px rgba(0,0,0,.06)",
            }}
          >
            <div
              style={{
                fontSize: 28,
                color: card.colour,
                marginBottom: 12,
              }}
            >
              {card.icon}
            </div>

            <h2>{card.value}</h2>

            <p style={{ color: "#666" }}>{card.title}</p>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 35,
          background: "white",
          padding: 25,
          borderRadius: 16,
          boxShadow: "0 8px 20px rgba(0,0,0,.06)",
        }}
      >
        <h2>Today's Jobs</h2>

        <br />

        <table width="100%">
          <tbody>
            <tr>
              <td>08:00</td>
              <td>Ford Fiesta</td>
              <td>Annual Service</td>
              <td>Ray</td>
            </tr>

            <tr>
              <td>09:30</td>
              <td>VW Golf</td>
              <td>MOT Test</td>
              <td>Paul</td>
            </tr>

            <tr>
              <td>11:00</td>
              <td>BMW 320d</td>
              <td>Brake Pads</td>
              <td>Chris</td>
            </tr>

            <tr>
              <td>14:00</td>
              <td>Audi A4</td>
              <td>Diagnostics</td>
              <td>Mike</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}