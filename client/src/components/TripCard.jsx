import { useState } from "react";

function TripCard({ trip, onSelectTag }) {
  const [copied, setCopied] = useState(false);

  const shortDescription = trip.description.slice(0, 100);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(trip.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "24px",
        marginBottom: "32px",
        alignItems: "flex-start",
      }}
    >
      <img
        src={trip.photos[0]}
        alt={trip.title}
        style={{
          width: "300px",
          height: "200px",
          objectFit: "cover",
          borderRadius: "16px",
        }}
      />

      <div style={{ textAlign: "left", flex: 1 }}>
        <a
          href={trip.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "#111",
            textDecoration: "none",
          }}
        >
          {trip.title}
        </a>

        <p style={{ color: "#666", margin: "8px 0" }}>{shortDescription}</p>

        <a
          href={trip.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#2c93d5", textDecoration: "underline" }}
        >
          อ่านต่อ
        </a>

        <div style={{ margin: "10px 0", fontSize: "14px", color: "#666" }}>
          <span>หมวด: </span>
          {trip.tags.map((tag, index) => (
            <button
              type="button"
              key={index}
              onClick={() => onSelectTag(tag)}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                marginRight: "8px",
                color: "#666",
                textDecoration: "underline",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginTop: "12px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {trip.photos.slice(1, 4).map((photo, index) => (
              <img
                key={index}
                src={photo}
                alt={`${trip.title}-${index + 1}`}
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            title="คัดลอกลิงก์"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              border: "1px solid #2c93d5",
              backgroundColor: copied ? "#2c93d5" : "#fff",
              color: copied ? "#fff" : "#2c93d5",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            {copied ? (
              "✓"
            ) : (
              <img
                src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyOCIgaGVpZ2h0PSIyOCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMyYzkzZDUiIHN0cm9rZS13aWR0aD0iMS43NSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1saW5rIHByZXZpZXctaWNvbiI+PHBhdGggZD0ibTExIDYgMS41LTEuNWE1IDUgMCAwIDEgOC40MTUgMy41MUE1IDUgMCAwIDEgMTkuNSAxMS41TDE4IDEzIi8+PHBhdGggZD0ibTEzIDE4LTEuNSAxLjVhNSA1IDAgMCAxLTguNDE1LTMuNTFBNSA1IDAgMCAxIDQuNSAxMi41TDYgMTEiLz48cGF0aCBkPSJtOSAxNSA2LTYiLz48L3N2Zz4="
                alt="คัดลอกลิงก์"
                style={{ width: "20px", height: "20px" }}
              />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TripCard;