import React from "react";
import { Card } from "react-bootstrap";

export default function CardInfoMontor({
  label,
  value,
  suffix,
  variant,
  fieldName2,
  bgColor,
  height = "10rem",
  fontSize = "2.5rem", // BESAR untuk value
  iconClass,
}: ICardInfo) {
  return (
    <Card
      key={variant}
      text="white"
      bg={bgColor ? undefined : variant} // gunakan variant kalau tidak ada bgColor
      className="position-relative overflow-hidden shadow-lg hover"
      style={{
        backgroundColor: bgColor || undefined, // kalau bgColor ada, pakai ini
        borderRadius: "0rem",
        minHeight: height,
        height: height,
        width: "100%",
      }}
    >
      <Card.Body className="d-flex flex-column justify-content-between p-4 position-relative">
        {/* Ikon super besar di kanan atas */}
        {iconClass && (
          <i
            className={`bi ${iconClass}`}
            style={{
              fontSize: "7.5rem",
              position: "absolute",
              top: "1rem",
              right: "1rem",
              color: "rgba(255, 255, 255, 0.23)",
              zIndex: 0,
              pointerEvents: "auto", // biar bisa di-hover
              transition: "transform 0.3s ease, filter 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.5)";
              e.currentTarget.style.filter =
                "drop-shadow(0 0 5px rgba(255, 255, 255, 0.2))";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.filter = "none";
            }}
          ></i>
        )}
        {/* Konten utama */}
      <div style={{ zIndex: 2 }}>
  <div className="d-flex flex-column">
    {/* Hanya untuk SUKSES DIKIRIM tampilkan layout dibagi dua */}
    {label === "SUKSES DIKIRIM" ? (
      
  <div
    className="d-flex justify-content-between align-items-center"
    style={{ fontSize: fontSize, lineHeight: 1.1, height: "10rem" }}
  >
     <span
      className="text-white-50 text-uppercase"
      style={{
        fontSize: "1.4rem",
        fontWeight: 600,
        letterSpacing: "0.06rem",
        marginTop: "0.3rem",
      }}
    >
      {label}
    </span>
    <div className="text-center flex-fill">
      <span className="fw-bold">{value}</span>
      <div className="text-white-50" style={{ fontSize: "1.2rem" }}>
        TOTAL
      </div>
    </div>

    {/* Garis vertikal */}
    <div
      style={{
        width: "1px",
        backgroundColor: "rgba(255,255,255,0.5)",
        height: "100%",
      }}
    ></div>

    <div className="text-center flex-fill">
      <span className="fw-bold">{fieldName2}</span>
      <div className="text-white-50" style={{ fontSize: "1.2rem" }}>
        {">5 MENIT"}
      </div>
    </div>
    
  </div>
  
): (
      // Layout default untuk label lain
      <div
        className="d-flex align-items-center"
        style={{ fontSize: fontSize, lineHeight: 1.1 }}
      >
        <span className="fw-bold">{value}</span>

      

        {suffix && (
          <span className="ms-2" style={{ fontSize: "1.8rem" }}>
            {suffix}
          </span>
        )}
      </div>
    )}

    <span
      className="text-white-50 text-uppercase"
      style={{
        fontSize: "1.4rem",
        fontWeight: 600,
        letterSpacing: "0.06rem",
        marginTop: "0.3rem",
      }}
    >
      {label}
    </span>
  </div>
</div>


        {/* View More Section
        <div
          className="d-flex align-items-center justify-content-between px-3"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.2)", // ✅ efek gelap transparan
            padding: "0.75rem 1rem",
            margin: "-1.5rem -1.5rem 0", // agar full width ke sisi card
            marginTop: "4rem", // buat agak bawah
            zIndex: 2,
          }}
        >
          <span
            style={{
              fontSize: "1.3rem",
              fontWeight: 600,
              color: "#fff",
              opacity: 0.95,
            }}
          >
            View More
          </span>
          <i
            className="bi bi-arrow-right-circle"
            style={{ fontSize: "1.8rem", color: "#fff", opacity: 0.95 }}
          ></i>
        </div> */}
      </Card.Body>
    </Card>
  );
}

interface ICardInfo {
  label?: string;
  variant?: string;
  value?: any;
  fieldName2?: any;
  suffix?: any;
  height?: string;
  subname?: string;
  fontSize?: string;
  iconClass?: string;
  bgColor?: string; // ✅ tambahkan ini
  textColor?: string; // ✅ tambahkan ini
}
