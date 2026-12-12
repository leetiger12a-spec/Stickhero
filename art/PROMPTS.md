# 레전드 히어로 — 새 그림체 묶음 프롬프트 (Build 190~)

그림체: 애니메이션 액션풍 꼬마 비율 (머리 ≈ 키의 1/3, 굵은 선, 진한 색).
첨부 그림은 모두 `art/ref/` 폴더에 있어요. **모든 묶음에 `STYLE_A_enemies.png`(그림체 기준)를 같이 첨부**해요.

## 한 번에 여러 장 받는 방법
- **방법 1 — 한 장에 여러 캐릭터 (시트)**: 디자인(서 있기)은 한 장에 4~9명을 격자로. 칸 사이가 넓어서 잘 잘려요.
- **방법 2 — 한 메시지로 여러 장**: 동작 그림은 캐릭터마다 한 장씩, 한 메시지에서 "N장 따로 만들어 줘"로 요청해요.
  - 한 번에 3장 이하를 추천해요. 많으면 뒤쪽 그림이 대충 나오거나 중간에 멈출 수 있어요. 멈추면 "계속"이라고 보내요.
- 순서: 묶음 1 → 2 → 3 … (디자인 먼저, 그다음 동작)

---

## 묶음 1 — 일반 몬스터 3마리 동작 (방법 2, 3장)
첨부: `STYLE_A_enemies.png` + `B1_basic_enemies.png`
```
Attached image 1 is the art style reference and image 2 shows our 3 basic enemies (left to right: red helmeted goblin grunt with a short sword, pink goblin runner with two daggers, blue armored brute with spiked shoulder plates and a shield). Keep each enemy exactly as drawn: same design, same colors, same anime action chibi style, big head about 1/3 of body height, thick dark outlines.
Generate 3 SEPARATE images, one per enemy, in that order. Each image is an animation sprite sheet facing right with TWO rows of 4 frames:
TOP ROW: 4-frame walk cycle (the runner runs fast, the brute stomps heavily).
BOTTOM ROW: 4-frame attack (grunt: sword slash; runner: quick double dagger stab; brute: shield bash), the weapon in hand in every frame.
All frames the same size and on the same ground line, VERY WIDE empty white gaps between every frame and between the rows, so no weapon or effect comes near another frame. Full body, 3/4 top-down game view. Plain pure white background, no ground line, no shadows, no text, no letters, no numbers, no watermark. ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

## 묶음 2 — 특수 몬스터 8종 디자인 (방법 1, 1장)
첨부: `STYLE_A_enemies.png` + `B2_special_enemies_old.png`
```
Attached image 1 is the ART STYLE reference (anime action chibi game style, big head about 1/3 of body height, thick dark outlines, crisp cel shading, warm saturated colors, detailed armor/leather, cool not babyish). Attached image 2 shows 8 old enemies in a cute childish style. Redraw all 8 in exactly the style of image 1, keeping each one's identity and main colors, on ONE sheet in a 4x2 grid in the same order:
1) green splitting slime (glossy jelly with a mean face)
2) goblin archer with a bow and quiver
3) suicide bomber goblin carrying a big lit bomb on its back
4) bat soldier with leathery wings
5) charging boar warrior with tusks and a helmet
6) goblin shaman with a glowing staff and mask
7) big venomous spider with armored legs
8) skeleton warrior with a rusty sword and shield
Full body, 3/4 top-down game view, standing ready pose facing right, light from top-left. Wide white empty margins between them, plain pure white background, no text, no letters, no numbers, no watermark. ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

## 묶음 3 — 강한 몬스터 9종 디자인 (방법 1, 1장)
첨부: `STYLE_A_enemies.png` + `B3_tier_enemies_old.png`
```
Attached image 1 is the ART STYLE reference (anime action chibi game style, big head about 1/3 of body height, thick dark outlines, crisp cel shading, warm saturated colors, detailed armor/leather, cool not babyish). Attached image 2 shows 9 old enemies. Redraw all 9 in exactly the style of image 1, keeping each one's identity and main colors, on ONE sheet in a 3x3 grid in the same order:
1) armored goblin grunt with a big front shield
2) shadow runner, a dark hooded fast goblin with glowing eyes
3) steel giant with a shoulder cannon
4) knight in plate armor with a long sword
5) ninja assassin with twin daggers and a mask
6) big ogre with a spiked wooden club
7) winged demon soldier with horns and a trident
8) ghost knight, translucent blue armor with a chain
9) rock golem made of stacked boulders with glowing cracks
Full body, 3/4 top-down game view, standing ready pose facing right, light from top-left. Wide white empty margins between them, plain pure white background, no text, no letters, no numbers, no watermark. ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

## 묶음 4~6 — 보스 디자인 (방법 1, 3장)
`[REF]`와 `[LIST]`만 바꿔서 3번 보내요. 첨부: `STYLE_A_enemies.png` + `[REF]`
```
Attached image 1 is the ART STYLE reference (anime action chibi game style, thick dark outlines, crisp cel shading, warm saturated colors, detailed armor, menacing but kid-friendly). Attached image 2 shows old BOSS monsters. Redraw each boss in exactly the style of image 1, keeping its identity and main colors, bigger and more impressive than normal enemies, on ONE sheet in a grid in the same order: [LIST]. Full body, 3/4 top-down game view, standing facing right, light from top-left. Wide white empty margins between them, plain pure white background, no text, no letters, no numbers, no watermark. ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
| 묶음 | `[REF]` | `[LIST]` |
|---|---|---|
| 4 | `B4_bosses_1_old.png` | `1) Steel Giant, a huge blue armored robot-knight with a rocket fist, 2) Flame Overlord, a fire demon king, 3) Ice Dragon, 4) Spider Queen with a crown` (2x2) |
| 5 | `B5_bosses_2_old.png` | `1) Skeleton King with a crown and scythe, 2) Rock Golem King, 3) Lava Golem, 4) Ice Golem` (2x2) |
| 6 | `B6_bosses_3_old.png` | `1) Forest Golem covered in moss and roots, 2) Golden Golem made of gold bricks, 3) the final boss: Crown Monster Emperor, a giant monster king with a huge crown and cape` (3x1) |

## 묶음 7 — 마을 건물 12개 (방법 1, 1장)
첨부: `STYLE_A_enemies.png` + `B8_village_old.png`
```
Attached image 1 is the ART STYLE reference (anime action chibi game style, thick dark outlines, crisp cel shading, warm saturated colors; see the detailed stone-and-timber house in it). Attached image 2 shows 12 old village buildings. Redraw all 12 in exactly that style, keeping each one's purpose, shape and main colors, on ONE sheet in a 4x3 grid in the same order:
1) bigger town hall level 2, 2) grand town hall level 3, 3) broken town hall (ruined, damaged roof), 4) wooden archer watchtower, 5) broken watchtower, 6) stone wall segment, 7) farm with crops, 8) stone mine entrance, 9) market stall with goods, 10) blacksmith forge with anvil, 11) tavern with a sign board (no letters), 12) enemy goblin camp tent with spikes.
3/4 top-down game view, whole object visible, light from top-left. Wide white empty margins between them, plain pure white background, no text, no letters, no numbers, no watermark. ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

## 다음 (디자인을 받은 뒤)
특수·강한 몬스터는 새 디자인을 받은 뒤 걷기 4칸을 **한 메시지 3장씩**(묶음 1과 같은 방식) 요청해요.

---

## ⭐ 정교한 공통 프롬프트 (Build 197~, 제미나이·마누스·ChatGPT 공용)
첨부 2장: ① `art/ref/STYLE_MASTER.png` (새 그림체 완성 캐릭터 6명 = 그림체 정답) ② 바꿀 옛 캐릭터 그림.
`[WHO]`, `[DESIGN]`, `[TOP ROW]`, `[BOTTOM ROW]`만 바꿔 써요.
```
TASK: one 2D game sprite sheet for a mobile action game.

STYLE (most important — copy image 1 exactly): image 1 shows 6 finished characters. Match their art style 100%: same thick, uniform dark-brown/black outlines (about 3-4 px at this size), same flat cel shading with only 2-3 tones per color plus one sharp white highlight, same bright SATURATED colors, same chibi proportions (head about 1/3 of total height, short sturdy body, big hands and boots), same angry/confident expressions with big eyes. Clean vector-like game art. NOT painterly, NOT soft airbrush, NOT realistic, NOT thin sketchy lines, NOT muted or brownish colors, NOT 3D render.

CHARACTER: [WHO] from image 2, redesigned in that style: [DESIGN]. Keep its main colors from image 2 but make them bright and saturated.

LAYOUT (strict):
- Exactly 8 frames: 2 rows x 4 columns, read left to right, top row first.
- TOP ROW: [TOP ROW]
- BOTTOM ROW: [BOTTOM ROW]
- Every frame shows the SAME character at the SAME size, facing right, full body, 3/4 top-down game view.
- The character fills about 70% of its cell height. All feet on the same ground line within a row.
- VERY WIDE empty white space between frames and between the rows; no part of any frame (weapon, wing, effect) may come near another frame.
- No extra items floating outside the character, no explosions, no dust clouds, no motion lines between frames.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no ground line, no shadows, no gradient, no frame borders, no text, no letters, no numbers, no watermark, no logo, no signature.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

---

## 🎬 GIF 동작 프롬프트 틀 (사진 → GIF, 24칸 · MP4·동영상 생성 금지)
첨부: 그 캐릭터의 서 있는 그림 1장. `[ACTION]`과 `[WHO]`만 바꿔요.
```
Animate the attached character as a seamless looping game sprite animation.

ACTION: [ACTION], facing right, IN PLACE (the character does NOT move across the screen). Exactly one full cycle, and the last frame must flow back into the first frame perfectly.

KEEP EXACTLY THE SAME: [WHO]'s design, colors, outlines, proportions and art style in every frame (2D cel-shaded game art, thick dark outlines). Same size in every frame, feet stay on the same ground line, character stays centered.

CAMERA: completely static. No zoom, no pan, no camera shake, no rotation, no perspective change.

BACKGROUND: plain pure white (#FFFFFF) in every frame. No ground, no shadows, no dust, no particles, no new objects, no text, no watermark.

OUTPUT: 1 second long, 24 frames (24 fps), looping. Export as an animated GIF only. Highest resolution available.
```

---

## 🧙 묶음 S1 — 주술사·거미·해골 새 디자인 (Build 205~, 1장)
첨부 2장: ① `art/ref/STYLE_MASTER.png` ② `art/ref/B2b_shaman_spider_skel_old.png`
```
TASK: one 2D game character design sheet for a mobile action game.

STYLE (most important — copy image 1 exactly): image 1 shows 6 finished characters. Match their art style 100%: same thick, uniform dark-brown/black outlines (about 3-4 px at this size), same flat cel shading with only 2-3 tones per color plus one sharp white highlight, same bright SATURATED colors, same chibi proportions (head about 1/3 of total height, short sturdy body, big hands and boots), same angry/confident expressions with big eyes, same detailed leather straps, belts, buckles and metal plates. Clean vector-like game art. NOT painterly, NOT soft airbrush, NOT realistic, NOT thin sketchy lines, NOT muted or brownish colors, NOT 3D render, NOT babyish or round blob shapes.

CHARACTERS: image 2 shows 3 old enemies (left to right). Redraw each one in the style of image 1, keeping its identity and main colors:
1) GOBLIN SHAMAN: dark-blue hooded robe with gold trim, glowing purple crystal on a twisted wooden staff held in one hand, glowing eyes and sharp grin inside the hood, leather belt with pouches and small bone charms, sturdy boots.
2) VENOMOUS SPIDER: big purple spider with darker stripes, 8 armored segmented legs with bright magenta tips, glowing red eyes, sharp fangs, a few metal plates on its back. Same height as the other two, wide body.
3) SKELETON WARRIOR: cream-white bones, glowing green eyes, rusty short sword in one hand and a small round wooden shield, torn purple cloth and a leather belt with a metal buckle, bone boots.

LAYOUT (strict):
- ONE sheet, 3 characters in ONE row, left to right in the order above.
- Each character: full body, standing ready pose, facing RIGHT, 3/4 top-down game view, light from top-left.
- All 3 about the same height, feet on the same ground line, each fills about 70% of the sheet height.
- VERY WIDE empty white space between characters; no weapon, leg or effect may come near another character.
- No extra items floating, no magic particles away from the body, no effects, no dust.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no ground line, no shadows, no gradient, no frame borders, no text, no letters, no numbers, no watermark, no logo, no signature.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
받은 뒤: 한 마리씩 GIF 틀(위 🎬)로 동작 요청 → 몬스터는 12칸으로 줄여 넣음.

## ⚔ 묶음 S2a~c — 강한 몬스터 9종 새 디자인 (Build 209~, 3장을 하나씩)
첨부 2장: ① `art/ref/STYLE_MASTER.png` ② `art/ref/B3a_tier_old.png` (b·c는 같은 틀에 그림·CHARACTERS만 바꿈)
S2a CHARACTERS:
1) ARMORED GOBLIN GRUNT: red goblin in a spiked steel helmet and steel chest armor, curved short sword in one hand, round wooden shield with a steel boss in the other, red pants, heavy boots.
2) SHADOW RUNNER: fast ninja goblin in a purple hood and wrap with long flowing headband tails, dark face with big white angry eyes and sharp grin, a curved dagger in each hand, purple gi with a dark belt, light running pose.
3) STEEL GIANT: big blue brute in heavy riveted steel armor and helmet, holding a huge double-barrel shoulder cannon with both hands, steel boots, wide and heavy.
S2b CHARACTERS (첨부 ② `art/ref/B3b_tier_old.png`):
1) KNIGHT: silver plate-armored knight with a visored helmet and a red plume, red cape, long steel sword in one hand, red-and-gold cross-free heraldic shield (plain gold emblem) in the other, red belt.
2) ASSASSIN: dark hooded assassin in a black tattered cloak, glowing yellow eyes and sharp grin in the dark hood, a curved blade in each hand, leather belt and bracers with gold buckles.
3) OGRE: big green ogre with small horns and tusks, angry face, bare muscular arms with spiked leather bracers, brown fur loincloth with a skull buckle, holding a spiked wooden club.

---

## 💥 몬스터 공격 GIF 틀 (Build 211~, 한 마리씩)
첨부: 그 몬스터 서 있는 그림 1장 (`art/e_이름_src.png`). `[WHO]`와 `[ATTACK]`만 바꿔요. 게임에선 공격이 0.25초라 빠르게 한 번 치는 동작이 좋아요.
```
Animate the attached character as a seamless looping game sprite animation.

ACTION: [ATTACK], facing right, IN PLACE (the character does NOT move across the screen). Structure: short wind-up (frames 1-8), one fast powerful strike (frames 9-14), then return to the starting ready pose (frames 15-24). The last frame must match the first frame so it loops perfectly.

KEEP EXACTLY THE SAME: [WHO]'s design, colors, outlines, proportions and art style in every frame (2D cel-shaded game art, thick dark outlines, chibi proportions). Weapons stay in the same hands. Same size in every frame, feet stay on the same ground line, character stays centered.

CAMERA: completely static. No zoom, no pan, no camera shake, no rotation, no perspective change.

BACKGROUND: plain pure white (#FFFFFF) in every frame. No ground, no shadows, no dust, no smoke, no motion blur, no slash trails, no impact effects, no projectiles, no particles, no new objects, no text, no watermark.

OUTPUT: 1 second long, 24 frames (24 fps), looping. Export as an animated GIF only. Highest resolution available, at least 1920x1080. ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
| 몬스터 | 첨부 | `[WHO]` | `[ATTACK]` |
|---|---|---|---|
| 방패 고블린 | e_agrunt_src.png | the red armored goblin | a fast overhead sword slash while keeping the shield in front |
| 그림자 닌자 | e_srunner_src.png | the purple ninja goblin | a lightning-fast double dagger stab forward, both daggers thrusting |
| 강철 거인 | e_stank_src.png | the blue steel giant | firing the double-barrel cannon: brace, strong recoil pushing the body back, then steady again (no fire, no smoke, no cannonball) |
| 주술사 | e_shaman_src.png | the goblin shaman | thrusting the crystal staff forward to cast a spell, the crystal glowing brighter only during the thrust |
| 거미 | e_spider_src.png | the purple spider | rearing up on its back legs and lunging forward to bite with its fangs (always exactly 8 legs) |
| 해골 | e_skel_src.png | the skeleton warrior | a fast diagonal slash with the rusty sword while the shield stays raised |

---

## 🎞 제미나이용 동작 칸 시트 (Build 215~, 제미나이는 GIF를 못 만듦 → 그림 한 장에 12칸)
몬스터는 게임에서 12칸만 쓰므로 12칸(4열×3행)으로 요청 (칸이 커서 더 선명). 첨부: ① `art/ref/STYLE_MASTER.png` ② 그 몬스터 옛 그림 `art/ref/old_이름.png`.
받은 시트는 `tools/grid2sheet.py`로 칸을 잘라 GIF와 같은 게임 그림으로 만듦.
- (Build 215) 제미나이가 옛 그림체를 따라 그려서 → 옛 그림은 첨부하지 않고 `art/ref/STYLE_MONSTERS.png`(새 그림체 몬스터 6마리) 1장만 첨부, 한 번에 한 마리, 모습은 글로만 설명.

## 👑 보스 새 그림체 (Build 224~, 제미나이, 한 번에 1마리)
첨부: `art/ref/STYLE_MONSTERS.png` 1장만 (옛 그림 첨부 금지). `THE NEW BOSS:` 줄만 바꿈. 목록은 대화 답변의 표 참고 (boss0~5, boss_final 먼저).

## 🌪 새 무기 "바람 부채" 그림 4개 (한 장 시트) — 첨부 `art/ref/STYLE_MASTER.png` · ChatGPT용 (Build 394 준비)
넣는 곳: ① `img/w_fan.webp` ② `img/w_fan_evo.webp` ③ `img/pj_tornado.webp` ④ `img/pj_tornado_evo.webp`
```
TASK: one game ITEM SPRITE SHEET with exactly 4 separate items arranged in a grid of 2 columns x 2 rows, read left to right, top row first. Wide landscape image (3:2).

STYLE: the same bright cartoon game-icon style as the attached image: thick clean black outlines, bold saturated colors, cel shading with soft highlights, a little sparkle glow, chunky cute proportions. Each item is drawn as a standalone game icon, seen slightly from the front, NOT inside a frame or badge.

ITEMS:
1. (top-left) WIND FAN weapon: a magic folding hand fan opened wide like a half circle, made of pale mint-green and white paper panels with thin bamboo-brown ribs, a gold handle with a small round emerald gem, and three small curly white wind swirls coming off the top edge of the fan. Fan tilted about 30 degrees, handle at the bottom-left.
2. (top-right) EVOLVED TYPHOON FAN: the same fan shape but bigger and more powerful: deep teal and silver panels with glowing cyan patterns, a gold handle with a big glowing cyan crystal, and a strong spiral of cyan wind and tiny leaves swirling around the fan. Same tilt as item 1.
3. (bottom-left) WHIRLWIND: a small cute cartoon tornado, a funnel of curved pale mint-green and white wind bands, wide at the top and narrow at the bottom, with a few tiny green leaves caught in it. Standing upright.
4. (bottom-right) BIG TYPHOON: a bigger, stronger cartoon tornado, curved teal and cyan wind bands with glowing cyan edges, small lightning sparks and leaves spinning in it. Standing upright. About 1.3 times taller than item 3.

GRID RULES (strict):
- Exactly 4 items, each centered in its own quarter of the image, each filling about 65% of its quarter.
- VERY WIDE empty white gaps between the items; no item may touch or come near another.
- No labels, no numbers, no text.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no grid lines, no frame borders, no shadows on the ground, no sticker border, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

## 🗼 무한 탑 안 화려하게 (Build 395 준비, 아빠: "넘 허접 · 화려하게") — ChatGPT용 3장 · 첨부 `art/ref/tower_ref.png` + `art/ref/STYLE_MASTER.png`
### T-① 소품 시트 6개 → `tf_wall` `tf_wall_boss` `tf_brazier` `tf_banner` `tf_banner_boss` `tf_circle`
```
TASK: one game PROP SPRITE SHEET with exactly 6 separate items arranged in a grid of 3 columns x 2 rows, read left to right, top row first. Wide landscape image (3:2). These are EPIC, RICHLY DETAILED decorations for the inside of a legendary magic sky tower in a top-down 2D action game. Make them look premium, glowing and magical, like a high-end mobile RPG.

STYLE: bright cartoon fantasy game art matching the attached images: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, lots of shine, gold trim and glowing gems, chunky cute proportions.

ITEMS:
1. (top-left) GRAND TOWER WALL SEGMENT: a TALL vertical piece of tower wall seen from the front, about 1 wide x 2.5 tall: pale lavender-gray stone bricks with polished white marble edges, thick gold trim bands at the top and bottom, a tall arched stained-glass window in the middle glowing with blue, purple and gold light, two small glowing cyan crystals set into the stone, a few green ivy leaves, and a crenellated top with gold caps. The top and bottom edges are straight so the segments can be stacked.
2. (top-middle) BOSS TOWER WALL SEGMENT: the same shape and size, but dark obsidian-black stone with glowing red-orange lava cracks, red gems, gold trim, a red stained-glass window with a gold crown, and a carved gold skull above the window.
3. (top-right) MAGIC CRYSTAL BRAZIER: a tall ornate gold and dark-iron standing brazier on a round stone base, holding a big glowing crystal that burns with a swirling magic flame in purple, pink and cyan, tiny sparkles floating up. Standing upright.
4. (bottom-left) ROYAL TOWER BANNER: a long hanging tapestry banner on a gold rod with gold tassels: deep royal purple cloth with gold embroidered borders and a big glowing white-gold star emblem with a small tower in it. Hanging straight down, slightly waving at the bottom.
5. (bottom-middle) BOSS BANNER: the same banner but crimson red cloth with black and gold borders and a big gold crown and skull emblem.
6. (bottom-right) LEGENDARY MAGIC CIRCLE: a flat glowing magic circle seen straight from above (top-down, perfectly round, NOT tilted), very detailed: three layered rings of glowing violet and cyan light, a six-pointed star, a smaller rotating inner ring of runes, tiny glowing gems at the star points, sparkles. Only glowing lines and runes on a transparent-looking background: NO filled background disc, the white paper must show through between the lines.

GRID RULES (strict):
- Exactly 6 items, each centered in its own sixth of the image, each filling about 70% of its cell height.
- VERY WIDE empty white gaps between the items; no item may touch or come near another.
- No labels, no numbers, no text.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no grid lines, no frame borders, no ground, no cast shadows, no sticker border, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
### T-② 탑 바닥 무늬 (이어 붙이는 타일) → `tf_floor`
```
TASK: one SEAMLESS TILEABLE square ground texture for a top-down 2D game, seen straight from above. When the image is repeated left-right and up-down there must be NO visible seams.

CONTENT: the polished floor of a legendary magic sky tower: large smooth pale lavender and cream marble tiles in a neat grid, thin gold inlay lines between the tiles, small glowing cyan gem dots at some tile corners, a few faint star-shaped gold inlays, soft cloudy marble veins. Elegant and bright but calm, so characters standing on it are easy to see. Even lighting, no big single bright spot, no objects, no characters, no shadows of objects.

STYLE: cartoon fantasy game art, clean shapes, soft cel shading, matching the attached images.

FORMAT: square image, the pattern fills the whole image edge to edge, no border, no frame, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
### T-③ 보스 층 바닥 무늬 (이어 붙이는 타일) → `tf_floor_boss`
```
TASK: one SEAMLESS TILEABLE square ground texture for a top-down 2D game, seen straight from above. When the image is repeated left-right and up-down there must be NO visible seams.

CONTENT: the floor of a boss chamber at the top of a magic tower: large dark charcoal-purple stone tiles in a neat grid, thin glowing red-orange lava lines between the tiles, small gold rivets at the tile corners, a few faint carved rune marks. Dark and dramatic but not too dark, so characters standing on it are easy to see. Even lighting, no objects, no characters.

STYLE: cartoon fantasy game art, clean shapes, soft cel shading, matching the attached images.

FORMAT: square image, the pattern fills the whole image edge to edge, no border, no frame, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
### T-①-G 소품 시트 제미나이용 — T-①에서 "Wide landscape image (3:2)." 문장을 빼고 TASK 아래에 GEMINI CORNER 문단(art/BOSS_ANIM_PROMPTS.md)을 넣은 것. 바닥 무늬(T-②·③)는 제미나이 ✦ 표시가 타일마다 반복되므로 ChatGPT로만 만든다.

### T-①-G1~G6 소품 한 개씩 (제미나이용) — 첨부 `art/ref/tower_ref.png` + `art/ref/STYLE_MASTER.png`
#### G1 → `img/tf_wall.webp`
```
TASK: ONE single game prop illustration: a GRAND TOWER WALL SEGMENT for the inside of a legendary magic sky tower in a top-down 2D action game. Only this one item, centered. Tall portrait image (2:3). Make it look premium, glowing and magical, like a high-end mobile RPG.

LAYOUT (very important): the item sits in the CENTER of the image and fills about 70% of the image height. Leave a wide EMPTY pure white margin on all four sides. The BOTTOM-RIGHT CORNER of the image (the right 20% of the width x the bottom 20% of the height) must be COMPLETELY EMPTY white, with no part of the item in it.

ITEM: a TALL vertical piece of tower wall seen from the front, about 1 wide x 2.5 tall: pale lavender-gray stone bricks with polished white marble edges, thick gold trim bands at the top and bottom, a tall arched stained-glass window in the middle glowing with blue, purple and gold light, two small glowing cyan crystals set into the stone, a few green ivy leaves, and a crenellated top with gold caps. The top and bottom edges are straight so the segments can be stacked.

STYLE: bright cartoon fantasy game art matching the attached images: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, lots of shine, gold trim and glowing gems, chunky cute proportions.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no ground, no cast shadows, no frame, no sticker border, no other objects, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
#### G2 → `img/tf_wall_boss.webp`
```
TASK: ONE single game prop illustration: a BOSS TOWER WALL SEGMENT for the inside of a legendary magic sky tower in a top-down 2D action game. Only this one item, centered. Tall portrait image (2:3). Make it look premium, glowing and magical, like a high-end mobile RPG.

LAYOUT (very important): the item sits in the CENTER of the image and fills about 70% of the image height. Leave a wide EMPTY pure white margin on all four sides. The BOTTOM-RIGHT CORNER of the image (the right 20% of the width x the bottom 20% of the height) must be COMPLETELY EMPTY white, with no part of the item in it.

ITEM: a TALL vertical piece of tower wall seen from the front, about 1 wide x 2.5 tall: dark obsidian-black stone bricks with glowing red-orange lava cracks, red gems, thick gold trim bands at the top and bottom, a tall arched red stained-glass window with a gold crown, a carved gold skull above the window, and a crenellated top with gold caps. The top and bottom edges are straight so the segments can be stacked.

STYLE: bright cartoon fantasy game art matching the attached images: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, lots of shine, gold trim and glowing gems, chunky cute proportions.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no ground, no cast shadows, no frame, no sticker border, no other objects, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
#### G3 → `img/tf_brazier.webp`
```
TASK: ONE single game prop illustration: a MAGIC CRYSTAL BRAZIER for the inside of a legendary magic sky tower in a top-down 2D action game. Only this one item, centered. Tall portrait image (2:3). Make it look premium, glowing and magical, like a high-end mobile RPG.

LAYOUT (very important): the item sits in the CENTER of the image and fills about 70% of the image height. Leave a wide EMPTY pure white margin on all four sides. The BOTTOM-RIGHT CORNER of the image (the right 20% of the width x the bottom 20% of the height) must be COMPLETELY EMPTY white, with no part of the item in it.

ITEM: a tall ornate gold and dark-iron standing brazier on a round stone base, holding a big glowing crystal that burns with a swirling magic flame in purple, pink and cyan, tiny sparkles floating up. Standing upright, seen from the front.

STYLE: bright cartoon fantasy game art matching the attached images: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, lots of shine, gold trim and glowing gems, chunky cute proportions.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no ground, no cast shadows, no frame, no sticker border, no other objects, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
#### G4 → `img/tf_banner.webp`
```
TASK: ONE single game prop illustration: a ROYAL TOWER BANNER for the inside of a legendary magic sky tower in a top-down 2D action game. Only this one item, centered. Tall portrait image (2:3). Make it look premium, glowing and magical, like a high-end mobile RPG.

LAYOUT (very important): the item sits in the CENTER of the image and fills about 70% of the image height. Leave a wide EMPTY pure white margin on all four sides. The BOTTOM-RIGHT CORNER of the image (the right 20% of the width x the bottom 20% of the height) must be COMPLETELY EMPTY white, with no part of the item in it.

ITEM: a long hanging tapestry banner on a gold rod with gold tassels: deep royal purple cloth with gold embroidered borders and a big glowing white-gold star emblem with a small tower in it. Hanging straight down, slightly waving at the bottom.

STYLE: bright cartoon fantasy game art matching the attached images: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, lots of shine, gold trim and glowing gems, chunky cute proportions.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no ground, no cast shadows, no frame, no sticker border, no other objects, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
#### G5 → `img/tf_banner_boss.webp`
```
TASK: ONE single game prop illustration: a BOSS BANNER for the inside of a legendary magic sky tower in a top-down 2D action game. Only this one item, centered. Tall portrait image (2:3). Make it look premium, glowing and magical, like a high-end mobile RPG.

LAYOUT (very important): the item sits in the CENTER of the image and fills about 70% of the image height. Leave a wide EMPTY pure white margin on all four sides. The BOTTOM-RIGHT CORNER of the image (the right 20% of the width x the bottom 20% of the height) must be COMPLETELY EMPTY white, with no part of the item in it.

ITEM: a long hanging tapestry banner on a gold rod with gold tassels: crimson red cloth with black and gold borders and a big gold crown and skull emblem. Hanging straight down, slightly waving at the bottom.

STYLE: bright cartoon fantasy game art matching the attached images: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, lots of shine, gold trim and glowing gems, chunky cute proportions.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no ground, no cast shadows, no frame, no sticker border, no other objects, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
#### G6 → `img/tf_circle.webp`
```
TASK: ONE single game prop illustration: a LEGENDARY MAGIC CIRCLE for the inside of a legendary magic sky tower in a top-down 2D action game. Only this one item, centered. Square image (1:1). Make it look premium, glowing and magical, like a high-end mobile RPG.

LAYOUT (very important): the item sits in the CENTER of the image and fills about 70% of the image height. Leave a wide EMPTY pure white margin on all four sides. The BOTTOM-RIGHT CORNER of the image (the right 20% of the width x the bottom 20% of the height) must be COMPLETELY EMPTY white, with no part of the item in it.

ITEM: a flat glowing magic circle seen straight from above (top-down, perfectly round, NOT tilted), very detailed: three layered rings of glowing violet and cyan light, a six-pointed star, a smaller inner ring of runes, tiny glowing gems at the star points, sparkles. Only glowing lines and runes: NO filled background disc, the white paper must show through between the lines.

STYLE: bright cartoon fantasy game art matching the attached images: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, lots of shine, gold trim and glowing gems, chunky cute proportions.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no ground, no cast shadows, no frame, no sticker border, no other objects, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

#### G2-수정 (G1 결과 반영: 그림이 꽉 차서 ✦가 아래 금띠에 겹침 → 여백 더 강하게, G1 그림 첨부해서 같은 크기·모양) → `img/tf_wall_boss.webp`
첨부 3장: `art/ref/tower_ref.png` + `art/ref/STYLE_MASTER.png` + `art/tf_wall_src.png`(G1 결과)
```
TASK: ONE single game prop illustration: a BOSS TOWER WALL SEGMENT for the boss floors of a legendary magic sky tower in a top-down 2D action game. Only this one item, centered. Tall portrait image (2:3). Make it look premium, glowing and dramatic, like a high-end mobile RPG.

SAME SHAPE AS THE THIRD ATTACHED IMAGE: exactly the same outline, proportions and layout as the third attached wall segment (crenellated top with gold caps, gold band under the top, a tall arched window in the middle, polished edges on the left and right, a gold band at the bottom). Only the materials and colors change as described below.

LAYOUT (very important): the item is SMALLER than the third attached image: it fills only about 70% of the image height and about 60% of the image width, in the CENTER. Leave a wide EMPTY pure white margin on all four sides (at least 15% of the image at the top and at the bottom). The BOTTOM-RIGHT CORNER of the image (the right 25% of the width x the bottom 20% of the height) must be COMPLETELY EMPTY white, with no part of the item in it.

ITEM: dark obsidian-black stone bricks with glowing red-orange lava cracks between some bricks, polished dark red marble edges on the left and right, thick gold trim bands with gold rivets at the top and bottom, a tall arched stained-glass window glowing red and orange with a gold crown in the middle, a small carved gold skull above the window, two glowing red gems set into the stone, a few tiny embers floating near the window, and a crenellated top with gold caps.

STYLE: bright cartoon fantasy game art matching the attached images: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, lots of shine, gold trim and glowing gems.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no ground, no cast shadows, no frame, no sticker border, no other objects, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
#### G2-P 보스 성벽 픽스버스용 — G2-수정의 LAYOUT 문단을 "왼쪽 아래 가운데에 작게, 위 20%·오른쪽 20% 비우고 오른쪽 위 35%×25% 완전히 비움"으로 바꾼 것 (픽스버스 워터마크는 오른쪽 위)

#### G3-P 마법 수정 화로 (픽스버스용) → `img/tf_brazier.webp` · 첨부 2장: `art/ref/tower_ref.png` + `art/ref/STYLE_MASTER.png` (G1·G2는 첨부 안 함 — G1의 ✦ 표시를 G2가 따라 그렸음)
```
TASK: ONE single game prop illustration: a MAGIC CRYSTAL BRAZIER for the inside of a legendary magic sky tower in a top-down 2D action game. Only this one item. Make it look premium, glowing and magical, like a high-end mobile RPG.

LAYOUT (very important): the item is SMALL and sits in the LOWER-LEFT-CENTER part of the image: it fills only about 65% of the image height. Leave a big EMPTY pure white margin along the TOP edge (the top 20% of the image height) and along the RIGHT edge (the right 20% of the image width). The TOP-RIGHT CORNER of the image (the right 35% of the width x the top 25% of the height) must be COMPLETELY EMPTY white, with no part of the item in it. Also leave an empty white margin along the left and bottom edges: the whole item, including its base, must be fully inside the image.

ITEM: a tall ornate standing brazier seen from the front: a round stepped stone base with gold trim, a slim twisted dark-iron and gold pole, and on top a wide gold bowl with small red gems around its rim. In the bowl sits a big glowing violet crystal that burns with a swirling magic flame in purple, pink and cyan, with tiny sparkles and small glowing embers floating up just above the flame. Standing perfectly upright.

STYLE: bright cartoon fantasy game art matching the attached images: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, lots of shine, gold trim and glowing gems, chunky cute proportions.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no ground, no cast shadows, no frame, no sticker border, no other objects, no sparkle marks or star symbols in the corners, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

#### G4-P 왕실 깃발 (픽스버스용) → `img/tf_banner.webp` · 첨부 2장: `art/ref/tower_ref.png` + `art/ref/STYLE_MASTER.png`
```
TASK: ONE single game prop illustration: a ROYAL TOWER BANNER for the inside of a legendary magic sky tower in a top-down 2D action game. Only this one item. Make it look premium, rich and magical, like a high-end mobile RPG.

LAYOUT (very important): the item is SMALL and sits in the LOWER-LEFT-CENTER part of the image: it fills only about 65% of the image height. Leave a big EMPTY pure white margin along the TOP edge (the top 20% of the image height) and along the RIGHT edge (the right 20% of the image width). The TOP-RIGHT CORNER of the image (the right 35% of the width x the top 25% of the height) must be COMPLETELY EMPTY white, with no part of the item in it. Also leave an empty white margin along the left and bottom edges: the whole item must be fully inside the image.

ITEM: a long hanging tapestry banner seen from the front, about 1 wide x 2.5 tall, hanging from a short horizontal gold rod with round gold end caps and two gold tassels. Deep royal purple velvet cloth with thick gold embroidered borders, a big glowing white-gold star emblem in the middle with a small silver tower inside the star, small cyan gems at the corners of the border, and a pointed swallow-tail bottom edge with gold fringe, the bottom slightly waving. Hanging straight down.

STYLE: bright cartoon fantasy game art matching the attached images: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, lots of shine, gold trim and glowing gems, chunky cute proportions.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no wall behind the banner, no ground, no cast shadows, no frame, no sticker border, no other objects, no sparkle marks or star symbols in the corners, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

#### G5-P 보스 깃발 (픽스버스용) → `img/tf_banner_boss.webp` · 첨부 3장: `art/ref/tower_ref.png` + `art/ref/STYLE_MASTER.png` + `art/tf_banner_src.png`(G4 결과, ✦ 없음)
```
TASK: ONE single game prop illustration: a BOSS BANNER for the boss floors of a legendary magic sky tower in a top-down 2D action game. Only this one item. Make it look premium, dramatic and menacing, like a high-end mobile RPG.

LAYOUT (very important): the item is SMALL and sits in the LOWER-LEFT-CENTER part of the image: it fills only about 65% of the image height. Leave a big EMPTY pure white margin along the TOP edge (the top 20% of the image height) and along the RIGHT edge (the right 20% of the image width). The TOP-RIGHT CORNER of the image (the right 35% of the width x the top 25% of the height) must be COMPLETELY EMPTY white, with no part of the item in it. Also leave an empty white margin along the left and bottom edges: the whole item must be fully inside the image.

SAME SHAPE AS THE THIRD ATTACHED IMAGE: exactly the same banner shape, size and layout as the third attached banner (gold rod with round end caps and two gold tassels, gold borders with gems at the corners, a big emblem in the middle, a swallow-tail bottom edge with gold fringe). Only the colors and the emblem change as described below.

ITEM: deep crimson red velvet cloth with black and gold embroidered borders, small glowing red gems at the corners of the border (instead of cyan), and in the middle a big emblem: a shiny gold crown sitting on top of a white bone skull, on a glowing dark-red shield-shaped badge with a gold rim. A few tiny embers glow near the emblem. Hanging straight down.

STYLE: bright cartoon fantasy game art matching the attached images: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, lots of shine, gold trim and glowing gems, chunky cute proportions.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no wall behind the banner, no ground, no cast shadows, no frame, no sticker border, no other objects, no sparkle marks or star symbols in the corners, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

#### G6-P 전설의 마법진 (픽스버스용, 검은 배경) → `img/tf_circle.webp` · 첨부 2장: `art/ref/tower_ref.png` + `art/ref/STYLE_MASTER.png`
검은 배경으로 받아 게임에서 "빛 더하기(lighter)"로 그림 → 검은색은 안 보이고 빛나는 선만 남음 (흰 배경 지우기를 하면 흰 빛이 잘려 나감)
```
TASK: ONE single game effect illustration: a LEGENDARY MAGIC CIRCLE that glows on the floor of a legendary magic sky tower in a top-down 2D action game. Only this one item. Make it look premium, glowing and magical, like a high-end mobile RPG.

LAYOUT (very important): the circle is SMALL and sits in the LOWER-LEFT-CENTER part of the image: its diameter is about 65% of the image height. Leave a big EMPTY pure black margin along the TOP edge (the top 20% of the image height) and along the RIGHT edge (the right 20% of the image width). The TOP-RIGHT CORNER of the image (the right 35% of the width x the top 25% of the height) must be COMPLETELY EMPTY black, with nothing in it. The whole circle must be fully inside the image.

ITEM: a flat magic circle seen STRAIGHT FROM ABOVE (top-down, perfectly round, NOT tilted, NOT in perspective), very detailed and symmetrical: an outer thick ring and a thin ring of glowing violet light with a band of small glowing rune symbols between them, a large six-pointed star made of two glowing triangles, a smaller inner ring of cyan runes, a small glowing circle in the very center, tiny bright gems glowing at the six star points, and a few small sparkles. All lines are made of bright glowing light in violet, magenta and cyan, with a soft glow around the lines.

STYLE: bright fantasy game effect art, crisp clean glowing lines, matching the bright colors of the attached images.

BACKGROUND: solid pure black (#000000) everywhere, including inside the circle between the lines. No floor, no stone, no texture, no filled disc, no frame, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

### T-②-P 탑 바닥 무늬 (픽스버스용) → `tf_floor` · 첨부: `art/ref/tower_ref.png` + `art/ref/STYLE_MASTER.png`
워터마크(오른쪽 위)를 피해 흰 바탕 왼쪽 아래에 "정사각형 타일 1장"만 그리게 함 → 받으면 그 정사각형만 잘라 씀
```
TASK: one SEAMLESS TILEABLE square ground texture tile for a top-down 2D game, seen straight from above. The square tile itself must repeat left-right and up-down with NO visible seams.

LAYOUT (very important): draw the texture ONLY inside ONE SQUARE placed in the LOWER-LEFT part of the image: the square's side is about 75% of the image height, with a small empty white margin on its left and bottom. Everything outside the square is plain pure white. The TOP-RIGHT CORNER of the image (the right 35% of the width x the top 25% of the height) must be COMPLETELY EMPTY white. The square has straight sharp edges, no rounded corners, no border line, no frame, no shadow, no perspective (perfectly flat, seen straight from above).

CONTENT OF THE SQUARE: the polished floor of a legendary magic sky tower: large smooth pale lavender and cream marble tiles in a neat 4 x 4 grid, thin gold inlay lines between the tiles, small glowing cyan gem dots at some tile corners, a few faint star-shaped gold inlays, soft cloudy marble veins. Elegant and bright but calm, so characters standing on it are easy to see. Even lighting, no big single bright spot, no objects, no characters.

STYLE: cartoon fantasy game art, clean shapes, soft cel shading, matching the attached images.

FORMAT: no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

### T-③-P 보스 층 바닥 (픽스버스용) → `tex_tower_boss` · 첨부: `art/ref/tower_ref.png` + `art/ref/STYLE_MASTER.png` + `art/tf_floor_src.png`(T-② 결과, 칸 모양 기준)
```
TASK: one SEAMLESS TILEABLE square ground texture tile for a top-down 2D game, seen straight from above. The square tile itself must repeat left-right and up-down with NO visible seams.

LAYOUT (very important): draw the texture ONLY inside ONE SQUARE placed in the LOWER-LEFT part of the image: the square's side is about 75% of the image height, with a small empty white margin on its left and bottom. Everything outside the square is plain pure white. The TOP-RIGHT CORNER of the image (the right 35% of the width x the top 25% of the height) must be COMPLETELY EMPTY white. The square has straight sharp edges, no rounded corners, no border line, no frame, no shadow, no perspective (perfectly flat, seen straight from above).

SAME LAYOUT AS THE THIRD ATTACHED IMAGE: the same 4 x 4 grid of big rounded square tiles with thin gold lines between them and small round gems where the lines cross, the same tile size. Only the materials and colors change as described below.

CONTENT OF THE SQUARE: the floor of a boss chamber at the top of a magic tower: the tiles alternate between dark charcoal-black obsidian and dark plum-purple stone with faint marble veins, thin glowing red-orange lava lines instead of gold between the tiles, small glowing red gems where the lines cross, a few tiny gold skull-shaped inlays on some tiles. Dark and dramatic but not too dark, so characters standing on it are easy to see. Even lighting, no objects, no characters.

STYLE: cartoon fantasy game art, clean shapes, soft cel shading, matching the attached images.

FORMAT: no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

## 🌪 바람 부채 그림 4개 (픽스버스용) — 첨부 `art/ref/STYLE_MASTER.png` + `img/w_star.webp`·`img/w_star_evo.webp` 묶음(`art/ref/weapon_ref.png`)
```
TASK: one game ITEM SPRITE SHEET with exactly 4 separate items arranged in a grid of 2 columns x 2 rows, read left to right, top row first.

LAYOUT (very important): the whole 2x2 grid must sit in the LOWER-LEFT part of the image. Leave a big EMPTY pure white margin along the TOP edge (the top 15% of the image height) and along the RIGHT edge (the right 15% of the image width). The TOP-RIGHT CORNER of the image (the right 30% of the width x the top 20% of the height) must be COMPLETELY EMPTY white, with no part of any item in it. Also leave a thin empty white margin along the left and bottom edges.

STYLE: EXACTLY the same bright cartoon weapon-icon style as the first attached image (the weapon icons): thick clean dark outlines, bold saturated colors, cel shading with strong highlights, shine and a little sparkle glow, chunky cute proportions. Each item is drawn as a standalone game icon, NOT inside a frame or badge.

ITEMS:
1. (top-left) WIND FAN weapon: a magic folding hand fan opened wide like a half circle, pale mint-green and white paper panels with thin bamboo-brown ribs, a gold handle with a small round emerald gem, three small curly white wind swirls coming off the top edge. Tilted about 30 degrees, handle at the bottom-left.
2. (top-right) EVOLVED TYPHOON FAN: the same fan shape but bigger and more powerful: deep teal and silver panels with glowing cyan patterns, a gold handle with a big glowing cyan crystal, a strong spiral of cyan wind and tiny leaves swirling around it. Same tilt as item 1.
3. (bottom-left) WHIRLWIND: a small cute cartoon tornado, a funnel of curved pale mint-green and white wind bands, wide at the top and narrow at the bottom, a few tiny green leaves caught in it. Standing upright.
4. (bottom-right) BIG TYPHOON: a bigger, stronger cartoon tornado, curved teal and cyan wind bands with glowing cyan edges, small lightning sparks and leaves spinning in it. Standing upright, about 1.3 times taller than item 3.

GRID RULES (strict):
- Exactly 4 items, each centered in its own quarter of the grid, each filling about 65% of its quarter.
- VERY WIDE empty white gaps between the items; no item may touch or come near another.
- No labels, no numbers, no text.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no grid lines, no frame borders, no ground, no cast shadows, no sticker border, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

## 🗺 지도 머리판 그림 (Build 416 준비, 픽스버스용) — 첨부: `art/ref/ui_icons_ref.png`(옛 아이콘) + `art/ref/STYLE_MASTER.png`
### M-① 고급 아이콘 6개 → `ui2_tower` `ui2_cave` `ui2_arena` `ui2_fnt` `ui2_spend` `ui2_map`
```
TASK: one game UI ICON SHEET with exactly 6 separate icons arranged in a grid of 3 columns x 2 rows, read left to right, top row first. These are PREMIUM menu button icons for a fantasy mobile RPG, like a high-end game. Make them look rich, shiny and magical.

LAYOUT (very important): the whole 3x2 grid must sit in the LOWER-LEFT part of the image. Leave a big EMPTY pure white margin along the TOP edge (the top 15% of the image height) and along the RIGHT edge (the right 15% of the image width). The TOP-RIGHT CORNER of the image (the right 30% of the width x the top 20% of the height) must be COMPLETELY EMPTY white, with no part of any item in it. Also leave a thin empty white margin along the left and bottom edges.

STYLE: the same cartoon style as the first attached image (the old icons) but MUCH more detailed and premium: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, gold trim, glowing gems, small sparkles, a soft colored magic glow behind each icon. Each icon is a standalone object, seen slightly from the front and above, NOT inside a frame, badge or circle.

ICONS:
1. (top-left) INFINITE TOWER: a tall slender magic tower of pale lavender stone with gold trim bands, glowing stained-glass windows, a pointed purple roof with a gold star on top, swirling violet magic and tiny stars around the top.
2. (top-middle) TREASURE CAVE: a rocky cave entrance with a big glowing pile of gold coins and gems spilling out, a warm golden light from inside, a few sparkles.
3. (top-right) ARENA: a round stone colosseum with gold rims, red banners with gold crowns on top, crossed swords in front of it.
4. (bottom-left) WISHING FOUNTAIN: an ornate white marble fountain with gold trim, sparkling sky-blue water jets and floating bubbles, a few coins shining in the water.
5. (bottom-middle) GOLD SPENDING: a big open treasure chest overflowing with shiny gold coins and a purple velvet coin pouch with a gold drawstring next to it.
6. (bottom-right) ADVENTURE MAP: a rolled-open old parchment map with a dotted path, a red X, a small gold compass lying on its corner.

GRID RULES (strict):
- Exactly 6 icons, each centered in its own cell, each filling about 65% of its cell.
- VERY WIDE empty white gaps between the icons; no icon may touch or come near another.
- No labels, no numbers, no text.

BACKGROUND: plain pure white (#FFFFFF) everywhere outside the soft glows, no grid lines, no frame borders, no ground, no cast shadows, no sticker border, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
### M-② 빈 버튼 판 6개 → `ui2_tile_purple` `_gold` `_red` `_sky` `_yellow` `_teal`
```
TASK: one game UI SHEET with exactly 6 separate EMPTY BUTTON PLATES arranged in a grid of 3 columns x 2 rows, read left to right, top row first. These are PREMIUM square menu button backgrounds for a fantasy mobile RPG, like a high-end game.

LAYOUT (very important): the whole 3x2 grid must sit in the LOWER-LEFT part of the image. Leave a big EMPTY pure white margin along the TOP edge (the top 15% of the image height) and along the RIGHT edge (the right 15% of the image width). The TOP-RIGHT CORNER of the image (the right 30% of the width x the top 20% of the height) must be COMPLETELY EMPTY white, with no part of any item in it. Also leave a thin empty white margin along the left and bottom edges.

EACH BUTTON PLATE: a rounded square tile (slightly taller than wide, about 1 : 1.15) seen straight from the front: a thick shiny gold rim with small engraved swirls, four small round gems at the corners, a glossy jewel-like inner face with a bright glassy highlight at the top and a darker bottom, a soft inner glow. The inner face is EMPTY: no icon, no symbol, no text inside.

COLORS OF THE INNER FACE (in order):
1. (top-left) royal magenta-purple with pink highlight, pink gems.
2. (top-middle) warm amber-gold, yellow gems.
3. (top-right) ruby red, red gems.
4. (bottom-left) sky blue, cyan gems.
5. (bottom-middle) sunny yellow-orange, orange gems.
6. (bottom-right) emerald teal, green gems.

STYLE: bright cartoon fantasy game UI matching the attached images: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, shine.

GRID RULES (strict):
- Exactly 6 plates, all the SAME size and shape, each centered in its own cell, each filling about 70% of its cell.
- VERY WIDE empty white gaps between the plates; no plate may touch or come near another.
- No labels, no numbers, no text, no icons on the plates.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no grid lines, no frame borders, no ground, no cast shadows, no sticker border, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
### M-③ UI 부품 6개 → `ui2_title` `ui2_close` `ui2_star` `ui2_btn` `ui2_panel` `ui2_node`
```
TASK: one game UI KIT SHEET with exactly 6 separate items arranged in a grid of 3 columns x 2 rows, read left to right, top row first. PREMIUM interface parts for a fantasy mobile RPG menu, like a high-end game. All parts are EMPTY: no words, no letters, no numbers on them.

LAYOUT (very important): the whole 3x2 grid must sit in the LOWER-LEFT part of the image. Leave a big EMPTY pure white margin along the TOP edge (the top 15% of the image height) and along the RIGHT edge (the right 15% of the image width). The TOP-RIGHT CORNER of the image (the right 30% of the width x the top 20% of the height) must be COMPLETELY EMPTY white, with no part of any item in it. Also leave a thin empty white margin along the left and bottom edges.

ITEMS:
1. (top-left) TITLE RIBBON: a wide horizontal royal ribbon banner, about 4 wide x 1 tall: deep purple velvet center plate with a thick shiny gold border, curled ribbon tails on both ends, a small glowing gem in the top middle. The center is empty for text.
2. (top-middle) CLOSE BUTTON: a round button with a thick gold rim, a dark navy glossy center and a bold white X, a shiny highlight at the top.
3. (top-right) STAR: one big shiny gold star with a bright highlight and a soft glow, for star ratings.
4. (bottom-left) ACTION BUTTON: a wide pill-shaped button, about 3.5 wide x 1 tall: glossy orange-gold face with a bright glassy highlight on the top half, a thick lighter gold rim, a dark brown outline, small sparkles at the ends. The face is empty for text.
5. (bottom-middle) PANEL FRAME: a SQUARE ornate frame seen straight from the front: a dark navy-purple glass center with a soft inner glow, a thick gold border with engraved swirls, an ornate gold corner piece with a red gem on each of the 4 corners, and a small gold diamond in the middle of each side. The four sides are straight and identical so the frame can be stretched.
6. (bottom-right) STAGE BADGE: an empty round medallion with a thick gold rim, a glossy ruby-red center and four small gold spikes around it, for map stage markers.

STYLE: bright cartoon fantasy game UI matching the attached images: thick clean dark outlines, bold saturated colors, cel shading with strong highlights, lots of shine, gold trim and glowing gems.

GRID RULES (strict):
- Exactly 6 items, each centered in its own cell, each filling about 70% of its cell width or height.
- VERY WIDE empty white gaps between the items; no item may touch or come near another.
- No labels, no numbers, no text, no letters anywhere.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no grid lines, no frame borders, no ground, no cast shadows, no sticker border, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
### M-①·②·③ ChatGPT용 — 각 프롬프트에서 LAYOUT 문단을 빼고 TASK 첫 문장 뒤에 "Wide landscape image (3:2)." 를 넣은 것
### M-③ 제미나이용 — "Wide landscape image (3:2)." 빼고 TASK 아래 GEMINI CORNER 문단, 첨부 3번째로 `art/ui2_tiles_src.png`(받은 보석 판 — 금테 맞추기). 오른쪽 아래 칸(지도 칸 메달)에 ✦가 겹치면 그 칸만 다시.

## 🔥 새 무기 "불꽃 구슬" 그림 4개 (한 장 시트) — 첨부 ① `art/ref/STYLE_MASTER.png` ② `art/ref/weapons_ref.png` · ChatGPT용 (Build 470 준비)
영웅 둘레를 빙글빙글 도는 불덩이 무기. 넣는 곳: ① `img/w_orb.webp` ② `img/w_orb_evo.webp` ③ `img/pj_fireball.webp` ④ `img/pj_fireball_evo.webp`
```
TASK: one game ITEM SPRITE SHEET with exactly 4 separate items arranged in a grid of 2 columns x 2 rows, read left to right, top row first. Wide landscape image (3:2).

STYLE: the same bright cartoon game-icon style as the attached images (image 1 = the art style, image 2 = the existing weapon icons this new weapon must match): thick clean black outlines, bold saturated colors, cel shading with soft highlights, a little sparkle glow, chunky cute proportions. Each item is drawn as a standalone game icon, seen slightly from the front, NOT inside a frame or badge.

ITEMS:
1. (top-left) FIRE ORB SCEPTER weapon: a short magic scepter with a wooden handle and gold rings, topped by three curved gold claws holding a round glowing orange-red orb with swirling little flames inside it. Scepter tilted about 30 degrees, handle at the bottom-left, the same size and angle as the staffs in image 2.
2. (top-right) EVOLVED SUN ORB SCEPTER: the same scepter shape but bigger and more powerful: gold handle with small red rubies, the claws hold a bright white-gold orb with blue-white sun flames and short sunburst rays around it. Same tilt as item 1.
3. (bottom-left) FIREBALL: a small round cartoon fireball, bright orange and yellow, with a curly flame tail trailing to the LEFT (the ball is moving to the right). Simple and cute.
4. (bottom-right) BLUE SUN FIREBALL: a bigger fireball with a white-hot center and blue-white flames, tiny gold sparks, flame tail trailing to the LEFT. About 1.3 times bigger than item 3.

GRID RULES (strict):
- Exactly 4 items, each centered in its own quarter of the image, each filling about 65% of its quarter.
- VERY WIDE empty white gaps between the items; no item may touch or come near another.
- No labels, no numbers, no text.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no grid lines, no frame borders, no shadows on the ground, no sticker border, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

### 🔥 불꽃 구슬 제미나이용 — 위 ChatGPT용에서 "Wide landscape image (3:2)." 빼고 GEMINI CORNER 문단(오른쪽 아래 ✦ 피하기) + 선 굵게·색 진하게 문장 추가, 4번 칸은 위·왼쪽으로 붙임
```
TASK: one game ITEM SPRITE SHEET with exactly 4 separate items arranged in a grid of 2 columns x 2 rows, read left to right, top row first.

LAYOUT (very important): leave a big EMPTY pure white margin along the BOTTOM edge (the bottom 12% of the image height) and along the RIGHT edge (the right 10% of the image width). The BOTTOM-RIGHT CORNER of the image (the right 20% of the width x the bottom 20% of the height) must be COMPLETELY EMPTY white, with no part of any item in it. Item 4 sits toward the top-left part of its quarter.

STYLE: the same bright cartoon game-icon style as the attached images (image 1 = the art style, image 2 = the existing weapon icons this new weapon must match): EXTRA THICK bold black outlines, very saturated bright clean colors (not dull, not muddy), cel shading with soft highlights, a little sparkle glow, chunky cute proportions. Each item is drawn as a standalone game icon, seen slightly from the front, NOT inside a frame or badge.

ITEMS:
1. (top-left) FIRE ORB SCEPTER weapon: a short magic scepter with a wooden handle and gold rings, topped by three curved gold claws holding a round glowing orange-red orb with swirling little flames inside it. Scepter tilted about 30 degrees, handle at the bottom-left, the same size and angle as the staffs in image 2.
2. (top-right) EVOLVED SUN ORB SCEPTER: the same scepter shape but bigger and more powerful: gold handle with small red rubies, the claws hold a bright white-gold orb with blue-white sun flames and short sunburst rays around it. Same tilt as item 1.
3. (bottom-left) FIREBALL: a small round cartoon fireball, bright orange and yellow, with a curly flame tail trailing to the LEFT (the ball is moving to the right). Simple and cute.
4. (bottom-right) BLUE SUN FIREBALL: a bigger fireball with a white-hot center and blue-white flames, tiny gold sparks, flame tail trailing to the LEFT. About 1.3 times bigger than item 3.

GRID RULES (strict):
- Exactly 4 items, each in its own quarter of the image, each filling about 55% of its quarter.
- VERY WIDE empty white gaps between the items; no item may touch or come near another.
- No labels, no numbers, no text.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no grid lines, no frame borders, no shadows on the ground, no sticker border, no text, no letters, no numbers, no watermark.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```

---

## 🧑 성장한 영웅·동료 5명 디자인 (Build 606 준비, ChatGPT용 1장) → `hero_adult` `ally_sword_adult` `ally_archer_adult` `ally_bomber_adult` `ally_shield_adult`
첨부 3장: ① `art/ref/STYLE_MASTER.png` (그림체 정답) ② `art/batch2_test_src.png` (어른 비율·옛 성장 디자인) ③ `art/hero_src.png` (영웅 디자인). 받으면 칸별 검사 후, 다음은 이 5명의 걷기·공격 GIF(24칸, 위 GIF 틀).
```
TASK: one 2D game character design sheet for a mobile action game: 5 grown-up heroes standing in a row.
Wide landscape image (3:2).

STYLE (most important — copy image 1 exactly): image 1 shows 6 finished characters. Match their art style 100%: same thick, uniform dark-brown/black outlines (about 3-4 px at this size), same flat cel shading with only 2-3 tones per color plus one sharp white highlight, same bright SATURATED colors, same angry/confident expressions with big eyes. Clean vector-like game art. NOT painterly, NOT soft airbrush, NOT realistic, NOT thin sketchy lines, NOT muted or brownish colors, NOT 3D render.

PROPORTIONS (different from image 1): these are the SAME characters years later, grown up. Use adult heroic proportions like image 2: head about 1/5 of total height (NOT 1/3 chibi), longer legs and arms, broader shoulders, taller and stronger body. Keep the thick outlines and bright colors of image 1.

CHARACTERS (left to right, all facing right, full body, 3/4 top-down game view, standing ready-to-fight pose):
1. The orange hero from image 3, grown up: same orange skin, red headband with long flowing tails, red scarf, steel shoulder armor, brown leather belt with gold buckle, black pants, brown boots, holding a longer steel sword.
2. The orange tabby cat swordsman from image 2, grown up: red cape and red scarf, steel shoulder armor, leather vest, a sword in each hand.
3. The grey tabby cat archer from image 2, grown up: blue hood, blue quilted vest, quiver of arrows on the back, a big recurve bow.
4. The calico cat bomber from image 2, grown up: goggles on the head, yellow padded vest, green cargo pants, holding a big black round bomb with a lit fuse.
5. The shiba dog shield knight from image 2, grown up: full green plate armor, a big green shield with a lion face.

LAYOUT (strict):
- Exactly 5 characters in one row, evenly spaced, all at the same scale (character 5 may be a little bulkier but the same height).
- Each character fills about 75% of the image height. All feet on the same ground line.
- VERY WIDE empty white space between characters; no part of any character (sword, bow, cape, shield) may come near another character.
- No extra items floating outside the characters, no effects, no dust.

BACKGROUND: plain pure white (#FFFFFF) everywhere, no ground line, no shadows, no gradient, no frame borders, no text, no letters, no numbers, no watermark, no logo, no signature.
QUALITY: ultra high resolution, QHD (2560x1440) or higher, crisp clean lines
```
