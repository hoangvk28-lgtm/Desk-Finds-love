# tablet research
- Pressure levels commonly 8192 or 16384; chip, driver, stylus and software all affect feel.
- Active area is smaller than the tablet body; around 10 inches suits many artists on a standard monitor; bigger is more comfortable but less portable.
- Check the maker's driver and compatibility list for your specific software (Photoshop, Krita, Clip Studio); edge-case apps vary. Pens are not always interchangeable across brands.
- osu! has no specific coverage in sources; confirm with maker: small active area, low latency, driver tablet mode; read from listing only.
- Display tablets need a video connection (USB-C Alt Mode or HDMI plus USB); pen tablets need only USB.
- Krita docs: tablet support is handled by OS and drivers. On Windows choose WinTab or Windows Ink (Windows 8+ Pointer Input) in Settings, Configure Krita, Tablet Settings (since Krita 3.3). WinTab recommended for most Wacom tablets; Surface pens may need Windows Ink; missing pressure often fixed by switching API and restarting.
- Photoshop (Adobe help): enable Windows Ink in Wacom Tablet Properties, or configure Photoshop to use WinTab if tablet lacks Windows Ink; brush must use Shape Dynamics with Pen Pressure control. Pressure can break after updates; update driver first.
- osu!: smaller mapped area common; use Absolute mode; raw input behaviour varies by brand; some drivers limit proportional area control; third-party drivers exist.
