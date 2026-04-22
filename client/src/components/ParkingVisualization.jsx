function ParkingVisualization({
  slots,
  selectedSlotId,
  onSelect,
  title = "Parking Layout",
  caption = "Choose a visible free space from the parking deck.",
  compact = false
}) {
  if (!slots?.length) {
    return (
      <div className={`parking-visual parking-visual--empty${compact ? " parking-visual--compact" : ""}`}>
        <div className="parking-visual__empty">
          <p className="parking-visual__title">{title}</p>
          <p>{caption}</p>
        </div>
      </div>
    );
  }

  const normalizedSlots = slots.map((slot, index) => {
    const id = slot._id || slot.id || `${slot.slotNumber}-${index}`;
    const isAvailable =
      slot.isAvailableForSelectedTime ?? (slot.status !== "occupied" && slot.status !== "booked");
    const state = id === selectedSlotId ? "selected" : isAvailable ? "free" : "busy";

    return {
      id,
      label: slot.slotNumber || `P-${index + 1}`,
      state
    };
  });

  const midpoint = Math.ceil(normalizedSlots.length / 2);
  const leftColumn = normalizedSlots.slice(0, midpoint);
  const rightColumn = normalizedSlots.slice(midpoint);

  return (
    <div className={`parking-visual${compact ? " parking-visual--compact" : ""}`}>
      {!compact && (
        <div className="parking-visual__header">
          <div>
            <p className="section-kicker">Live Parking Map</p>
            <h3 className="parking-visual__title">{title}</h3>
          </div>
          <p className="parking-visual__caption">{caption}</p>
        </div>
      )}

      <div className="parking-visual__layout">
        <div className="parking-visual__column">
          {leftColumn.map((slot) => (
            <ParkingSpot key={slot.id} slot={slot} onSelect={onSelect} />
          ))}
        </div>

        <div className="parking-visual__lane">
          <span className="parking-visual__entry">ENTRY</span>
          <div className="parking-visual__road" />
          <span className="parking-visual__entry parking-visual__entry--exit">EXIT</span>
        </div>

        <div className="parking-visual__column">
          {rightColumn.map((slot) => (
            <ParkingSpot key={slot.id} slot={slot} onSelect={onSelect} />
          ))}
        </div>
      </div>

      {!compact && (
        <div className="parking-legend">
          <LegendSwatch tone="free" label="Available" />
          <LegendSwatch tone="selected" label="Selected" />
          <LegendSwatch tone="busy" label="Unavailable" />
        </div>
      )}
    </div>
  );
}

function ParkingSpot({ slot, onSelect }) {
  const isInteractive = Boolean(onSelect) && (slot.state === "free" || slot.state === "selected");
  const className = `parking-spot parking-spot--${slot.state}`;

  if (!isInteractive) {
    return (
      <div className={className}>
        <span>{slot.label}</span>
      </div>
    );
  }

  return (
    <button className={className} type="button" onClick={() => onSelect?.(slot.id)}>
      <span>{slot.label}</span>
    </button>
  );
}

function LegendSwatch({ tone, label }) {
  return (
    <div className="parking-legend__item">
      <span className={`parking-legend__swatch parking-legend__swatch--${tone}`} />
      <span>{label}</span>
    </div>
  );
}

export default ParkingVisualization;
