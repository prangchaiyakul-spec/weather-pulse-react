import { useState, useEffect } from "react";

const getBackgroundImage = (mainweather) => {
  switch (mainweather) {
    case "Clear":
      return "/clear01.png";
    case "Clouds":
      return "/clound.png";
    case "Rain":
      return "/rain.png";
    case "Thunderstorm":
      return "/thunderstorm.png";
    default:
      return "/error02.png";  
  }
};      

function App() {
  const [city, setCity] = useState("Bangkok");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);

  const apiKey = "730c11749aaea30de30420e273ff6cd6";
    
  // 💡 1. แยกฟังก์ชันนี้ออกมาอยู่นอกสุด เพื่อให้ทัง useEffect และ fetchWeather ดึงไปรันได้จริง
  const getWeatherData = async (cityName) => {
    setError(null);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("หาเมืองนี้ไม่เจอครับ กรุณาพิมพ์ใหม่อีกครั้ง");
      }
      const data = await response.json();
      setWeatherData(data); // เก็บข้อมูลลง State
    } catch (err) {
      setError(err.message); // เก็บข้อความ Error ลง State
      setWeatherData(null);
    }
  }; 

  // 💡 2. ฟังก์ชันสำหรับรับแรงกระแทกจากปุ่มค้นหา แยกปิดปีกกา {} ให้ถูกต้องชัดเจน
  const fetchWeather = async (e) => {
    e.preventDefault();
    getWeatherData(city); 
  };

  // 💡 3. เปิดให้ useEffect ทำงานได้ทันทีตั้งแต่เสี้ยววินาทีแรกที่แอปเปิดใช้งาน (Auto Fetch)
  useEffect(() => {
    getWeatherData("Bangkok");
  }, []);

  return (
    <div 
      className="text-white p-4 sm:p-6 transition-all duration-500 overflow-x-hidden min-h-screen"
      style={{
        width: "100vw",
        position: "absolute",
        top: 0,
        left: 0,
        display: "flex",
        flexDirection: "column",
        backgroundImage: `url(${
          weatherData ? getBackgroundImage(weatherData.weather[0].main) : getBackgroundImage("Default")
        })`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      
      {/* 🌟 ส่วนที่ 1: แถบเมนูด้านบน */}
      <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 border-b border-white/10 pb-4 mb-6 relative">
        <h1 className="text-2xl font-bold tracking-wide">🌤️ The Weather Pulse</h1>
        <form 
          onSubmit={fetchWeather}
          className="flex gap-2 w-full md:w-auto justify-end"
        >   
          <input
            type="text"
            placeholder="พิมพ์ชื่อเมืองภาษาอังกฤษ..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{
              padding: "8px 16px",
              borderRadius: "12px", 
              backgroundColor: "rgba(255, 255, 255, 0.15)", 
              color: "white",
              border: "1px solid rgba(255, 255, 255, 0.25)", 
              backdropFilter: "blur(8px)", 
              fontSize: "14px",
              outline: "none",
              boxSizing: "border-box",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)"
            }}
            className="w-full md:w-60 placeholder-white/70"
          />
          <button 
            type="submit" 
            style={{
              padding: "8px 20px",
              backgroundColor: "#ffffff", 
              color: "#0f172a", 
              fontWeight: "bold",
              borderRadius: "12px", 
              border: "none",
              cursor: "pointer",
              fontSize: "14px",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
              whiteSpace: "nowrap"
            }}
          >
            Search
          </button>
        </form>
      </div>

      {/* 🌟 ส่วนที่ 2: ร่างแหคอนเทนเนอร์อัจฉริยะ (แก้ปัญหาบล็อกชนกัน) */}
      {/* บนคอมจะจัดเรียงแนวนอนแยกซ้ายขวา (lg:flex-row lg:justify-between) แต่พอบนมือถือหรือย่อจอจะจับเรียงเป็นแนวตั้งตรงกลางทันที (flex-col items-center) */}
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:justify-between gap-8 my-auto p-2 sm:p-6">
        
        {/* 🟢 กลุ่มฝั่งซ้าย: บล็อกสภาพอากาศหลัก */}
        <div className="w-full max-w-[320px] z-10 flex flex-col items-center">
          {error && (
            <div className="w-full flex flex-col items-center animate-fade-in">
            </div>
          )}

          {/* บล็อกสภาพอากาศหลัก */}
          {weatherData && (
            <div 
              style={{
                width: "100%",
                textAlign: "center",
                padding: "32px",
                borderRadius: "24px", 
                backgroundColor: "rgba(255, 255, 255, 0.08)",  
                backdropFilter: "blur(16px)",                 
                WebkitBackdropFilter: "blur(16px)",           
                border: "1px solid rgba(255, 255, 255, 0.18)", 
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)", 
                boxSizing: "border-box"
              }}
            >
              <h1 className="text-2xl font-medium mb-1 text-white drop-shadow-md">{weatherData.name}</h1>
              <p className="text-sm text-amber-300 font-bold tracking-wider mb-4 drop-shadow-sm">{weatherData.sys.country}</p>
              <p className="text-7xl font-normal text-white my-6 drop-shadow-lg">{Math.round(weatherData.main.temp)}°C</p>
              <p className="text-white capitalize text-lg font-normal drop-shadow-sm">{weatherData.weather[0].description}</p>
            </div>
          )}
        </div> 

        {/* 🔵 กลุ่มฝั่งขวา: บล็อกย่อยแสดง ความชื้น และ ความเร็วลม */}
        {/* บนคอมจะรักษาระยะห่างจากขอบขวา (lg:mr-[40px]) แต่พอบนมือถือจะกว้างเต็มพิกัดและซ้อนกันแนวตั้งพอดีเป๊ะ */}
        {weatherData && (
          <div className="w-full max-w-[240px] flex flex-col gap-6 z-10 lg:mr-[40px]">
            {/* บล็อกย่อยอันบน: แสดงความชื้น */}
            <div 
              style={{
                width: "100%",
                textAlign: "center",
                padding: "20px",
                borderRadius: "16px",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
                boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
              }}
            >
              <p className="text-lg text-amber-300 font-semibold tracking-wider mb-1">Humidity</p>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyItems: "center", gap: "8px"}}>
                <img src="/waterdrop.png" alt="humidity" className="w-12 h-12 object-contain" />
                <p className="text-2xl font-normal text-white">{weatherData.main.humidity}%</p>
              </div>
            </div>
      
            {/* บล็อกย่อยอันล่าง: แสดงความเร็วลม */}
            <div
              style={{
                width: "100%",
                textAlign: "center",
                padding: "20px",
                borderRadius: "16px",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
                boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
              }}
            >
              <p className="text-lg text-amber-300 font-semibold tracking-wider mb-1">Wind Speed</p>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyItems: "center", gap: "8px"}}>
                <img src="/wind.png" alt="wind speed" className="w-12 h-12 object-contain" />
                <p className="text-2xl font-normal text-white">{weatherData.wind.speed} m/s</p>
              </div>
            </div>
          </div>
        )}

      </div> {/* ปิดกล่องคอนเทนเนอร์อัจฉริยะ */}

    </div> // ปิดแท็กตัวแม่นอกสุดของทั้งแอป
  );
} 

export default App;