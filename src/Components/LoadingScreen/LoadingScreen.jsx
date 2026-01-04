import React from "react";
// import "./LoadingScreen.css";

// const LoadingScreen = () => {
//   return (
//     <div className="loading-screen">
//       <div className="loading-container">
//         {/* Logo atau Icon - TEKS SAJA */}
//         <div className="loading-logo">
//           <h1 className="loading-title">TankPedia</h1>
//           <div className="loading-subtitle">Ensiklopedia Kendaraan Tempur</div>
//         </div>

//         {/* Loading Bar */}
//         <div className="loading-bar-container">
//           <div className="loading-bar"></div>
//         </div>

//         {/* Progress Text */}
//         <p className="loading-text">Memuat konten...</p>

//         {/* Loading Dots Animation */}
//         <div className="loading-dots">
//           <div className="dot"></div>
//           <div className="dot"></div>
//           <div className="dot"></div>
//         </div>

//         {/* Tips/Quote */}
//         <div className="loading-tips">
//           <p className="tip-text">
//             "Ilmu pengetahuan adalah senjata terkuat untuk mengubah dunia"
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoadingScreen;

const LoadingScreen = () => {
  return (
    <div
      className="simple-loading"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "#fcf8ee",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      <div style={{ textAlign: "center" }}>
        {/* Spinner dengan warna tema */}
        <div
          style={{
            width: "50px",
            height: "50px",
            border: "5px solid rgba(209, 169, 128, 0.2)",
            borderTopColor: "#D1A980",
            borderRadius: "50%",
            margin: "0 auto 1.5rem",
            animation: "spin 1s linear infinite",
          }}
        />

        {/* Text dengan warna tema */}
        <p
          style={{
            color: "#4a5568",
            fontSize: "1rem",
            fontWeight: "500",
            letterSpacing: "0.5px",
          }}
        >
          Memuat...
        </p>

        {/* Inline CSS untuk animation */}
        <style>
          {`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    </div>
  );
};

export default LoadingScreen;
