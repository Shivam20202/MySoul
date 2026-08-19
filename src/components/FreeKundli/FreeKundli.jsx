import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock3,
  Globe2,
  Mail,
  MapPin,
  Phone,
  UserRound,
  Users,
} from "lucide-react";

import { zodiacWheel } from "../../data/heroSlides";

/* ============================================================
   INPUT FIELD
   ============================================================ */

function InputField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
}) {
  return (
    <div className="w-full">
      <label
        htmlFor={name}
        className="
          mb-1.5 flex items-center gap-1.5
          font-poppins
          text-[10px]
          font-bold
          uppercase
          tracking-[0.045em]
          text-[#493221]
          sm:text-[11px]
        "
      >
        {label}

        {error && (
          <span className="text-[#B94A22]">
            *
          </span>
        )}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={`
          h-[46px]
          w-full
          rounded-none
          border-0
          border-b
          bg-transparent
          px-0
          font-poppins
          text-[13px]
          text-[#493221]
          outline-none
          transition-all
          duration-200
          placeholder:text-[#8B725E]
          placeholder:opacity-60
          ${
            error
              ? "border-[#B94A22]"
              : "border-[#9B622E]/50"
          }
          hover:border-[#8C4D17]/65
          focus:border-[#8C4D17]
          sm:h-[48px]
          sm:text-[14px]
        `}
        style={{
          colorScheme: "light",
          accentColor: "#8C4D17",
        }}
      />

      {error && (
        <p className="mt-1 font-poppins text-[9px] font-medium text-[#B94A22]">
          {error}
        </p>
      )}
    </div>
  );
}

/* ============================================================
   CUSTOM SELECT FIELD
   ============================================================ */

function CustomSelectField({
  label,
  name,
  value,
  onChange,
  options,
  error,
  placeholder,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handlePointerDown
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handlePointerDown
      );
    };
  }, [open]);

  const choose = (nextValue) => {
    onChange({
      target: {
        name,
        value: nextValue,
      },
    });

    setOpen(false);
  };

  return (
    <div
      ref={rootRef}
      className="relative w-full"
    >
      <label
        htmlFor={name}
        className="
          mb-1.5 flex items-center gap-1.5
          font-poppins
          text-[10px]
          font-bold
          uppercase
          tracking-[0.045em]
          text-[#493221]
          sm:text-[11px]
        "
      >
        {label}

        {error && (
          <span className="text-[#B94A22]">
            *
          </span>
        )}
      </label>

      <button
        id={name}
        type="button"
        onClick={() =>
          setOpen((current) => !current)
        }
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`
          flex
          h-[46px]
          w-full
          items-center
          justify-between
          rounded-none
          border-0
          border-b
          bg-transparent
          px-0
          font-poppins
          text-[13px]
          outline-none
          transition-all
          duration-200
          sm:h-[48px]
          sm:text-[14px]
          ${
            error
              ? "border-[#B94A22]"
              : "border-[#9B622E]/50"
          }
          hover:border-[#8C4D17]/65
          focus:border-[#8C4D17]
        `}
      >
        <span
          className={
            value
              ? "text-[#493221]"
              : "text-[#8B725E] opacity-60"
          }
        >
          {value || placeholder}
        </span>

        <svg
          className={`
            h-4
            w-4
            shrink-0
            text-[#6D4324]
            transition-transform
            duration-200
            ${open ? "rotate-180" : ""}
          `}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path
            d="m6 9 6 6 6-6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          className="
            absolute
            left-0
            top-[calc(100%+8px)]
            z-[100]
            w-full
            overflow-hidden
            rounded-[2px]
            border
            border-[#98602B]/60
            bg-[#F1DFB9]
            p-1.5
            shadow-[0_18px_40px_rgba(67,32,6,0.25)]
          "
        >
          <div
            className="
              pointer-events-none
              absolute
              inset-[4px]
              border
              border-[#A9682B]/15
            "
          />

          <div className="relative">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={
                  value === option.value
                }
                onClick={() =>
                  choose(option.value)
                }
                className={`
                  flex
                  w-full
                  items-center
                  justify-between
                  rounded-[2px]
                  px-3
                  py-2.5
                  text-left
                  font-poppins
                  text-[12px]
                  transition-colors
                  ${
                    value === option.value
                      ? "bg-[#8C4D17] font-semibold text-white"
                      : "text-[#493221] hover:bg-[#D5B477]/30"
                  }
                `}
              >
                <span>{option.label}</span>

                {value === option.value && (
                  <span className="text-[11px]">
                    ✓
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {error && (
        <p className="mt-1 font-poppins text-[9px] font-medium text-[#B94A22]">
          {error}
        </p>
      )}
    </div>
  );
}

/* ============================================================
   DATE CONSTANTS
   ============================================================ */

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = [
  "Su",
  "Mo",
  "Tu",
  "We",
  "Th",
  "Fr",
  "Sa",
];

function pad(value) {
  return String(value).padStart(2, "0");
}

function parseDateValue(value) {
  if (!value) return null;

  const [
    year,
    month,
    day,
  ] = value
    .split("-")
    .map(Number);

  if (!year || !month || !day) {
    return null;
  }

  return new Date(
    year,
    month - 1,
    day
  );
}

function formatDateValue(date) {
  return `${date.getFullYear()}-${pad(
    date.getMonth() + 1
  )}-${pad(date.getDate())}`;
}

/* ============================================================
   CUSTOM DATE PICKER
   ============================================================ */

function CustomDatePicker({
  value,
  onChange,
  open,
  onOpenChange,
  error,
}) {
  const selectedDate =
    parseDateValue(value);

  const initialDate =
    selectedDate || new Date();

  const rootRef = useRef(null);

  const [viewDate, setViewDate] =
    useState(
      new Date(
        initialDate.getFullYear(),
        initialDate.getMonth(),
        1
      )
    );

  const [showMonthYear, setShowMonthYear] =
    useState(false);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (
      event
    ) => {
      if (
        rootRef.current &&
        !rootRef.current.contains(
          event.target
        )
      ) {
        onOpenChange(false);
        setShowMonthYear(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handlePointerDown
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handlePointerDown
      );
  }, [open, onOpenChange]);

  const days = useMemo(() => {
    const year =
      viewDate.getFullYear();

    const month =
      viewDate.getMonth();

    const firstDay = new Date(
      year,
      month,
      1
    ).getDay();

    const totalDays = new Date(
      year,
      month + 1,
      0
    ).getDate();

    const cells = [];

    for (
      let i = 0;
      i < firstDay;
      i += 1
    ) {
      cells.push({
        type: "empty",
        key: `empty-${i}`,
      });
    }

    for (
      let day = 1;
      day <= totalDays;
      day += 1
    ) {
      cells.push({
        type: "day",
        day,
        date: new Date(
          year,
          month,
          day
        ),
        key: `${year}-${month}-${day}`,
      });
    }

    return cells;
  }, [viewDate]);

  const today = new Date();

  const isSelected = (date) =>
    selectedDate &&
    date.getFullYear() ===
      selectedDate.getFullYear() &&
    date.getMonth() ===
      selectedDate.getMonth() &&
    date.getDate() ===
      selectedDate.getDate();

  const isToday = (date) =>
    date.getFullYear() ===
      today.getFullYear() &&
    date.getMonth() ===
      today.getMonth() &&
    date.getDate() ===
      today.getDate();

  const selectDate = (date) => {
    onChange({
      target: {
        name: "dateOfBirth",
        value: formatDateValue(date),
      },
    });

    onOpenChange(false);
    setShowMonthYear(false);
  };

  const changeMonth = (delta) => {
    setViewDate(
      (current) =>
        new Date(
          current.getFullYear(),
          current.getMonth() + delta,
          1
        )
    );
  };

  const yearOptions = Array.from(
    {
      length:
        today.getFullYear() -
        1900 +
        1,
    },
    (_, index) =>
      today.getFullYear() - index
  );

  return (
    <div
      ref={rootRef}
      className="relative w-full"
    >
      <button
        id="dateOfBirth"
        type="button"
        onClick={() => {
          if (!open) {
            const current =
              parseDateValue(value) ||
              new Date();

            setViewDate(
              new Date(
                current.getFullYear(),
                current.getMonth(),
                1
              )
            );
          }

          onOpenChange(!open);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`
          flex
          h-[46px]
          w-full
          items-center
          justify-between
          rounded-none
          border-0
          border-b
          bg-transparent
          px-0
          font-poppins
          text-[13px]
          outline-none
          transition-all
          duration-200
          sm:h-[48px]
          sm:text-[14px]
          ${
            error
              ? "border-[#B94A22]"
              : "border-[#9B622E]/50"
          }
          hover:border-[#8C4D17]/65
          focus:border-[#8C4D17]
        `}
      >
        <span
          className={
            value
              ? "text-[#493221]"
              : "text-[#8B725E] opacity-60"
          }
        >
          {value
            ? (() => {
                const date =
                  parseDateValue(value);

                return `${pad(
                  date.getDate()
                )}-${pad(
                  date.getMonth() + 1
                )}-${date.getFullYear()}`;
              })()
            : "dd-mm-yyyy"}
        </span>

        <CalendarDays
          size={17}
          strokeWidth={1.5}
          className="shrink-0 text-[#71421F]"
        />
      </button>

      {open && (
        <div
          className="
            absolute
            left-0
            top-[calc(100%+9px)]
            z-[100]
            w-[292px]
            overflow-visible
            rounded-[3px]
            border
            border-[#98602B]/65
            bg-[#F1DFB9]
            p-3
            shadow-[0_18px_45px_rgba(65,30,5,0.28)]
            sm:left-auto
            sm:right-0
          "
          role="dialog"
          aria-label="Choose date"
        >
          <div
            className="
              pointer-events-none
              absolute
              inset-[5px]
              border
              border-[#A8672A]/18
            "
          />

          <div className="relative flex items-center justify-between px-1 pb-3">
            <button
              type="button"
              onClick={() =>
                changeMonth(-1)
              }
              className="
                flex
                h-8
                w-8
                items-center
                justify-center
                border
                border-[#9A5D25]/30
                text-[#68401F]
                transition
                hover:bg-[#D8B574]/25
              "
              aria-label="Previous month"
            >
              ‹
            </button>

            <button
              type="button"
              onClick={() =>
                setShowMonthYear(
                  (current) => !current
                )
              }
              aria-label="Change month and year"
              aria-expanded={showMonthYear}
              title="Select month and year"
              className="
                group/month
                inline-flex
                items-center
                justify-center
                gap-1.5
                border-b
                border-[#9A5D25]/25
                px-2
                py-1
                text-center
                outline-none
                transition-all
                duration-200
                hover:border-[#8C4D17]/60
                focus-visible:border-[#8C4D17]
                focus-visible:ring-2
                focus-visible:ring-[#8C4D17]/15
              "
            >
              <span className="font-cormorant text-[18px] font-semibold text-[#422817]">
                {MONTHS[
                  viewDate.getMonth()
                ]}{" "}
                {viewDate.getFullYear()}
              </span>

              <ChevronDown
                size={14}
                strokeWidth={1.7}
                aria-hidden="true"
                className={`
                  shrink-0
                  text-[#68401F]
                  transition-transform
                  duration-200
                  ${showMonthYear ? "rotate-180" : ""}
                  group-hover/month:text-[#8C4D17]
                `}
              />
            </button>

            <button
              type="button"
              onClick={() =>
                changeMonth(1)
              }
              className="
                flex
                h-8
                w-8
                items-center
                justify-center
                border
                border-[#9A5D25]/30
                text-[#68401F]
                transition
                hover:bg-[#D8B574]/25
              "
              aria-label="Next month"
            >
              ›
            </button>
          </div>

          {showMonthYear ? (
            <div className="relative space-y-3 border-y border-[#9A5D25]/15 py-3">
              <div>
                <div className="mb-2 font-poppins text-[9px] font-semibold uppercase tracking-[0.12em] text-[#80512B]">
                  Month
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {MONTHS.map(
                    (month, index) => (
                      <button
                        key={month}
                        type="button"
                        onClick={() => {
                          setViewDate(
                            new Date(
                              viewDate.getFullYear(),
                              index,
                              1
                            )
                          );

                          setShowMonthYear(
                            false
                          );
                        }}
                        className={`
                          px-1
                          py-2
                          font-poppins
                          text-[9px]
                          ${
                            viewDate.getMonth() ===
                            index
                              ? "bg-[#8C4D17] font-semibold text-white"
                              : "text-[#49301E] hover:bg-[#D8B574]/25"
                          }
                        `}
                      >
                        {month.slice(0, 3)}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <div className="mb-2 font-poppins text-[9px] font-semibold uppercase tracking-[0.12em] text-[#80512B]">
                  Year
                </div>

                <div className="grid max-h-[112px] grid-cols-4 gap-1 overflow-y-auto pr-1">
                  {yearOptions.map(
                    (year) => (
                      <button
                        key={year}
                        type="button"
                        onClick={() => {
                          setViewDate(
                            new Date(
                              year,
                              viewDate.getMonth(),
                              1
                            )
                          );

                          setShowMonthYear(
                            false
                          );
                        }}
                        className={`
                          px-1
                          py-1.5
                          font-poppins
                          text-[9px]
                          ${
                            viewDate.getFullYear() ===
                            year
                              ? "bg-[#8C4D17] font-semibold text-white"
                              : "text-[#49301E] hover:bg-[#D8B574]/25"
                          }
                        `}
                      >
                        {year}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="relative grid grid-cols-7 border-y border-[#9A5D25]/15 py-2">
                {WEEKDAYS.map(
                  (day) => (
                    <div
                      key={day}
                      className="
                        text-center
                        font-poppins
                        text-[10px]
                        font-medium
                        text-[#80512B]
                      "
                    >
                      {day}
                    </div>
                  )
                )}
              </div>

              <div className="relative mt-2 grid grid-cols-7 gap-y-1">
                {days.map((cell) =>
                  cell.type ===
                  "empty" ? (
                    <span
                      key={cell.key}
                      className="h-8"
                    />
                  ) : (
                    <button
                      key={cell.key}
                      type="button"
                      onClick={() =>
                        selectDate(
                          cell.date
                        )
                      }
                      className={`
                        mx-auto
                        flex
                        h-8
                        w-8
                        items-center
                        justify-center
                        font-poppins
                        text-[11px]
                        ${
                          isSelected(
                            cell.date
                          )
                            ? "bg-[#8C4D17] font-bold text-white"
                            : isToday(
                                cell.date
                              )
                              ? "border border-[#9C5B21] font-semibold text-[#8C4D17]"
                              : "text-[#49301E] hover:bg-[#D8B574]/25"
                        }
                      `}
                    >
                      {cell.day}
                    </button>
                  )
                )}
              </div>
            </>
          )}

          <div className="relative mt-2 flex items-center justify-between border-t border-[#9A5D25]/15 pt-2">
            <button
              type="button"
              onClick={() => {
                onChange({
                  target: {
                    name: "dateOfBirth",
                    value: "",
                  },
                });

                onOpenChange(false);
              }}
              className="
                px-2
                py-1.5
                font-poppins
                text-[10px]
                text-[#80512B]
                hover:bg-[#D8B574]/15
              "
            >
              Clear
            </button>

            <button
              type="button"
              onClick={() =>
                selectDate(new Date())
              }
              className="
                border
                border-[#9A5D25]/35
                px-3
                py-1.5
                font-poppins
                text-[10px]
                font-semibold
                text-[#8C4D17]
                hover:bg-[#D8B574]/20
              "
            >
              Today
            </button>
          </div>
        </div>
      )}

      {error && (
        <p className="mt-1 font-poppins text-[9px] font-medium text-[#B94A22]">
          {error}
        </p>
      )}
    </div>
  );
}

/* ============================================================
   CUSTOM TIME PICKER
   ============================================================ */

function CustomTimePicker({
  value,
  onChange,
  open,
  onOpenChange,
  error,
}) {
  const rootRef = useRef(null);

  const [hour, setHour] =
    useState(12);

  const [minute, setMinute] =
    useState(0);

  const [period, setPeriod] =
    useState("AM");

  useEffect(() => {
    if (!open) return;

    if (!value) {
      setHour(12);
      setMinute(0);
      setPeriod("AM");
      return;
    }

    const [
      rawHour,
      rawMinute,
    ] = value
      .split(":")
      .map(Number);

    setHour(
      rawHour % 12 || 12
    );

    setMinute(
      Number.isFinite(rawMinute)
        ? rawMinute
        : 0
    );

    setPeriod(
      rawHour >= 12
        ? "PM"
        : "AM"
    );
  }, [open, value]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (
      event
    ) => {
      if (
        rootRef.current &&
        !rootRef.current.contains(
          event.target
        )
      ) {
        onOpenChange(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handlePointerDown
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handlePointerDown
      );
  }, [open, onOpenChange]);

  const applyTime = (
    nextHour = hour,
    nextMinute = minute,
    nextPeriod = period,
    close = false
  ) => {
    const safeHour = Math.min(
      12,
      Math.max(
        1,
        Number(nextHour) || 12
      )
    );

    const safeMinute = Math.min(
      59,
      Math.max(
        0,
        Number(nextMinute) || 0
      )
    );

    let h = safeHour % 12;

    if (nextPeriod === "PM") {
      h += 12;
    }

    onChange({
      target: {
        name: "timeOfBirth",
        value: `${pad(h)}:${pad(
          safeMinute
        )}`,
      },
    });

    if (close) {
      onOpenChange(false);
    }
  };

  const changeMinute = (delta) => {
    const next =
      (minute + delta + 60) %
      60;

    setMinute(next);

    applyTime(
      hour,
      next,
      period
    );
  };

  const handleMinuteInput = (
    event
  ) => {
    const raw =
      event.target.value
        .replace(/\D/g, "")
        .slice(0, 2);

    if (raw === "") {
      setMinute(0);
      return;
    }

    const parsed = Math.min(
      59,
      Number(raw)
    );

    setMinute(parsed);

    applyTime(
      hour,
      parsed,
      period
    );
  };

  return (
    <div
      ref={rootRef}
      className="relative w-full"
    >
      <button
        id="timeOfBirth"
        type="button"
        onClick={() =>
          onOpenChange(!open)
        }
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`
          flex
          h-[46px]
          w-full
          items-center
          justify-between
          rounded-none
          border-0
          border-b
          bg-transparent
          px-0
          font-poppins
          text-[13px]
          outline-none
          transition-all
          duration-200
          sm:h-[48px]
          sm:text-[14px]
          ${
            error
              ? "border-[#B94A22]"
              : "border-[#9B622E]/50"
          }
          hover:border-[#8C4D17]/65
          focus:border-[#8C4D17]
        `}
      >
        <span
          className={
            value
              ? "text-[#493221]"
              : "text-[#8B725E] opacity-60"
          }
        >
          {value || "--:--"}
        </span>

        <Clock3
          size={17}
          strokeWidth={1.5}
          className="shrink-0 text-[#71421F]"
        />
      </button>

      {open && (
        <div
          className="
            absolute
            left-0
            top-[calc(100%+9px)]
            z-[100]
            w-[292px]
            rounded-[3px]
            border
            border-[#98602B]/65
            bg-[#F1DFB9]
            p-3
            shadow-[0_18px_45px_rgba(65,30,5,0.28)]
            sm:left-auto
            sm:right-0
          "
          role="dialog"
          aria-label="Choose time"
        >
          <div
            className="
              pointer-events-none
              absolute
              inset-[5px]
              border
              border-[#A8672A]/18
            "
          />

          <div className="relative mb-3 text-center">
            <div className="font-cormorant text-[20px] font-semibold text-[#422817]">
              Select Birth Time
            </div>
          </div>

          <div
            className="
              relative
              flex
              items-end
              justify-center
              gap-2
              border-y
              border-[#9A5D25]/15
              bg-[#EBD4A7]/20
              p-3
            "
          >
            <div className="flex flex-col items-center">
              <span className="mb-1 font-poppins text-[9px] font-semibold uppercase tracking-[0.12em] text-[#80512B]">
                Hour
              </span>

              <select
                value={hour}
                onChange={(event) => {
                  const next =
                    Number(
                      event.target.value
                    );

                  setHour(next);

                  applyTime(
                    next,
                    minute,
                    period
                  );
                }}
                className="
                  h-11
                  w-16
                  appearance-none
                  border
                  border-[#9A5D25]/30
                  bg-[#F5E7C9]
                  text-center
                  font-cormorant
                  text-xl
                  font-semibold
                  text-[#49301E]
                  outline-none
                "
              >
                {Array.from(
                  { length: 12 },
                  (_, index) =>
                    index + 1
                ).map((h) => (
                  <option
                    key={h}
                    value={h}
                  >
                    {pad(h)}
                  </option>
                ))}
              </select>
            </div>

            <span className="mb-2 font-cormorant text-xl font-semibold text-[#8C4D17]">
              :
            </span>

            <div className="flex flex-col items-center">
              <span className="mb-1 font-poppins text-[9px] font-semibold uppercase tracking-[0.12em] text-[#80512B]">
                Minute
              </span>

              <div className="flex h-11 overflow-hidden border border-[#9A5D25]/30 bg-[#F5E7C9]">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  value={pad(minute)}
                  onChange={
                    handleMinuteInput
                  }
                  className="
                    w-12
                    bg-transparent
                    text-center
                    font-cormorant
                    text-xl
                    font-semibold
                    text-[#49301E]
                    outline-none
                  "
                />

                <div className="flex w-5 flex-col border-l border-[#9A5D25]/20">
                  <button
                    type="button"
                    onClick={() =>
                      changeMinute(1)
                    }
                    className="
                      flex
                      flex-1
                      items-center
                      justify-center
                      text-[8px]
                      text-[#80512B]
                      hover:bg-[#D4B06F]/20
                    "
                  >
                    ▲
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      changeMinute(-1)
                    }
                    className="
                      flex
                      flex-1
                      items-center
                      justify-center
                      border-t
                      border-[#9A5D25]/20
                      text-[8px]
                      text-[#80512B]
                      hover:bg-[#D4B06F]/20
                    "
                  >
                    ▼
                  </button>
                </div>
              </div>
            </div>

            <div className="ml-1 flex flex-col gap-1">
              {["AM", "PM"].map(
                (item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setPeriod(item);

                      applyTime(
                        hour,
                        minute,
                        item
                      );
                    }}
                    className={`
                      h-5
                      min-w-[45px]
                      border
                      px-2
                      font-poppins
                      text-[9px]
                      font-bold
                      ${
                        period === item
                          ? "border-[#8C4D17] bg-[#8C4D17] text-white"
                          : "border-[#9A5D25]/30 bg-[#F5E7C9] text-[#80512B]"
                      }
                    `}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="relative mt-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-poppins text-[10px] text-[#80512B]">
              <Clock3 size={13} />
              <span>
                {value || "--:--"}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                applyTime(
                  hour,
                  minute,
                  period,
                  true
                )
              }
              className="
                border
                border-[#8C4D17]
                bg-transparent
                px-4
                py-2
                font-poppins
                text-[10px]
                font-semibold
                text-[#713C12]
                hover:bg-[#DFC28B]/30
              "
            >
              Done
            </button>
          </div>
        </div>
      )}

      {error && (
        <p className="mt-1 font-poppins text-[9px] font-medium text-[#B94A22]">
          {error}
        </p>
      )}
    </div>
  );
}

/* ============================================================
   TRUSTED USERS
   ============================================================ */

const trustedUsers = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
    alt: "Trusted Kundli user",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    alt: "Trusted Kundli user",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
    alt: "Trusted Kundli user",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
    alt: "Trusted Kundli user",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
    alt: "Trusted Kundli user",
  },
];

/* ============================================================
   MAIN KUNDLI COMPONENT
   ============================================================ */

export default function Kundli() {
  const [formData, setFormData] =
    useState({
      fullName: "",
      phone: "",
      email: "",
      dateOfBirth: "",
      timeOfBirth: "",
      birthPlace: "",
      gender: "",
      language: "English",
    });

  const [
    datePickerOpen,
    setDatePickerOpen,
  ] = useState(false);

  const [
    timePickerOpen,
    setTimePickerOpen,
  ] = useState(false);

  const [errors, setErrors] =
    useState({});

  const handleChange = (event) => {
    const {
      name,
      value,
    } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => {
      if (!previous[name]) {
        return previous;
      }

      const next = {
        ...previous,
      };

      delete next[name];

      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const requiredFields = [
      [
        "fullName",
        "Full name is required.",
      ],
      [
        "phone",
        "Phone number is required.",
      ],
      [
        "email",
        "Email address is required.",
      ],
      [
        "dateOfBirth",
        "Date of birth is required.",
      ],
      [
        "timeOfBirth",
        "Time of birth is required.",
      ],
      [
        "birthPlace",
        "Birth place is required.",
      ],
      [
        "gender",
        "Gender is required.",
      ],
      [
        "language",
        "Language is required.",
      ],
    ];

    const nextErrors = {};

    requiredFields.forEach(
      ([field, message]) => {
        if (
          !String(
            formData[field] || ""
          ).trim()
        ) {
          nextErrors[field] =
            message;
        }
      }
    );

    if (
      Object.keys(nextErrors)
        .length > 0
    ) {
      setErrors(nextErrors);

      const firstInvalid =
        document.getElementById(
          Object.keys(
            nextErrors
          )[0]
        );

      firstInvalid?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      return;
    }

    setErrors({});

    console.log(
      "Kundli Form Data:",
      formData
    );

    /*
      Keep your existing API / submission
      logic here.
    */
  };

  return (
    <section
      id="kundli"
      className="
        relative
        isolate
        overflow-visible
        bg-[radial-gradient(circle_at_17%_48%,rgba(255,220,139,0.20),transparent_30%),radial-gradient(circle_at_88%_18%,rgba(255,195,86,0.16),transparent_28%),linear-gradient(135deg,#934A08_0%,#B85E0B_42%,#D47A18_72%,#B95B0A_100%)]
      "
    >
      {/* ======================================================
          BACKGROUND
          ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          overflow-hidden
        "
        aria-hidden="true"
      >
        <div
          className="
            kundli-wheel
            absolute
            z-0
            top-1/2
            h-[610px]
            w-[610px]
            -translate-y-1/2
            opacity-[0.82]
            sm:h-[650px]
            sm:w-[650px]
            md:h-[700px]
            md:w-[700px]
            lg:h-[720px]
            lg:w-[720px]
            xl:h-[740px]
            xl:w-[740px]
          "
        >
          <img
            src={zodiacWheel}
            alt=""
            className="
              h-full
              w-full
              object-contain
              animate-[kundli-wheel-spin_55s_linear_infinite]
            "
          />
        </div>

        <div
          className="
            absolute
            left-[8%]
            top-[30%]
            h-[420px]
            w-[420px]
            rounded-full
            bg-[#F7C76D]/10
            blur-[100px]
          "
        />

        <div
          className="
            absolute
            bottom-[-180px]
            left-[25%]
            h-[400px]
            w-[400px]
            rounded-full
            bg-[#FFD98B]/10
            blur-[110px]
          "
        />
      </div>

      {/* ======================================================
          MAIN CONTENT
          ====================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          grid
          w-full
          max-w-[1440px]
          grid-cols-1
          items-center
          gap-7
          px-4
          py-6
          sm:px-6
          sm:py-8
          md:px-8
          md:py-9
          lg:grid-cols-[0.95fr_0.9fr]
          lg:gap-10
          lg:px-10
          lg:py-10
          xl:grid-cols-[1fr_0.9fr]
          xl:gap-12
          xl:px-12
          xl:py-10
        "
      >
        {/* ====================================================
            LEFT SIDE
            ==================================================== */}

        <div
          className="
            relative
            z-10
            flex
            flex-col
            items-start
            justify-center
            py-2
            lg:py-0
          "
        >
          <h1
            className="
              max-w-[540px]
              font-playfair
              font-semibold
              text-[clamp(2.65rem,4.4vw,4.35rem)]
              leading-[0.98]
              tracking-[-0.035em]
              text-white
              sm:text-[3.1rem]
              lg:text-[3.8rem]
              xl:text-[4.25rem]
            "
          >
           Unlock Your 
            <br />

            <span className="text-[#FFF3DC]">
             Free Kundli
            </span>
          </h1>

          {/* ==================================================
              UPDATED CLASSIC DESCRIPTION
              ================================================== */}

          <p
            className="
              mt-6
              max-w-[575px]
              font-cormorant
              text-[21px]
              font-medium
              leading-[1.38]
              tracking-[0.005em]
              text-[#F8E7C5]
              sm:mt-7
              sm:text-[23px]
              lg:text-[25px]
              xl:text-[27px]
            "
          >
       Discover the planetary patterns shaping your personality, relationships, career and life path.
          </p>

          {/* ==================================================
              INSIGHT CAPSULES REMOVED
              ================================================== */}

          {/* ==================================================
              CLASSIC TRUST MARK
              ================================================== */}

          <div
            className="
              mt-7
              flex
              items-center
              gap-4
              sm:mt-8
              sm:gap-5
            "
          >
            {/* User avatars */}

            <div
              className="
                flex
                items-center
                pl-0.5
              "
            >
              {trustedUsers.map(
                (user, index) => (
                  <div
                    key={user.id}
                    className="
                      relative
                      h-9
                      w-9
                      overflow-hidden
                      rounded-full
                      border-2
                      border-[#C8781D]
                      bg-[#A9570B]
                      shadow-[0_2px_8px_rgba(72,25,2,0.18)]
                      sm:h-10
                      sm:w-10
                    "
                    style={{
                      marginLeft:
                        index === 0
                          ? 0
                          : -8,
                      zIndex:
                        trustedUsers.length -
                        index,
                    }}
                  >
                    <img
                      src={user.image}
                      alt={user.alt}
                      className="
                        h-full
                        w-full
                        object-cover
                      "
                      loading="lazy"
                    />
                  </div>
                )
              )}
            </div>

            {/* Classic editorial trust copy */}

            <div
              className="
                border-l
                border-[#F1D39D]/35
                pl-4
                sm:pl-5
              "
            >
              <div
                className="
                  font-cormorant
                  text-[16px]
                  italic
                  leading-none
                  tracking-[0.02em]
                  text-[#F5DDB5]
                  sm:text-[18px]
                "
              >
                Trusted by
              </div>

              <div
                className="
                  mt-0.5
                  flex
                  flex-wrap
                  items-baseline
                  gap-x-1.5
                "
              >
                <span
                  className="
                    font-cormorant
                    text-[24px]
                    font-bold
                    leading-none
                    tracking-[0.015em]
                    text-[#FFF0D1]
                    sm:text-[27px]
                  "
                >
                  35,000+
                </span>

                <span
                  className="
                    font-cormorant
                    text-[15px]
                    font-medium
                    italic
                    tracking-[0.015em]
                    text-[#F4DAB0]
                    sm:text-[17px]
                  "
                >
                  Kundlis generated
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ====================================================
            RIGHT SIDE — FORM
            ==================================================== */}

        <div
          className="
            relative
            z-20
            w-full
            max-w-[680px]
            justify-self-center
            lg:justify-self-end
          "
        >
          <div
            className="
              kundli-form-card
              relative
              overflow-visible
              rounded-[2px]
              border
              border-[#8F4F1D]
              bg-[#F1DEB6]
              p-5
              shadow-[0_22px_55px_rgba(67,30,4,0.23)]
              sm:p-6
              md:p-7
              lg:p-7
              xl:p-8
            "
          >
            {/* =================================================
                PAPER FRAME
                ================================================= */}

            <div
              className="
                pointer-events-none
                absolute
                inset-[7px]
                border
                border-[#A9682B]/60
              "
            />

            <div
              className="
                pointer-events-none
                absolute
                inset-[11px]
                border
                border-[#B9834B]/30
              "
            />

            {/* Top-left corner */}

            <span
              className="
                pointer-events-none
                absolute
                left-[17px]
                top-[17px]
                h-8
                w-8
                border-l
                border-t
                border-[#8E511F]/45
              "
            />

            {/* Top-right corner */}

            <span
              className="
                pointer-events-none
                absolute
                right-[17px]
                top-[17px]
                h-8
                w-8
                border-r
                border-t
                border-[#8E511F]/45
              "
            />

            {/* Bottom-left corner */}

            <span
              className="
                pointer-events-none
                absolute
                bottom-[17px]
                left-[17px]
                h-8
                w-8
                border-b
                border-l
                border-[#8E511F]/35
              "
            />

            {/* Bottom-right corner */}

            <span
              className="
                pointer-events-none
                absolute
                bottom-[17px]
                right-[17px]
                h-8
                w-8
                border-b
                border-r
                border-[#8E511F]/35
              "
            />

            {/* =================================================
                SUBTLE PAPER WATERMARK
                ================================================= */}

            <div
              className="
                pointer-events-none
                absolute
                right-[-35px]
                top-[-45px]
                h-[210px]
                w-[210px]
                rounded-full
                border
                border-[#8E511F]/10
              "
            />

            <div
              className="
                pointer-events-none
                absolute
                right-[15px]
                top-[5px]
                h-[130px]
                w-[130px]
                rounded-full
                border
                border-[#8E511F]/8
              "
            />

            <div
              className="
                pointer-events-none
                absolute
                bottom-[-70px]
                left-[-65px]
                h-[180px]
                w-[180px]
                rounded-full
                border
                border-[#8E511F]/8
              "
            />

            {/* =================================================
                HEADER

                IMPORTANT:
                No subtitle.
                No diamond.
                No lines.
                Center aligned.
                ================================================= */}

            <div
              className="
                relative
                z-10
                px-2
                pt-2
                text-center
                sm:px-3
              "
            >
              <h2
                className="
                  font-cormorant
                  text-[2.25rem]
                  font-semibold
                  leading-none
                  tracking-[-0.025em]
                  text-[#3F291C]
                  sm:text-[2.45rem]
                  md:text-[2.65rem]
                "
              >
                Kundli Calculator
              </h2>
            </div>

            {/* =================================================
                FORM
                ================================================= */}

            <form
              onSubmit={handleSubmit}
              className="
                relative
                z-10
                mt-7
                grid
                grid-cols-1
                gap-x-8
                gap-y-5
                px-2
                sm:mt-8
                sm:grid-cols-2
                sm:px-3
                sm:gap-y-6
              "
            >
              {/* FULL NAME */}

              <InputField
                label="Full Name"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                error={errors.fullName}
              />

              {/* PHONE */}

              <InputField
                label="Phone Number"
                name="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />

              {/* EMAIL */}

              <InputField
                label="Email Address"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />

              {/* DATE OF BIRTH */}

              <div className="w-full">
                <label
                  htmlFor="dateOfBirth"
                  className="
                    mb-1.5
                    flex
                    items-center
                    gap-1.5
                    font-poppins
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.045em]
                    text-[#493221]
                    sm:text-[11px]
                  "
                >
                  Date of Birth

                  {errors.dateOfBirth && (
                    <span className="text-[#B94A22]">
                      *
                    </span>
                  )}
                </label>

                <CustomDatePicker
                  value={
                    formData.dateOfBirth
                  }
                  onChange={handleChange}
                  open={datePickerOpen}
                  onOpenChange={(next) => {
                    setDatePickerOpen(next);

                    if (next) {
                      setTimePickerOpen(
                        false
                      );
                    }
                  }}
                  error={
                    errors.dateOfBirth
                  }
                />
              </div>

              {/* TIME OF BIRTH */}

              <div className="w-full">
                <label
                  htmlFor="timeOfBirth"
                  className="
                    mb-1.5
                    flex
                    items-center
                    gap-1.5
                    font-poppins
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.045em]
                    text-[#493221]
                    sm:text-[11px]
                  "
                >
                  Time of Birth

                  {errors.timeOfBirth && (
                    <span className="text-[#B94A22]">
                      *
                    </span>
                  )}
                </label>

                <CustomTimePicker
                  value={
                    formData.timeOfBirth
                  }
                  onChange={handleChange}
                  open={timePickerOpen}
                  onOpenChange={(next) => {
                    setTimePickerOpen(next);

                    if (next) {
                      setDatePickerOpen(
                        false
                      );
                    }
                  }}
                  error={
                    errors.timeOfBirth
                  }
                />
              </div>

              {/* BIRTH PLACE */}

              <div className="w-full">
                <label
                  htmlFor="birthPlace"
                  className="
                    mb-1.5
                    flex
                    items-center
                    gap-1.5
                    font-poppins
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.045em]
                    text-[#493221]
                    sm:text-[11px]
                  "
                >
                  Birth Place

                  {errors.birthPlace && (
                    <span className="text-[#B94A22]">
                      *
                    </span>
                  )}
                </label>

                <div className="relative">
                  <input
                    id="birthPlace"
                    name="birthPlace"
                    type="text"
                    value={
                      formData.birthPlace
                    }
                    onChange={handleChange}
                    placeholder="City or village"
                    aria-invalid={Boolean(
                      errors.birthPlace
                    )}
                    className={`
                      h-[46px]
                      w-full
                      rounded-none
                      border-0
                      border-b
                      bg-transparent
                      px-0
                      pr-8
                      font-poppins
                      text-[13px]
                      text-[#493221]
                      outline-none
                      transition-all
                      duration-200
                      placeholder:text-[#8B725E]
                      placeholder:opacity-60
                      sm:h-[48px]
                      sm:text-[14px]
                      ${
                        errors.birthPlace
                          ? "border-[#B94A22]"
                          : "border-[#9B622E]/50"
                      }
                      hover:border-[#8C4D17]/65
                      focus:border-[#8C4D17]
                    `}
                  />

                  <MapPin
                    size={16}
                    strokeWidth={1.5}
                    className="
                      pointer-events-none
                      absolute
                      right-0
                      top-1/2
                      -translate-y-1/2
                      text-[#71421F]
                    "
                  />
                </div>

                {errors.birthPlace && (
                  <p className="mt-1 font-poppins text-[9px] font-medium text-[#B94A22]">
                    {errors.birthPlace}
                  </p>
                )}
              </div>

              {/* GENDER */}

              <CustomSelectField
                label="Gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                placeholder="Select gender"
                error={errors.gender}
                options={[
                  {
                    value: "Male",
                    label: "Male",
                  },
                  {
                    value: "Female",
                    label: "Female",
                  },
                  {
                    value: "Other",
                    label: "Other",
                  },
                ]}
              />

              {/* LANGUAGE */}

              <CustomSelectField
                label="Language"
                name="language"
                value={formData.language}
                onChange={handleChange}
                placeholder="Select language"
                error={errors.language}
                options={[
                  {
                    value: "English",
                    label: "English",
                  },
                  {
                    value: "Hindi",
                    label: "Hindi",
                  },
                  {
                    value: "Tamil",
                    label: "Tamil",
                  },
                  {
                    value: "Malayalam",
                    label: "Malayalam",
                  },
                ]}
              />

              {/* =================================================
                  CTA

                  Deliberately minimal:
                  - No star
                  - No diamond
                  - No sparkle
                  - No orbit
                  - No decorative pseudo-elements
                  ================================================= */}

              <div className="sm:col-span-2">
               <button
  type="submit"
  className="
    kundli-submit
    group
    relative
    mx-auto
    flex
    h-[54px]
    w-full
    max-w-[500px]
    items-center
    justify-center
    gap-3
    overflow-hidden
    rounded-[2px]
    border
    border-[#8E4E17]
    bg-[#EED7A9]
    px-5
    font-cormorant
    text-[19px]
    font-semibold
    tracking-[0.01em]
    text-[#5A2F14]
    shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]
    transition-all
    duration-300
    hover:bg-[#E8D09F]
    hover:shadow-[0_8px_20px_rgba(76,36,7,0.16)]
    active:translate-y-px

    before:absolute
    before:right-0
    before:top-[-30%]
    before:h-[160%]
    before:w-7
    before:translate-x-[70px]
    before:rotate-[18deg]
    before:bg-white
    before:opacity-20
    before:blur-[1px]
    before:transition-transform
    before:duration-700
    before:ease-out
    cursor-pointer
    hover:before:-translate-x-[560px]
  "
>
  <span className="relative z-10">
    Generate Free Kundli
  </span>

  <ArrowRight
    size={19}
    strokeWidth={1.5}
    className="
      relative
      z-10
      transition-transform
      duration-300
      group-hover:translate-x-1
    "
  />
</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* ======================================================
          STYLES
          ====================================================== */}

      <style>{`

        /* ======================================================
           CLASSIC TYPEFACE

           Cormorant Garamond is used selectively for:
           - hero description
           - trust copy
           - form heading
           - CTA
           - picker title

           Poppins remains for functional UI labels.
           ====================================================== */

        @import url(
          'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&display=swap'
        );


        .font-cormorant {
          font-family:
            "Cormorant Garamond",
            "Garamond",
            "Times New Roman",
            serif;
        }


        /* ======================================================
           ZODIAC WHEEL
           ====================================================== */

        .kundli-wheel {
          left: clamp(
            -245px,
            calc((100vw - 1440px) / 2 - 185px),
            15px
          );
        }


        /* ======================================================
           PAPER CARD

           Warm parchment with extremely subtle texture.
           ====================================================== */

        .kundli-form-card {
          background-color: #F1DEB6;

          background-image:
            radial-gradient(
              circle at 15% 15%,
              rgba(255, 249, 225, 0.30),
              transparent 28%
            ),
            radial-gradient(
              circle at 88% 82%,
              rgba(145, 78, 18, 0.055),
              transparent 30%
            ),
            linear-gradient(
              135deg,
              #F4E4C0 0%,
              #F0DBAE 48%,
              #EBD19F 100%
            );
        }


        /* ======================================================
           PAPER GRAIN
           ====================================================== */

        .kundli-form-card::after {
          content: "";

          position: absolute;

          inset: 0;

          pointer-events: none;

          opacity: 0.13;

          background-image:
            repeating-linear-gradient(
              0deg,
              rgba(101, 58, 20, 0.025) 0px,
              rgba(101, 58, 20, 0.025) 1px,
              transparent 1px,
              transparent 4px
            ),
            repeating-linear-gradient(
              90deg,
              rgba(101, 58, 20, 0.018) 0px,
              rgba(101, 58, 20, 0.018) 1px,
              transparent 1px,
              transparent 5px
            );

          mix-blend-mode: multiply;
        }


        /* ======================================================
           FORM INPUT FOCUS
           ====================================================== */

        .kundli-form-card input:focus,
        .kundli-form-card button:focus-visible {
          outline: none;
        }


        /* ======================================================
           PICKER ANIMATION
           ====================================================== */

        [role="dialog"] {
          animation:
            kundli-picker-in
            150ms
            ease-out;

          transform-origin:
            top center;
        }


        [role="dialog"] select {
          color-scheme: light;
        }


        @keyframes kundli-picker-in {
          from {
            opacity: 0;

            transform:
              translateY(-3px)
              scale(0.99);
          }

          to {
            opacity: 1;

            transform:
              translateY(0)
              scale(1);
          }
        }


        /* ======================================================
           TABLET
           ====================================================== */

        @media (max-width: 1023px) {
          .kundli-wheel {
            left: -255px;
          }
        }


        /* ======================================================
           MOBILE
           ====================================================== */

        @media (max-width: 767px) {
          .kundli-wheel {
            left: -315px;

            top: 34%;

            opacity: 0.58;
          }


          .kundli-form-card {
            padding: 20px;
          }


          .kundli-form-card::after {
            opacity: 0.09;
          }


          .kundli-submit {
            max-width: 100%;
          }
        }


        /* ======================================================
           VERY SMALL DEVICES
           ====================================================== */

        @media (max-width: 380px) {
          .kundli-form-card {
            padding: 17px;
          }


          .kundli-submit {
            padding-left: 12px;

            padding-right: 12px;

            font-size: 17px;
          }
        }


        /* ======================================================
           ACCESSIBILITY
           ====================================================== */

        @media (prefers-reduced-motion: reduce) {
          .kundli-submit,
          .kundli-submit *,
          [role="dialog"] {
            animation: none !important;

            transition: none !important;
          }
        }

      `}</style>
    </section>
  );
}