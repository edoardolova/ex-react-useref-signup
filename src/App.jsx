import { useState } from 'react'
import './App.css'

const specializations = [
  'Full Stack',
  'Frontend',
  'Backend'
]
function App() {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    password: '',
    specialization: specializations[0],
    exp: 0,
    about: ''
  })

  function checkFormValidity(formDataToCheck){
    for (const key in formDataToCheck) {
      const element = formDataToCheck[key];
      if (key === 'exp') {
        if (element < 0) {
          return false
        }
      }
      else{
        if (element.trim().length <= 0) {
          return false
        }
      }
    }
    return true
  }

  function onSubmit(e){
    e.preventDefault()
    if (checkFormValidity(formData)) {
      console.log(formData)
    }
    else{
      console.log('campi non compilati correttamente')
    }
  }

  return (
    <>
      <div className="container">
        <h1 className='text-center py-4 mb-3'>Candidarsi non è mai stato così semplice</h1>
        <form className="row g-3"  onSubmit={e => onSubmit(e)}>
          <div className="col-12 col-md-6">
            <label className="form-label">Nome completo</label>
            <input type="text" value={formData.name} onChange={e => setFormData({...formData,name:e.target.value})} className="form-control" id="name" placeholder="Paolo Rossi"/>
          </div>
          <div className="col-12 col-md-6">
            <label  className="form-label">Username</label>
            <input type="text" value={formData.username} onChange={e => setFormData({...formData,username:e.target.value})} className="form-control" id="username" placeholder="paolone30"/>
          </div>
          <div className="col-12 col-md-6">
            <label  className="form-label">Password</label>
            <input type="password" value={formData.password} onChange={e => setFormData({...formData,password:e.target.value})} className="form-control" id="inputPassword4"/>
          </div>
          <div className="col-8 col-md-4">
            <label  className="form-label">Specializzazione</label>
            <select id="inputState" onChange={e => setFormData({...formData,specialization:e.target.value})} className="form-select">
              {
                specializations.map((specialization) => {
                  return(
                    <option key={specialization}>{specialization}</option>
                  )
                })
              }
            </select>
          </div>
          <div className="col-4 col-md-2">
            <label className="form-label">Exp. (anni)</label>
            <input type="number" value={formData.exp} onChange={e => setFormData({...formData,exp:Number(e.target.value)})} className="form-control" id="exp"/>
          </div>
          <div className="col-12">
            <label  className="form-label">Parlaci di te</label>
            <textarea  className="form-control" value={formData.about} onChange={e => setFormData({...formData,about:e.target.value})} id="about" placeholder="Ho inziato a programmare..."/>
          </div>
          <div className="col-12">
            <button type="submit" className="btn btn-primary">Sign in</button>
          </div>
        </form>
      </div>
    </>
  )
}

export default App
