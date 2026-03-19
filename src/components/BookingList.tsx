"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { removeBooking } from "@/redux/features/bookSlice";

export default function BookingList() {
  const bookItems = useSelector(
    (state: RootState) => state.bookSlice.bookItems
  );
  const dispatch = useDispatch();

  if (bookItems.length === 0) {
    return <p>No Venue Booking</p>;
  }

  return (
    <div className="space-y-4">
      {bookItems.map((item, idx) => (
        <div
          key={idx}
          className="p-4 border border-gray-300 rounded-lg space-y-1"
        >
          <p>Name: {item.nameLastname}</p>
          <p>Tel: {item.tel}</p>
          <p>Venue: {item.venue}</p>
          <p>Date: {item.bookDate}</p>
          <button
            className="mt-2 px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            onClick={() => dispatch(removeBooking(item))}
          >
            Cancel Booking
          </button>
        </div>
      ))}
    </div>
  );
}
