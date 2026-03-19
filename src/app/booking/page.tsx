"use client";

import { useState } from "react";
import { TextField, Select, MenuItem, Button } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useDispatch } from "react-redux";
import { addBooking } from "@/redux/features/bookSlice";
import type { Dayjs } from "dayjs";

export default function BookingPage() {
  const dispatch = useDispatch();
  const [nameLastname, setNameLastname] = useState("");
  const [tel, setTel] = useState("");
  const [venue, setVenue] = useState("");
  const [bookDate, setBookDate] = useState<Dayjs | null>(null);

  const handleSubmit = () => {
    if (!nameLastname || !tel || !venue || !bookDate) return;
    dispatch(
      addBooking({
        nameLastname,
        tel,
        venue,
        bookDate: bookDate.format("YYYY/MM/DD"),
      })
    );
    setNameLastname("");
    setTel("");
    setVenue("");
    setBookDate(null);
  };

  return (
    <main className="p-8 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-6">Venue Booking</h1>
      <div className="space-y-4">
        <TextField
          fullWidth
          name="Name-Lastname"
          label="Name-Lastname"
          value={nameLastname}
          onChange={(e) => setNameLastname(e.target.value)}
        />
        <TextField
          fullWidth
          name="Contact-Number"
          label="Contact Number"
          value={tel}
          onChange={(e) => setTel(e.target.value)}
        />
        <Select
          fullWidth
          id="venue"
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
          displayEmpty
        >
          <MenuItem value="" disabled>Select Venue</MenuItem>
          <MenuItem value="Bloom">The Bloom Pavilion</MenuItem>
          <MenuItem value="Spark">Spark Space</MenuItem>
          <MenuItem value="GrandTable">The Grand Table</MenuItem>
        </Select>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label="Booking Date"
            value={bookDate}
            onChange={(v) => setBookDate(v)}
            slotProps={{ textField: { fullWidth: true } }}
          />
        </LocalizationProvider>
        <Button
          fullWidth
          variant="contained"
          name="Book Venue"
          onClick={handleSubmit}
        >
          Book Venue
        </Button>
      </div>
    </main>
  );
}
