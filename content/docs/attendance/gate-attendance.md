---
title: "Gate Devices & Office Verification"
description: "How Busiman confirms someone is physically at the office: the Bluetooth gate for phones, the office network check on desktop, and the fingerprint gate."
status: "partial"
platform: "both"
---

These exist to answer one question, "is this person actually here?", without turning attendance into a chore. A company can use any of them, all of them, or none.

## Phone check-in at the gate (Bluetooth)

A gate device by the door gives out a code that changes every minute. The phone hears it only at very short range, about half a metre, and sends it to Busiman, which confirms the code came from one of your gates.

- The app listens only while its **Home** screen is open.
- When it hears a fresh code, it checks the person in or out by itself. On Android a notice says "Marked automatically at the office gate".
- It needs internet. Bluetooth check-in does not work offline.

Admins add gates in the mobile app under **Profile > Company > Gate devices**.

If the phone cannot hear the gate, a branch that has a gate refuses the punch, unless the employee is allowed to check in without the office network. A branch with no gate at all treats every phone check-in as a [remote request](/docs/attendance/remote-attendance) that a manager approves.

## Desktop check-in on the office network

On the **desktop app**, check-in works when the computer is on an office Wi-Fi or cable network that HR or Admin has approved. The app reports the network name, and Busiman checks it against the approved list. Set the list up on desktop under **Settings > Attendance**. This is for the desktop app only. Phones no longer use Wi-Fi to prove they are at the office.

## Fingerprint gate

A fingerprint gate is a small device with a sensor. The fingerprint stays inside the sensor. Busiman keeps only a slot number against the employee's name. An Admin enrols each person from the app, with a consent tick-box, and one finger toggles IN and OUT. Each gate holds 300 fingers (up to 2 per person), and each gate needs its own enrolment.

The newer gate keeps scans while the internet is down and sends them when it reconnects. This is early access, and there is no screen in the app yet to review scans that were rejected.

## Fingerprint gate: when the internet drops

The fingerprint gate (the newer model) keeps the scan if it cannot reach Busiman. When it is back online it sends what it saved, oldest first, and Busiman records each scan once, at the time it really happened, even if the gate sends the same scan twice.

Only an **Admin** can look at these scans. Open **Settings → Gate devices**, choose **Offline scans and gate clock** on the gate's card, and you will see:

- **Offline scans.** Each scan is marked Accepted, Refused or Sent again, and you can filter by date and by status. A scan can be refused if, for example, the finger was removed from the gate meanwhile, the employee became inactive, or the attendance rules did not allow it.
- **For a refused scan** you can **Try again** (checks the rules once more), **Mark manually** (records it at its own time as you, with your reason saved on the attendance record), or **Dismiss** it with a reason. Nothing is deleted, so the list keeps a record of who did what.
- **Gate clock.** The gate's time next to Busiman's time, with a plain warning if the gate is more than 2 minutes off. Admins get a notification when a gate's clock is that far off, and when offline scans were refused (at most once an hour per gate).

> **Note:** The gate's clock cannot be set from the app screen yet. If it is wrong, restart the gate with its Wi-Fi on so it sets its own time. Managers get the notifications for their branch's gate but cannot open these screens.

> **Note:** This depends on the gate running its latest software (version 1.3.0 or newer). Older gates do not save scans offline. Confirm with your Busiman contact that your gate and server are updated before relying on it.

## Which one should you use?

- Many people arriving at once, or a single entrance? A **fingerprint gate** or a **phone gate** at the door.
- Office staff on PCs? The **desktop office-network check**.
- Nothing at the door? Staff use [remote attendance](/docs/attendance/remote-attendance), and a manager or [Attendance Officer](/docs/attendance/attendance-officer) approves.

> **Warning:** Gate check-in needs a recent build of the app with Bluetooth permission granted on the phone. If your team is on an older build, ask your admin whether gate devices are set up before relying on them.
