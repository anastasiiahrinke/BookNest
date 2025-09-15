import React, { useState, useEffect } from "react";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [daysInMonth, setDaysInMonth] = useState([]);
  const [startDay, setStartDay] = useState(0);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const date = new Date(year, month, 1);
    const days = [];

    while (date.getMonth() === month) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }

    setDaysInMonth(days);
    setStartDay(new Date(year, month, 1).getDay());
  }, [currentDate]);

  const dayNames = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)));
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
  };

  return (
    <div className="calendar max-w-md mx-auto bg-[#f5eae4] p-6 border border-[#d4cac8]">
      <div className="header flex items-center justify-between mb-6">
        <button
          onClick={prevMonth}
          className="px-3 py-1 rounded-md bg-[#f0dcc4] border border-[#d4cac8] text-[#818650] hover:bg-[#bb8f8c] hover:text-white transition-all duration-300 shadow-sm"
        >
          &lt;
        </button>
        <span
          className="text-2xl tracking-wide text-[#818650]"
          style={{ fontFamily: "var(--font-secondary)" }}
        >
          {currentDate.toLocaleString("en-US", { month: "long" })}{" "}
          {currentDate.getFullYear()}
        </span>
        <button
          onClick={nextMonth}
          className="px-3 py-1 rounded-md bg-[#f0dcc4] border border-[#d4cac8] text-[#818650] hover:bg-[#bb8f8c] hover:text-white transition-all duration-300 shadow-sm"
        >
          &gt;
        </button>
      </div>

      <div className="day-names grid grid-cols-7 gap-2 mb-3 text-center text-sm font-medium text-[#8f98a1] border-b border-[#d4cac8] pb-2">
        {dayNames.map((day) => (
          <div key={day} className="italic tracking-wider">
            {day}
          </div>
        ))}
      </div>

      <div className="days grid grid-cols-7 gap-2 text-center">
        {Array.from({ length: startDay }).map((_, index) => (
          <div key={index} className="empty-day"></div>
        ))}

        {daysInMonth.map((day) => (
          <div
            key={day}
            onClick={() => handleDateClick(day)}
            className={`
              day cursor-pointer py-2 rounded-md border border-[#d4cac8]
              bg-[#f5eae4] hover:bg-[#f0dcc4] transition-all duration-200
              text-[#4a4a4a] shadow-sm
              ${
                day.getDate() === new Date().getDate() &&
                day.getMonth() === new Date().getMonth()
                  ? "bg-[#bb8f8c] text-white font-bold shadow-md"
                  : ""
              }
              ${
                selectedDate &&
                day.toDateString() === selectedDate.toDateString()
                  ? "bg-[#818650] text-white font-bold shadow-md"
                  : ""
              }
            `}
          >
            {day.getDate()}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
