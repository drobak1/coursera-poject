import React, { useState, useReducer } from "react";
import { Routes, Route, Link } from "react-router";
import LandingPage from "./pages/LandingPage";
import Header from "./componenets/Header";
import Footer from "./componenets/Footer";
import BookingPage from "./pages/BookingPage";
import { fetchAPI, submitAPI } from "./api/fetchApi";
import ConfirmedBooking from "./pages/ConfirmedBooking";

function initializeTimes() {
  const today = new Date();
  return fetchAPI(today);
}

function updateTimes(state, action) {
  return fetchAPI(action);
}

function submitForm(formData) {
  if (formData) return submitAPI(formData);
  return null;
}

export default function App() {


  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    null,
    initializeTimes
  );


  return(
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={ <LandingPage /> }/>

          <Route path="/booking" element={<BookingPage availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm}/> } />
          <Route path="/confirmed-booking" element={<ConfirmedBooking />} />


        </Routes>
      </main>
      <Footer />
    </>
  );
}