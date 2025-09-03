import React, {useState, useEffect} from 'react'

function PatientForm({addPatient, editingPatient}) {
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    contact: '',
    problem: '',
  })

  useEffect(() => {
    if (editingPatient) {
      setForm(editingPatient)
    }
  }, [editingPatient])

  const handleChange = e => {
    setForm({...form, [e.target.id]: e.target.value})
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (
      !form.name ||
      !form.age ||
      !form.gender ||
      !form.contact ||
      !form.problem
    ) {
      alert('All fields are required!')
      return
    }
    addPatient(form)
    setForm({name: '', age: '', gender: '', contact: '', problem: ''})
  }

  return (
    <div className="card">
      <h2>{editingPatient ? '✏️ Edit Patient' : '📝 Register Patient'}</h2>
      <img
        src="https://img.icons8.com/color/96/000000/doctor-male.png"
        alt="Doctor"
        className="form-img"
      />
      <form onSubmit={handleSubmit}>
        <input
          id="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Patient Name"
        />
        <input
          id="age"
          value={form.age}
          onChange={handleChange}
          placeholder="Age"
          type="number"
        />
        <select id="gender" value={form.gender} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>
        <input
          id="contact"
          value={form.contact}
          onChange={handleChange}
          placeholder="Contact"
        />
        <input
          id="problem"
          value={form.problem}
          onChange={handleChange}
          placeholder="Problem"
        />
        <button type="submit">
          {editingPatient ? 'Update Patient' : 'Register Patient'}
        </button>
      </form>
    </div>
  )
}

export default PatientForm
