import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Car,
  Users,
  Award,
  Zap,
} from "lucide-react";

const FONT = "Arial, Helvetica, sans-serif";

const INSTRUCTEURS = [
  { naam: "Jan de Vries", specialisatie: "Aangepast rijden", ervaring: "12 jaar", kleur: "#c5dff8" },
  { naam: "Sara Bakker", specialisatie: "Automaat & handgeschakeld", ervaring: "8 jaar", kleur: "#d8e8c4" },
  { naam: "Tom Mulder", specialisatie: "Elektrisch rijden", ervaring: "5 jaar", kleur: "#fef3b4" },
  { naam: "Lisa van Dijk", specialisatie: "Rijangst begeleiding", ervaring: "10 jaar", kleur: "#daeaf8" },
];

const HomePage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ naam: "", email: "", telefoon: "", bericht: "" });
  const [verzonden, setVerzonden] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setVerzonden(true);
  };

  return (
    // Negative margin to escape MainLayout's p-6 padding, so sections go full-width
    <div style={{ fontFamily: FONT, fontSize: "12px", margin: "-1.5rem -1.5rem 0 -1.5rem" }}>

      {/* === HERO === */}
      <section
        id="home"
        style={{
          background: "linear-gradient(150deg, #f7f9f4 0%, #daeaf8 50%, #d8e8c4 100%)",
          position: "relative",
          overflow: "hidden",
          padding: "4rem 1.5rem 5rem",
        }}
      >
        {/* Decoratieve blob */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            opacity: 0.2,
            pointerEvents: "none",
            background: "radial-gradient(circle, #fef3b4, transparent 70%)",
          }}
        />

        {/* === HERO GRID: 2 kolommen op brede schermen === */}
        <div
          style={{
            maxWidth: "72rem",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "4rem",
            alignItems: "center",
            position: "relative",
            zIndex: 10,
          }}
        >
          {/* Linker kolom: tekst */}
          <div>
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.25rem 0.75rem",
                borderRadius: "9999px",
                marginBottom: "1.25rem",
                background: "#fef3b4",
                border: "1px solid #e8c832",
              }}
            >
              <Zap size={12} color="#c8a800" />
              <span style={{ color: "#7a5c00", fontSize: "0.72rem", fontWeight: "bold" }}>
                Gespecialiseerd in jongeren met een fysieke beperking
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                fontWeight: "bold",
                color: "#1e2b1a",
                lineHeight: 1.25,
                marginBottom: "1rem",
              }}
            >
              Autorijschool<br />
              <span style={{ color: "#4a7fc1" }}>Vierkante Wielen</span>
            </h1>

            <p
              style={{
                color: "#5a7090",
                lineHeight: 1.8,
                maxWidth: "28rem",
                marginBottom: "1.5rem",
                fontSize: "0.88rem",
              }}
            >
              Rijden leren op jouw manier. Wij bieden persoonlijke begeleiding aan iedereen,
              met speciale aandacht voor leerlingen met een fysieke beperking. Modern wagenpark,
              inclusief twee elektrische auto's.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <button
                onClick={() => navigate("/inschrijven")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.75rem 1.25rem",
                  borderRadius: "0.75rem",
                  fontWeight: "bold",
                  fontSize: "0.875rem",
                  background: "#4a7fc1",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Gratis proefles aanvragen <ChevronRight size={16} />
              </button>
              <button
                onClick={() => navigate("/contact")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.75rem 1.25rem",
                  borderRadius: "0.75rem",
                  fontWeight: "bold",
                  fontSize: "0.875rem",
                  border: "2px solid #4a7fc1",
                  color: "#4a7fc1",
                  background: "transparent",
                  cursor: "pointer",
                }}
              >
                Contact opnemen
              </button>
            </div>

            {/* Stats */}
            <div style={{ display: "flex", gap: "1.5rem", marginTop: "2rem" }}>
              {[
                { label: "Actieve leerlingen", val: "47" },
                { label: "Slagingspercentage", val: "89%" },
                { label: "Jaar ervaring", val: "15+" },
              ].map(({ label, val }) => (
                <div key={label}>
                  <div style={{ fontSize: "1.4rem", fontWeight: "bold", color: "#4a7fc1" }}>{val}</div>
                  <div style={{ color: "#5a7090", fontSize: "0.72rem" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Rechter kolom: kaart */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div
              style={{
                width: "100%",
                maxWidth: "20rem",
                borderRadius: "1rem",
                overflow: "hidden",
                boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)",
                background: "#fff",
                border: "1.5px solid #c5dff8",
              }}
            >
              <div style={{ padding: "1rem 1.25rem", background: "linear-gradient(135deg, #4a7fc1, #7aaa50)" }}>
                <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.7rem" }}>Mijn lesprogramma</p>
                <p style={{ color: "#fff", fontWeight: "bold", fontSize: "1rem" }}>Sophie van Berg</p>
                <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.72rem" }}>Instructeur: Jan de Vries</p>
              </div>
              <div style={{ padding: "1rem 1.25rem" }}>
                <p style={{ color: "#5a7090", fontSize: "0.7rem", fontWeight: "bold", marginBottom: 8 }}>KOMENDE LESSEN</p>
                {[
                  { dag: "Ma 16 jun", tijd: "09:00 – 10:00", doel: "Voorrangsregels", kleur: "#c5dff8" },
                  { dag: "Wo 18 jun", tijd: "14:00 – 15:00", doel: "Parallelparkeren", kleur: "#d8e8c4" },
                  { dag: "Vr 20 jun", tijd: "10:00 – 11:00", doel: "Snelweg rijden", kleur: "#fef3b4" },
                ].map(({ dag, tijd, doel, kleur }) => (
                  <div key={dag} style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                    <div
                      style={{
                        width: "0.625rem",
                        height: "0.625rem",
                        borderRadius: "50%",
                        flexShrink: 0,
                        background: kleur,
                        border: "2px solid rgba(0,0,0,0.1)",
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ color: "#1e2b1a", fontWeight: "bold", fontSize: "0.78rem" }}>{dag} · {tijd}</div>
                      <div style={{ color: "#5a7090", fontSize: "0.7rem" }}>{doel}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  margin: "0 1.25rem 1.25rem",
                  borderRadius: "0.75rem",
                  padding: "0.75rem 1rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "#eef4fb",
                }}
              >
                <span style={{ color: "#5a7090", fontSize: "0.72rem" }}>Resterende lessen</span>
                <span style={{ color: "#4a7fc1", fontWeight: "bold", fontSize: "1rem" }}>8 les</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === OVER ONS === */}
      <section id="over" style={{ padding: "5rem 1.5rem", background: "#fff" }}>
        <div
          style={{
            maxWidth: "72rem",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "3.5rem",
            alignItems: "center",
          }}
        >
          <div>
            <span
              style={{
                display: "inline-block",
                padding: "0.25rem 0.75rem",
                borderRadius: "9999px",
                fontSize: "0.75rem",
                fontWeight: "bold",
                marginBottom: "1rem",
                background: "#d8e8c4",
                color: "#3d6025",
              }}
            >
              Over ons
            </span>
            <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: "bold", color: "#1e2b1a", marginBottom: 14 }}>
              Doel & Visie
            </h2>
            <p style={{ color: "#5a7090", lineHeight: 1.8, marginBottom: 14, fontSize: "0.88rem" }}>
              Rijschool Vierkante Wielen gelooft dat <strong>iedereen</strong> recht heeft op goede rijopleidingen,
              ongeacht lichamelijke beperkingen. Wij zijn gespecialiseerd in het begeleiden van jongeren
              met een fysieke beperking en bieden maatwerk rijopleidingen in een veilige omgeving.
            </p>
            <p style={{ color: "#5a7090", lineHeight: 1.8, marginBottom: 20, fontSize: "0.88rem" }}>
              Met vier ervaren instructeurs en een modern wagenpark — waaronder twee volledig elektrische auto's —
              bieden wij eigentijdse rijopleiding aan die past bij de toekomst.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                "Gespecialiseerd in aangepast rijden",
                "Twee moderne elektrische leswagens",
                "Flexibele ophaallocatie per les",
                "Persoonlijke begeleiding naar CBR-examen",
              ].map((item) => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <CheckCircle size={15} color="#7aaa50" />
                  <span style={{ color: "#1e2b1a", fontSize: "0.82rem" }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem" }}>
            {[
              { icon: <Car size={22} color="#4a7fc1" />, titel: "Aangepaste auto's", tekst: "Onze leswagens zijn voorzien van aanpassingen voor bestuurders met een fysieke beperking.", kleur: "#c5dff8" },
              { icon: <Users size={22} color="#5e8040" />, titel: "4 Instructeurs", tekst: "Elk met eigen specialisatie: van rijangst tot elektrisch rijden en aangepast rijden.", kleur: "#d8e8c4" },
              { icon: <Award size={22} color="#c8a800" />, titel: "89% slagingspercentage", tekst: "Onze leerlingen halen bovengemiddeld vaker hun rijbewijs in één keer.", kleur: "#fef3b4" },
              { icon: <Zap size={22} color="#4a7fc1" />, titel: "Elektrisch rijden", tekst: "Leer meteen rijden in een elektrische auto — de toekomst van mobiliteit.", kleur: "#daeaf8" },
            ].map(({ icon, titel, tekst, kleur }) => (
              <div key={titel} style={{ borderRadius: "1rem", padding: "1rem", background: kleur }}>
                <div style={{ marginBottom: "0.5rem" }}>{icon}</div>
                <p style={{ fontWeight: "bold", color: "#1e2b1a", fontSize: "0.82rem", marginBottom: 4 }}>{titel}</p>
                <p style={{ color: "#5a7090", fontSize: "0.72rem", lineHeight: 1.6 }}>{tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === DIENSTEN === */}
      <section id="diensten" style={{ padding: "5rem 1.5rem", background: "#f7f9f4" }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span
              style={{
                display: "inline-block",
                padding: "0.25rem 0.75rem",
                borderRadius: "9999px",
                fontSize: "0.75rem",
                fontWeight: "bold",
                marginBottom: "1rem",
                background: "#c5dff8",
                color: "#2a5a8a",
              }}
            >
              Diensten
            </span>
            <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: "bold", color: "#1e2b1a" }}>
              Wat bieden wij aan?
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
            {[
              {
                titel: "Rijlessen",
                items: ["Beginnerslessen", "Opfriscursus", "Aangepast rijden", "Elektrisch rijden", "Rijangst begeleiding"],
                kleur: "#c5dff8",
                accentKleur: "#4a7fc1",
              },
              {
                titel: "CBR Examen",
                items: ["Theorie voorbereiding", "Praktijkexamen aanvraag", "Examenvoorbereiding", "AVB & AVD"],
                kleur: "#d8e8c4",
                accentKleur: "#5e8040",
              },
              {
                titel: "Extra service",
                items: ["Ophaalservice bij jou thuis", "Flexibele tijden", "Online lesrooster", "Directe communicatie instructeur"],
                kleur: "#fef3b4",
                accentKleur: "#c8a800",
              },
            ].map(({ titel, items, kleur, accentKleur }) => (
              <div
                key={titel}
                style={{
                  borderRadius: "1rem",
                  overflow: "hidden",
                  boxShadow: "0 1px 3px 0 rgba(0,0,0,0.1)",
                  background: "#fff",
                  border: `1.5px solid ${kleur}`,
                }}
              >
                <div style={{ padding: "1rem 1.25rem", background: kleur }}>
                  <h3 style={{ fontWeight: "bold", color: "#1e2b1a", fontSize: "1rem" }}>{titel}</h3>
                </div>
                <div style={{ padding: "1rem 1.25rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {items.map((item) => (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <div style={{ width: "0.375rem", height: "0.375rem", borderRadius: "50%", background: accentKleur, flexShrink: 0 }} />
                      <span style={{ color: "#5a7090", fontSize: "0.82rem" }}>{item}</span>
                    </div>
                  ))}
                </div>
                <div style={{ padding: "0 1.25rem 1.25rem" }}>
                  <button
                    onClick={() => navigate("/inschrijven")}
                    style={{
                      width: "100%",
                      padding: "0.5rem",
                      borderRadius: "0.75rem",
                      fontSize: "0.75rem",
                      fontWeight: "bold",
                      background: accentKleur,
                      color: "#fff",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Meer info
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === INSTRUCTEURS === */}
      <section id="instructeurs" style={{ padding: "5rem 1.5rem", background: "#fff" }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span
              style={{
                display: "inline-block",
                padding: "0.25rem 0.75rem",
                borderRadius: "9999px",
                fontSize: "0.75rem",
                fontWeight: "bold",
                marginBottom: "1rem",
                background: "#d8e8c4",
                color: "#3d6025",
              }}
            >
              Ons team
            </span>
            <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: "bold", color: "#1e2b1a" }}>
              Onze instructeurs
            </h2>
            <p style={{ color: "#5a7090", marginTop: 8, fontSize: "0.85rem" }}>
              4 gecertificeerde instructeurs, elk met hun eigen specialisatie.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem" }}>
            {INSTRUCTEURS.map(({ naam, specialisatie, ervaring, kleur }) => (
              <div
                key={naam}
                style={{
                  borderRadius: "1rem",
                  overflow: "hidden",
                  boxShadow: "0 1px 3px 0 rgba(0,0,0,0.1)",
                  background: "#fff",
                  border: "1px solid rgba(74,127,193,0.15)",
                  transition: "transform 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                <div
                  style={{
                    height: "7rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: kleur,
                  }}
                >
                  <div
                    style={{
                      width: "4rem",
                      height: "4rem",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.5rem",
                      fontWeight: "bold",
                      background: "#fff",
                      color: "#4a7fc1",
                      boxShadow: "0 2px 12px rgba(74,127,193,0.2)",
                    }}
                  >
                    {naam.charAt(0)}
                  </div>
                </div>
                <div style={{ padding: "1rem", textAlign: "center" }}>
                  <p style={{ fontWeight: "bold", color: "#1e2b1a", fontSize: "0.85rem" }}>{naam}</p>
                  <p style={{ color: "#4a7fc1", fontSize: "0.72rem", marginTop: 2 }}>{specialisatie}</p>
                  <p style={{ color: "#5a7090", fontSize: "0.7rem", marginTop: 4 }}>{ervaring} ervaring</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === CONTACT === */}
      <section id="contact" style={{ padding: "5rem 1.5rem", background: "#f7f9f4" }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span
              style={{
                display: "inline-block",
                padding: "0.25rem 0.75rem",
                borderRadius: "9999px",
                fontSize: "0.75rem",
                fontWeight: "bold",
                marginBottom: "1rem",
                background: "#c5dff8",
                color: "#2a5a8a",
              }}
            >
              Contact
            </span>
            <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: "bold", color: "#1e2b1a" }}>
              Neem contact op
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "2.5rem" }}>
            {/* Contactgegevens */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ borderRadius: "1rem", padding: "1.25rem", background: "#fff", border: "1px solid #c5dff8" }}>
                <h3 style={{ fontWeight: "bold", color: "#1e2b1a", marginBottom: 14, fontSize: "0.9rem" }}>
                  Contactgegevens
                </h3>
                {[
                  { icon: <Phone size={14} />, label: "Telefoon", val: "0612 345 678" },
                  { icon: <Mail size={14} />, label: "E-mail", val: "info@vierkante-wielen.nl" },
                  { icon: <MapPin size={14} />, label: "Adres", val: "Hoofdstraat 12, Amsterdam" },
                ].map(({ icon, label, val }) => (
                  <div key={label} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", marginBottom: "1rem" }}>
                    <div
                      style={{
                        width: "1.75rem",
                        height: "1.75rem",
                        borderRadius: "0.5rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        background: "#c5dff8",
                        color: "#4a7fc1",
                      }}
                    >
                      {icon}
                    </div>
                    <div>
                      <div style={{ color: "#5a7090", fontSize: "0.7rem" }}>{label}</div>
                      <div style={{ color: "#1e2b1a", fontWeight: "bold", fontSize: "0.82rem" }}>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  borderRadius: "1rem",
                  padding: "1rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  background: "#fef3b4",
                  border: "1px solid #e8c832",
                }}
              >
                <span style={{ fontSize: "1.2rem" }}>🔒</span>
                <div>
                  <p style={{ fontWeight: "bold", color: "#7a5c00", fontSize: "0.78rem" }}>Privacy & Cookies</p>
                  <p style={{ color: "#9a7c20", fontSize: "0.7rem" }}>
                    Lees ons{" "}
                    <a href="#" style={{ color: "#4a7fc1", textDecoration: "underline" }}>privacystatement</a>
                    {" "}en ons cookiebeleid.
                  </p>
                </div>
              </div>
            </div>

            {/* Contactformulier */}
            <div style={{ borderRadius: "1rem", padding: "1.5rem", background: "#fff", border: "1px solid #c5dff8" }}>
              {verzonden ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "1rem",
                    textAlign: "center",
                    padding: "2rem 0",
                  }}
                >
                  <div
                    style={{
                      width: "4rem",
                      height: "4rem",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#d8e8c4",
                    }}
                  >
                    <CheckCircle size={30} color="#5e8040" />
                  </div>
                  <p style={{ fontWeight: "bold", color: "#1e2b1a", fontSize: "0.9rem" }}>Bericht verzonden!</p>
                  <p style={{ color: "#5a7090", fontSize: "0.78rem" }}>We nemen zo snel mogelijk contact met u op.</p>
                  <button
                    onClick={() => setVerzonden(false)}
                    style={{
                      padding: "0.5rem 1rem",
                      borderRadius: "0.75rem",
                      fontSize: "0.75rem",
                      fontWeight: "bold",
                      background: "#4a7fc1",
                      color: "#fff",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Nieuw bericht
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <h3 style={{ fontWeight: "bold", color: "#1e2b1a", fontSize: "0.9rem", marginBottom: 4 }}>
                    Stuur een bericht
                  </h3>
                  {[
                    { label: "Naam *", key: "naam", type: "text", placeholder: "Uw volledige naam" },
                    { label: "E-mailadres *", key: "email", type: "email", placeholder: "uw@email.nl" },
                    { label: "Telefoonnummer", key: "telefoon", type: "tel", placeholder: "06 12 34 56 78" },
                  ].map(({ label, key, type, placeholder }) => (
                    <div key={key}>
                      <label
                        style={{
                          display: "block",
                          color: "#1e2b1a",
                          fontWeight: "bold",
                          fontSize: "0.75rem",
                          marginBottom: 4,
                        }}
                      >
                        {label}
                      </label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        value={form[key]}
                        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                        required={label.includes("*")}
                        style={{
                          width: "100%",
                          padding: "0.5rem 0.75rem",
                          borderRadius: "0.75rem",
                          outline: "none",
                          fontSize: "0.75rem",
                          border: "1.5px solid #c5dff8",
                          background: "#f7f9f4",
                          color: "#1e2b1a",
                          boxSizing: "border-box",
                        }}
                      />
                    </div>
                  ))}
                  <div>
                    <label
                      style={{
                        display: "block",
                        color: "#1e2b1a",
                        fontWeight: "bold",
                        fontSize: "0.75rem",
                        marginBottom: 4,
                      }}
                    >
                      Bericht *
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Uw vraag of opmerking..."
                      value={form.bericht}
                      onChange={(e) => setForm({ ...form, bericht: e.target.value })}
                      required
                      style={{
                        width: "100%",
                        padding: "0.5rem 0.75rem",
                        borderRadius: "0.75rem",
                        outline: "none",
                        fontSize: "0.75rem",
                        resize: "none",
                        border: "1.5px solid #c5dff8",
                        background: "#f7f9f4",
                        color: "#1e2b1a",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    style={{
                      width: "100%",
                      padding: "0.75rem",
                      borderRadius: "0.75rem",
                      fontSize: "0.875rem",
                      fontWeight: "bold",
                      background: "#4a7fc1",
                      color: "#fff",
                      border: "none",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    Verzenden
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer style={{ background: "#1e2b1a", fontFamily: FONT }}>
        <div
          style={{
            maxWidth: "72rem",
            margin: "0 auto",
            padding: "3rem 1.5rem",
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: "2rem",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <div
                style={{
                  width: "2.25rem",
                  height: "2.25rem",
                  borderRadius: "0.75rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "linear-gradient(135deg, #4a7fc1, #7aaa50)",
                }}
              >
                <Car size={18} color="#fff" />
              </div>
              <div>
                <div style={{ fontWeight: "bold", color: "#fff", fontSize: "0.9rem", lineHeight: 1 }}>Vierkante Wielen</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.7rem" }}>Rijschool</div>
              </div>
            </div>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.78rem", lineHeight: 1.7, maxWidth: "18rem" }}>
              Rijden voor iedereen. Gespecialiseerd in jongeren met een fysieke beperking. Modern wagenpark, ervaren instructeurs.
            </p>
          </div>
          {[
            { titel: "Navigatie", links: ["Home", "Over ons", "Diensten", "Instructeurs", "Contact"] },
            { titel: "Juridisch", links: ["Privacystatement", "Cookiebeleid", "Algemene voorwaarden"] },
          ].map(({ titel, links }) => (
            <div key={titel}>
              <p style={{ color: "#fff", fontWeight: "bold", fontSize: "0.82rem", marginBottom: 10 }}>{titel}</p>
              {links.map((l) => (
                <a
                  key={l}
                  href="#"
                  style={{ display: "block", marginBottom: "0.5rem", color: "rgba(255,255,255,0.45)", fontSize: "0.75rem", textDecoration: "none" }}
                >
                  {l}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            maxWidth: "72rem",
            margin: "0 auto",
            padding: "1rem 1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.7rem" }}>
            © 2026 Autorijschool Vierkante Wielen. Alle rechten voorbehouden.
          </p>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {["#c5dff8", "#d8e8c4", "#fef3b4"].map((c) => (
              <div key={c} style={{ width: "0.75rem", height: "0.75rem", borderRadius: "50%", background: c }} />
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
