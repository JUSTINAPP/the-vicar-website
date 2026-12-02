// Downloads The Vicar's existing photography, logos and menu PDFs from the
// old WordPress site into /public, under the names the new site uses.
//
//   npm run pull-assets
//
// Run once (on your own machine), check the images look right, then commit
// them. Safe to re-run: files that already exist are skipped unless you
// pass --force.

import { mkdir, writeFile, access } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')
const WP = 'https://thevicar.com.au/wp-content/uploads/'
const force = process.argv.includes('--force')

const ASSETS = {
  // Brand
  'images/brand/vicar-logo-white.png': '2025/01/the_vicar_white_2109x695.png',
  'images/brand/vicar-logo-black.png': '2025/01/the_vicar_black_2109x695.png',
  'images/brand/rosas-logo.png': '2025/01/ROSA_RED_LOGO.png',
  'images/brand/favicon.png': '2025/01/favicon.png',

  // Hero slideshow
  'images/hero/cheers.jpg': '2026/10/32.jpg',
  'images/hero/south-dining.jpg': '2025/01/South_side_dining_1080x745.jpg',
  'images/hero/north-terrace.jpg': '2025/01/Vicar_north_side_1080x745.jpg',
  'images/hero/bistro-service.jpg': '2025/01/2024-MAY-12-VICAR-MOTHERSDAY-48.jpg',
  'images/hero/food-spread.jpg': '2026/04/260402-TheVicar-Food-Venue-271-scaled.jpg',

  // Venue + food
  'images/venue/facade.jpg': '2025/01/The-Vicar_Space002_1080x745.jpg',
  'images/venue/north-side.jpg': '2025/01/Vicar-North_side_1080x745.jpg',
  'images/venue/northside-courtyard.jpg': '2025/01/Northside_courtyard_1080x745.jpg',
  'images/venue/rosas-food.jpg': '2025/01/Vicar_Rosas_food_1080x745.jpg',
  'images/venue/rosas-space.jpg': '2025/01/vicar-rosas_space_1080x745.jpg',
  'images/venue/rosas-deck.jpg': '2025/01/Rosa_deck_1080x745.jpg',
  'images/venue/south-deck.jpg': '2025/01/vicar_south_side_deck_1080x745.jpg',
  'images/venue/the-place.jpg': '2025/01/the_place_1080x745.jpg',
  'images/venue/the-place-courtyard.jpg': '2025/01/vicar_the_place_1080x745.jpg',
  'images/venue/function-crowd.jpg': '2025/01/Vicar_function_001_1500x1000-1.jpg',
  'images/venue/the-place-guests.jpg': '2025/01/A01I9374.jpg',
  'images/venue/the-place-group.jpg': '2025/01/011122_VICAR_MELBOURNE_CUP-146.jpg',
  'images/venue/champagne.jpg': '2025/01/2024-MAY-12-VICAR-MOTHERSDAY-93.jpg',
  'images/venue/spritz.jpg': '2025/01/300121_VICAR-25.jpg',
  'images/venue/macarons.jpg': '2025/01/2024-MAY-12-VICAR-MOTHERSDAY-24.jpg',
  'images/food/tiramisu.jpg': '2025/01/2024-MAY-12-VICAR-MOTHERSDAY-31.jpg',
  'images/venue/drinks.jpg': '2026/04/TheVicar-PhotoMariaBoyadgis-225.jpg',
  'images/venue/terrace-crowd.jpg': '2025/01/2024-APR-25-THEVICAR-ANZACDAY-192-1.jpg',
  'images/venue/dog-poodle.jpg': '2025/01/250422_VICAR_ANZAC_DAY-136.jpg',
  'images/venue/dog-kelpie.jpg': '2025/01/2024-MAY-12-VICAR-MOTHERSDAY-35.jpg',
  'images/venue/bistro-crowd.jpg': '2025/01/281120_VICAR_EDITS-35.jpg',
  'images/venue/bottle-shop.jpg': '2025/01/vicar_bottle_shop_2500x771.jpg',
  'images/food/prawns.jpg': '2026/04/260402-TheVicar-Food-Venue-079.jpg',
  'images/food/kingfish.jpg': '2026/04/260402-TheVicar-Food-Venue-009-scaled.jpg',
  'images/food/burger.jpg': '2024/12/BURGER-S.jpg',
  'images/food/rosas-brunch.jpg': '2025/12/ROSA_BRUNCH_150x1670-compressed.jpg',

  // What's On (square social tiles)
  'images/events/ufc.jpg': '2026/11/REC.jpg',
  'images/events/live-music.jpg': '2025/02/live-music-fridays.jpg',
  'images/events/line-dancing.jpg': '2026/09/SQUARE.jpg',
  'images/events/sunday-roast.jpg': '2026/07/SundayRoast1080x1080.jpg',
  'images/events/bottomless-brunch.jpg': '2025/01/bottomless-s.jpg',
  'images/events/trivia.jpg': '2026/09/Trivia-S.jpg',
  'images/events/happy-hour.jpg': '2024/12/SQUARE-1.jpg',
  'images/events/rump-steak.jpg': '2024/12/STEAK-S.jpg',
  'images/events/parmy.jpg': '2024/12/PARMI-S.jpg',
  'images/events/pizza.jpg': '2026/09/Pizza-s.jpg',
  'images/events/friday.jpg': '2024/12/SQUARE.jpg',
  'images/events/cocktail-hour.jpg': '2024/12/SQUARE-2.jpg',

  // Menus (until they're re-uploaded from the dashboard)
  'menus/bistro-menu.pdf': '2026/06/VICAR_winter_26-2.pdf',
  'menus/rosas-food-menu.pdf': '2026/07/ROSA-WINTER-2026.pdf',
  'menus/rosas-wine-list.pdf': '2026/03/Rosa_DrinkMenu_2026_FORWEBSITE.pdf',
  'menus/bottomless-brunch-menu.pdf': '2026/07/ROSA_BRUNCH_A5_MENU.pdf',
}

async function exists(p) {
  try {
    await access(p)
    return true
  } catch {
    return false
  }
}

let ok = 0
let skipped = 0
let failed = 0
for (const [local, remote] of Object.entries(ASSETS)) {
  const dest = join(ROOT, local)
  if (!force && (await exists(dest))) {
    skipped++
    continue
  }
  try {
    const res = await fetch(WP + remote)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    await mkdir(dirname(dest), { recursive: true })
    await writeFile(dest, Buffer.from(await res.arrayBuffer()))
    console.log(`✓ ${local}`)
    ok++
  } catch (err) {
    console.error(`✗ ${local}  (${WP + remote}): ${err.message}`)
    failed++
  }
}
console.log(`\nDone: ${ok} downloaded, ${skipped} already there, ${failed} failed.`)
if (failed) process.exitCode = 1
