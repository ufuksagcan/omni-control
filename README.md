# Omni Control

**Website: [omnicontrol.app](https://omnicontrol.app)** | **[Microsoft Store](https://apps.microsoft.com/detail/9NLVC5BNTZM2)** | **Google Play:** coming soon

Omni Control is a remote management application that lets you control and monitor your computer directly from your phone.

## Download

| File | Install on |
|---|---|
| [OmniControl.apk](https://github.com/ufuksagcan/omni-control/raw/main/OmniControl.apk) | Android phone |
| [OmniControl.ipa](https://github.com/ufuksagcan/omni-control/raw/main/OmniControl.ipa) | iPhone, iOS 15.5 or newer, **beta** (see "Installing on an iPhone" below) |
| [Microsoft Store](https://apps.microsoft.com/detail/9NLVC5BNTZM2) | Windows PC, **recommended** |
| [OmniControl.exe](https://github.com/ufuksagcan/omni-control/raw/main/OmniControl.exe) | Windows PC, as a single file without the Store |
| [OmniControl-linux-x64.tar.gz](https://github.com/ufuksagcan/omni-control/raw/main/OmniControl-linux-x64.tar.gz) | Linux PC: Ubuntu 22.04 or newer, Linux Mint 21 or newer, Debian 12, Pardus 23, Arch Linux and systems built on it (Garuda, Manjaro...) |
| [OmniControl-mac-AppleSilicon.zip](https://github.com/ufuksagcan/omni-control/raw/main/OmniControl-mac-AppleSilicon.zip) | Mac with an Apple chip (M1, M2, M3...), **beta** |
| [OmniControl-mac-Intel.zip](https://github.com/ufuksagcan/omni-control/raw/main/OmniControl-mac-Intel.zip) | Mac with an Intel processor, **beta** |

Clicking a file name downloads it; the Microsoft Store link opens the program's Store page.

Install the app on your phone and the program on your computer, then connect with the QR code or the password the computer shows.

## Features

*   **Hardware Monitoring:** CPU and RAM usage and GPU temperature. A value the computer does not expose is shown as "-".
*   **System Controls:** volume, mute and screen brightness; sleep, restart and shut down.
*   **Remote Screen & Touchpad:** watch your computer's screen live with zoom and the mouse pointer, tap the picture to click there, or use the phone as a touchpad (two-finger scroll and right click, hold to drag).
*   **Keyboard:** type in any language, emoji included, and send common shortcuts.
*   **Media Controls:** play, pause and skip in your media players.
*   **Files and Apps:** browse the computer's folders, send files both ways, schedule file tasks, open apps and pinned shortcuts.
*   **Several Computers:** keep all your computers in one list and switch between them.

## Running on Linux

1. Right-click the downloaded file and choose "Extract Here" or "Extract" (on KDE desktops such as Garuda: "Extract" > "Extract archive here"). Then double-click the extracted OmniControl file; if that does not start it, right-click it and choose "Run as a Program". Extract it first: started from inside the archive window it may not open.
   Or in a terminal opened in the folder with the file: `tar xzf OmniControl-linux-x64.tar.gz && ./OmniControl`
2. If the computer's firewall keeps the phone out, the program's window says so and shows an **Allow** button. Click it and enter the password you sign in to the computer with; the phone can then find the computer. No terminal is needed.
3. On Hyprland and Sway, screen sharing, mouse and keyboard work as they are (other desktops built on wlroots, such as river, Wayfire, labwc and niri, should too, but are untested). On GNOME's and KDE's Wayland sessions they do not: pick the X11 session on the login screen instead, "Ubuntu on Xorg" on Ubuntu, "Plasma (X11)" on KDE desktops. Garuda and other Arch-based KDE systems need it installed first: `sudo pacman -S plasma-x11-session`, then log out.
4. "Start with the computer" also works on Hyprland and Sway: the program adds two lines, marked "Omni Control", to their settings file (`~/.config/hypr/hyprland.conf` or `hyprland.lua`, `~/.config/sway/config`) and removes them when you turn the option off.

If no window appears, start it from a terminal (`./OmniControl`) and send us what it prints, or the file `~/.config/OmniControl/OmniControl_error.log`.

## Running on a Mac (beta)

1. Unzip the file and move OmniControl into Applications. The app is not signed with an Apple developer account, so the first time macOS says it cannot verify it: open System Settings > Privacy & Security and click "Open Anyway" (on macOS 14 and older, right-click the app and choose Open).
2. When asked, allow "Screen Recording" and "Accessibility" for OmniControl, then quit and reopen it.

The Mac version passes automatic tests on macOS 15 and macOS 26 (Apple chip and Intel) but has not yet been tried by a person on a real Mac. Please report any problem.

## Installing on an iPhone (beta)

The iPhone app is not on the App Store yet, so it is installed from a Windows PC or a Mac with the free [Sideloadly](https://sideloadly.io):

1. Install Sideloadly (on Windows, iTunes too), then connect the iPhone with a cable.
2. Drag OmniControl.ipa into Sideloadly, sign in with your Apple ID and click Start.
3. On the iPhone open Settings > General > VPN & Device Management and trust your Apple ID. On iOS 16 and newer, also turn on Settings > Privacy & Security > Developer Mode.

With a free Apple ID the app stops opening after 7 days; install it again the same way. Connect over Wi-Fi with the QR code or the computer's IP address. The internet connection does not work on iPhone yet.

## Platform Support

*   **Computer:** Windows, Linux (Xorg sessions, and Wayland desktops built on wlroots such as Hyprland and Sway; on GNOME's and KDE's Wayland sessions the program runs but cannot share the screen or move the mouse), macOS (beta).
*   **Mobile:** Android (APK provided), iPhone (beta, installed with Sideloadly).

## What's new

### 1 January 2027: Mac and iPhone catch up

*   **Mac (beta), Apple chip and Intel:** the programs now have everything the Windows and Linux programs got up to 27 December: quicker and steadier connections over the internet, smoother screen sharing on slow networks, and your own phones connect without a question. They pass the automatic tests on macOS 15 and macOS 26; nobody has tried them on a real Mac yet.
*   **iPhone (beta):** the app is now version 1.0.2 and has its texts in 22 languages. Connecting over the internet still does not work on iPhone.
*   The Windows, Linux and Android files did not change.

### 27 December 2026: connects right away, Windows and Linux

*   **Quicker over the internet:** the computer now answers the phone at once instead of first opening a second connection, which could take 10 to 20 seconds on a slow network.
*   **No more drops after about 30 seconds:** a phone whose answers arrive slowly, for example on mobile data, is no longer taken for gone.
*   **Your own phones connect without a question:** a phone signed in to the same account as the computer is let in at once. Other phones are still asked about, and so is a phone you told the computer to forget.
*   **Screen sharing:** more pictures a second, and on a slow Wi-Fi the picture fits the connection too.
*   **Open programs (Windows):** shortcuts to Steam, Steam games, store apps, folders and documents now show as open too. Needs the next version of the phone app.
*   **PC colors:** the phone's "PC colors" now takes the colors of the Omni Control window.
*   Works with the phone app you already have. The Mac programs get this with their next build.

### 27 December 2026: smoother screen sharing on slow internet, Windows and Linux

*   **More pictures a second, almost no delay:** over the internet, the picture is now made to fit the speed of your connection. On an imitated 2 Mbit/s connection a moving screen went from 3 to 13 pictures a second, and the delay from 3 seconds to 0.1. While the screen moves the picture can be less sharp on slow connections; it turns sharp as soon as the screen stands still.
*   **Settings** has a Phone app button that opens the phone app's page.
*   Works with the phone app you already have. The Mac programs get this with their next build.

### 27 December 2026: steadier internet connection, Windows and Linux

*   **No more drops when the phone is quiet:** over the internet, the program used to hang up after a minute without a word from the phone, for example with the app in the background. It now stays connected.
*   **Quicker over the internet:** if a phone was connected in the last day, the program looks for it every 5 seconds instead of every 20.
*   **Asked only once:** a phone you allowed on Wi-Fi is not asked about again when it first comes over the internet.
*   **Password boxes:** the Windows program's password boxes show one eye button, not two.
*   Works with the phone app you already have. The Mac programs get this with their next build.

### 26 December 2026: on the Microsoft Store

*   The Windows program can now be installed from the [Microsoft Store](https://apps.microsoft.com/detail/9NLVC5BNTZM2). OmniControl.exe stays here for those who prefer a single file.

### 25 December 2026: small fixes in the Windows and Linux programs

*   **Your own phones:** when a phone signed in to the same account wants to connect for the first time, the program now says that a user on your account was found, shows the phone's name and asks before letting it in. Other phones get the usual question.
*   **Dark and light:** switching between dark and light in the program's window brings back the colors you picked yourself, instead of the default ones.
*   **Phone color:** when you pick the phone's color on the computer, "applied" now appears only once the phone has taken it.
*   **Screen sharing:** the phone no longer shows a message at the bottom once the picture is connected; it shows one only when it can't connect. The note about the minutes left, shown when sharing opens over the server, goes away with the next phone app.
*   **Website button:** Settings has a Website button that opens [omnicontrol.app](https://omnicontrol.app).
*   **Shut down, restart or sleep after a set time:** pick a time on the phone; the computer counts down and shows the time left. Needs the next version of the phone app.
*   **Open programs:** the shortcuts of programs that are open light up on the phone, and a second tap asks whether to close the program. It is asked to close as with its X button, never ended by force. Not on GNOME's and KDE's Wayland sessions. Needs the next version of the phone app.
*   **Arabic and Urdu:** the PIN's digits in the program's window now read left to right.
*   **Linux:** the program now has all its texts in all 22 languages, like the Windows program. Tested on Ubuntu 22.04 with Xorg and on Ubuntu 24.04 with Sway.
*   The phone app did not change. The Mac programs get all of this with their next build.

### 23 December 2026: everything in 22 languages

*   **All texts in all 22 languages:** the account, tour, themes, files and scheduled task windows used to be in English in 20 of them. Many older words are better too.
*   Long labels are no longer cut off with "...": they get a little smaller or go on two lines.
*   Arabic and Urdu sentences read in the right order.
*   The Android app (1.0.1) and the Windows program changed; the Linux program got the new texts on 25 December, the Mac programs get them with their next build.

### 22 December 2026 (evening): the Android app gets its permanent Google Play identity

*   **Uninstall the old app once:** the Android app now has its permanent identity for Google Play and its own signature, so Android treats it as a new app. It installs next to the old "Omni Control" instead of updating it. After the new one works, uninstall the old one. Saved computers and passwords do not move over: sign in with your account, or connect once more with the QR code or the password.
*   **Delete account:** the account window has a "Delete account" button. After your password it deletes the account and its list of computers and phones for good.
*   Fewer storage permissions: only old Android versions still ask for them.
*   **Privacy policy:** Settings has a "Privacy policy" row that opens [omnicontrol.app/privacy.html](https://omnicontrol.app/privacy.html).
*   Only the Android app changed in this update; the computer programs stay as they were this morning.

### 22 December 2026

*   **Direct internet connection:** away from home the phone and the PC now talk to each other directly. The server only helps them find each other, and carries the connection on networks where a direct link is impossible. Files over a direct link have no size limit; through the server a file can be up to 50 MB and screen sharing up to 10 minutes a day (Settings > Quota shows this).
*   **Running tasks in a bubble:** files being sent or downloaded, virus scans and updates on the PC show in a small bubble at the top of the phone screen, and a scan's result always arrives. Virus scan now also works on Linux and Mac when ClamAV is installed.
*   **Scheduled file tasks:** when a download finishes on the PC, or at a time you choose, files go to the phone or to another folder by themselves (File transfer > Scheduled tasks).
*   **New folder browser:** sizes, dates and free disk space, with a new look.
*   **Several monitors:** a button in screen share switches between the PC's monitors.
*   **Themes:** ten ready-made color themes, and "PC colors", which follows the computer's own colors.
*   **My devices:** switch between your computers with one tap, rename or forget them, and see which phones may use a computer.
*   **Computer program:** ready-made themes for its window, the phone app's colors can be picked on the computer (Settings > Phone color), and resetting the trusted devices asks for confirmation first.
*   The Windows, Linux and Mac (Intel) programs and the Android app are built from the newest code. The Mac (Apple chip) and iPhone files are one day older: they have the big update, but not the computer program changes in the point above.
*   Use the new phone app together with the new computer program; with an older one some of these do not appear.

### 20 December 2026

*   **Phone app:** in screen share you can now pinch to zoom in on any part of the PC screen and drag with two fingers to move around; the view no longer jumps back to the mouse.
*   **Linux:** screen sharing no longer stays blank when the screen cannot be read the usual way (seen on Arch/Garuda), and on Hyprland the first tap after plugging in a monitor lands where you touched. Windows, Linux and Mac programs rebuilt.
*   **All files refreshed:** the Windows, Linux and Mac programs and the iPhone app are also rebuilt from today's code.

### 26 November 2026

*   **Linux on Hyprland and Sway, several monitors:** with more than one monitor the cursor could land in the wrong place, because the program could take another monitor for the first one, and the picture and the taps then belonged to different monitors. They now always use the same monitor, the top-left one. Plugging a monitor in or out while the program runs is picked up too. Tested automatically on Sway with two monitors.
*   **Linux on Hyprland and Sway, Turkish letters:** ş, ı, ç, İ and the other Turkish letters typed from the phone now reach Chrome, Brave, Edge, Discord, VS Code and other Chromium-based programs too. They used to be lost there; other programs were fine. Tested automatically on Hyprland 0.57.2 with Chromium. Emoji still do not reach these programs on Hyprland and Sway.

### 25 November 2026

*   **All files are now from the newest code.** The Linux and Mac files had stayed at the October ones; they are now built from the same code as the phone app's animated look.
*   **Phone app (OmniControl.apk):** every button has its own animation, the connection bar is split in two (Local / Server), colours stay readable whatever theme is picked, and the animations keep playing when the phone's own animations are switched off. New logo: the mascot on a purple tile, in the app icon and in the opening animation.
*   **Windows program (OmniControl.exe):** a new animated window with the same animations, own colours and a Settings page; the new logo in the tray and title bar.
*   **Linux:** the program now opens the same animated window as on Windows (with its Home, Security and Settings pages and the QR code), using the computer's own WebKitGTK, which Ubuntu, Linux Mint, Debian, Pardus, Fedora and most GNOME, Cinnamon and MATE desktops have. Without it (some KDE and minimal systems) the earlier window opens.
*   **Linux, Win key:** the phone's Win key now opens the desktop's menu or overview, and Win shortcuts such as Win+D work. It was pressed and let go in the same instant, which desktops ignored.
*   **Linux and Mac:** the new logo in the tray, and everything from the earlier updates. The Linux program passes the automatic tests on Ubuntu 22.04, on Arch Linux with Xorg and on KDE's Wayland session.
*   **Hyprland (CachyOS, Garuda and others): the Win key and Win shortcuts now work.** Hyprland reads shortcuts by the key's place on the keyboard, and the program's keyboard had Win and the other keys in other places, so Win, Win+key and Ctrl shortcuts did nothing there. They now sit where a real keyboard has them. Tested automatically on Hyprland 0.57.2: the Win key, a Win shortcut from Hyprland's settings, typing (Turkish letters and emoji too), taps, clicks and scrolling all work.
*   **Sway:** with one monitor everything passes the automatic test on the newest Sway. With two monitors the test still fails on Arch Linux's Sway; this is being looked into.

### 1 November 2026

*   **Introduction tour:** the first time the phone app opens, it lights up each part of the main screen in turn and says what it does. It can be skipped, and Settings > "Show the introduction again" opens it again.
*   **Computer program introduction:** the first time the program runs, its window opens with a short guide: how to connect the phone and what each tab is for. The Settings tab can open it again.
*   **Program icon:** the Windows program now shows the Omni Control icon in Explorer, on the desktop and on its windows.
*   Until a language is picked, the phone app now starts in the phone's own language when it has it.
*   The Linux and Mac files are still the earlier ones.

### 18 October 2026

*   **Hyprland and Sway:** screen sharing, the touchpad, tapping the picture and the keyboard (Turkish letters and emoji too) now work on Hyprland and Sway, with nothing to set up (other desktops built on wlroots, such as river, Wayfire, labwc and niri, should too, but are untested). A turned monitor, two monitors (the left one is shared) and 10-bit colour work too. Screen sharing, the touchpad and the keyboard were tested automatically on Hyprland 0.56 and Sway; two monitors, 10-bit colour and starting with the computer only on Sway. Nobody has tried it on a real Hyprland computer yet, so please report any problem.
*   **Start with the computer on Hyprland and Sway:** these desktops do not start the programs other Linux desktops start at login. The program now adds two lines to their own settings file when you turn the option on, and takes them out again when you turn it off.
*   The Windows, Mac and Android versions work the same as before. The phone app did not change, and the Mac files are still the 11 October ones (nothing in this update concerns Macs).

### 11 October 2026

*   **Linux firewall:** on systems whose firewall is switched on (CachyOS, Garuda, EndeavourOS, Fedora and others) the phone could not find the computer at all. The program now notices this and shows an "Allow" button in its window; clicking it and entering the computer's password lets the phone in. Desktops without their own password window, such as Hyprland, get the program's own password box. Tested with both kinds of Linux firewall (ufw and firewalld).
*   **Hyprland and other Wayland-only desktops:** the hint no longer tells you to pick an Xorg session that these desktops do not have; it says that screen sharing and mouse control do not work there yet.
*   The Windows, Mac and Android versions work the same as before. The phone app did not change.

### 6 October 2026

*   **Linux on Arch-based systems (Garuda, Manjaro, EndeavourOS):** tested on Arch Linux with an Xorg desktop and with KDE Plasma on Wayland. The program now uses the computer's own font library, so it no longer prints dozens of "Fontconfig error" lines or builds a second font cache when it first starts.
*   **Linux tray icon in every language:** with the program set to Russian, Polish, Chinese and some other languages, the tray icon did not appear. Now it does.
*   **Linux typing:** a letter the keyboard layout does not have was occasionally lost while typing. Fixed.
*   **Wayland hint:** the message shown on a Wayland session now also names KDE's X11 session, "Plasma (X11)".
*   The Windows and Android versions work the same as before.

### 5 October 2026, second update

*   **Linux typing fix:** letters the keyboard layout does not have (Turkish letters on an English layout, other languages, emoji) are no longer mixed up or lost when the program you type into is busy.
*   **Under the hood:** the computer program and the phone app are now organized in one part per feature, which keeps future changes safer. They look and work the same as before.

### 5 October 2026

*   **Linux and macOS (beta):** the computer program now runs on Linux and on Macs as well as on Windows.
*   **Screen share and touchpad rebuilt:** a larger, zoomable screen with the mouse pointer drawn on it, a sharper picture with Low/Medium/High quality, and tapping the picture clicks there. The touchpad clicks instantly on tap and has two-finger scroll and right click, acceleration and hold-to-drag. A keyboard sheet types in any language.
*   **GPU temperature without administrator rights**, for NVIDIA and other graphics cards.
*   **Fixes:** the chosen language is kept after a restart; the QR code window no longer cuts the code off; "Start with the computer" now works on Windows installations where it failed without a message; the mouse no longer gets stuck in the screen corners.
