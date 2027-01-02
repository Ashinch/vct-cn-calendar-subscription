# VCT CN Calendar Subscription

> Credit
> - [LOL_Game_Subscription](https://github.com/TankNee/LOL_Game_Subscription)
> - [haojiao.cc](https://haojiao.cc)

## Subscribe

Choose a link to add to your Apple Calendar or Google Calendar, etc.

- **GitHub:** `https://raw.githubusercontent.com/Ashinch/vct-cn-calendar-subscription/main/vct-cn-alarm.ics`

### Apple Calendar

- **macOS:** Open Calendar.app -> File -> New Calendar Subscription... -> Input Calendar URL -> Confirm
- **iOS:** Open Calendar app -> bottom "Calendar" button -> Add Calendar -> Add Calendar Subscription -> Input Calendar URL -> Confirm

### Google Calendar

_WIP_

## Checking match IDs

Run `node test/uid.js` after installing dependencies. This offline test checks that a score update or a rescheduled match keeps the same UID when `bMatchId` is available. Without that ID, a change of date or team name can change the UID.

To check two saved exports, optionally run `ical-uid-audit stable before.ics after.ics --uid-counts`. The first export after switching from random IDs will replace the old UIDs. On later refreshes, investigate UID changes for unchanged matches. The comparison can skip renamed or rescheduled matches, so keep the offline test for those cases.
