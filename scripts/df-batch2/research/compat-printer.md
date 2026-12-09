# compat printer research
- Driverless standards: Mopria, IPP Everywhere, AirPrint, Wi-Fi Direct Print. Printer advertises via mDNS/DNS-SD, clients talk IPP; no vendor driver needed.
- Android: Mopria Print Service handles printing; check the listing for Mopria or Android support.
- Linux CUPS: driverless via the "everywhere" model, auto discovery needs avahi-daemon; manual add with lpadmin ipp://address/ipp/print. USB driverless needs ipp-usb.
- Mopria certification is not universal; many Brother printers are certified. Confirm on the listing.
- HP+ models need an HP account and internet; many non-HP printers set up over USB with no account.
- Dynamic security can reject third-party chipped HP cartridges; tank printers take bottled third-party ink.
- Confirm in the listing: Ethernet port, fax, Windows 10 driver, generic ink acceptance. If silent, confirm with maker.
