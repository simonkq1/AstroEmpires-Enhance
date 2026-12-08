# Astro Empires Enhance

Adds battle report BBCode copying and analysis, AEBits imports, fleet data copying and arrival estimates to the **Borealis and Cosmos servers** of Astro Empires. The script interface supports **Simplified Chinese and English**, and the analyzer accepts reports in both languages.

## Installation and first use

1. Install and enable Tampermonkey in your browser.
2. Install this script from its Greasy Fork page and confirm the installation in Tampermonkey.
3. Open or refresh [Borealis](https://borealis.astroempires.com/) or [Cosmos](https://cosmos.astroempires.com/), choose “简体中文” or “English” in the initial language dialog, then click “保存 / Save”.

Choosing “稍后 / Later” or pressing Esc uses English for the current page and asks again on the next page load. The script currently runs on Borealis and Cosmos.

## Bottom-right feature menu

Click the round up-arrow button in the bottom-right corner to open the feature menu.

- **Analyze BBCode**: paste a battle report and inspect technology results for both sides.
- **Settings**: select an interface language under “Display” and save to update the current page immediately. Cancel discards unsaved changes.
- **Help**: open a centered usage guide. Click “Close” or press Esc to return to the feature menu.

Closing the analysis panel or pressing Esc returns to the feature menu. Pressing Esc in the menu collapses it. Switching views or opening Settings or Help keeps your report input and analysis results until you leave the page.

## Copy battle report BBCode

On messages (`messages.aspx`), the guild board (`board.aspx`) and combat pages (`combat.aspx`), each complete battle report gets a “**Copy battle report BBCode**” button below it.

The button copies that report’s information, links, forces and outcome, keeping the source page’s language. If clipboard access fails, a text box appears so you can select and copy the content manually.

Use this BBCode for analysis to preserve the table structure when transferring a report.

## Analyze reports and import into AEBits

1. Open “Analyze BBCode” from the bottom-right menu.
2. Paste the report BBCode and click “Analyze”.
3. Review confirmed technology levels and the reasons listed under “Needs confirmation”.
4. Click “**Import into AEBits Battle Calculator**” to open the calculator in a new tab.

The analyzer accepts complete reports or just side headings and `[code]` unit tables. Keep all six columns: unit, initial quantity, final quantity, attack, armour and shield. Separate columns with Tabs or consecutive spaces.

Imports use each side’s **initial forces**, including fractional forces and units destroyed in battle. A report with only one side imports that side. Confirmed technologies and explicit bonuses are included, with game version set to 5. The calculator language follows your script language setting.

Technology inference depends on usable statistics and bonus information. Missing data, damaged base defenses or conflicting values may leave technologies unconfirmed. Those fields are omitted from the import and should be checked manually in the calculator. Reports containing only unit tables can still import valid forces, although some technologies may remain unknown.

The attacker receives no Command Center or commander bonuses, so weapon technologies can be inferred from usable attacker unit statistics even without report metadata. Defender bonuses depend on report information and remain unconfirmed when the required data is missing.

Unknown units, invalid initial quantities or incomplete unit rows block the import and show an explanation. Editing the input clears the previous result; correct the report and analyze it again.

## Fleet details and combat tools

### Fleet details

Open a fleet details page with a valid fleet ID and available ships. The following buttons appear below the ship table.

- **Copy fleet data**: choose Simplified Chinese or English. Each line contains a unit name and quantity separated by a Tab, ready to paste into a spreadsheet or another tool.
- **AEBits Battle Calculator**: choose Attacker or Defender to import the ships into a new tab with game version 5. This page does not provide technology data, so enter technologies in the calculator.

### Combat pages

Combat pages with available forces provide the same copying and AEBits buttons.

- For copying, choose the attacker or defender and Simplified Chinese or English. Defender data includes the listed base defenses.
- AEBits imports both sides’ initial forces, confirmed technologies and listed bonuses. Fields requiring manual confirmation appear below the buttons.

The fleet copy language is independent of the script interface language. A manual-copy text box is also provided if copying fleet data fails.

## Fleet movement arrival estimates

On a fleet movement page (`fleet.aspx` with a valid `fleet` ID and `view=move`), choose a destination and set ships and speed. Once the game calculates travel time, “**Estimated arrival**” appears below the travel table. It updates every second to show when the fleet would arrive if it departed now.

- **Server time**: calculated from the game’s header server clock and displayed in GMT+1. It shows “Unavailable” if a valid clock cannot be read.
- **Local time**: calculated independently from your device’s current clock and displayed in your device’s time zone, including the daylight saving offset at arrival.

Invalid travel times clear the previous estimates. This feature displays predictions only and does not launch the fleet.

## Base economy and base count

On a base page, the estimated number of bases owned by the player appears below the pillage value. A count is shown only when the available data identifies a positive integer under v5 rules. Occupied or recently pillaged bases and unconfirmed data show an explanation. Drekons / 不明生物 and United Colonies / 联合殖民地 are NPCs; player base counts do not apply to them.

When attacking a base, the script reads the target base page once on the same server, waits up to 5 seconds, then enables AEBits. Copying remains available. In `X/Y`, X is imported as income and Y as economy. A single `Y` supplies both income and economy. For example, `89/126` imports income 89 and economy 126.

Drekons uses a fixed base count of 8; United Colonies omits the count and keeps known income and economy. Other successful reads with an unknown count also keep income and economy; a failed read omits all three while keeping fleet and technology imports available. Check hours since the last pillage and any omitted base count manually in the calculator. Reading the page does not launch an attack or pillage.

## Data and external resources

- Your language setting is saved separately in the browser’s storage for each server. If saving fails, the selected language still applies to the current page and a message explains the failure.
- Report conversion and analysis run in the current page. The script does not save pasted reports to browser storage; the input is not retained after leaving the page.
- Clicking an AEBits import sends forces, confirmed technologies and bonuses to AEBits through the URL parameters of the new tab.
- The script loads Vue from jsDelivr through `@require` and the Material Icons font from Google Fonts. If the font fails to load, the menu button remains usable with fallback arrow and close symbols.

## License

Copyright (C) 2026 simonkq1

Original code and documentation are licensed under **GPL-3.0-or-later**: GNU GPL version 3 or, at your option, any later version published by the Free Software Foundation. The [full license](https://www.gnu.org/licenses/gpl-3.0.html) is also included in the installation file.

Use, modification, commercial use, charging for copies and redistribution are permitted under its terms. Redistribution must retain copyright, license and warranty notices and include the license. Distributed modifications must be marked with the changes and date, remain under the GPL, and provide recipients with corresponding source code. Private modifications that are not distributed need not be published. No additional noncommercial or no-redistribution restrictions apply. This software comes WITHOUT ANY WARRANTY, including implied warranties of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE; limitations of liability follow the GPL terms.

The [source repository](https://github.com/simonkq1/AstroEmpires-Enhance) includes TypeScript, required bundled third-party sources, build scripts and configuration, dependency declarations and the lockfile. Release records must identify the commit or version tag corresponding to each installation file. Maintainers must keep that corresponding source available for modification and rebuilding.

Vue, PrimeVue and PrimeUIX retain their MIT licenses and copyright notices. Material Icons uses its [Apache 2.0 license](https://developers.google.com/fonts/docs/material_icons#licensing). Game content, report examples and other third-party material remain subject to their respective rights and are not relicensed by this project under the GPL.

## Links

- [Project source and feedback](https://github.com/simonkq1/AstroEmpires-Enhance)
- [AEBits English Battle Calculator](https://aebits.win/en/aeBattleCalc)
- [AEBits Chinese Battle Calculator](https://aebits.win/zh/aeBattleCalc)
