#!/usr/bin/env python3
import json
import math
import sys
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

import ephem

BODIES = {
    "moon": ephem.Moon,
    "venus": ephem.Venus,
    "mars": ephem.Mars,
    "jupiter": ephem.Jupiter,
}


def to_deg(angle):
    return float(angle) * 180.0 / math.pi


def ephem_to_local(ephem_date, tz):
    utc_dt = ephem_date.datetime().replace(tzinfo=timezone.utc)
    return utc_dt.astimezone(tz)


def main():
    if len(sys.argv) != 4:
        print("{}", end="")
        return 0

    date_str = sys.argv[1]
    lat = sys.argv[2]
    lon = sys.argv[3]
    tz = ZoneInfo("Europe/Madrid")

    try:
        base_date = datetime.strptime(date_str, "%Y-%m-%d").replace(tzinfo=tz)
    except ValueError:
        print("{}", end="")
        return 0

    reference = base_date.replace(hour=12, minute=0, second=0, microsecond=0)
    reference_utc = reference.astimezone(timezone.utc)

    start = base_date.replace(hour=20, minute=0, second=0, microsecond=0)
    end = (base_date + timedelta(days=1)).replace(hour=10, minute=0, second=0, microsecond=0)

    observer = ephem.Observer()
    observer.lat = str(lat)
    observer.lon = str(lon)
    observer.elevation = 0
    observer.date = ephem.Date(reference_utc.replace(tzinfo=None))

    moon = ephem.Moon()
    moon_rise = None
    moon_set = None
    try:
        moon_rise = observer.next_rising(moon)
    except (ephem.AlwaysUpError, ephem.NeverUpError, ValueError):
        moon_rise = None
    try:
        moon_set = observer.next_setting(moon)
    except (ephem.AlwaysUpError, ephem.NeverUpError, ValueError):
        moon_set = None

    result = {}
    current = start
    while current <= end:
        utc_dt = current.astimezone(timezone.utc)
        observer.date = ephem.Date(utc_dt.replace(tzinfo=None))
        key = current.strftime("%Y-%m-%d %H:%M")
        sample = {}
        for name, factory in BODIES.items():
            body = factory()
            body.compute(observer)
            sample[name] = [
                round(to_deg(body.alt), 3),
                round(to_deg(body.az), 3),
            ]
        result[key] = sample
        current += timedelta(minutes=5)

    payload = {"positions": result}
    if moon_rise is not None:
        rise_local = ephem_to_local(moon_rise, tz)
        payload["moonRise"] = rise_local.strftime("%H:%M")
        payload["moonRiseNextDay"] = rise_local.date().isoformat() != date_str
    if moon_set is not None:
        set_local = ephem_to_local(moon_set, tz)
        payload["moonSet"] = set_local.strftime("%H:%M")
        payload["moonSetNextDay"] = set_local.date().isoformat() != date_str

    print(json.dumps(payload, separators=(",", ":")), end="")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
