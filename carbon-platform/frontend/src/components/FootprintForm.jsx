const DIET_OPTIONS = [
  { value: "meat_heavy", label: "Meat-heavy" },
  { value: "average", label: "Average / mixed" },
  { value: "vegetarian", label: "Vegetarian" },
  { value: "vegan", label: "Vegan" },
];

export const DEFAULT_FOOTPRINT_INPUT = {
  electricity_kwh_month: 300,
  car_km_week: 100,
  flights_per_year: 1,
  diet_type: "average",
};

/**
 * Controlled form for the four footprint inputs. `idPrefix` keeps
 * label/input `id` pairs unique when two instances of this form are
 * rendered on the same page (e.g. baseline + adjusted in the simulator).
 */
export default function FootprintForm({ values, onChange, idPrefix = "f" }) {
  function set(field, value) {
    onChange({ ...values, [field]: value });
  }

  return (
    <fieldset className="flex flex-col gap-5">
      <div>
        <label
          htmlFor={`${idPrefix}-electricity`}
          className="block text-sm font-medium text-ink"
        >
          Electricity use
          <span className="font-normal text-sage"> — kWh per month</span>
        </label>
        <input
          id={`${idPrefix}-electricity`}
          type="number"
          min="0"
          max="10000"
          step="10"
          value={values.electricity_kwh_month}
          onChange={(e) => set("electricity_kwh_month", Number(e.target.value))}
          className="tabular mt-1.5 w-full rounded-sm border border-sage/40 bg-paper px-3 py-2 focus:border-moss"
        />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-car`} className="block text-sm font-medium text-ink">
          Car travel
          <span className="font-normal text-sage"> — km per week</span>
        </label>
        <input
          id={`${idPrefix}-car`}
          type="number"
          min="0"
          max="5000"
          step="5"
          value={values.car_km_week}
          onChange={(e) => set("car_km_week", Number(e.target.value))}
          className="tabular mt-1.5 w-full rounded-sm border border-sage/40 bg-paper px-3 py-2 focus:border-moss"
        />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-flights`} className="block text-sm font-medium text-ink">
          Flights
          <span className="font-normal text-sage"> — return trips per year</span>
        </label>
        <input
          id={`${idPrefix}-flights`}
          type="number"
          min="0"
          max="100"
          step="1"
          value={values.flights_per_year}
          onChange={(e) => set("flights_per_year", Number(e.target.value))}
          className="tabular mt-1.5 w-full rounded-sm border border-sage/40 bg-paper px-3 py-2 focus:border-moss"
        />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-diet`} className="block text-sm font-medium text-ink">
          Diet pattern
        </label>
        <select
          id={`${idPrefix}-diet`}
          value={values.diet_type}
          onChange={(e) => set("diet_type", e.target.value)}
          className="mt-1.5 w-full rounded-sm border border-sage/40 bg-paper px-3 py-2 focus:border-moss"
        >
          {DIET_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </fieldset>
  );
}
