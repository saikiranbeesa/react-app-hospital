import React, {useState, useEffect} from 'react'
import PatientForm from './components/PatientForm'
import PatientList from './components/PatientList'
import './App.css'

function App() {
  const [patients, setPatients] = useState([])
  const [editingPatient, setEditingPatient] = useState(null)

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('patients')) || []
    setPatients(saved)
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('patients', JSON.stringify(patients))
  }, [patients])

  const addPatient = patient => {
    if (editingPatient) {
      setPatients(
        patients.map(p =>
          p.id === editingPatient.id
            ? {...patient, id: p.id, doctor: p.doctor}
            : p,
        ),
      )
      setEditingPatient(null)
    } else {
      setPatients([...patients, {...patient, id: Date.now(), doctor: null}])
    }
  }

  const assignDoctor = (id, doctor) => {
    setPatients(patients.map(p => (p.id === id ? {...p, doctor} : p)))
  }

  const deletePatient = id => {
    setPatients(patients.filter(p => p.id !== id))
  }

  return (
    <div className="container">
      <h1 className="title">🏥 Hospital Patient Management</h1>
      <div className="layout">
        <PatientForm addPatient={addPatient} editingPatient={editingPatient} />
        <PatientList
          patients={patients}
          assignDoctor={assignDoctor}
          deletePatient={deletePatient}
          setEditingPatient={setEditingPatient}
        />
      </div>
    </div>
  )
}

export default App
