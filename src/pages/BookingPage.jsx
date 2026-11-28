import BookingForm from "../componenets/BookingForm.jsx"

export default function BookingPage({ availableTimes, dispatch, submitForm }) {

  return (
    <>
      <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm}/>
    </>
  )
}