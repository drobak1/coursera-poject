import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function BookingForm({ availableTimes, dispatch, submitForm }) {

  const navigate = useNavigate()
  const today = new Date().toISOString().split("T")[0];

  const [ time, setTime ] = useState(availableTimes[0]);
  const [ numOfGuests, setNumOfGuests ] = useState("1")
  const [ occasion, setOccasion ] = useState("");
  const [ date, setDate ] = useState(today)
  // const [ reservation, setReservation ] = useState(null);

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




  return (
    <>
      <div className="content-wrapper-booking">
        <div className="page">
          <h1 className="h1-booking-form">Book Now</h1>
          <form className="booking-form" aria-label="Booking form">
            <label htmlFor="res-date">Choose date</label>
              <input type="date" id="res-date" value={date} onChange={(e) => {
                setDate(e.target.value)}}
              />
              <label htmlFor="res-time">Choose time</label>
              <select id="res-time" value={time} onChange={(e) => setTime(e.target.value)}>
                  {availableTimes.map((time) => <option key={time} value={time}>{time}</option>)}

              </select>
              <label htmlFor="guests">Number of guests</label>
              <input type="number" placeholder="1" min="1" max="10" id="guests" value={numOfGuests} onChange={(e) => {
                setNumOfGuests(e.target.value);
              }} />
              <label htmlFor="occasion">Occasion</label>
              <select id="occasion" placeholder="Select occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                  <option>No special occasion</option>
                  <option>Birthday</option>
                  <option>Anniversary</option>
              </select>
              <input type="submit" value="Make Your reservation"  aria-label="Make Your reservation submit " disabled={!date} onClick={handleSubmit}></input>
          </form>
        </div>
      </div>
    </>
  )
}