import { useEffect, useRef, useState } from 'react'
import './App.css'

const specializations = [
  'Full Stack',
  'Frontend',
  'Backend'
]

const letters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = `!@#$%^&*()-_=+[]{}|;:'",.<>?/\\\`~`;


function App() {
  const formSectionRef = useRef();
  const initialForm = {
    name: '',
    username: '',
    password: '',
    specialization: '',
    exp: 0,
    about: ''
  };

  const [formData, setFormData] = useState(initialForm);

  const nameRef = useRef('');
  const specializationRef = useRef('');
  const expRef = useRef(0);


  function checkFormValidity(data) {
    if (data.exp < 0) return false;
    if (data.name.trim().length === 0) return false;
    if (data.about.trim().length < 100 || data.about.trim().length > 1000) return false;

    return true;
  }


  function onSubmit(e){
    e.preventDefault();

    const submissionData = {
      name: nameRef.current.value,
      specialization: specializationRef.current.value,
      exp: expRef.current.value,
      username: formData.username,
      password: formData.password,
      about: formData.about
    };

    if (!checkFormValidity(submissionData)) {
      console.log("ampi non compilati correttamente");
      return;
    }

    console.log("dati inviati:", submissionData);
    reset()
  }


  function isValidUsername(username) {
    return (
      username.length >= 6 &&
      !username.includes(" ") &&
      [...username].every(char => letters.includes(char) || numbers.includes(char))
    );
  }

  function isValidPassword(password) {
    return (
      password.length >= 8 &&
      [...password].some(char => letters.includes(char)) &&
      [...password].some(char => numbers.includes(char)) &&
      [...password].some(char => symbols.includes(char))
    );
  }

  function isValidAbout(about) {
    return about.trim().length >= 100 && about.trim().length <= 1000;
  }

  useEffect(()=>{
    nameRef.current.select()
  },[])

  function scrollToForm(){
    formSectionRef.current.scrollIntoView({behavior: 'smooth'})
  }

  function reset(){
    nameRef.current.value = '';
    specializationRef.current.value='';
    expRef.current.value=0;
    setFormData(initialForm);
  }



  return (
    <>
      <div className="container">
        <h1 className='text-center py-4 mb-3'>Candidarsi non è mai stato così semplice</h1>
        <form className="row g-3 mb-5" ref={formSectionRef}  onSubmit={e => onSubmit(e)}>
          {/* name  */}
          <div className="col-12 col-md-6">
            <label className="form-label">Nome completo</label>
            <input required type="text" ref={nameRef} className="form-control" id="name" placeholder="Paolo Rossi"/>
          </div>
          {/* username  */}
          <div className="col-12 col-md-6">
            <label className="form-label" >
              Username
            </label>
            <input 
              type="text" 
              value={formData.username} 
              onChange={e => setFormData({...formData,username:e.target.value})} 
                className={`form-control ${isValidUsername(formData.username) ? "is-valid" : "is-invalid" }`}
              id="username" 
              placeholder="6+ caratteri alfanumerici senza spazi"
            />
          </div>
          {/* password  */}
          <div className="col-12 col-md-6">
            <label  className="form-label">Password</label>
            <input type="password"
              placeholder='8+ caratteri, 1 lettera, 1 numero e 1 simbolo'
              value={formData.password} 
              onChange={e => setFormData({...formData,password:e.target.value})} 
              id="inputPassword4"
              className={`form-control ${isValidPassword(formData.password) ? "is-valid" : "is-invalid" }`} 
            />
          </div>
          {/* specialization  */}
          <div className="col-8 col-md-4">
            <label  className="form-label">Specializzazione</label>
            <select id="inputState" ref={specializationRef} className="form-select">
              {
                specializations.map((specialization) => {
                  return(
                    <option key={specialization}>{specialization}</option>
                  )
                })
              }
            </select>
          </div>
          {/* exp  */}
          <div className="col-4 col-md-2">
            <label className="form-label">Exp. (anni)</label>
            <input type="number" ref={expRef} className="form-control" id="exp"/>
          </div>
          {/* about  */}
          <div className="col-12">
            <label  className="form-label">Parlaci di te</label>
            <textarea  
              className={`form-control  ${isValidAbout(formData.about) ? "is-valid" : "is-invalid" }`}
              value={formData.about} 
              onChange={e => setFormData({...formData,about:e.target.value})} 
              id="about" 
              placeholder="tra i 100 e 1000 caratteri"/>
          </div>
          <div className="col-12 d-flex">
            <button type="submit" className="btn btn-success ms-auto me-3">Sign in</button>
            <button type='button' onClick={reset} className="btn btn-danger me-auto">Reset</button>
          </div>
        </form>
      </div>
      <div style={{backgroundColor:'black', height: '150vh'}}>

      <div className='position-fixed' style={{bottom:'5%', right:'5%'}}>
        <button className='btn btn-primary' onClick={scrollToForm}>Torna al form</button>
      </div>
      </div>
    </>
  )
}

export default App
