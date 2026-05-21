import './App.css'
import { twMerge } from 'tailwind-merge'
import { useState } from 'react'

// Komponen tombol kalkulator.
// Kita pakai tiga bagian penting di parameter:
// - children: isi tombol, misalnya angka "1" atau simbol "+".
// - className: tambahan kelas CSS khusus untuk tombol itu saja.
// - ...rest: semua properti lain selain children dan className.
function CalculatorButton({ children, className, ...rest }) {
  return (
    <button
      className={twMerge(
        "bg-gray-100 py-5 aspect-square rounded-2xl shadow-sm hover:brightness-95 hover:cursor-pointer active:brightness-90 transition-all text-gray-800 duration-100 text-3xl",
        className
      )}
      {...rest} // pakai semuanya: onClick, type, atau props lain yang dikirim.
    >
      {children} {/* tampilkan isi tombol di sini */}
    </button>
  )
}

function Calculator() {
  // curVal: angka yang sedang diketik saat ini, disimpan sebagai string.
  const [curVal, setcurVal] = useState("")
  // prevVal: angka pertama sebelum operator diklik.
  const [prevVal, setPrevVal] = useState("")
  // op: operator yang dipilih (+, -, *, ÷)
  const [op, setOp] = useState("")

  // Menangani input angka / titik.
  // setcurVal menerima fungsi dengan prev, jadi kita selalu menambahkan ke nilai terbaru.
  function handleButtonClick(i) {
    setcurVal((prev) => prev + i)
  }

  // Reset semua state ketika tombol C diklik.
  function handleClear() {
    setcurVal("")
    setPrevVal("")
    setOp("")
  }

  // Mengubah nilai saat ini jadi persen.
  // Contoh: 50 jadi 0.5.
  function handlePercent() {
    setcurVal((prev) => prev / 100)
  }

  // Menghitung akar kuadrat dari nilai saat ini.
  function handleSqrt() {
    setcurVal((prev) => Math.sqrt(prev))
  }

  // Saat operator diklik, kita simpan operator dan nilai sekarang ke prevVal.
  // Kemudian kosongkan curVal agar angka berikutnya bisa dimasukkan.
  function handleOp(op) {
    setOp(op)
    setPrevVal(curVal)
    setcurVal("")
  }

  // Menghitung hasil ketika tombol = diklik.
  function handleEquals() {
    if (op === "+") {
      // Untuk penjumlahan, tambahkan angka kedua (curVal) ke angka pertama (prevVal).
      setcurVal((prev) => {
        const result = parseFloat(prev) + parseFloat(prevVal)
        // toFixed(2) membatasi angka jadi 2 desimal.
        // parseFloat(...).toString() menghapus trailing zero seperti 10.00 menjadi 10.
        return parseFloat(result.toFixed(2)).toString()
      })
      setPrevVal("")
      setOp("")
    } else if (op === "-") {
      // Untuk pengurangan, kurangi curVal dari prevVal.
      setcurVal((prev) => {
        const result = parseFloat(prevVal) - parseFloat(prev)
        return parseFloat(result.toFixed(2)).toString()
      })
      setPrevVal("")
      setOp("")
    } else if (op === "*") {
      // Untuk perkalian, kalikan prevVal dengan curVal.
      setcurVal((prev) => {
        const result = parseFloat(prevVal) * parseFloat(prev)
        return parseFloat(result.toFixed(2)).toString()
      })
      setPrevVal("")
      setOp("")
    } else if (op === "÷") {
      // Untuk pembagian, bagi prevVal dengan curVal.
      setcurVal((prev) => {
        const result = parseFloat(prevVal) / parseFloat(prev)
        return parseFloat(result.toFixed(2)).toString()
      })
      setPrevVal("")
      setOp("")
    }
  }

  function handleDisplay () {
    if (curVal.length === 0) {
      return "0"
    } else if (curVal === ".") {
      return "0.";
    } else {
      return parseFloat(curVal).toLocaleString();
    }
  }

  return (
    <div className="bg-white p-5 rounded-2xl">
      <div className="text-6xl text-right bg-gray-200 p-3 rounded-xl mb-6 min-h-24 flex items-center justify-end">
        {/* Tampilan angka: curVal kalau ada, jika kosong tampil "0" */}
        {handleDisplay()}
      </div>

      <div className="grid grid-cols-4 gap-4">
        {/* Tombol C untuk clear */}
        <CalculatorButton className="bg-red-100 text-red-400" onClick={handleClear}>
          C
        </CalculatorButton>
        {/* Tombol % untuk konversi persen */}
        <CalculatorButton onClick={handlePercent}>
          %
        </CalculatorButton>
        {/* Tombol √ untuk akar kuadrat */}
        <CalculatorButton onClick={handleSqrt}>
          √
        </CalculatorButton>
        {/* Tombol ÷ menyimpan operator ÷ */}
        <CalculatorButton className="bg-blue-100 text-blue-400" onClick={() => handleOp("÷")}>
          ÷
        </CalculatorButton>
        {/* Tombol angka 1-9, 0, dan titik . menambahkan karakter ke curVal */}
        <CalculatorButton onClick={() => handleButtonClick("1")}>1</CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("2")}>2</CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("3")}>3</CalculatorButton>
        <CalculatorButton className="bg-blue-100 text-blue-400" onClick={() => handleOp("*")}>
          X
        </CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("4")}>4</CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("5")}>5</CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("6")}>6</CalculatorButton>
        <CalculatorButton className="bg-blue-100 text-blue-400" onClick={() => handleOp("-")}>
          -
        </CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("7")}>7</CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("8")}>8</CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("9")}>9</CalculatorButton>
        <CalculatorButton className="bg-blue-100 text-blue-400" onClick={() => handleOp("+")}>
          +
        </CalculatorButton>
        <CalculatorButton className="col-span-2 aspect-auto" onClick={() => handleButtonClick("0")}>0</CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick(".")}>.</CalculatorButton>
        {/* Tombol = memanggil handleEquals untuk menghitung hasil */}
        <CalculatorButton className="bg-green-100 text-green-400" onClick={handleEquals}>=</CalculatorButton>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="bg-linear-to-br from-slate-800 to-slate-950 h-dvh flex items-center justify-center">
      <Calculator />
    </div>
  )
}

export default App
