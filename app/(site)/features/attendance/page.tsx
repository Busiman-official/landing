import Image from "next/image";
import Link from "next/link";
import { Crumbs } from "@/components/kit/Crumbs";
import { Faq, type FaqItem } from "@/components/kit/Faq";
import { Photo } from "@/components/kit/Photo";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata, softwareLd } from "@/lib/seo";
import { r } from "@/lib/routes";
import { MethodPicker } from "./MethodPicker";
import s from "./page.module.css";

const PATH = "/features/attendance";
const TITLE = "Attendance app: phone, desktop, fingerprint gate";
const DESCRIPTION =
  "Staff check in from the phone at your gate device or with a manager's approval, from the desktop app on your office network, or with one touch at a fingerprint gate. Every punch feeds shifts, overtime and the payslip.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const faq: FaqItem[] = [
  { q: "Can staff check in from their phone?", a: "Yes. At the office, the phone confirms it is next to your Busiman gate device over Bluetooth. Away from the office, the employee gives a reason and a manager or Attendance Officer approves it." },
  { q: "Do I need a gate device?", a: "A gate device lets the phone prove presence at the office automatically. Without one, every phone check-in becomes a request that someone approves." },
  { q: "Can check-in be limited to our office network?", a: "Yes, on the desktop app. HR or Admin lists the allowed Wi-Fi or cable networks. This is for the desktop app, not the phone." },
  { q: "What is an Attendance Officer?", a: "Any employee that HR or Admin names to look after the attendance of chosen colleagues in the same branch. They approve remote check-ins and can mark attendance for those people. They do not become a manager or HR." },
  { q: "Can someone mark attendance for another person?", a: "Admin, HR and an Attendance Officer can, with a date, a time and an optional reason. It is recorded in the history." },
  { q: "Does Busiman store fingerprints?", a: "No. The fingerprint stays inside the gate device. Busiman keeps only a slot number against the employee's name." },
  { q: "What if the internet is down at the fingerprint gate?", a: "The newer gate keeps scans while the internet is down and sends them when it reconnects. This is early access." },
  { q: "Does Busiman use GPS?", a: "No. Attendance is not location-based. At the office the phone confirms it is next to your gate device; away from it, a manager approves the reason." },
  { q: "What does the face kiosk store?", a: "Only a numeric face template for each enrolled person, not the enrolment photos. Each photo taken at a punch is kept for 2 days and then deleted. An Admin can delete a face at any time." },
  { q: "Does the face kiosk work offline, and on which phones?", a: "No, it needs internet. It runs on Android phones and tablets only, and it is in early access." },
  { q: "How do I connect the gate device?", a: "Pair it from the app over Bluetooth with a 6-digit PIN shown on the device screen, then enrol each employee." },
  { q: "Can attendance feed payroll?", a: "Yes. Punches, shifts and overtime flow into payslips, so nobody retypes a register." },
  { q: "Does it work across branches?", a: "Yes. Branches sit inside the same company. A person can be enrolled at several fingerprint gates, once per gate." },
];

const METHODS: [string, string, string, string, string][] = [
  ["Phone at the gate", "The phone hears your gate device over Bluetooth at very short range.", "Admin adds the gate in the app", "A gate device, internet, and the Home screen open", "Available"],
  ["Phone, remote request", "The person gives a reason and a manager or Attendance Officer approves it.", "Admin allows it per employee", "Internet and someone to approve", "Available"],
  ["Desktop on office network", "The desktop app reports the network and Busiman checks the approved list.", "HR or Admin, on desktop", "The desktop app on an approved office network", "Available"],
  ["Fingerprint gate", "A touch on the sensor, matched on the device.", "Admin enrols people in the app", "A gate device, with internet to send punches", "Available. Saving scans while offline is early access"],
  ["Face kiosk", "A phone or tablet at the door reads the face.", "Admin sets up and enrols faces", "An Android phone or tablet, with internet", "Early access"],
  ["Manual marking", "HR, Admin or an Attendance Officer marks it, with a date, time and reason.", "Admin or HR names the officer", "Nothing extra", "Available"],
];
export default function AttendancePage() {
  return (
    <>
      <JsonLd data={softwareLd({ name: "Busiman Attendance", description: DESCRIPTION, path: PATH })} />
      <Crumbs trail={[{ name: "Features", path: "/features" }, { name: "Attendance", path: PATH }]} />

      <div className="sec" style={{ paddingTop: 24, paddingBottom: 80 }}>
        <div className="wrap split">
          <div className="stack" style={{ gap: 24 }}>
            <span className="eyebrow">Attendance · shifts · overtime</span>
            <h1 className={`d1 ${s.h1big}`}>
              Attendance for every kind of team. <span className={`hl ${s.hl}`}>Phone, desktop, gate.</span>
            </h1>
            <p className="lead">Staff check in from the phone, from the desktop app on your office network, or with one touch at a fingerprint gate. Remote check-ins go to a manager or Attendance Officer to approve. Every punch feeds shifts, overtime and the payslip.</p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link className="btn btn-amber" href={r("Signup")}>Start free</Link>
              <a className="btn btn-line" href="#methods">Pick how staff punch</a>
            </div>
          </div>
          <Photo src="/img/fingerprint-scan.jpg" alt="A fingerprint access control scanner on a wall" height={420} priority />
        </div>
      </div>

      <div id="methods" className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap stack" style={{ gap: 32 }}>
          <div className="stack" style={{ gap: 14, maxWidth: 760 }}>
            <span className="eyebrow">Ways to check in</span>
            <h2 className="d2">Start with the phone. Add a gate when you want the office to confirm it.</h2>
          </div>
          <MethodPicker />
        </div>
      </div>

      <div className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap stack" style={{ gap: 28 }}>
          <div className="stack" style={{ gap: 14, maxWidth: 760 }}>
            <span className="eyebrow">Compare the methods</span>
            <h2 className="d2">What each one needs, side by side.</h2>
          </div>
          <div className="scrollx">
            <table className={`${s.cmp} tbl`} style={{ minWidth: 820 }}>
              <thead>
                <tr>
                  <th scope="col">Method</th>
                  <th scope="col">How it knows someone is there</th>
                  <th scope="col">Who sets it up</th>
                  <th scope="col">What it needs</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {METHODS.map(([name, how, who, needs, status]) => (
                  <tr key={name}>
                    <th scope="row" className={s.rowh}>{name}</th>
                    <td>{how}</td>
                    <td>{who}</td>
                    <td>{needs}</td>
                    <td>{status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap stack" style={{ gap: 32 }}>
          <div className="stack" style={{ gap: 14, maxWidth: 760 }}>
            <span className="eyebrow">Attendance Officer and manual marking</span>
            <h2 className="d2">Let a trusted colleague look after attendance.</h2>
            <p className="lead">HR or Admin can name any employee as an Attendance Officer for chosen colleagues in the same branch. The officer approves remote check-ins and marks attendance for just those people, without becoming a manager or HR.</p>
          </div>
          <div className="g3">
            <div className="card"><h3>Approve remote check-ins</h3><p>The officer sees pending requests for their people and approves or rejects them. A rejection needs a reason.</p></div>
            <div className="card"><h3>Mark attendance by hand</h3><p>Admin, HR or the officer can mark or clear one person&apos;s check-in or check-out, with a date, a time and an optional reason.</p></div>
            <div className="card"><h3>Every change is recorded</h3><p>Each manual mark is written to the history, so you can see who did it and when.</p></div>
          </div>
        </div>
      </div>

      <div className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div className="stack" style={{ gap: 20 }}>
            <span className="eyebrow">Remote check-in with approval</span>
            <h2 className="d2">Away from the gate? Give a reason, get it approved.</h2>
            <p className="lead">The employee picks Home, Client site, Travel or Other, and writes or dictates a short note. It waits as a pending request and counts as present only after a manager, HR or an Attendance Officer approves it. The employee can cancel it first.</p>
            <p style={{ color: "var(--muted)", fontSize: 15 }}>Admin decides who may check in without the office network. In a branch with no gate device, every phone check-in is a remote request.</p>
          </div>
          <div className={s.shots}>
            <Image className={s.shot} src="/images/docs/attendance/remote-justification.png" alt="The phone sheet where staff pick where they are marking attendance from and add a note" width={360} height={780} />
            <Image className={s.shot} src="/images/docs/attendance/approval-alert.png" alt="A phone alert with a pending attendance request and approve and reject buttons" width={360} height={780} />
          </div>
        </div>
      </div>
      <div className="sec on-ink">
        <div className="wrap stack" style={{ gap: 44 }}>
          <div className="stack" style={{ gap: 14, maxWidth: 760 }}>
            <span className="eyebrow lt">Setting up a gate device</span>
            <h2 className="d2">From the box to the first punch.</h2>
          </div>
          <div className={s.setup}>
            <div className={s.st}><h3>Power it on</h3><p>Fix the device by the door and connect power. The screen says it is ready.</p></div>
            <div className={s.st}>
              <h3>Pair from the app</h3>
              <p>
                Connect over Bluetooth. A 6-digit PIN appears on the device screen; enter it in the app.
                <span className={s.pin} aria-label="Example PIN"><i>4</i><i>8</i><i>1</i><i>0</i><i>7</i><i>2</i></span>
              </p>
            </div>
            <div className={s.st}><h3>Enrol your people</h3><p>Admin enrols each employee in the app, with a consent tick. They touch the same finger to the sensor four times, and the app links their slot to their name.</p></div>
            <div className={s.st}><h3>Touch and go</h3><p>From then on, a touch marks them in, and the shift, overtime and payslip follow.</p></div>
          </div>
        </div>
      </div>

      <div className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap stack" style={{ gap: 44 }}>
          <div className="stack" style={{ gap: 14, maxWidth: 760 }}>
            <span className="eyebrow">Face kiosk · early access</span>
            <h2 className="d2">A spare Android phone, set up as a face check-in point.</h2>
            <p className="lead">The face kiosk is in early access. We are still testing it, so use it alongside another way to check in. It records IN or OUT with the same shift rules as the fingerprint gate.</p>
          </div>
          <div className={`${s.setup3} ${s.light}`}>
            <div className={s.st}><h3>Create the kiosk</h3><p>Admin creates a kiosk in the app and gets an ID and a one-time password.</p></div>
            <div className={s.st}><h3>Approve the phone</h3><p>Sign in on the spare phone with &ldquo;Use as attendance kiosk&rdquo;, then Admin approves that exact phone.</p></div>
            <div className={s.st}><h3>Enrol faces</h3><p>Admin enrols each employee with 4 guided photos, and can replace or delete a face later.</p></div>
          </div>
          <div className="g3">
            <div className="card"><h3>What is stored</h3><p>A numeric face template for each person. The enrolment photos are thrown away. Each check-in photo from the kiosk is kept for up to 2 days, then deleted.</p></div>
            <div className="card"><h3>Punch photos</h3><p>Each photo taken at a punch is kept for 2 days and then deleted. Admin can delete a face at any time.</p></div>
            <div className="card"><h3>Limits</h3><p>Android only. It needs internet and does not punch offline. Only an Admin can set it up.</p></div>
          </div>
        </div>
      </div>
      <div className="sec">
        <div className="wrap stack" style={{ gap: 40 }}>
          <div className="stack" style={{ gap: 14, maxWidth: 760 }}>
            <span className="eyebrow">What happens after the punch</span>
            <h2 className="d2">The punch is only the start.</h2>
          </div>
          <div className="g3">
            <div className="card"><h3>Shifts</h3><p>Assign shifts, let staff request changes, approve them in the app, and keep an audit of who changed what.</p></div>
            <div className="card"><h3>Breaks and holidays</h3><p>Record breaks, mark holidays on a shared calendar, and have both reflected in the hours.</p></div>
            <div className="card"><h3>Overtime</h3><p>Hours past the shift are counted and carried straight into payroll.</p></div>
            <div className="card"><h3>Alerts</h3><p>Get notified when a gate goes offline or comes back, and about fingerprint enrolments that could not be removed.</p></div>
            <div className="card"><h3>Several gates</h3><p>Enrol people at more than one gate. Each gate needs its own enrolment, and branches share one team list.</p></div>
            <div className="card"><h3>Payslips</h3><p>Payslips are built from the real punches, with advances and overtime included.</p></div>
          </div>
        </div>
      </div>

      <div className="sec on-dark">
        <div className="wrap split">
          <div className="stack" style={{ gap: 20 }}>
            <span className="eyebrow lt">Where fingerprints are stored</span>
            <h2 className="d2">Fingerprints stay on the sensor.</h2>
            <p className="lead">The templates are stored on the device. The server only keeps a map of which sensor slot belongs to which employee.</p>
          </div>
          <Photo src="/img/fingerprint-scan.jpg" alt="A fingerprint access scanner mounted on a wall" height={320} pos="15% center" style={{ borderColor: "var(--amber)" }} />
        </div>
      </div>

      <div className="sec">
        <div className="wrap g2" style={{ alignItems: "start" }}>
          <div className="stack" style={{ gap: 14 }}>
            <span className="eyebrow">Attendance questions</span>
            <h2 className="d2">Straight answers.</h2>
          </div>
          <Faq items={faq} />
        </div>
      </div>

      <div className="on-ink" style={{ padding: "80px 0" }}>
        <div className="wrap stack" style={{ gap: 20, alignItems: "flex-start" }}>
          <h2 className="d2">See your first punch land in a payslip.</h2>
          <p className="lead">Start free on the phone, and talk to us when you want a gate device or the face kiosk.</p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link className="btn btn-amber" href={r("Signup")}>Start free</Link>
            <Link className="btn btn-line" href={r("Contact")}>Ask about the device</Link>
          </div>
        </div>
      </div>
    </>
  );
}
