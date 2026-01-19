const { useState } = React;

export function EventRSVPForm () {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [numAttending, setNumAttending] = useState('')
  const [dietPreference, setDietPreference] = useState('')
  const [additionalGuests, setAdditionalGuests] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleNumInput = (e) => {
    setNumAttending(e.target.value)
  }

  const handleAdditionalGuests = (e) => {
    console.log(e.target.checked)
    setAdditionalGuests(!additionalGuests)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }


  return (
    <div className='form-wrap'>
      <h1>RSVP Form</h1>
      <form method='post' onSubmit={handleSubmit}>
      <div className='section'>
        <label className='data-entry'>
        Name: &nbsp;
        <input 
          type='text' 
          required='true'
          onChange={e => setName(e.target.value)}
        />
        </label>
        <label>
        Email: &nbsp;
        <input 
          type='email' 
          required='true'
          onChange={e => setEmail(e.target.value)}
        />
        </label>
        <label>
        Number of Attendees: &nbsp;
        <input 
          type='number' 
          required='true'
          min='1'
          onChange={handleNumInput}
        />
        </label>
        <label>
        Dietary Prefrences: &nbsp;
        <input 
          type='text' 
          onChange={e => setDietPreference(e.target.value)}
        />
        </label>

        <div className='check-box'>
        <input
          type='checkbox'
          value='Bring Additional Guests'
          checked={additionalGuests}
          onChange={handleAdditionalGuests}
        />
        <span>Bring Additional Guests</span>
        </div>
      </div>
      <button type='submit'>Submit</button>

      <div className='feedback' style={{display:submitted?'block':'none'}}>
      <h3>Form submitted!</h3>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Email</strong> {email}</p>
      <p><strong>Number of Attendees:</strong> {numAttending}</p>
      <p><strong>Dietary Preferences:</strong> {dietPreference}</p>
      <p><strong>Additional Guests:</strong> {additionalGuests?'true':'false'}</p>
      </div>
      </form>
    </div>
  )
}
