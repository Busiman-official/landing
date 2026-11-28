---
title: "Self Check-in & Check-out"
description: "How employees mark their own attendance, and how the app confirms the person is at the office."
status: "live"
platform: "both"
---

This is the everyday flow: open the app, tap check in when you arrive, tap check out when you leave. The interesting part is what happens in between.

![Attendance screen showing a checked-in status](/images/docs/attendance/self-checkin.png)

## Checking in

From the Attendance tab, an employee sees one of three states at any time:

- **Not started** — no attendance recorded yet today
- **Checked in** — currently on the clock, with the check-in time shown
- **Checked out** — the day is closed out, with total duration shown

At the office, the phone confirms it is next to your gate device over Bluetooth (see [Gate Devices & Office Verification](/docs/attendance/gate-attendance)). When it hears the gate, the check-in is recorded at once, with no approval step. The Home screen has to be open for the phone to listen.

## When the phone cannot hear a gate

If there is no gate signal, and the employee is allowed to check in without the office network, Busiman routes them into the [remote attendance flow](/docs/attendance/remote-attendance): a short reason, and a manager or Attendance Officer reviews it. If your branch has no gate device at all, every phone check-in works this way. If your branch has a gate and the employee is not allowed remote check-in, the check-in is refused.

> **Note:** Check-in and check-out are checked independently. It's possible to check in at the gate and check out later from somewhere else (remote, needs approval) — Busiman tracks each half separately rather than assuming the whole day was one way or the other.

## Checking out

The same logic applies in reverse when the day ends. Checking out records the time and, combined with the check-in time, the total duration for the day. If checkout happens away from the gate, that leg goes through the same remote step.

## What counts as "officially present"

A day only counts as officially present once every leg that needed approval has been approved. Gate check-ins count immediately; remote legs count once a manager signs off. This is what `isOfficiallyPresent` reflects in reports — it's not the same thing as "an app was tapped."

## Next

If you're checking in from somewhere that isn't the office on purpose — client site, working from home, travelling — see [Remote Attendance & Approvals](/docs/attendance/remote-attendance).
