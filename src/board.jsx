import { useState, useEffect } from "react";
import { Sun, Moon, Phone, DownloadCloud, Trash2 } from "lucide-react";
import { motion } from "framer-motion";

export default function PrecisionDashboard() {
  const PRICE_PER_HOUR = 3000;
  const FIXED_RENT = 180000;
  const FIXED_ELECTRICITY = 20000;
  const FIXED_COSTS = FIXED_RENT + FIXED_ELECTRICITY;

  const [hoursPerDay, setHoursPerDay] = useState(8);
  const [daysPerMonth, setDaysPerMonth] = useState(30);

  const dailyGamingIncome = Math.round(hoursPerDay * PRICE_PER_HOUR);
  const monthlyGamingIncome = Math.round(dailyGamingIncome * daysPerMonth);
  const monthlyProfit = monthlyGamingIncome - FIXED_COSTS;

  const [records, setRecords] = useState([]);
  const [printing, setPrinting] = useState(0);
  const [photocopying, setPhotocopying] = useState(0);
  const [scanning, setScanning] = useState(0);
  const [dailyHours, setDailyHours] = useState(0);
  const [expenses, setExpenses] = useState(0);

  const today = new Date().toISOString().slice(0, 10);

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("pds_records");
    if (saved) setRecords(JSON.parse(saved));

    const savedTheme = localStorage.getItem("pds_theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("pds_records", JSON.stringify(records));
  }, [records]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("pds_theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const addRecord = () => {
    const gamingIncome = dailyHours * PRICE_PER_HOUR;
    const totalIncome = gamingIncome + printing + photocopying + scanning;
    const profit = totalIncome - expenses;

    const newRecord = {
      date: today,
      hours: dailyHours,
      printing,
      photocopying,
      scanning,
      expenses,
      totalIncome,
      profit,
    };

    setRecords((prev) => [...prev, newRecord]);

    setDailyHours(0);
    setPrinting(0);
    setPhotocopying(0);
    setScanning(0);
    setExpenses(0);
  };

  const clearRecords = () => {
    if (window.confirm("Are you sure you want to clear all records?")) {
      setRecords([]);
      localStorage.removeItem("pds_records");
    }
  };

  const totalIncomeSum = records.reduce((sum, r) => sum + r.totalIncome, 0);
  const totalProfitSum = records.reduce((sum, r) => sum + r.profit, 0);

  const handleExport = () => window.print();

  return (
    <div className="min-h-screen p-4 sm:p-6 transition-colors bg-gray-100 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between mb-6"
        >
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100">
              PRECISION DATA SOLUTIONS Hub
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              PlayStation Business Dashboard & Daily Tracker
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile Export Button */}
            <button
              onClick={handleExport}
              className="md:hidden p-2 bg-indigo-600 text-white rounded-lg"
            >
              <DownloadCloud size={18} />
            </button>

            <a
              href="tel:0758582924"
              className="hidden md:flex items-center gap-2 bg-yellow-100 dark:bg-yellow-600 text-yellow-800 dark:text-white px-3 py-2 rounded-lg text-sm"
            >
              <Phone size={16} /> 0758582924
            </a>

            <button
              onClick={handleExport}
              className="hidden md:flex items-center gap-2 bg-indigo-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-indigo-700"
            >
              <DownloadCloud size={16} /> Export
            </button>
          </div>
        </motion.header>

        {/* Calculator */}
        <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow mb-8">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Income & Profit Calculator
          </h2>

          <label className="block text-sm mb-2 text-gray-700 dark:text-gray-400">
            Hours per day: {hoursPerDay}
          </label>

          <motion.input
            whileTap={{ scale: 1.02 }}
            type="range"
            min={1}
            max={16}
            value={hoursPerDay}
            onChange={(e) => setHoursPerDay(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <InfoCard label="Daily Gaming Income" value={dailyGamingIncome} />
            <InfoCard label="Monthly Gaming Income" value={monthlyGamingIncome} />
            <InfoCard label="Fixed Costs" value={FIXED_COSTS} red />
            <InfoCard label="Monthly Profit" value={monthlyProfit} green />
          </div>
        </section>

        {/* Daily Tracker */}
        <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow mb-10">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Daily Finance Tracker
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <Input label="Hours Played" value={dailyHours} set={setDailyHours} />
            <Input label="Printing Income" value={printing} set={setPrinting} />
            <Input label="Photocopying Income" value={photocopying} set={setPhotocopying} />
            <Input label="Scanning Income" value={scanning} set={setScanning} />
            <Input label="Expenses" value={expenses} set={setExpenses} />
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <button
              onClick={addRecord}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700"
            >
              Add Record
            </button>

            <button
              onClick={clearRecords}
              className="px-4 py-2 bg-red-100 dark:bg-red-800 text-red-600 dark:text-red-100 rounded-lg text-sm flex items-center gap-2"
            >
              <Trash2 size={14} /> Clear All
            </button>
          </div>

          {records.length > 0 ? (
            <div className="overflow-x-auto border rounded-lg">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-200">
                  <tr>
                    {[
                      "Date",
                      "Hours",
                      "Printing",
                      "Photocopying",
                      "Scanning",
                      "Expenses",
                      "Total Income",
                      "Profit",
                    ].map((h) => (
                      <th key={h} className="px-3 py-2 text-left whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="dark:text-gray-300">
                  {records.map((r, i) => (
                    <tr key={i} className="border-t dark:border-gray-700">
                      <td className="px-3 py-2">{r.date}</td>
                      <td className="px-3 py-2 text-right">{r.hours}</td>
                      <td className="px-3 py-2 text-right">{r.printing.toLocaleString()}</td>
                      <td className="px-3 py-2 text-right">{r.photocopying.toLocaleString()}</td>
                      <td className="px-3 py-2 text-right">{r.scanning.toLocaleString()}</td>
                      <td className="px-3 py-2 text-right text-red-500">
                        {r.expenses.toLocaleString()}
                      </td>
                      <td className="px-3 py-2 text-right">{r.totalIncome.toLocaleString()}</td>
                      <td
                        className={`px-3 py-2 text-right ${
                          r.profit >= 0 ? "text-green-500" : "text-red-500"
                        }`}
                      >
                        {r.profit.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>

                <tfoot className="bg-gray-100 dark:bg-gray-700 font-semibold">
                  <tr>
                    <td colSpan="6" className="px-3 py-2">
                      Totals
                    </td>
                    <td className="px-3 py-2 text-right">
                      UGX {totalIncomeSum.toLocaleString()}
                    </td>
                    <td className="px-3 py-2 text-right text-green-500">
                      UGX {totalProfitSum.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          ) : (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              No records yet. Add your first entry.
            </p>
          )}
        </section>

        <footer className="mt-6 text-center text-xs text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} PRECISION DATA SOLUTIONS Hub
        </footer>
      </div>
    </div>
  );
}

// Reusable components
function Input({ label, value, set }) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="transition">
      <label className="block text-xs mb-1 text-gray-600 dark:text-gray-300">{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => set(Number(e.target.value))}
        className="w-full border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-400"
      />
    </motion.div>
  );
}

function InfoCard({ label, value, red, green }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900 shadow text-center"
    >
      <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
      <p
        className={`mt-1 text-lg font-semibold ${
          red
            ? "text-red-600"
            : green
            ? "text-green-600"
            : "text-gray-900 dark:text-gray-100"
        }`}
      >
        UGX {value.toLocaleString()}
      </p>
    </motion.div>
  );
}
