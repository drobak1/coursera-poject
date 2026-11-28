import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function BookingForm({ availableTimes, dispatch, submitForm }) {

  const navigate = useNavigate()
  const today = new Date().toLocaleDateString("sv-SE");

  const [ time, setTime ] = useState(availableTimes[0]);
  const [ numOfGuests, setNumOfGuests ] = useState("1")
  const [ occasion, setOccasion ] = useState("");
  const [ date, setDate ] = useState(today);
  const [ reserv, setReserv ] = useState();
  const [ numErr, setNumErr ] = useState(false)
  const [ dateErr, setDateErr ] = useState(false)
  const [ validSubmit, setValidSubmit ] = useState()

  function handleSubmit(e) {
    e.preventDefault();
    const reservation = {
      time,
      numOfGuests,
      occasion,
      date
    }
    if(submitForm(reservation)) navigate("/confirmed-booking");
  }

  useEffect(() => {
    const newDate = new Date(date);
    dispatch(newDate);
  }, [date] )

  useEffect(() => {
    canSubmit();

  },[dateErr, numErr]);

  useEffect(() => {
    setTime((previousTime) => {
      if (availableTimes.includes(previousTime)) {
        return previousTime;
      }

      return availableTimes[0] ?? "";
    });
  }, [availableTimes]);


  const validateNumOfGuests = (num) => {
    const value = Number(num);

    const isValid =
      Number.isInteger(value) &&
      value >= 1 &&
      value <= 10;

    setNumErr(!isValid);

    return isValid;
  }

  const isValidDate = (date) => {
    const today = new Date().toLocaleDateString("sv-SE");

    if(!(date >= today)) return setDateErr(true);

    return setDateErr(false);
  };

  const canSubmit = () => {
    if(!dateErr && !numErr) return setValidSubmit(true)
    return setValidSubmit(false)
  }


  return (
    <>
      <div className="content-wrapper-booking">
        <div className="page">
          <h1 className="h1-booking-form">Book Now</h1>
          <form className="booking-form" aria-label="Booking form" onSubmit={handleSubmit}>
            <label htmlFor="res-date">Choose date</label>
              <input type="date" id="res-date" required min={today} value={date} 
              onChange={(e) => {
                setDate(e.target.value)}}
              onBlur={() => isValidDate(date)}

              />
              {dateErr && <p>Date cannot be in the past</p>}
              <label htmlFor="res-time">Choose time</label>
              <select id="res-time" value={time} onChange={(e) => setTime(e.target.value)}>
                  {availableTimes.map((time) => <option key={time} value={time}>{time}</option>)}

              </select>
              <label htmlFor="guests">Number of guests</label>
              <input type="number" id="guests" required placeholder="1" min="1" max="10" step="1" value={numOfGuests} 
                  onChange={(e) => {
                    setNumOfGuests(e.target.value);
                  }}
                  onBlur={() => validateNumOfGuests(numOfGuests)} />
                  {numErr && <p>Number of guests can be 1 - 10</p>}
              <label htmlFor="occasion">Occasion</label>
              <select id="occasion" placeholder="Select occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                  <option>No special occasion</option>
                  <option>Birthday</option>
                  <option>Anniversary</option>
              </select>
              <input type="submit" value="Make Your reservation"  aria-label="Submit your reservation " disabled={!validSubmit} ></input>
          </form>
        </div>
      </div>
    </>
  )
}