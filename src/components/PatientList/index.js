import React, {useState} from 'react'

function PatientList({
  patients,
  assignDoctor,
  deletePatient,
  setEditingPatient,
}) {
  const [search, setSearch] = useState('')

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="card">
      <h2 className="heading">👨‍⚕️ Patient List</h2>
      <img
        src="https://img.icons8.com/color/96/000000/hospital-room.png"
        alt="Patients"
        className="form-img"
      />

      <input
        className="searchInput"
        placeholder="🔍 Search by name..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Contact</th>
            <th>Problem</th>
            <th>Doctor</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.gender}</td>
              <td>{p.contact}</td>
              <td>{p.problem}</td>
              <td>
                {p.doctor ? (
                  <>
                    <span className="badge">{p.doctor}</span>
                    <button onClick={() => assignDoctor(p.id, null)}>
                      Change
                    </button>
                  </>
                ) : (
                  <select onChange={e => assignDoctor(p.id, e.target.value)}>
                    <option value="">Assign Doctor</option>
                    <option>Dr. Smith (Cardiology -heart)</option>
                    <option>
                      Dr. Patel (Neurology -brain and nervous system)
                    </option>
                    <option>Dr. Khan (Orthopedics -bones and joints)</option>
                    <option>Dr. Reddy (Gastroenterology)</option>
                  </select>
                )}
              </td>
              <td>
                <button onClick={() => setEditingPatient(p)}>✏️ Edit</button>
                <button onClick={() => deletePatient(p.id)}>🗑️ Delete</button>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan="7">No patients found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default PatientList
