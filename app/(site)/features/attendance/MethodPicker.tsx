"use client";

import { useState } from "react";
import { Photo } from "@/components/kit/Photo";
import s from "./page.module.css";

const LIST = [
  { name: "Phone", title: "Phone check-in at the gate, or a remote request", body: "At the office, the phone confirms it is next to your Busiman gate device over Bluetooth and checks the person in. Away from the gate, the person gives a reason and a manager or Attendance Officer approves it.", points: ["A gate device is how the phone proves it is at the office", "Without a gate device, every phone check-in is a request someone approves", "Check-in and check-out in one screen"], img: "/img/phone-billing.jpg", alt: "A shopkeeper using a smartphone in his shop" },
  { name: "Desktop on office network", title: "Desktop check-in on your office network", body: "On the desktop app, check-in works when the computer is on an office Wi-Fi or cable network that HR or Admin has approved.", points: ["HR or Admin manages the approved networks on desktop", "Desktop app only, not the phone", "The network name comes from the app, so it is a convenience check, not tamper-proof"], img: "/img/laptop-dashboard.jpg", alt: "A laptop showing a business dashboard" },
  { name: "Fingerprint gate", title: "Touch and go at the gate", body: "A small device by the door. One touch marks a person in or out, with no card to lend and no code to share.", points: ["The fingerprint is matched on the device", "Admin enrols people from the app, with a consent tick", "Each gate needs its own enrolment", "Alerts when a gate goes offline or comes back"], img: "/img/fingerprint-scan.jpg", alt: "A fingerprint access control scanner" },
  { name: "Face kiosk (early access)", title: "Face kiosk, in early access", body: "A spare Android phone or tablet at the door reads faces and records IN or OUT, with the same shift rules as the fingerprint gate. It is still being tested, so we are offering it as early access only.", points: ["Admin sets it up and enrols faces", "Android only, and it needs internet", "Only a numeric face template is stored, not enrolment photos"], img: "/img/manager-tablet-warehouse.jpg", alt: "A manager holding a tablet in a warehouse" },
];

export function MethodPicker() {
  const [i, setI] = useState(0);
  const cur = LIST[i];
  return (
    <>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }} role="group" aria-label="Pick a way to punch">
        {LIST.map((m, k) => (
          <button type="button" key={m.name} className={`chip ${k === i ? "on" : ""}`} aria-pressed={k === i} onClick={() => setI(k)}>
            {m.name}
          </button>
        ))}
      </div>
      <div className={s.meth}>
        <div className="stack" style={{ gap: 14 }}>
          <h3 className="d3">{cur.title}</h3>
          <p style={{ color: "var(--muted)", fontSize: 17 }}>{cur.body}</p>
          <ul>
            {cur.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
        <Photo key={cur.img} src={cur.img} alt={cur.alt} height={320} />
      </div>
    </>
  );
}
