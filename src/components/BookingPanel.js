
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './BookingPanel.css';

// Demo time slots and prices
const TIMES = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM'];

const MAY_PRICES = {
  7: 1346, 8: 1500, 9: 1346, 12: 1346, 13: 1346,
  14: 1346, 15: 1500, 16: 1346, 17: 1346, 18: 1346,
  19: 1346, 20: 1346, 21: 1346, 29: 1346
};

const PACKAGES = [
  {
    id: 'half',
    name: 'bookingHalfName',
    price: 230,
    description: 'bookingHalfDescription'
  },
  {
    id: 'full',
    name: 'bookingFullName',
    price: 280,
    description: 'bookingFullDescription',
    popular: true
  },
  {
    id: 'extended',
    name: 'bookingExtendedName',
    price: 350,
    description: 'bookingExtendedDescription'
  }
];

// Date and price helpers
const pad = (n) => String(n).padStart(2, '0');
const money = (n) => n.toLocaleString('en-US');

function formatDate(value, shortMonths) {
  const [year, month, day] = value.split('-').map(Number);
  return `${pad(day)} ${shortMonths[month - 1]} ${year}`;
}

// Keep original demo calendar layout
function calendarDays(year, month) {
  if (year === 2021 && month === 4) {
    return [
      { day: 28, current: false, key: 'previous-28' },
      ...Array.from({ length: 30 }, (_, i) => ({
        day: i + 1,
        current: true,
        key: `may-${i + 1}`
      })),
      ...Array.from({ length: 4 }, (_, i) => ({
        day: i + 1,
        current: false,
        key: `next-${i + 1}`
      }))
    ];
  }

  const firstDay = new Date(year, month, 1).getDay();
  const lastDay = new Date(year, month + 1, 0).getDate();
  const cells = Math.ceil((firstDay + lastDay) / 7) * 7;

  return Array.from({ length: cells }, (_, i) => {
    const date = new Date(year, month, i - firstDay + 1);

    return {
      day: date.getDate(),
      current: date.getMonth() === month,
      key: `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
    };
  });
}

// Demo availability and prices
function dayPrice(year, month, day) {
  if (year === 2021 && month === 4) {
    return MAY_PRICES[day] || null;
  }

  return day >= 7 && day <= 21 && day % 6 !== 0
    ? (day % 7 === 1 ? 1500 : 1346)
    : null;
}

// Existing icons
function PencilIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        display: 'inline-block',
        verticalAlign: 'middle',
        marginRight: 5
      }}
      aria-hidden="true"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        display: 'inline-block',
        verticalAlign: 'middle',
        marginRight: 5,
        flexShrink: 0
      }}
      aria-hidden="true"
    >
      <path d="M20 11.1V12a8 8 0 1 1-4.7-7.3" />
      <path d="m8.5 11.5 3 3 8-8" />
    </svg>
  );
}

// Accordion
function Accordion({ title, open, onToggle, children }) {
  return (
    <section className="booking-section">
      <button
        type="button"
        className="booking-heading"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="section-toggle">{open ? '−' : '+'}</span>
      </button>

      {open && children}
    </section>
  );
}

// Calendar
function Calendar({
  viewMonth,
  selectedDate,
  dateChanged,
  onMonthChange,
  onDateChange
}) {
  const { t } = useTranslation();

  const months = t('bookingMonths', { returnObjects: true });
  const days = t('bookingDays', { returnObjects: true });

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();

  return (
    <div className="calendar-content">
      <div className="calendar-toolbar">
        <strong>{months[month]} {year}</strong>

        <div className="calendar-navigation">
          <button
            type="button"
            onClick={() => onMonthChange(-1)}
            aria-label={t('bookingPreviousMonth')}
          >
            ◀
          </button>

          <button
            type="button"
            onClick={() => onMonthChange(1)}
            aria-label={t('bookingNextMonth')}
          >
            ▶
          </button>
        </div>
      </div>

      <div className="calendar-weekdays">
        {days.map((day, index) => (
          <span key={index}>{day}</span>
        ))}
      </div>

      <div className="calendar-grid">
        {calendarDays(year, month).map((cell) => {
          const price = cell.current
            ? dayPrice(year, month, cell.day)
            : null;

          const active = dateChanged &&
            selectedDate === `${year}-${pad(month + 1)}-${pad(cell.day)}`;

          const className = [
            'calendar-day',
            cell.current ? '' : 'outside',
            price ? 'available' : 'unavailable',
            active ? 'active' : ''
          ].join(' ');

          return (
            <button
              key={cell.key}
              type="button"
              className={className}
              disabled={!price}
              onClick={() => onDateChange(cell.day)}
              aria-label={
                price
                  ? t('bookingAvailableDate', {
                      day: cell.day,
                      month: months[month],
                      price: money(price)
                    })
                  : t('bookingUnavailableDate', {
                      day: cell.day
                    })
              }
            >
              <span className="calendar-day-number">
                {pad(cell.day)}
              </span>

              {price && <small>€{money(price)}</small>}
            </button>
          );
        })}
      </div>

      <p className="calendar-note">
        {t('bookingCalendarNote')}
      </p>
    </div>
  );
}

// Reusable booking field
function Field({ title, help, children }) {
  return (
    <div className="booking-field-row">
      <div>
        <h4>{title}</h4>
        <p>{help}</p>
      </div>
      {children}
    </div>
  );
}

// Trip details
function TripDetails({
  date,
  onShowCalendar,
  passengers,
  onPassengerChange,
  time,
  onTimeChange,
  slotsOpen,
  onSlotsToggle
}) {
  const { t } = useTranslation();

  const shortMonths = t('bookingShortMonths', {
    returnObjects: true
  });

  return (
    <div className="booking-dates-content">
      <Field
        title={t('bookingWhen')}
        help={t('bookingWhenHelp')}
      >
        <button
          type="button"
          className="booking-value-box"
          onClick={onShowCalendar}
        >
          {formatDate(date, shortMonths)}
        </button>
      </Field>

      <Field
        title={t('bookingPassengersTitle')}
        help={t('bookingPassengersHelp')}
      >
        <div className="passenger-controls">
          <button
            type="button"
            onClick={() => onPassengerChange(-1)}
            aria-label={t('bookingDecreasePassengers')}
            disabled={passengers <= 1}
          >
            −
          </button>

          <span>{pad(passengers)}</span>

          <button
            type="button"
            onClick={() => onPassengerChange(1)}
            aria-label={t('bookingIncreasePassengers')}
            disabled={passengers >= 20}
          >
            +
          </button>
        </div>
      </Field>

      <Field
        title={t('bookingDepartureTitle')}
        help={t('bookingDepartureHelp')}
      >
        <select
          className="booking-value-box booking-time-select"
          value={time}
          onChange={(e) => onTimeChange(e.target.value)}
          aria-label={t('bookingDepartureAria')}
        >
          {TIMES.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
      </Field>

      <button
        type="button"
        className="time-slots-toggle"
        onClick={onSlotsToggle}
        aria-expanded={slotsOpen}
      >
        <span className="time-slots-label">
          <span className="clock-symbol">◷</span>
          {t('bookingAvailableSlots')}
        </span>
        <span>{slotsOpen ? '⌃' : '⌄'}</span>
      </button>

      {slotsOpen && (
        <div className="time-slot-options">
          {TIMES.map((slot) => (
            <button
              type="button"
              key={slot}
              className={slot === time ? 'chosen' : ''}
              onClick={() => onTimeChange(slot, true)}
            >
              {slot}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Package options
function PackageOptions({
  selectedId,
  onSelect,
  customizeOpen,
  onCustomize,
  addCamera,
  onCameraChange
}) {
  const { t } = useTranslation();

  return (
    <div className="booking-packages">
      {PACKAGES.map((item) => (
        <div
          key={item.id}
          className={`package-option ${selectedId === item.id ? 'selected' : ''}`}
        >
          <button
            type="button"
            className="package-option-button"
            aria-pressed={selectedId === item.id}
            onClick={() => onSelect(item.id)}
          >
            <span className="package-information">
              <span className="package-title">
                {t(item.name)}

                {item.popular && (
                  <span className="popular-tag">
                    {t('bookingPopular')}
                  </span>
                )}
              </span>

              <span className="package-description">
                {t(item.description)}
              </span>
            </span>

            <strong>${item.price}</strong>
          </button>

          {selectedId === item.id && item.popular && (
            <>
              <button
                type="button"
                className="package-customize"
                onClick={onCustomize}
                aria-expanded={customizeOpen}
              >
                <PencilIcon />
                {t('bookingCustomize')}
              </button>

              {customizeOpen && (
                <label className="package-extra">
                  <input
                    type="checkbox"
                    checked={addCamera}
                    onChange={(e) => onCameraChange(e.target.checked)}
                  />
                  {t('bookingAddCamera')}
                </label>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
}

// Pricing details
function Pricing({
  passengers,
  selected,
  surcharge,
  extra,
  total,
  onBook,
  onQuote
}) {
  const { t } = useTranslation();

  return (
    <div className="booking-pricing-content">
      <div className="cancellation-badge">
        <CheckIcon />
        <span>{t('bookingCancellationNotice')}</span>
      </div>

      <div className="pricing-row">
        <span>
          {t('bookingAdults', {
            count: passengers,
            price: selected.price
          })}
        </span>

        <strong>
          ${money(passengers * selected.price)}
        </strong>
      </div>

      <div className="pricing-row secondary">
        <span>{t('bookingSurcharge')}</span>
        <span>${surcharge}</span>
      </div>

      {extra > 0 && (
        <div className="pricing-row secondary">
          <span>{t('bookingCamera')}</span>
          <span>${extra}</span>
        </div>
      )}

      <div className="pricing-row pricing-total">
        <strong>{t('bookingOptionsTotal')}</strong>
        <strong>${money(total)}</strong>
      </div>

      <p className="payment-note">
        {t('bookingPaymentNote')}
      </p>

      <button
        type="button"
        className="book-now-btn"
        onClick={onBook}
      >
        {t('bookingBookNow')}
      </button>

      <p className="booking-question">
        <strong>{t('bookingQuestionsTitle')}</strong>{' '}
        {t('bookingQuestionsDescription')}
      </p>

      <button
        type="button"
        className="quote-btn"
        onClick={onQuote}
      >
        {t('bookingRequestQuote')}
      </button>
    </div>
  );
}

// Main booking panel
function BookingPanel() {
  const { t } = useTranslation();

  const [viewMonth, setViewMonth] = useState(new Date(2021, 4, 1));

  const [selectedDate, setSelectedDate] = useState('2021-05-19');
  const [dateChanged, setDateChanged] = useState(false);

  const [passengers, setPassengers] = useState(4);
  const [departureTime, setDepartureTime] = useState('08:00 AM');

  const [selectedPackage, setSelectedPackage] = useState('full');

  const [slotsOpen, setSlotsOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [addCamera, setAddCamera] = useState(false);

  const [open, setOpen] = useState({
    availability: true,
    dates: true,
    packages: true,
    pricing: true
  });

  // Calculate total
  const selected = PACKAGES.find(
    (item) => item.id === selectedPackage
  );

  const surcharge = 65;
  const extra = addCamera && selectedPackage === 'full' ? 25 : 0;
  const total = passengers * selected.price + surcharge + extra;

  // Accordion
  const toggle = (section) => {
    setOpen((prev) => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Change calendar month
  const changeMonth = (step) => {
    setViewMonth((prev) =>
      new Date(prev.getFullYear(), prev.getMonth() + step, 1)
    );
  };

  // Select date
  const chooseDate = (day) => {
    const year = viewMonth.getFullYear();
    const month = pad(viewMonth.getMonth() + 1);

    setSelectedDate(`${year}-${month}-${pad(day)}`);
    setDateChanged(true);
  };

  // Update passengers
  const changePassengers = (step) => {
    setPassengers((prev) =>
      Math.min(20, Math.max(1, prev + step))
    );
  };

  // Select departure time
  const changeTime = (time, closeSlots = false) => {
    setDepartureTime(time);
    if (closeSlots) setSlotsOpen(false);
  };

  // Select package
  const choosePackage = (id) => {
    setSelectedPackage(id);
    setCustomizeOpen(false);

    if (id !== 'full') setAddCamera(false);
  };

  return (
    <aside className="booking-panel">

      {/* Base price */}
      <div className="booking-price">
        <h3>{t('bookingPricesFrom')}</h3>

        <div className="booking-price-line">
          <svg
            viewBox="0 0 24 24"
            width="32"
            height="32"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 3h9l9 9-9 9-9-9V3Z" />
          </svg>

          <strong>$230</strong>
          <span>{t('bookingPerPerson')}</span>
        </div>
      </div>

      {/* Availability calendar */}
      <Accordion
        title={t('bookingAvailability')}
        open={open.availability}
        onToggle={() => toggle('availability')}
      >
        <Calendar
          viewMonth={viewMonth}
          selectedDate={selectedDate}
          dateChanged={dateChanged}
          onMonthChange={changeMonth}
          onDateChange={chooseDate}
        />
      </Accordion>

      {/* Date, passengers and departure time */}
      <Accordion
        title={t('bookingSelectDates')}
        open={open.dates}
        onToggle={() => toggle('dates')}
      >
        <TripDetails
          date={selectedDate}
          onShowCalendar={() =>
            setOpen((prev) => ({
              ...prev,
              availability: true
            }))
          }
          passengers={passengers}
          onPassengerChange={changePassengers}
          time={departureTime}
          onTimeChange={changeTime}
          slotsOpen={slotsOpen}
          onSlotsToggle={() =>
            setSlotsOpen((prev) => !prev)
          }
        />
      </Accordion>

      {/* Packages */}
      <Accordion
        title={t('bookingPackages')}
        open={open.packages}
        onToggle={() => toggle('packages')}
      >
        <PackageOptions
          selectedId={selectedPackage}
          onSelect={choosePackage}
          customizeOpen={customizeOpen}
          onCustomize={() =>
            setCustomizeOpen((prev) => !prev)
          }
          addCamera={addCamera}
          onCameraChange={setAddCamera}
        />
      </Accordion>

      {/* Pricing details */}
      <Accordion
        title={t('bookingPricingDetails')}
        open={open.pricing}
        onToggle={() => toggle('pricing')}
      >
        <Pricing
          passengers={passengers}
          selected={selected}
          surcharge={surcharge}
          extra={extra}
          total={total}
        />
      </Accordion>

    </aside>
  );
}

export default BookingPanel;
