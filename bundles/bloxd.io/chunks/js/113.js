export const id = 113;
export const ids = [113, 132];
export const modules = {
    7756: (II, JI, iI) => {
        iI.r(JI), iI.d(JI, {
          default: () => gg
        });
        var pI = iI(66),
          rI = iI(1427),
          mI = iI.n(rI),
          EI = iI(2086),
          gI = iI(2089),
          wI = iI(12),
          MI = iI(88),
          uI = iI(7764),
          xI = iI(7774),
          kI = iI(7783),
          eI = iI(5483),
          PI = iI(1453);
        const DI = "/textures/docs/icons";

        function LI(II) {
          let {
            name: JI,
            isTinted: iI,
            className: pI,
            style: rI
          } = II;
          const EI = `${DI}/${JI}.png`;
          return iI ? (0, PI.jsxs)("span", {
            className: mI()("DocsPixelIcon", "Tinted", pI),
            "aria-hidden": "true",
            style: rI,
            children: [(0, PI.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${EI}")`,
                WebkitMaskImage: `url("${EI}")`
              }
            }), (0, PI.jsx)("img", {
              src: EI,
              alt: ""
            })]
          }) : (0, PI.jsx)("img", {
            className: mI()("DocsPixelIcon", pI),
            src: EI,
            alt: "",
            "aria-hidden": "true",
            style: rI
          })
        }
        const XI = 1500;

        function HI() {
          const [II, JI] = (0, pI.useState)(null);
          (0, pI.useEffect)((() => {
            if (null === II) return;
            const iI = setTimeout((() => {
              JI(null)
            }), XI);
            return () => {
              clearTimeout(iI)
            }
          }), [II]);
          return [II, II => {
            (0, eI.f)(II).then((() => {
              JI({
                text: II,
                failed: !1
              })
            }), (iI => {
              console.error("Could not copy to the clipboard", iI), JI({
                text: II,
                failed: !0
              })
            }))
          }]
        }

        function qI(II) {
          let {
            text: JI,
            label: iI,
            className: pI
          } = II;
          const [rI, EI] = HI(), gI = !1 === (null === rI || void 0 === rI ? void 0 : rI.failed);
          return (0, PI.jsxs)("button", {
            type: "button",
            className: mI()("DocsCopyButton", pI, {
              Copied: gI
            }),
            title: "Copy to clipboard",
            "aria-label": iI ? void 0 : `Copy ${JI}`,
            onClick: II => {
              II.stopPropagation(), EI(JI)
            },
            children: [(0, PI.jsx)(LI, {
              name: gI ? "check" : "copy"
            }), iI && (0, PI.jsx)("span", {
              children: gI ? "Copied" : null !== rI && void 0 !== rI && rI.failed ? "Copy failed" : iI
            })]
          })
        }
        const hI = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          ZI = new RegExp(`(?:${hI}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function KI(II, JI) {
          let iI = "",
            pI = 0;
          for (; pI < II.length;) {
            var rI;
            const mI = null !== (rI = II[pI - 1]) && void 0 !== rI ? rI : " ",
              EI = !/[\w`#.]/.test(mI) ? yI(II, pI, JI) : 0;
            EI > 0 ? (iI += `\`${II.slice(pI,pI+EI)}\``, pI += EI) : (iI += II[pI], pI++)
          }
          return iI
        }

        function yI(II, JI, iI) {
          var pI;
          const rI = II.slice(JI),
            mI = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(rI);
          if (mI) return mI[0].length;
          const EI = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(rI);
          if (EI) return EI[0].length;
          ZI.lastIndex = 0;
          const gI = ZI.exec(rI);
          if (gI) return gI[0].length + nI(rI, gI[0].length);
          const wI = /^!?([A-Za-z_]\w*)/.exec(rI);
          if (!wI) return 0;
          const MI = wI[1],
            uI = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(MI);
          let xI = wI[0].length;
          if ((uI || /^[a-z]/.test(MI)) && "*" === rI[xI] && !/\w/.test(null !== (pI = rI[xI + 1]) && void 0 !== pI ? pI : "")) return xI + 1;
          const kI = /^<[\w<>, ]*>/.exec(rI.slice(xI)),
            eI = xI + (kI && iI.has(MI) ? kI[0].length : 0),
            PI = nI(rI, eI);
          if (PI > 0 && (uI || iI.has(MI))) xI = eI + PI;
          else if (!uI && ! function(II, JI) {
              return JI.has(II) && !cI.has(II) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(II)
            }(MI, iI)) return 0;
          const DI = /^(?:\.[A-Za-z_]\w*)+/.exec(rI.slice(xI));
          return xI + (DI ? DI[0].length : 0)
        }
        const cI = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function nI(II, JI) {
          if ("(" !== II[JI]) return 0;
          let iI = 0;
          for (let pI = JI; pI < II.length; pI++)
            if ("(" === II[pI]) iI++;
            else if (")" === II[pI] && (iI--, 0 === iI)) return pI - JI + 1;
          return 0
        }

        function CI(II, JI) {
          const iI = [];
          let pI = [],
            rI = [],
            mI = !1;
          const EI = () => {
              pI.length > 0 && (iI.push(KI(pI.join(" "), JI)), pI = [])
            },
            gI = () => {
              rI.length > 0 && (iI.push(rI.map((II => `- ${KI(II,JI)}`)).join("\n")), rI = []), mI = !1
            };
          for (const wI of II) {
            const II = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(wI);
            "" === wI.trim() ? (EI(), gI()) : wI.startsWith("- ") ? (EI(), rI.push(wI.slice(2))) : II ? (EI(), rI.push(`**${II[1]}**: ${II[2]}`)) : /^\s/.test(wI) && rI.length > 0 ? rI[rI.length - 1] += ` ${wI.trim()}` : mI ? rI.push(wI) : /^\w+:$/.test(wI) && 0 === pI.length ? (gI(), pI.push(wI), EI(), mI = !0) : (gI(), pI.push(wI))
          }
          return EI(), gI(), iI.join("\n\n")
        }
        uI.d.registerLanguage("javascript", xI.d), uI.d.registerLanguage("typescript", kI.e), uI.d.registerLanguage("wgsl", (function(II) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [II.C_LINE_COMMENT_MODE, II.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${hI}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const FI = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          NI = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          AI = 24;

        function VI(II) {
          let {
            code: JI,
            lang: iI,
            compact: rI = !1
          } = II;
          const EI = (0, pI.useMemo)((() => function(II, JI) {
              const iI = FI[JI];
              return iI ? uI.d.highlight(II, {
                language: iI
              }).value : II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(JI, iI)), [JI, iI]),
            gI = JI.split("\n").length,
            wI = !rI && gI > AI + 6,
            [MI, xI] = (0, pI.useState)(!1),
            kI = FI[iI];
          return (0, PI.jsxs)("div", {
            className: mI()("DocsCodeBlock", {
              Compact: rI,
              Collapsed: wI && !MI
            }),
            children: [!rI && (0, PI.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, PI.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: kI ? NI[kI] : "Text"
              }), (0, PI.jsx)(qI, {
                text: JI,
                label: "Copy"
              })]
            }), (0, PI.jsx)("pre", {
              children: (0, PI.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: EI
                }
              })
            }), wI && (0, PI.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": MI,
              onClick: () => {
                xI(!MI)
              },
              children: [(0, PI.jsx)(LI, {
                name: MI ? "chevron-up" : "chevron-down"
              }), MI ? "Show less" : `Show all ${gI} lines`]
            })]
          })
        }
        var bI = iI(7815);
        var WI = iI(7788);
        const GI = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function jI(II) {
          const JI = new Map;
          let iI, pI = [],
            rI = !1;
          const mI = () => {
            iI && JI.set(iI.name, iI.lines.join("\n").trimEnd())
          };
          for (const EI of II.split("\n")) {
            const II = EI.match(GI);
            rI || EI.startsWith("/*") ? (rI || (mI(), iI = void 0), pI.push(EI), rI = !EI.includes("*/")) : II ? (mI(), iI = {
              name: II[1],
              lines: [...pI, EI]
            }, pI = []) : iI && (EI.startsWith(" ") || EI.startsWith("\t") || /^[}\])|]/.test(EI)) ? iI.lines.push(EI) : iI && "" !== EI.trim() && (mI(), iI = void 0)
          }
          return mI(), JI
        }
        var oI = iI(7802),
          fI = iI(7805),
          sI = iI(7811);
        const tI = "# Block Textures\n\nThe 1018 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          SI = "bloxdTextureId",
          TI = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let dI = null;

        function aI() {
          return dI ??= function(II) {
            var JI, iI;
            const pI = II.replace(/\r\n/g, "\n").split("\n"),
              rI = pI.findIndex((II => II.startsWith("|")));
            if (-1 === rI) throw new Error("BLOCK_TEXTURES.md has no table");
            const mI = pI.slice(0, rI),
              EI = null === (JI = /^# (.+)$/.exec(null !== (iI = mI[0]) && void 0 !== iI ? iI : "")) || void 0 === JI ? void 0 : JI[1];
            if (!EI) throw new Error("BLOCK_TEXTURES.md has no title");
            const gI = pI.slice(rI + 2).filter((II => II.startsWith("|"))).map((II => {
              var JI;
              const iI = TI.exec(II);
              if (!iI) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${II}`);
              return {
                name: iI[1],
                file: iI[2],
                frames: null !== (JI = iI[3]) && void 0 !== JI ? JI : iI[4] ? `to ${iI[4]}` : null,
                blocks: iI[5]
              }
            }));
            return {
              title: EI,
              intro: mI.slice(1).join("\n").trim(),
              textures: gI
            }
          }(tI), dI
        }

        function OI() {
          return aI().textures
        }

        function YI(II) {
          return `texture-${II.slice(SI.length)}`
        }
        const RI = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function QI(II) {
          return /^fn\b/.test(II) ? "Hx" : /^struct\b/.test(II) ? "struct" : "const"
        }
        const UI = /^fn (bloxd\w+)\(/;

        function lI(II) {
          return II.replace(/^\/\/ ?/, "")
        }

        function vI(II) {
          const JI = II.replace(/\r\n/g, "\n").split("\n"),
            iI = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let pI = [],
            rI = null,
            mI = null,
            EI = -2,
            gI = 0;
          const wI = (II, JI, gI, wI, MI) => {
            const uI = iI.declarations.at(-1);
            var xI;
            "Hx" !== II || null !== rI || 0 !== pI.length || "Hx" !== (null === uI || void 0 === uI ? void 0 : uI.kind) || !uI.names.includes(JI) && EI !== wI - 1 || uI.condition !== mI ? (iI.declarations.push({
              kind: II,
              names: [JI],
              doc: null !== (xI = rI) && void 0 !== xI ? xI : [],
              notes: pI,
              code: gI,
              condition: mI
            }), pI = []) : (uI.code.push(...EI === wI - 1 ? [] : [""], ...gI), uI.names.includes(JI) || uI.names.push(JI));
            rI = null, EI = MI
          };
          for (; gI < JI.length;) {
            const II = JI[gI];
            if (II.startsWith("//")) {
              var MI;
              const II = gI,
                mI = [];
              for (; gI < JI.length && JI[gI].startsWith("//");) mI.push(lI(JI[gI])), gI++;
              if (mI.every((II => UI.test(II)))) {
                mI.forEach(((JI, iI) => {
                  wI("hook", UI.exec(JI)[1], [JI], II + iI, II + iI)
                }));
                continue
              }
              const EI = null !== (MI = JI[gI]) && void 0 !== MI ? MI : "";
              "" === EI.trim() || EI.startsWith("#") ? 0 === iI.declarations.length && 0 === pI.length && "" === EI.trim() ? iI.intro.push(mI) : pI.push(mI) : rI = mI;
              continue
            }
            if ("" === II.trim()) {
              gI++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(II)) {
              mI = II.trim(), gI++;
              continue
            }
            if ("#endif" === II.trim()) {
              mI = null, gI++;
              continue
            }
            const EI = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(II);
            if (EI) {
              var uI;
              rI = EI[2] ? [EI[2]] : null !== (uI = rI) && void 0 !== uI ? uI : [], wI("define", EI[1], [`#define ${EI[1]}`], gI, gI), gI++;
              continue
            }
            const xI = RI.exec(II);
            if (!xI) throw new Error(`Unexpected line ${gI+1} of a kit .wgsl file: ${II}`);
            const kI = gI,
              eI = [II],
              PI = !II.endsWith("{");
            if (!PI)
              do {
                if (gI++, gI >= JI.length) throw new Error(`${xI[1]}, from line ${kI+1}, never closes`);
                eI.push(JI[gI])
              } while ("}" !== JI[gI]);
            const DI = PI ? [II.replace(/\s*\{ \.\.\. \}$/, "")] : eI;
            wI(QI(II), xI[1], DI, kI, gI), gI++
          }
          return iI.endNotes = pI, iI
        }

        function zI(II) {
          const JI = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? II.doc.map((II => `// ${II}`)) : [], ...II.code];
          return (II.condition ? [II.condition, ...JI, "#endif"] : JI).join("\n")
        }

        function BI(II) {
          var JI, iI, pI;
          const [rI, ...mI] = II.split(/^(?=## )/m);
          return {
            title: null !== (JI = null === (iI = /^# (.+)$/m.exec(rI)) || void 0 === iI || null === (pI = iI[1]) || void 0 === pI ? void 0 : pI.trim()) && void 0 !== JI ? JI : "",
            intro: rI.replace(/^# .+\n/m, "").trim(),
            groups: mI.map((II => {
              var JI;
              const iI = II.indexOf("\n"),
                pI = II.slice(3, -1 === iI ? void 0 : iI).trim();
              let rI = -1 === iI ? "" : II.slice(iI + 1);
              const mI = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(rI);
              return mI && (rI = rI.slice(mI[0].length)), {
                heading: pI,
                from: mI ? null !== (JI = mI[1]) && void 0 !== JI ? JI : "end" : null,
                prose: rI.trim()
              }
            }))
          }
        }

        function IJ(II) {
          var JI;
          const {
            guide: iI,
            declarations: pI,
            functionNames: rI
          } = II, mI = II => II.map((II => CI(II, rI))), EI = new Map;
          let gI = -1;
          for (const kI of iI.groups) {
            if (null === kI.from || "end" === kI.from) continue;
            const II = pI.findIndex((II => II.names.includes(kI.from)));
            if (-1 === II) throw new Error(`"${iI.title}" starts its group "${kI.heading}" at ${kI.from}, which it doesn't show`);
            if (II <= gI) throw new Error(`"${iI.title}"'s group "${kI.heading}" starts before the group above it`);
            EI.set(kI.heading, II), gI = II
          }
          if (pI.length > 0 && (0 === EI.size || 0 !== Math.min(...EI.values()))) throw new Error(`"${iI.title}" has no group for ${pI[0].names[0]}`);
          const wI = [...EI.values()].sort(((II, JI) => II - JI)),
            MI = [];
          for (const kI of iI.groups) {
            const JI = [`## ${kI.heading}`];
            var uI;
            if ("end" === kI.from) JI.push(...mI(null !== (uI = II.endNotes) && void 0 !== uI ? uI : []));
            const iI = EI.get(kI.heading),
              rI = [];
            if (void 0 !== iI) {
              const EI = wI.find((II => II > iI));
              pI.slice(iI, EI).forEach(((iI, pI) => {
                var EI, gI;
                0 === pI && JI.push(...mI(iI.notes), ...mI(null !== (EI = null === (gI = II.groupNotes) || void 0 === gI ? void 0 : gI.call(II, iI)) && void 0 !== EI ? EI : []));
                rI.push(JJ(iI, 0 === pI ? [] : iI.notes, II))
              }))
            }
            JI.push(kI.prose, ...rI), MI.push(JI.filter(Boolean).join("\n\n"))
          }
          const xI = [iI.intro, ...mI(null !== (JI = II.intro) && void 0 !== JI ? JI : [])];
          return [`# ${iI.title}`, xI.filter(Boolean).join("\n\n"), ...MI].join("\n\n") + "\n"
        }

        function JJ(II, JI, iI) {
          var pI, rI;
          const mI = null !== (pI = null === (rI = iI.source) || void 0 === rI ? void 0 : rI.call(iI, II)) && void 0 !== pI ? pI : zI(II),
            EI = [II.doc, ...JI].filter((II => II.length > 0)).map((II => CI(II, iI.functionNames)));
          return [`### ${II.names.join(", ")}`, `\`\`\`wgsl\n${mI}\n\`\`\``, ...EI].join("\n\n")
        }
        const iJ = new WeakMap;

        function pJ(II) {
          let JI = iJ.get(II);
          if (!JI) {
            JI = {
              intro: [],
              cards: []
            };
            for (const iI of II.blocks) "heading" === iI.kind && 3 === iI.level ? JI.cards.push({
              heading: iI,
              blocks: []
            }) : JI.cards.length > 0 ? JI.cards[JI.cards.length - 1].blocks.push(iI) : JI.intro.push(iI);
            iJ.set(II, JI)
          }
          return JI
        }

        function rJ(II, JI, iI) {
          return II.toLowerCase().includes(iI) || JI.some((II => (0, bI.i)(II).toLowerCase().includes(iI)))
        }

        function mJ(II, JI) {
          const {
            cards: iI
          } = pJ(II);
          return !JI || II.heading.text.toLowerCase().includes(JI) ? iI : iI.filter((II => rJ(II.heading.text, II.blocks, JI)))
        }
        const EJ = "shaders",
          gJ = "shaders";
        let wJ = null;

        function MJ() {
          return wJ ??= {
            api: vI(oI),
            wgsl: vI(fI),
            defaultPack: vI(sI)
          }, wJ
        }

        function uJ() {
          const {
            api: II,
            wgsl: JI
          } = MJ();
          return new Set([...II.declarations, ...JI.declarations].filter((II => "Hx" === II.kind || "hook" === II.kind)).flatMap((II => II.names)))
        }
        const xJ = {
            define: 0,
            const: 1,
            struct: 2
          },
          kJ = [{
            id: EJ,
            file: "README.md",
            source: '# Shader Packs\n\nShader packs change how the game looks, beyond what texture packs are capable of. They are programs that run on the graphics chip, and are written in a language named WGSL.\n\n## Files\n\n```\nmy-pack/\n  pack.json        { "apiVersion": 5, "name": "My Pack", "author": "me" }\n  pack.wgsl\n  lib/noise.wgsl\n```\n\n- `pack.json` needs `apiVersion` and `name`. `author` and `description` are optional; Settings shows both, and publishing a pack fills in its description.\n- Load a folder or a `.zip` in **Settings -> Shader Pack**, which turns Custom on. The page reloads to apply it. Remove it in the same place.\n- Every `.wgsl` file is joined in sorted path order into one module, so any file can call a function from another. There are no includes.\n- Limits: 256 KB of source, 256 `.wgsl` files, and a 32 MB zip.\n- Errors are listed in settings with their file and line. A pack with any error stays inactive.\n- A pack that calls `bloxdShadow` hides the circle shadows under players, mobs and items. To keep them, add `"keepCircleShadows": true` to `pack.json`.\n\n## Samples\n\n| Sample | Hooks | Shows |\n|---|---|---|\n| `vivid` | light | Contrast, saturation and tone after lighting, before fog |\n| `sway` | vertex | Moving leaves and plants, picked by `flags` and anchored by `localPosition` |\n| `dissolve` | surface | Emission, and a `discard` kept out of strict games |\n| `crack` | surface | Reading the texels around a point with `bloxdTexelNeighbourhood` |\n| `scramble` | surface | Reading other texels of the same texture, picked by a hash |\n| `invert` | light | 3D noise from `bloxdValueNoise3d`, drifting over time, in world or local coordinates |\n| `water` | liquid surface + light | Ripples from `bloxdValueNoise2dSlope`, reflections and depth with `bloxdOpaqueBehind()`, and passing values from the surface hook to the light hook |\n| `shadow` | light | Sun and moon shadows, and light shafts |\n| `clouds` | sky, + liquid light with `WATER_CLOUDS` | Pixelated clouds in the Earth sky from periodic noise (`bloxdGradientNoise2dPeriodic`), kept per cloud texel with `bloxdCloudTexture`, clear sky skipped with `bloxdCloudSignedDistanceAhead`, flat, in two layers or as blocks, with smooth edges or not, covering the stars, sun and moon (`bloxdSetCloudCover`), and water reflecting them with `bloxdSky`, picked by switches |\n| `preset_ultra` | light, liquid surface + light, sky | Graded light, faces shaded in even steps, plants lit like the terrain behind them, real sun and moon shadows, glinting water and ice, shore foam, and clouds as blocks: the fullest look, and the costliest preset |\n| `preset_high` | light, liquid surface + light, sky | Ultra\'s files with shade under cover instead of real shadows: cheaper |\n| `preset_low` | light, liquid surface + light | Ultra\'s light with shade under cover, plain ice and no clouds, and water of its own: one deep colour with bright crests on swells and chop from one noise read, and no reflections, glints or foam: the cheapest preset |\n\n## Testing a pack\n\n- While a pack is active, it forces the New WebGPU Renderer on: Graphics shows "New WebGPU Renderer (Forced On by Shader Pack)", and your saved settings are untouched. If the renderer stops with a Reload Page prompt, the pack stops forcing it: turn it back on in Graphics to run the pack. Until then, games that would run the pack don\'t start.\n- Try the pack in a strict and a non-strict game, with lighting on and off. Each builds its own programs.\n- Settings reports nearly every error at your file and line. The rest show when your GPU builds the pack. Terrain, models and the sky are built as they first appear. If terrain fails, the game ends and says "Your shader pack couldn\'t run", with a button to remove it. If a model or the sky fails, it\'s drawn without the pack, and chat says so. Either way, the console has the GPU\'s message, whose line counts from the start of the whole program, not your file.\n- Where the New WebGPU Renderer can\'t run, such as on a device without WebGPU, games that would run the pack don\'t start, and say why.\n',
            path: "",
            icon: "sun",
            summary: "What shader packs are, how they load, what the samples show, and testing a pack.",
            layout: "article",
            hasShaderPackBrowse: !0
          }, {
            id: "shaderDownloads",
            source: "# Downloads\n\nEach pack is a `.zip` that **Settings -> Shader Pack** loads as it is, or that you can unzip to change. Start from Default, which looks the same as no pack.\n",
            path: "downloads",
            icon: "layers",
            summary: "The default pack, the samples, the presets and the API files, each to download.",
            layout: "article",
            hasShaderDownloads: !0
          }, {
            id: "shaderStrictGames",
            file: "STRICT_GAMES.md",
            source: "# Strict Games\n\nMost games are strict: to stop packs showing what's behind walls, they don't let packs move blocks or change which blocks are see-through. A few games, such as Creative, Plots and Parkour, aren't strict.\n\nIn a strict game, a vertex hook, or a `discard` that a surface or light hook reaches, turns the whole pack off, and settings lists each one. To keep the rest of the pack on, put each one inside `#ifndef BLOXD_STRICT`, as the default pack and `dissolve` do:\n\n```wgsl\n#ifndef BLOXD_STRICT\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n```\n\nWater is the exception: a pack can set its alpha in any game. Its `bloxdLiquid*` hooks run on still water. Where water has a texture, `surface.colour` there is its texture's colour, as `water` allows for.\n\nA pack that runs nothing in a game, such as one with only vertex hooks in a strict game, says so in chat.\n",
            path: "strict-games",
            icon: "eye",
            summary: "What games that stop packs showing what's behind walls allow, and keeping a pack on in them.",
            layout: "article"
          }, {
            id: "shaderHooks",
            file: "HOOKS.md",
            source: "# Hooks\n\nTerrain, liquids and models each run up to three hooks, in order:\n- a vertex hook moves each corner of a face, from `BloxdVertexIn` to `BloxdVertex`;\n- a surface hook colours each pixel before lighting, from `BloxdSurfaceIn` to `BloxdSurface`;\n- a light hook lights that surface, from it and `BloxdLightIn` to `BloxdLight`, the pixel's final colour.\n\nEach hook the default pack defines is shown as it has it, returning the engine's default; the cloud texture hook, which has none, by its signature.\n\n## Terrain\n\x3c!-- from bloxdTerrainVertex --\x3e\n\n## Liquids\n\x3c!-- from bloxdLiquidVertex --\x3e\n\n## Models\n\x3c!-- from bloxdModelVertex --\x3e\n\n## Sky\n\x3c!-- from bloxdSkyLight --\x3e\n\n## Cloud texture\n\x3c!-- from bloxdCloudTexture --\x3e\n\n## Moving vertices\n\nKeep movement small, within a block or so:\n- Terrain is drawn as quads that can span many blocks, and only their corners move, so movement that varies across a quad is lost between its corners and can open cracks where quads meet. Moving some blocks and not others, as `sway` moves leaves, opens holes where they meet still blocks, such as a tree's logs: no face is drawn between two opaque blocks.\n- The renderer skips chunks that are off screen or hidden behind terrain, judged as if nothing moved. Terrain moved outside its chunk, or models moved more than a block, can pop in and out. Terrain moved far, or made see-through, can show gaps where hidden chunks are.\n",
            build: II => {
              const {
                api: JI,
                defaultPack: iI
              } = MJ(), [pI, ...rI] = JI.declarations.filter((II => "hook" === II.kind)), mI = new Map(iI.declarations.map((II => [II.names[0], II])));
              return IJ({
                guide: BI(II),
                intro: pI.notes,
                declarations: [{
                  ...pI,
                  notes: []
                }, ...rI],
                functionNames: uJ(),
                source: II => {
                  const JI = mI.get(II.names[0]);
                  return JI ? zI(JI, !0) : zI(II)
                },
                groupNotes: II => {
                  const JI = mI.get(II.names[0]);
                  return JI && JI.notes.length > 0 ? [JI.notes[JI.notes.length - 1]] : []
                }
              })
            },
            path: "hooks",
            icon: "bolt",
            summary: "The functions a pack defines, which the engine runs as it draws terrain, water, models and the sky.",
            layout: "wgsl",
            cardKind: {
              one: "Hook",
              many: "hooks"
            }
          }, {
            id: "shaderApi",
            file: "API.md",
            source: "# Functions\n\nThe functions of the Bloxd shader pack API, `bloxd-api.wgsl`. Hooks call them; [Types](TYPES.md) has the structs and constants they take and return.\n\n## Camera, sun and time\n\x3c!-- from bloxdEyePosition --\x3e\n\n## Noise\n\x3c!-- from bloxdValueNoise2d --\x3e\n\nFor finer detail, sum a noise in octaves, each at twice the frequency and half the weight of the one before, shifted so their grids don't line up. Each octave costs a call, and more of them lower the contrast. The same loop works in 3D and 4D, with a `vec3f` or `vec4f` shift.\n\n```wgsl\nfn layered(p: vec2f) -> f32 {\n    var q = p;\n    var weight = 1.0;\n    var sum = 0.0;\n    var total = 0.0;\n    for (var i = 0; i < 4; i++) {\n        sum += weight * bloxdGradientNoise2d(q);\n        total += weight;\n        q = q * 2.0 + vec2f(0.19, 0.71);\n        weight *= 0.5;\n    }\n    return sum / total;\n}\n\nfn bloxdTerrainSurface(s: BloxdSurfaceIn) -> BloxdSurface {\n    var o = bloxdDefaultSurface(s);\n    o.colour *= 0.6 + 0.8 * layered(bloxdWorldPosition(s.position).xz / 8.0);\n    return o;\n}\n```\n\n## Cloud texture\n\x3c!-- from bloxdCloudTexel --\x3e\n\n`bloxdCloudTexel(texel)` reads the value a pack's `bloxdCloudTexture(texel)` hook gives each texel of a 512x512 texture that repeats across the world, with one texture read wherever it's called, rather than working it out on every pixel: e.g. cloud cover, as `clouds` does, where rain or snow falls, or patches of fog or aurora across the sky. `clouds` moves its clouds with the wind by offsetting the texels it reads, and its noise repeats every 512 texels, with no seam, through `bloxdGradientNoise2dPeriodic`.\n\nWith `bloxdCloudSignedDistanceAhead`, `clouds` skips clear sky in its march when its clouds are blocks without smooth edges or water clouds.\n\n## Blocks and textures\n\x3c!-- from bloxdFragmentBlockPosition --\x3e\n\n## Sun shadows\n\x3c!-- from bloxdShadow --\x3e\n\nThe engine's own lighting doesn't use `bloxdShadow`: a pack applies it, as `shadow` does. Its limits:\n- Players, mobs and items only cast shadows within 32 blocks of the camera, and while on screen: a mob just behind you casts none in front of you. Your own body casts one in first person, and with the camera pushed into it, and can shade what you hold (`flags.held`), which casts none. The see-through parts of their textures cast shadows as if solid, except hair, which casts none.\n- Torches, water and glass cast no shadows. Plants and leaves cast the shape their texture draws.\n- Blocks cast shadows as far as the world loads, up to the highest view distance setting. More than 64 blocks from the camera, or 32 above or below it, a long shadow cast across busy ground, such as a forest, can be missing, mostly at sunrise and sunset. `bloxdAirShadow` and `bloxdAirShadowSteps` only see blocks within that range, and are 1 beyond it.\n- The sun moves when the game moves the sky, every half a second in most games, so shadows move in small steps.\n\n## Behind water\n\x3c!-- from bloxdOpaqueBehind --\x3e\n\n## Sky\n\x3c!-- from bloxdSky --\x3e\n\n## Defaults and lighting\n\x3c!-- from bloxdDefaultVertex --\x3e\n",
            build: II => {
              const {
                api: JI
              } = MJ();
              return IJ({
                guide: BI(II),
                declarations: JI.declarations.filter((II => "Hx" === II.kind)),
                intro: JI.intro,
                functionNames: uJ()
              })
            },
            path: "api",
            icon: "prompt",
            summary: "The functions a pack can call: noise, textures, shadows, the sky and the engine's own lighting.",
            layout: "wgsl",
            cardKind: {
              one: "Function",
              many: "functions"
            }
          }, {
            id: "shaderTypes",
            file: "TYPES.md",
            source: "# Types\n\nThe `#define`s, constants and structs of the Bloxd shader pack API, `bloxd-api.wgsl`.\n\n## Defines\n\x3c!-- from BLOXD_STRICT --\x3e\n\n## Constants\n\x3c!-- from bloxdPi --\x3e\n\n## Structs\n\x3c!-- from BloxdFlags --\x3e\n",
            build: II => {
              const {
                api: JI
              } = MJ(), iI = JI.declarations.filter((II => void 0 !== xJ[II.kind])).sort(((II, JI) => xJ[II.kind] - xJ[JI.kind]));
              return IJ({
                guide: BI(II),
                declarations: iI,
                functionNames: uJ()
              })
            },
            path: "types",
            icon: "tag",
            summary: "The structs hooks take and return, and the shader pack API's constants and #defines.",
            layout: "wgsl",
            cardKind: {
              one: "Type",
              many: "types"
            }
          }, {
            id: "shaderWgsl",
            file: "WGSL.md",
            source: "# WGSL Functions\n\nThe WGSL functions and types a pack can use, from `wgsl-api.wgsl`.\n\n## Numbers\n\x3c!-- from abs --\x3e\n\n## Vectors\n\x3c!-- from cross --\x3e\n\n## Matrices\n\x3c!-- from determinant --\x3e\n\n## Bits\n\x3c!-- from countLeadingZeros --\x3e\n\n## Choosing and converting\n\x3c!-- from all --\x3e\n\n## Packing\n\x3c!-- from pack4x8snorm --\x3e\n\n## 8-bit integers\n\x3c!-- from pack4xI8 --\x3e\n\n## Derivatives\n\x3c!-- from dpdx --\x3e\n\n## Not available\n\x3c!-- end --\x3e\n",
            build: II => {
              const {
                wgsl: JI
              } = MJ();
              return IJ({
                guide: BI(II),
                declarations: JI.declarations,
                intro: JI.intro,
                endNotes: JI.endNotes,
                functionNames: uJ()
              })
            },
            path: "wgsl",
            icon: "code-block",
            summary: "The WGSL functions and types a pack can use, and what to use for what it can't.",
            layout: "wgsl",
            cardKind: {
              one: "WGSL function",
              many: "functions"
            }
          }, {
            id: "shaderBlockTextures",
            file: "BLOCK_TEXTURES.md",
            build: function() {
              const {
                title: II,
                intro: JI,
                textures: iI
              } = aI(), pI = new Map;
              for (const mI of iI) {
                var rI;
                const II = mI.name.charAt(SI.length).toUpperCase();
                pI.set(II, [...null !== (rI = pI.get(II)) && void 0 !== rI ? rI : [], mI])
              }
              return [`# ${II}`, JI, ...[...pI].map((II => {
                let [JI, iI] = II;
                return [`## ${JI}`, "| Name | File | Blocks |\n|---|---|---|\n" + iI.map((II => {
                  const JI = II.frames ? ` (${II.frames})` : "";
                  return `| \`${II.name}\` | \`${II.file}\`${JI} | ${II.blocks} |`
                })).join("\n")].join("\n\n")
              }))].join("\n\n") + "\n"
            },
            path: "block-textures",
            icon: "grass-block",
            summary: "Every block texture a pack can name, with the blocks that use it.",
            layout: "article",
            hasTextureCatalogue: !0
          }, {
            id: "shaderPerformance",
            file: "PERFORMANCE.md",
            source: "# Performance\n\nEach of these costs nothing unless a pack uses it.\n\n## Hooks and inputs\n\n- A terrain vertex hook stops the renderer skipping faces that point away from the camera, on every block, even those it leaves still. One that only returns `bloxdDefaultVertex(vertex)`, as in the default pack, costs nothing.\n- Reading `localPosition` in a surface or light hook costs one value passed from vertex to fragment.\n\n## Textures\n\n- Each `bloxdTexel` call, and each `bloxdTexelNeighbourhood` entry read, is a texture read on every pixel the hook runs on, or one per layer on a player's skin. Integrated GPUs feel extra reads most, so `crack` skips its reads where they wouldn't show.\n- On every block in an animated atlas (practically all terrain), `bloxdTexel` and `bloxdTexelNeighbourhood` of the face's own `textureId` reuse the frame the face is drawn with; other IDs, and turned faces of rotated textures, look their frame up on every call. Effects reading the face's own texture cost least that way, as `crack`, `scramble`, outlines, embossing and normals from the texture do.\n- `bloxdTexelNeighbourhood` reads the 3x3 texels around a point, finding the texture's frame, turn and atlas once for all nine. Read with constant indices, as `crack` reads it, entries a pack never reads cost nothing; a runtime index, as in a loop, may read all nine. On blocks and block items, effects reading a texel's neighbours, such as `crack`, outlines and edge detection, embossing, a 3x3 blur or pixel-art upscaling, cost less with it than with a `bloxdTexel` call each; on skins, other items and textured Boxes it is the same nine reads.\n\n## Noise\n\n- `bloxdValueNoise2d`, `bloxdValueNoise2dLattice` and `bloxdValueNoise2dSlope` are one texture read each, and `bloxdValueNoise3d` two, which Mali's offline compiler costs below hashing integers in WGSL. Between integer coordinates `bloxdValueNoise2d` can differ slightly between GPUs, whose filtering precision differs, but stays the same on each.\n- `bloxdGradientNoise2d`, `3d` and `4d` read 3, 4 and 5 texels each, with more maths: Mali's offline compiler costs the 2D one at about 3 `bloxdValueNoise2d` calls. `bloxdGradientNoise2dPeriodic` reads 3 too, and wraps its corners with integer remainders. They read texels unfiltered, so they're the same on every GPU, up to float precision.\n\n## Cloud texture\n\n- `bloxdCloudTexel` is one texture read. The cloud texture takes 1 MB, and the engine fills it by running `bloxdCloudTexture` 262,144 times when the pack loads or its code changes, and never again. Games with a skybox still fill it, even when only the Earth sky, which they don't draw, reads it. Until then the sky and models draw as while compiling, and terrain and water read 0s.\n- `bloxdCloudSignedDistance` and `bloxdCloudSignedDistanceAhead` are one texture read too. A pack reading either makes the engine keep a second, 2 MB texture, filled after the cloud texture in one more pass over it, the same for every pack. The sky and models also wait for that pass's first compile, and terrain and water read 0s until it fills.\n\n## Textures a program reads\n\n- The cloud texture is one more of the 16 textures a program can read on most phones, counting the engine's, and so is the sky's table, which `bloxdSky` reads. Where the device takes the block atlas in one texture array, as most do, programs read fewer and stay well under that. Where it splits the atlas over several arrays, a model hook calling `bloxdShadow`, `bloxdSky` and noise reads up to 16, as can water's with `bloxdOpaqueBehind` too, and draws without the pack on a device allowing fewer. Reaching `bloxdCloudTexel` too, itself or through a sky hook reading it, adds one, and either signed distance one more again.\n\n## Water\n\n- `bloxdOpaqueBehind()` makes the engine split its main pass before water and copy the depth buffer, on frames with water in view.\n\n## Sky\n\n- In `bloxdSkyLight`, `bloxdDefaultSkyLight` costs what the sky costs without a pack while the game's settings for the Earth sky reach it as they are, `tint` aside: it reads the sky's colour from a table the engine fills when the sky changes. Changing another makes it work out the sky's scattering on every sky pixel: by Mali's offline compiler's estimate, 3.2 times the work on a Mali-G52 and 4 times on a G57.\n- A `bloxdSkyLight` drawing a sky of its own (space, a solid colour, a gradient or an image) starts from `bloxdDefaultSkyLight` and overwrites its colour: the GPU's compiler drops the Earth sky's work the new colour replaces, leaving the sky's table, which the engine redraws as the sun moves.\n- Each `bloxdSky` call under the Earth sky runs `bloxdSkyLight` on every pixel the hook runs on. Its `bloxdDefaultSkyLight` reads the sky's table there too, under the same rule as in the sky, so water, glass and metal reflecting the sky, or terrain fogged by it, cost one texture read for the Earth sky; changing its settings works out the scattering per pixel. In games with a skybox, it's one texture read.\n- `bloxdSetCloudCover` reads no stars in the hook: at night the engine adds them after the sky in a pass of its own, by the share the cover leaves clear, in place of the stars it draws anyway. By day (or at night under a game's opacity below 1), while the sun or moon is on screen, it draws once more, to show it by that share. Sky hooks that don't call it cost nothing more.\n\n## Sun shadows\n\n- Calling `bloxdShadow`, `bloxdAirShadow` or `bloxdAirShadowSteps` keeps a copy of the blocks around the player on the GPU, about 33 MB, and `bloxdShadow` adds up to 17 MB of player, mob and item shapes. Each `bloxdShadow` call walks from the fragment towards the sun, so long shadows at sunrise and sunset cost the most. A `bloxdAirShadow` call is one texture read. `bloxdAirShadowSteps(offset, count)` makes up to `count` of them, one per tap inside that range, and sets up once for all of them. Its `offset` is clamped to 0-1 and moves every tap that fraction of a step: pass a different value in 0-1 per pixel, such as a hash, to turn the bands a few taps leave into fine noise.\n",
            path: "performance",
            icon: "stopwatch",
            summary: "What each part of the API costs, and what costs nothing until a pack uses it.",
            layout: "article"
          }, {
            id: "shaderRules",
            file: "RULES.md",
            source: "# Rules\n\nThe compiler reports each of these at its file and line:\n- No bindings or entry points: no `@` attributes, `override`, `enable`, `requires` or `diagnostic`, and no `var<...>` but `var<private>` and `var<function>`. [The end of wgsl-api.wgsl](wgsl-api.wgsl#Not-available) lists what to use instead of textures, buffers and the rest.\n- Only `#define NAME`, `#ifdef`, `#ifndef`, `#else` and `#endif`, inside functions too. A `#define` takes no value (use a `const`), can't be inside a conditional, and applies to every file.\n- Names starting with `bloxd`, in any case, are the engine's: a pack can only declare one as a hook or a struct member. Names starting with `__`, WGSL's reserved words and WGSL's own names, such as `max`, are off limits too.\n- A `Bloxd*` struct can only be a parameter or return type, the type of an initialised `let` or `var`, or what a `ptr` points to. A pack can't construct one, as the API adds fields over time: start from a `bloxdDefault*` function or copy an input.\n- Hooks must have the signatures [Hooks](HOOKS.md) shows, though their parameter names are your own.\n- Calling `mix`, `smoothstep` or the other functions the start of `wgsl-api.wgsl` lists in a `const`, the starting value of a `var` outside a function, or a `switch` case gets a warning rather than an error: see [the top of wgsl-api.wgsl](wgsl-api.wgsl).\n\nAnything else goes: the compiler renames every name a pack declares, so none can collide with the engine's.\n",
            path: "rules",
            icon: "check",
            summary: "What the compiler rejects, which it reports at its file and line.",
            layout: "article"
          }],
          eJ = Object.fromEntries(kJ.flatMap((II => II.file ? [
            [II.file, II.id]
          ] : []))),
          PJ = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function DJ(II) {
          return "methods" === II || "callbacks" === II || "settings" === II
        }
        const LJ = {
            readme: {
              icon: "code-block",
              summary: "Code blocks, boards and World Code, and the globals your code can use.",
              layout: "article"
            },
            snippets: {
              icon: "scroll",
              summary: "Ready-made code for common jobs, from moving players to running code every second.",
              layout: "snippets"
            },
            howTo: {
              icon: "book",
              summary: "Step-by-step guides for variations, plugins and full games.",
              layout: "article",
              navTitle: "All how-tos"
            },
            changelog: {
              icon: "calendar",
              summary: "What changed in the Code API, newest first.",
              layout: "changelog"
            },
            apiReference: {
              icon: "prompt",
              summary: "Every method on the api object, with parameters and return types.",
              layout: "methods"
            },
            callbacks: {
              icon: "bolt",
              summary: "Functions your world code defines to react to game events.",
              layout: "callbacks"
            },
            clientOptions: {
              icon: "player",
              summary: "Per-player options such as speed, health and camera.",
              layout: "settings",
              setterSnippet: (II, JI) => `api.setClientOption(playerId, "${II}", ${JI})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (II, JI) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${II}", ${JI})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (II, JI) => `api.setMobSetting(mobId, "${II}", ${JI})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (II, JI) => `api.setVehicleSetting(vehicleId, "${II}", ${JI})`
            },
            meshEntities: {
              icon: "mesh",
              summary: "Spawn mesh entities and throwables, and attach meshes to nodes.",
              layout: "article"
            },
            qte: {
              icon: "stopwatch",
              summary: "Quick time events: progress bars, timed clicks and rhythm games.",
              layout: "article"
            },
            dialogueVoices: {
              icon: "speech-bubble",
              summary: "The voices dialogue is read out in, with a playground for making voices of your own.",
              layout: "article",
              hasVoicePlayground: !0
            },
            particles: {
              icon: "sparkle",
              summary: "Particle textures and presets, with a live effect playground.",
              layout: "article",
              gallery: "particles",
              hasParticlePlayground: !0
            },
            sounds: {
              icon: "music",
              summary: "Every sound effect and song you can play.",
              layout: "article",
              gallery: "sounds"
            },
            icons: {
              icon: "heart",
              summary: "Icons for styled text, from Bloxd icons to Font Awesome.",
              layout: "article",
              gallery: "icons",
              hasTextPlayground: !0
            },
            skins: {
              icon: "shirt",
              summary: "Skin parts, NPC skins and poses for players.",
              layout: "article",
              gallery: "skins"
            },
            blockNames: {
              icon: "grass-block",
              summary: "Every block name, with its texture and variants.",
              layout: "article",
              gallery: "blocks"
            },
            itemNames: {
              icon: "pickaxe",
              summary: "Every item name, with its texture.",
              layout: "article",
              gallery: "items"
            }
          },
          XJ = {
            Variations: {
              icon: "layers",
              summary: "Alternate versions of a custom game, and matchmaking players between them."
            },
            Plugins: {
              icon: "puzzle",
              summary: "Reusable first-party World Code features, imported from @plugins."
            },
            "Building a SessionBasedGame": {
              icon: "trophy",
              summary: "A full team game: lobby, teams, map voting, rounds and a winner."
            },
            "Interactable NPCs": {
              icon: "speech-bubble",
              summary: "Entities players talk to or use, such as shopkeepers and guards."
            },
            Dialogue: {
              icon: "volume",
              summary: "Lines of dialogue below the crosshair, read out a syllable at a time in a voice."
            },
            "Project schematics": {
              icon: "blueprint",
              summary: "Build whole chunks from schematics stored with your project."
            }
          };

        function HJ(II) {
          return II.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function qJ(II) {
          let JI = !1;
          return II.split("\n").map((II => (II.startsWith("```") && (JI = !JI), !JI && /^#{3,} /.test(II) ? II.slice(1) : II))).join("\n")
        }

        function hJ(II) {
          return "readme" === II ? "getting-started" : HJ(II)
        }
        const ZJ = "## Glossary of Referenced Types";
        const KJ = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...WI.d.flatMap((II => {
            const JI = {
              id: II.id,
              slug: hJ(II.id),
              section: "codeApi",
              title: II.title,
              markdown: II.content,
              ...LJ[II.id]
            };
            if ("readme" === II.id) return function(II) {
              const JI = II.markdown.indexOf(ZJ),
                iI = II.markdown.indexOf("\n```", JI),
                pI = II.markdown.indexOf("\n```", iI + 1);
              if (-1 === JI || -1 === iI || -1 === pI) throw new Error(`Getting started has no "${ZJ}" section with a code block`);
              const rI = II.markdown.slice(JI + 31, iI).trim(),
                mI = [...jI(II.markdown.slice(II.markdown.indexOf("\n", iI + 1) + 1, pI))].map((II => {
                  let [JI, iI] = II;
                  return `## ${JI}\n\n\`\`\`ts\n${iI}\n\`\`\`\n`
                })),
                EI = II.markdown.slice(II.markdown.indexOf("\n", pI + 1) + 1);
              return [{
                ...II,
                markdown: `${II.markdown.slice(0,JI)}${EI}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${rI}\n\n${mI.join("\n")}`
              }]
            }(JI);
            if ("howTo" === II.id) {
              const {
                parent: II,
                guides: iI
              } = function(II) {
                const [JI, ...iI] = II.markdown.split(/^(?=## )/m), pI = [JI], rI = [];
                for (const EI of iI) {
                  var mI;
                  const JI = EI.indexOf("\n"),
                    iI = EI.slice(3, JI).trim(),
                    gI = EI.slice(JI + 1);
                  if (!gI.includes("```")) {
                    pI.push(EI);
                    continue
                  }
                  const wI = null !== (mI = XJ[iI]) && void 0 !== mI ? mI : {
                    icon: "lightbulb",
                    summary: `How to use ${iI.toLowerCase()} in World Code.`
                  };
                  rI.push({
                    section: II.section,
                    id: `${II.id}${iI.split(/[^A-Za-z0-9]+/).map((II=>II.charAt(0).toUpperCase()+II.slice(1))).join("")}`,
                    slug: `${II.slug}-${HJ(iI)}`,
                    title: iI,
                    layout: "article",
                    sourceAnchor: (0, bI.v)(iI),
                    markdown: `# ${iI}\n\n${qJ(gI)}`,
                    ...wI
                  })
                }
                return {
                  parent: {
                    ...II,
                    markdown: pI.join(""),
                    childPageIds: rI.map((II => II.id))
                  },
                  guides: rI
                }
              }(JI);
              return [II, ...iI]
            }
            return [JI]
          })), ... function() {
            const II = kJ.map((II => {
              var JI, iI;
              let {
                id: pI,
                file: rI,
                path: mI,
                source: EI,
                build: gI,
                ...wI
              } = II;
              const MI = function(II) {
                  return II.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((II, JI, iI) => {
                    var pI;
                    const rI = null !== (pI = eJ[JI]) && void 0 !== pI ? pI : PJ[JI];
                    if (!rI) throw new Error(`A link to ${JI}, which isn't a docs page`);
                    return `](#${rI}${iI?`-${iI}`:""})`
                  }))
                }(null !== EI && void 0 !== EI ? EI : ""),
                uI = function(II) {
                  return II.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${eJ["BLOCK_TEXTURES.md"]})`)
                }(gI ? gI(MI) : MI),
                xI = null === (JI = /^# (.+)$/m.exec(uI)) || void 0 === JI || null === (iI = JI[1]) || void 0 === iI ? void 0 : iI.trim();
              if (!xI) throw new Error(`The shader docs page ${pI} has no # title`);
              return {
                id: pI,
                slug: mI ? `${gJ}/${mI}` : gJ,
                title: xI,
                markdown: uI,
                section: "shaders",
                ...wI
              }
            }));
            return II[0].cardPageIds = II.slice(1).map((II => II.id)), II
          }()],
          yJ = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...KJ.filter((II => void 0 !== II.sourceAnchor)).map((II => II.id))]
          }, {
            title: "Reference",
            section: "codeApi",
            pageIds: ["apiReference", "callbacks", "clientOptions", "types"]
          }, {
            title: "Settings",
            section: "codeApi",
            pageIds: ["entitySettings", "mobSettings", "vehicleSettings"]
          }, {
            title: "Systems",
            section: "codeApi",
            pageIds: ["meshEntities", "qte", "dialogueVoices"]
          }, {
            title: "Assets",
            section: "codeApi",
            pageIds: ["particles", "sounds", "icons", "skins", "blockNames", "itemNames"]
          }, {
            title: "Shaders",
            section: "shaders",
            pageIds: KJ.filter((II => "shaders" === II.section)).map((II => II.id))
          }];

        function cJ(II) {
          return KJ.find((JI => JI.id === II))
        }
        const nJ = new Map;

        function CJ(II) {
          let JI = nJ.get(II.id);
          return JI || (JI = (0, bI.z)(II.markdown, "changelog" === II.layout ? 3 : 2), nJ.set(II.id, JI)), JI
        }

        function FJ(II, JI) {
          return CJ(II).sections.some((II => II.heading.anchor === JI || II.blocks.some((II => "heading" === II.kind && II.anchor === JI))))
        }

        function NJ(II) {
          const [JI, ...iI] = II.replace(/^#/, "").split("-"), pI = KJ.find((II => II.id === JI));
          if (!pI) return null;
          const rI = iI.length > 0 ? (0, bI.v)(iI.join("-")) : "";
          for (const EI of null !== (mI = pI.childPageIds) && void 0 !== mI ? mI : []) {
            var mI;
            const II = cJ(EI);
            if (II.sourceAnchor === rI) return {
              page: II,
              anchor: ""
            };
            if (FJ(II, rI)) return {
              page: II,
              anchor: rI
            }
          }
          return {
            page: pI,
            anchor: rI
          }
        }
        const AJ = {
          Examples: {
            pageId: "snippets",
            anchor: ""
          },
          Notes: {
            pageId: "readme",
            anchor: "Globals"
          },
          "Glossary-of-Referenced-Types": {
            pageId: "types",
            anchor: ""
          }
        };

        function VJ(II, JI) {
          let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const pI = JI.slug ? `${II}/${JI.slug}` : II;
          return iI ? `${pI}#${iI}` : pI
        }
        var bJ = iI(7820);
        const WJ = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          GJ = new Set(["GameApi", "Console", "_TypeOf"]),
          jJ = 4;

        function oJ(II) {
          let JI = II.length;
          for (; JI > 0 && "" === II[JI - 1].trim();) JI--;
          return II.slice(0, JI)
        }

        function fJ(II) {
          var JI;
          const iI = oJ(II);
          if (null === (JI = iI.at(-1)) || void 0 === JI || !JI.trimEnd().endsWith("*/")) return {
            lines: iI,
            doc: ""
          };
          const pI = iI.findLastIndex((II => II.startsWith("/**")));
          return -1 === pI ? {
            lines: iI,
            doc: ""
          } : {
            lines: oJ(iI.slice(0, pI)),
            doc: iI.slice(pI).join("\n")
          }
        }

        function sJ(II) {
          var JI;
          const iI = II.split("\n"),
            pI = iI.flatMap(((II, JI) => WJ.test(II) ? [JI] : []));
          let rI = fJ(iI.slice(0, null !== (JI = pI[0]) && void 0 !== JI ? JI : iI.length)).doc;
          return pI.map(((II, JI) => {
            var mI;
            const EI = fJ(iI.slice(II, null !== (mI = pI[JI + 1]) && void 0 !== mI ? mI : iI.length)),
              gI = {
                name: iI[II].match(WJ)[1],
                doc: rI,
                lines: EI.lines
              };
            return rI = EI.doc, gI
          }))
        }

        function tJ(II) {
          var JI;
          const iI = II.match(/^readonly \[([\s\S]*)\]$/);
          return iI ? null !== (JI = iI[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== JI ? JI : [] : null
        }

        function SJ(II) {
          if (!II.startsWith("{") || !II.endsWith("}")) return null;
          const JI = {
              keys: [],
              values: []
            },
            iI = II => {
              const iI = II.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              iI && (JI.keys.push(iI[1].startsWith('"') ? iI[1] : `"${iI[1]}"`), JI.values.push(iI[2].trim()))
            };
          let pI = 0,
            rI = "";
          for (const mI of II.slice(1, -1)) "{[(".includes(mI) ? pI++ : "}])".includes(mI) && pI--, ";" === mI && 0 === pI ? (iI(rI), rI = "") : rI += mI;
          return iI(rI), JI
        }

        function TJ(II) {
          return II.length > jJ ? `\n\t| ${II.join("\n\t| ")}` : II.join(" | ")
        }

        function dJ(II, JI) {
          const iI = function(II, JI) {
            return II.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((II, iI) => {
              var pI;
              const rI = null === (pI = JI.get(iI)) || void 0 === pI ? void 0 : pI.object;
              return rI ? TJ(rI.values) : II
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((II, iI) => {
              var pI, rI;
              const mI = null === (pI = JI.get(iI)) || void 0 === pI || null === (rI = pI.object) || void 0 === rI ? void 0 : rI.values.map(tJ);
              return null !== mI && void 0 !== mI && mI.every((II => null !== II)) ? TJ([...new Set(mI.flat())]) : II
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((II, iI) => {
              var pI;
              const rI = null === (pI = JI.get(iI)) || void 0 === pI ? void 0 : pI.members;
              return rI ? TJ(rI) : II
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((II, iI) => {
              var pI;
              const rI = null === (pI = JI.get(iI)) || void 0 === pI ? void 0 : pI.object;
              return rI ? TJ(rI.keys) : II
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((II, iI) => {
              var pI, rI;
              return null !== (pI = null === (rI = JI.get(iI)) || void 0 === rI ? void 0 : rI.text) && void 0 !== pI ? pI : II
            }))
          }(II.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), JI);
          return [II.doc, iI].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function aJ(II) {
          const JI = sJ(II),
            iI = function(II) {
              const JI = new Map,
                iI = II.find((II => "_TypeOf" === II.name));
              let pI = null;
              const rI = () => {
                if (pI) {
                  const II = pI.lines.join("\n");
                  JI.set(pI.name, {
                    text: II,
                    members: tJ(II),
                    object: SJ(II)
                  })
                }
              };
              for (const mI of iI.lines.slice(1, -1)) {
                const II = mI.match(/^\t([\w$]+): (.+)$/);
                II ? (rI(), pI = {
                  name: II[1],
                  lines: [II[2]]
                }) : pI && pI.lines.push(mI.replace(/^\t/, ""))
              }
              return rI(), JI
            }(JI),
            pI = new Map;
          for (const rI of JI) GJ.has(rI.name) || pI.has(rI.name) || pI.set(rI.name, dJ(rI, iI));
          return pI
        }
        let OJ, YJ, RJ;

        function QJ() {
          return YJ ??= function(II) {
            const JI = sJ(II).find((II => "GameApi" === II.name)),
              iI = new Map,
              pI = JI.lines;
            for (let mI = 0; mI < pI.length; mI++) {
              var rI;
              if (!pI[mI].trimStart().startsWith("/**")) continue;
              const II = mI;
              for (; mI < pI.length && !pI[mI].includes("*/");) mI++;
              const JI = null === (rI = pI[mI + 1]) || void 0 === rI ? void 0 : rI.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!JI) continue;
              let EI = null;
              const gI = [];
              let wI = "description",
                MI = !1;
              for (const iI of pI.slice(II, mI + 1).join("\n").split("\n").map((II => II.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const II = iI.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                II ? (EI = II[1].trim(), wI = "deprecation") : iI.startsWith("@") ? (wI = "otherTag", MI = !0) : "" === iI.trim() ? MI || (wI = "description", gI.push(iI)) : "deprecation" !== wI || /^[A-Z]/.test(iI.trim()) ? "otherTag" !== wI && (wI = "description", gI.push(iI)) : EI = `${EI} ${iI.trim()}`.trim()
              }
              iI.set(JI[1], {
                deprecation: EI,
                description: gI.join("\n").trim()
              })
            }
            return iI
          }(bJ.default), YJ
        }

        function UJ() {
          if (!RJ) {
            RJ = new Map;
            for (const II of KJ) {
              const JI = (0, bI.w)(CJ(II)).flatMap((II => II.blocks));
              for (const II of (0, bI.l)(JI))
                if ("ts" === II.lang || "typescript" === II.lang)
                  for (const [JI, iI] of jI(II.code)) RJ.set(JI, iI)
            }
            for (const [II, JI] of(OJ ??= aJ(bJ.default), OJ)) RJ.has(II) || RJ.set(II, JI)
          }
          return RJ
        }
        const lJ = {
            BlockName: "blockNames",
            BlockNameOrId: "blockNames",
            ItemName: "itemNames",
            Song: "sounds",
            ParticlePresetId: "particles",
            PlayerPose: "skins",
            IngameIconName: "icons",
            ClientOptions: "clientOptions",
            ClientOption: "clientOptions",
            OtherEntitySettings: "entitySettings",
            OtherEntitySetting: "entitySettings",
            MobSettings: "mobSettings",
            MobSetting: "mobSettings",
            VehicleSetting: "vehicleSettings",
            SettableVehicleSetting: "vehicleSettings"
          },
          vJ = new Map;

        function zJ() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            JI = vJ.get(II);
          if (!JI) {
            JI = new Map;
            const iI = (II, iI) => {
              JI.has(II) || JI.set(II, iI)
            };
            for (const JI of KJ)
              if (JI.section === II)
                for (const II of CJ(JI).sections)
                  if (DJ(JI.layout)) iI(II.heading.text, {
                    pageId: JI.id,
                    anchor: II.heading.anchor
                  });
                  else if ("wgsl" === JI.layout)
              for (const pI of pJ(II).cards)
                for (const II of pI.heading.text.split(", ")) iI(II, {
                  pageId: JI.id,
                  anchor: pI.heading.anchor
                });
            vJ.set(II, JI)
          }
          return JI
        }

        function BJ(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const iI = "shaders" === JI ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            pI = II.trim().match(iI);
          return pI ? zJ(JI).get(pI[1]) : void 0
        }
        var Ii = iI(1665);
        const Ji = (0, pI.createContext)("/docs"),
          ii = (0, pI.createContext)("codeApi"),
          ri = (0, pI.createContext)(null),
          mi = (0, pI.createContext)(!1),
          Ei = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function gi(II) {
          const JI = II.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return JI ? JI[1] : null
        }

        function wi(II) {
          let {
            colour: JI
          } = II;
          return (0, PI.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: JI
            },
            "aria-hidden": "true"
          })
        }

        function Mi(II) {
          const JI = [];
          let iI = 0;
          for (const pI of II.matchAll(Ei)) JI.push(II.slice(iI, pI.index), (0, PI.jsx)(wi, {
            colour: pI[0]
          }), pI[0]), iI = pI.index + pI[0].length;
          return JI.push(II.slice(iI)), JI
        }

        function ui(II) {
          let {
            href: JI,
            children: iI
          } = II;
          const rI = (0, pI.useContext)(Ji);
          if (JI.startsWith("#")) {
            const II = NJ(JI);
            if (II) return (0, PI.jsx)(EI.d, {
              to: VJ(rI, II.page, II.anchor),
              children: (0, PI.jsx)(mi.Provider, {
                value: !0,
                children: iI
              })
            })
          }
          return (0, PI.jsx)("a", {
            href: JI,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, PI.jsx)(mi.Provider, {
              value: !0,
              children: iI
            })
          })
        }

        function xi(II) {
          let {
            code: JI
          } = II;
          const iI = (0, pI.useContext)(Ji),
            rI = (0, pI.useContext)(ii);
          if ((0, pI.useContext)(mi)) return (0, PI.jsx)("code", {
            className: "DocsInlineCode",
            children: JI
          });
          if ("codeApi" === rI && UJ().has(JI)) return (0, PI.jsx)(Di, {
            type: JI
          });
          const mI = BJ(JI, rI);
          if (mI) return (0, PI.jsx)(EI.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: VJ(iI, cJ(mI.pageId), mI.anchor),
            children: JI
          });
          const gI = gi(JI);
          return (0, PI.jsxs)("code", {
            className: "DocsInlineCode",
            children: [gI && (0, PI.jsx)(wi, {
              colour: gI
            }), JI]
          })
        }

        function ki(II) {
          let {
            text: JI
          } = II;
          const iI = [];
          let rI = 0;
          for (const pI of JI.matchAll(bI.f)) {
            pI.index > rI && iI.push(...Mi(JI.slice(rI, pI.index)));
            const [, II, mI, EI, gI, wI] = pI;
            II ? iI.push((0, PI.jsx)(xi, {
              code: (0, bI.o)(II, mI)
            })) : EI ? iI.push((0, PI.jsx)("strong", {
              children: (0, PI.jsx)(ki, {
                text: EI
              })
            })) : iI.push((0, PI.jsx)(ui, {
              href: wI,
              children: (0, PI.jsx)(ki, {
                text: gI
              })
            })), rI = pI.index + pI[0].length
          }
          return rI < JI.length && iI.push(...Mi(JI.slice(rI))), (0, PI.jsx)(PI.Fragment, {
            children: iI.map(((II, JI) => (0, PI.jsx)(pI.Fragment, {
              children: II
            }, JI)))
          })
        }
        const ei = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Pi = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Di(II) {
          let {
            type: JI
          } = II;
          const iI = UJ(),
            rI = [];
          for (const pI of JI.trim().matchAll(ei)) {
            const [II, JI, mI, EI, gI] = pI;
            JI ? rI.push((0, PI.jsx)("span", {
              className: "DocsTypeString",
              children: II
            })) : mI && iI.has(mI) ? rI.push((0, PI.jsx)(qi, {
              name: mI,
              definition: iI.get(mI)
            })) : mI ? rI.push((0, PI.jsx)("span", {
              className: Pi.has(mI) ? "DocsTypeKeyword" : "DocsTypeName",
              children: II
            })) : EI ? rI.push((0, PI.jsx)("span", {
              className: "DocsTypeNumber",
              children: II
            })) : gI ? rI.push(" ") : rI.push((0, PI.jsx)("span", {
              className: "DocsTypePunctuation",
              children: II
            }))
          }
          return (0, PI.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: rI.map(((II, JI) => (0, PI.jsx)(pI.Fragment, {
              children: II
            }, JI)))
          })
        }
        const Li = 480,
          Xi = 6;
        let Hi = 0;

        function qi(II) {
          let {
            name: JI,
            definition: iI
          } = II;
          const rI = (0, pI.useContext)(Ji),
            mI = lJ[JI],
            gI = (0, pI.useRef)(null),
            wI = (0, pI.useRef)(null),
            uI = (0, pI.useRef)(null),
            [xI, kI] = (0, pI.useState)(!1),
            [eI, DI] = (0, pI.useState)(null),
            XI = (0, pI.useRef)(),
            HI = (0, pI.useContext)(ri),
            [qI] = (0, pI.useState)((() => "DocsTypePopover-" + Hi++)),
            hI = () => {
              clearTimeout(XI.current), kI(!0)
            },
            ZI = () => {
              clearTimeout(XI.current), XI.current = setTimeout((() => {
                kI(!1)
              }), 120)
            };
          return (0, pI.useEffect)((() => {
            if (!xI) return;
            const II = II => {
              if ("Escape" === II.key) {
                var JI, iI;
                if (null !== (JI = wI.current) && void 0 !== JI && JI.contains(document.activeElement)) null === (iI = gI.current) || void 0 === iI || iI.focus();
                kI(!1)
              }
            };
            return document.addEventListener("keydown", II), () => {
              document.removeEventListener("keydown", II)
            }
          }), [xI]), (0, pI.useEffect)((() => () => {
            clearTimeout(XI.current)
          }), []), (0, pI.useLayoutEffect)((() => {
            if (!xI || !gI.current || !wI.current) return void DI(null);
            const II = gI.current.getBoundingClientRect(),
              JI = wI.current.offsetHeight,
              iI = Math.min(Li, window.innerWidth - 32),
              pI = Math.min(Math.max(16, II.left), window.innerWidth - iI - 16),
              rI = II.bottom + Xi + JI < window.innerHeight;
            DI({
              left: pI,
              top: rI ? II.bottom + Xi : Math.max(16, II.top - Xi - JI)
            })
          }), [xI]), (0, PI.jsxs)(PI.Fragment, {
            children: [(0, PI.jsx)("button", {
              type: "button",
              ref: gI,
              className: "DocsTypeLink",
              "aria-expanded": xI,
              "aria-describedby": xI ? qI : void 0,
              onMouseEnter: hI,
              onMouseLeave: ZI,
              onFocus: hI,
              onBlur: ZI,
              onKeyDown: II => {
                "Tab" === II.key && !II.shiftKey && uI.current && (II.preventDefault(), uI.current.focus())
              },
              onClick: hI,
              children: JI
            }), xI && (0, MI.createPortal)((0, PI.jsxs)("span", {
              ref: wI,
              id: qI,
              className: "DocsTypePopover",
              role: "tooltip",
              style: eI ? {
                left: eI.left,
                top: eI.top,
                maxWidth: Li
              } : {
                visibility: "hidden"
              },
              onMouseEnter: hI,
              onMouseLeave: ZI,
              onFocus: hI,
              onBlur: ZI,
              children: [(0, PI.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, PI.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: JI
                }), mI && (0, PI.jsxs)(EI.d, {
                  ref: uI,
                  className: "DocsTypePopoverLink",
                  to: VJ(rI, cJ(mI)),
                  onClick: () => {
                    kI(!1)
                  },
                  onKeyDown: II => {
                    if ("Tab" === II.key) {
                      var JI;
                      if (II.preventDefault(), II.shiftKey || !gI.current || ! function(II, JI) {
                          const iI = [...document.querySelectorAll(Ii.d)],
                            pI = iI.slice(iI.indexOf(II) + 1).find((II => II.getClientRects().length > 0 && !(null !== JI && void 0 !== JI && JI.contains(II))));
                          return null === pI || void 0 === pI || pI.focus(), void 0 !== pI
                        }(gI.current, wI.current)) null === (JI = gI.current) || void 0 === JI || JI.focus();
                      II.shiftKey || kI(!1)
                    }
                  },
                  children: [cJ(mI).title, (0, PI.jsx)(LI, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, PI.jsx)(VI, {
                lang: "ts",
                code: iI,
                compact: !0
              })]
            }), null !== HI && void 0 !== HI ? HI : document.body)]
          })
        }
        var Zi = iI(955),
          Ki = iI(7822),
          yi = iI(7830),
          ci = iI(7835);
        const ni = {
          progressBar: {
            Qi: 30,
            Ui: .075,
            li: 5,
            zi: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Bi: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Jp: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            pp: !0,
            scale: 3,
            rotation: 15,
            rp: !1
          },
          gravityBar: {
            Qi: 30,
            Ep: .25,
            gp: 3,
            wp: .8,
            gravity: 1,
            Mp: 1.5,
            xp: 8,
            kp: 4,
            zi: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Pp: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Lp: 5,
            Xp: 1200,
            Hp: .15,
            qp: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var Ci = iI(453),
          Fi = iI(2658);

        function Ni(II) {
          return II.startsWith("fa-")
        }
        const Ai = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          Vi = {
            text: "Text",
            icon: {
              icon: "Pixelated Heart"
            },
            progressBar: {
              type: "ProgressBar",
              progress: .5
            },
            keyBinding: {
              type: "StyledKeyBinding",
              action: "jump"
            }
          };

        function bi(II) {
          return "string" === typeof II ? "text" : "entityName" in II || "translationKey" in II ? "other" : (0, Ci.Rb)(II) ? "progressBar" : (0, Ci.Nb)(II) ? "keyBinding" : "icon" in II ? "icon" : "str" in II && "string" === typeof II.str ? "text" : "other"
        }
        const Wi = [{
            path: ["style", "color"],
            label: "Colour",
            field: {
              kind: "colour"
            },
            defaultText: "The surrounding text's"
          }, {
            path: ["style", "fontSize"],
            label: "Font size",
            field: {
              kind: "size"
            },
            defaultText: "1em"
          }, {
            path: ["style", "fontWeight"],
            label: "Font weight",
            field: {
              kind: "choice",
              options: ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]
            },
            defaultText: "normal"
          }, {
            path: ["style", "fontStyle"],
            label: "Font style",
            field: {
              kind: "choice",
              options: ["normal", "italic"]
            },
            defaultText: "normal"
          }, {
            path: ["style", "opacity"],
            label: "Opacity",
            field: {
              kind: "fraction"
            },
            defaultText: "1"
          }],
          Gi = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...Wi],
            icon: [{
              path: ["icon"],
              label: "Icon",
              field: {
                kind: "icon"
              },
              isRequired: !0
            }, {
              path: ["style", "color"],
              label: "Colour",
              field: {
                kind: "colour"
              },
              defaultText: "None, or the text's for Font Awesome"
            }, {
              path: ["style", "fontSize"],
              label: "Size",
              field: {
                kind: "size"
              },
              defaultText: "1.8em"
            }, {
              path: ["style", "opacity"],
              label: "Opacity",
              field: {
                kind: "fraction"
              },
              defaultText: "1"
            }],
            progressBar: [{
              path: ["progress"],
              label: "Progress",
              field: {
                kind: "fraction"
              },
              isRequired: !0
            }, {
              path: ["width"],
              label: "Width",
              field: {
                kind: "size"
              },
              defaultText: "4em"
            }, {
              path: ["height"],
              label: "Height",
              field: {
                kind: "size"
              },
              defaultText: "0.7em"
            }, {
              path: ["colours"],
              label: "Fill colours",
              field: {
                kind: "colours"
              },
              defaultText: "#ffffff"
            }, {
              path: ["backgroundColour"],
              label: "Track colour",
              field: {
                kind: "colour"
              },
              defaultText: "rgba(0, 0, 0, 0.45)"
            }],
            keyBinding: [{
              path: ["action"],
              label: "Action",
              field: {
                kind: "choice",
                options: Fi.j
              },
              isRequired: !0
            }, ...Wi],
            other: []
          };

        function ji(II) {
          return "string" === typeof II ? {
            str: II
          } : II
        }

        function oi(II, JI) {
          let iI = ji(II);
          for (const pI of JI) iI = iI && "object" === typeof iI ? iI[pI] : void 0;
          return iI
        }

        function fi(II, JI, iI) {
          const pI = (II, rI) => {
            var mI;
            const EI = JI[rI],
              gI = {
                ...II
              };
            if (rI === JI.length - 1) return void 0 === iI ? delete gI[EI] : gI[EI] = iI, gI;
            const wI = pI(null !== (mI = II[EI]) && void 0 !== mI ? mI : {}, rI + 1);
            return 0 === Object.keys(wI).length ? delete gI[EI] : gI[EI] = wI, gI
          };
          return function(II) {
            const JI = Object.keys(II);
            return "string" === typeof II.str && 1 === JI.length ? II.str : II
          }(pI(ji(II), 0))
        }

        function si(II, JI) {
          const iI = bi(II),
            pI = Gi[iI].find((II => II.path.join(".") === JI.join("."))),
            rI = null !== pI && void 0 !== pI && pI.isRequired && "other" !== iI ? oi(Vi[iI], JI) : void 0;
          return fi(II, JI, rI)
        }

        function ti(II) {
          switch (bi(II)) {
            case "text":
              return String(oi(II, ["str"]));
            case "icon":
              return String(oi(II, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(oi(II,["progress"])))}%`;
            case "keyBinding":
              return String(oi(II, ["action"]));
            case "other":
              return JSON.stringify(II)
          }
        }
        const Si = /^[A-Za-z_$][\w$]*$/;

        function Ti(II) {
          if (Array.isArray(II)) return `[${II.map(Ti).join(", ")}]`;
          if (II && "object" === typeof II) {
            const JI = Object.entries(II).map((II => {
              let [JI, iI] = II;
              return `${Si.test(JI)?JI:JSON.stringify(JI)}: ${Ti(iI)}`
            }));
            return 0 === JI.length ? "{}" : `{ ${JI.join(", ")} }`
          }
          return JSON.stringify(II)
        }

        function di(II) {
          const JI = II.map(Ti),
            iI = `[${JI.join(", ")}]`;
          return iI.length <= 60 ? iI : `[\n${JI.map((II=>`    ${II},`)).join("\n")}\n]`
        }
        const ai = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Oi(II) {
          let JI = "";
          for (let rI = 0; rI < II.length; rI++) {
            const mI = II[rI];
            if ("\\" === mI) {
              var iI;
              const pI = null !== (iI = II[rI + 1]) && void 0 !== iI ? iI : "";
              JI += "'" === pI ? "'" : mI + pI, rI++
            } else if ('"' === mI) JI += '\\"';
            else {
              var pI;
              JI += null !== (pI = ai[mI]) && void 0 !== pI ? pI : mI
            }
          }
          return `"${JI}"`
        }

        function Yi(II) {
          if ("string" === typeof II) return !0;
          if (!II || "object" !== typeof II || Array.isArray(II)) return !1;
          const JI = II;
          return "ProgressBar" === JI.type ? "number" === typeof JI.progress : "StyledKeyBinding" === JI.type ? Fi.j.includes(JI.action) : "string" === typeof JI.icon || "string" === typeof JI.str || "string" === typeof JI.entityName || "string" === typeof JI.translationKey
        }

        function Ri(II) {
          let JI;
          try {
            JI = function(II) {
              let JI = "",
                iI = "",
                pI = 0;
              const rI = () => {
                JI += iI.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), iI = ""
              };
              for (; pI < II.length;) {
                const mI = II.slice(pI).search(/["'`]|\/\//);
                if (-1 === mI) {
                  iI += II.slice(pI);
                  break
                }
                iI += II.slice(pI, pI + mI);
                const EI = pI + mI,
                  gI = II[EI];
                if ("/" === gI) {
                  const JI = II.indexOf("\n", EI);
                  pI = -1 === JI ? II.length : JI;
                  continue
                }
                if (rI(), "`" === gI) throw new Error("Use quotes rather than template strings.");
                let wI = EI + 1;
                for (; wI < II.length && II[wI] !== gI;) wI += "\\" === II[wI] ? 2 : 1;
                if (wI >= II.length) throw new Error("A string is missing its closing quote.");
                const MI = II.slice(EI + 1, wI);
                JI += Oi(MI), pI = wI + 1
              }
              return rI(), JSON.parse(JI)
            }(II.trim())
          } catch (pI) {
            return {
              parts: null,
              error: pI instanceof SyntaxError ? "This isn't a valid array yet." : pI.message
            }
          }
          if (!Array.isArray(JI)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const iI = JI.findIndex((II => !Yi(II)));
          return -1 !== iI ? {
            parts: null,
            error: `Part ${iI+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: JI,
            error: null
          }
        }
        const Qi = 1 / Zi.g.clientTicksPerSecond,
          Ui = 700,
          li = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          vi = {
            progressBar: ni.progressBar.Bi,
            timedClick: ni.timedClick.icon,
            gravityBar: ni.gravityBar.icon,
            precisionBar: ni.precisionBar.icon,
            rhythmClick: ni.rhythmClick.icon
          };

        function zi(II) {
          let {
            type: JI
          } = II;
          const [iI, rI] = (0, pI.useState)("ready"), [EI, gI] = (0, pI.useState)(1), [wI, MI] = (0, pI.useState)(!0), uI = (0, pI.useRef)(null), xI = (0, pI.useRef)(null), kI = (0, pI.useRef)(null), eI = (0, pI.useRef)(new Set), DI = (0, pI.useRef)(!1), XI = vi[JI], HI = (0, pI.useMemo)((() => ({
            getState: () => {
              var II, JI;
              return null !== (II = null === (JI = kI.current) || void 0 === JI ? void 0 : JI.getState()) && void 0 !== II ? II : li
            },
            onFrame: II => (eI.current.add(II), () => {
              eI.current.delete(II)
            })
          })), []);
          (0, pI.useEffect)((() => {
            const II = uI.current,
              JI = xI.current;
            if (!II || !JI) return;
            const iI = new ResizeObserver((() => {
              gI(II.clientWidth / Math.max(1, JI.offsetWidth))
            }));
            return iI.observe(II), () => {
              iI.disconnect()
            }
          }), []), (0, pI.useEffect)((() => {
            var II;
            if ("playing" !== iI) return;
            let pI = !1;
            const mI = new ci.h[JI](ni[JI], (II => {
              pI = !0, MI(!1), rI(II ? "succeeded" : "failed")
            }), (() => {}));
            kI.current = mI;
            let EI = 0,
              gI = performance.now(),
              wI = requestAnimationFrame((function II(JI) {
                for (EI += Math.min(.25, (JI - gI) / 1e3), gI = JI; EI >= Qi && !pI;) EI -= Qi, mI.handleTick(Qi);
                for (const iI of eI.current) iI();
                pI || (wI = requestAnimationFrame(II))
              }));
            return null === (II = uI.current) || void 0 === II || II.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(wI), mI.tearDown(), kI.current = null, DI.current = !1
            }
          }), [iI, JI]), (0, pI.useEffect)((() => {
            if (wI) return;
            const II = setTimeout((() => {
              MI(!0)
            }), Ui);
            return () => {
              clearTimeout(II)
            }
          }), [wI]);
          const qI = II => {
            var JI;
            "playing" === iI && DI.current !== II && (DI.current = II, null === (JI = kI.current) || void 0 === JI || JI.handleMouseInput(II))
          };
          return (0, PI.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, PI.jsxs)("div", {
              ref: uI,
              className: mI()("DocsQteStage", {
                Playing: "playing" === iI
              }),
              tabIndex: "playing" === iI ? 0 : -1,
              role: "playing" === iI ? "button" : void 0,
              "aria-label": "playing" === iI ? `${JI} quick time event: click or press Space` : void 0,
              onPointerDown: II => {
                0 === II.button && qI(!0)
              },
              onPointerUp: () => {
                qI(!1)
              },
              onPointerLeave: () => {
                qI(!1)
              },
              onPointerCancel: () => {
                qI(!1)
              },
              onKeyDown: II => {
                "playing" !== iI || " " !== II.key && "Enter" !== II.key || (II.preventDefault(), qI(!0))
              },
              onKeyUp: II => {
                "playing" !== iI || " " !== II.key && "Enter" !== II.key || qI(!1)
              },
              children: [(0, PI.jsx)("div", {
                ref: xI,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${EI})`
                },
                children: "playing" === iI && (0, PI.jsx)(yi.e.Provider, {
                  value: HI,
                  children: (0, PI.jsx)(Ki.c, {
                    qte: {
                      type: JI,
                      parameters: ni[JI]
                    }
                  })
                })
              }), "playing" !== iI && (0, PI.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== iI && (0, PI.jsxs)("div", {
                  className: mI()("DocsQteResult", "succeeded" === iI ? "Succeeded" : "Failed"),
                  children: [(0, PI.jsx)(LI, {
                    name: "succeeded" === iI ? "check" : "cross",
                    isTinted: !0
                  }), (0, PI.jsx)("span", {
                    children: "succeeded" === iI ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, PI.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !wI,
                  onClick: () => {
                    rI("playing")
                  },
                  children: [(0, PI.jsx)(LI, {
                    name: "ready" === iI ? "play" : "replay"
                  }), (0, PI.jsx)("span", {
                    children: "ready" === iI ? `Try ${JI}` : "Play again"
                  })]
                })]
              })]
            }), XI && !Ni(XI) && (0, PI.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, PI.jsx)("code", {
                children: XI
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function Bi(II) {
          let {
            level: JI,
            text: iI,
            anchor: pI,
            className: rI
          } = II;
          const EI = `h${Math.min(JI,6)}`;
          return (0, PI.jsxs)(EI, {
                id: pI,
                className: mI()("DocsHeading", rI),
                children: [(0, PI.jsx)(ki, {
                      text: iI
                    }), (0, PI.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${pI}`,
                        "aria-label": `Link to ${iI.replace(/`/g,"")}`,children:"#"})]})}function Ip(II){let{items:JI,ordered:iI}=II;const pI=iI?"ol":"ul";return(0,PI.jsx)(pI,{className:"DocsList",children:JI.map(((II,JI)=>(0,PI.jsxs)("li",{children:[(0,PI.jsx)(ki,{text:II.text}),II.children.length>0&&(0,PI.jsx)(Ip,{items:II.children,ordered:iI})]},JI)))})}function Jp(II){const JI=II[0],iI="paragraph"===(null===JI||void 0===JI?void 0:JI.kind)?JI.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(iI)?"warning":/^\*\*(tip|prefer)/.test(iI)?"tip":"note"}function ip(II){let{block:JI}=II;switch(JI.kind){case"heading":return(0,PI.jsx)(Bi,{level:JI.level,text:JI.text,anchor:JI.anchor});case"paragraph":return(0,PI.jsx)("p",{children:(0,PI.jsx)(ki,{text:JI.text})});case"code":{const II="ts"===JI.lang?function(II){const JI=II.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return JI&&Object.hasOwn(ni,JI[1])?JI[1]:null}(JI.code):null;return(0,PI.jsxs)(PI.Fragment,{children:[(0,PI.jsx)(VI,{code:JI.code,lang:JI.lang}),II&&(0,PI.jsx)(zi,{type:II})]})}case"table":return(0,PI.jsx)("div",{className:"DocsTableScroll",children:(0,PI.jsxs)("table",{className:"DocsTable",children:[(0,PI.jsx)("thead",{children:(0,PI.jsx)("tr",{children:JI.header.map(((II,JI)=>(0,PI.jsx)("th",{children:(0,PI.jsx)(ki,{text:II})},JI)))})}),(0,PI.jsx)("tbody",{children:JI.rows.map(((II,JI)=>(0,PI.jsx)("tr",{children:II.map(((II,JI)=>(0,PI.jsx)("td",{children:(0,PI.jsx)(ki,{text:II})},JI)))},JI)))})]})});case"list":return(0,PI.jsx)(Ip,{items:JI.items,ordered:JI.ordered});case"quote":return(0,PI.jsx)("aside",{className:mI()("DocsCallout",Jp(JI.blocks)),children:(0,PI.jsx)(pp,{blocks:JI.blocks})});case"rule":return(0,PI.jsx)("hr",{className:"DocsRule"})}}function pp(II){let{blocks:JI}=II;return(0,PI.jsx)(PI.Fragment,{children:JI.map(((II,JI)=>(0,PI.jsx)(ip,{block:II},JI)))})}var rp=iI(7791),mp=iI(7798);function Ep(II){return"blocks"===II||"items"===II}const gp=new Map;function wp(II){let JI=gp.get(II);return JI||(JI=function(II){const JI={entries:[],legend:[],notes:[],examples:[]};let iI=!1;for(const mI of II.split(/\r?\n/).slice(1)){if(mI.startsWith("#")){const II=mI.replace(/^# ?/,""),pI=II.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);pI?JI.legend.push({code:pI[1],meaning:pI[2],usage:pI[3].trim()}):/^Examples:/.test(II.trim())?iI=!0:iI&&II.trim()?JI.examples.push(II.trim()):II.trim()&&!/^\s/.test(II)&&JI.notes.push(II.trim());continue}const II=mI.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var pI,rI;II&&JI.entries.push({name:II[1],variants:null!==(pI=null===(rI=II[2])||void 0===rI?void 0:rI.split(","))&&void 0!==pI?pI:[]})}return JI}("blocks"===II?rp:mp),gp.set(II,JI)),JI}function Mp(II){let{className:JI,value:iI,placeholder:pI,label:rI,onChange:mI,count:EI,children:gI}=II;return(0,PI.jsxs)("div",{className:JI,children:[(0,PI.jsx)(LI,{name:"magnifying-glass"}),(0,PI.jsx)("input",{type:"search",value:iI,placeholder:pI,"aria-label":rI,onChange:II=>{mI(II.target.value)}}),gI,EI&&(0,PI.jsxs)("span",{className:"DocsFilterCount",children:[EI.visible," of ",EI.total]})]})}var xp=iI(1908);function kp(II){const JI=II.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return JI?JI[2]:null}function ep(II){return"paragraph"===II.kind&&""===II.text.trim()}function Pp(II){const JI={name:II.heading.text,description:[],params:[],returns:null};let iI="description";for(const rI of II.blocks)if(!ep(rI))if("heading"===rI.kind&&/^Parameters:?$/.test(rI.text))iI="params";else if("heading"===rI.kind&&/^Returns:?$/.test(rI.text))iI="returns",JI.returns={type:"",description:[]};else if("params"!==iI||"table"!==rI.kind){if("returns"===iI&&"paragraph"===rI.kind&&""===JI.returns.type){const II=kp(rI.text);if(null!==II){JI.returns.type=II.replaceAll("\\|","|");continue}}"returns"===iI?JI.returns.description.push(rI):JI.description.push(rI)}else for(const[II,iI,mI]of rI.rows){var pI;JI.params.push({name:II,type:null!==(pI=kp(iI))&&void 0!==pI?pI:iI,description:null!==mI&&void 0!==mI?mI:""})}return JI}const Dp=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Lp(II){return II.filter((II=>!ep(II)))}const Xp=/^[\w][\w .'&!:()-]*$/,Hp=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function qp(II){var JI;if("code"===II.kind&&"text"===II.lang){const JI=II.code.split("\n").map((II=>II.trim())).filter(Boolean);return JI.length>0&&JI.every((II=>Xp.test(II)))?JI.map((II=>({name:II}))):null}return"paragraph"===II.kind&&Hp.test(II.text.trim())?[...II.text.matchAll(/`([ ^ `]+)` / g)].flatMap((II => II[1].split(/,\s*/).map((II => ({
                              name: II.trim()
                            }))))): "table" === II.kind && null !== (JI = II.header[0]) && void 0 !== JI && JI.startsWith("Song") ? II.rows.map((II => {
                              let [JI, iI] = II;
                              return {
                                name: JI.replace(/`/g, ""),
                                caption: iI
                              }
                            })) : null
                          }

                          function hp(II) {
                            const JI = [];
                            for (const iI of II) {
                              const II = qp(iI),
                                pI = JI.at(-1),
                                rI = "table" === iI.kind;
                              II ? "names" === (null === pI || void 0 === pI ? void 0 : pI.kind) && pI.isSongs === rI ? pI.names.push(...II) : JI.push({
                                kind: "names",
                                names: II,
                                isSongs: rI
                              }) : JI.push({
                                kind: "block",
                                block: iI
                              })
                            }
                            return JI
                          }
                          const Zp = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Kp(II, JI) {
                            return `${Zp[II]}-${(0,bI.v)(JI)}`
                          }
                          const yp = new WeakMap;

                          function cp(II, JI, iI) {
                            let pI = yp.get(JI);
                            if (!pI) {
                              pI = new Map;
                              const iI = new Set;
                              for (const rI of (0, bI.w)(JI)) {
                                const JI = hp(Lp(rI.blocks)).map((JI => {
                                  if ("block" === JI.kind) return JI;
                                  return {
                                    kind: "names",
                                    names: JI.names.map((JI => {
                                      var pI, mI;
                                      const EI = Kp(II, JI.name);
                                      let gI = EI;
                                      for (let II = 2; iI.has(gI); II++) gI = `${EI}-${II}`;
                                      return iI.add(gI), {
                                        ...JI,
                                        anchor: gI,
                                        heading: null !== (pI = null === (mI = rI.heading) || void 0 === mI ? void 0 : mI.text) && void 0 !== pI ? pI : ""
                                      }
                                    })),
                                    isSongs: JI.isSongs
                                  }
                                }));
                                pI.set(rI.blocks, JI)
                              }
                              yp.set(JI, pI)
                            }
                            const rI = pI.get(iI);
                            if (!rI) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return rI
                          }
                          const np = "/textures/docs/skinPreviews",
                            Cp = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Fp = iI(4015),
                            Np = iI(4034);

                          function Ap(II) {
                            return Object.hasOwn(Fp.g, II) ? Fp.g[II] : null
                          }
                          const Vp = {
                            dir1: [-1, -1, -1],
                            dir2: [1, 1, 1],
                            texture: "bubble",
                            minLifeTime: .2,
                            maxLifeTime: .6,
                            minEmitPower: 2,
                            maxEmitPower: 2,
                            minSize: .25,
                            maxSize: .35,
                            manualEmitCount: 20,
                            gravity: [0, -10, 0],
                            colorGradients: [{
                              timeFraction: 0,
                              minColor: [60, 60, 150, 1],
                              maxColor: [200, 200, 255, 1]
                            }],
                            velocityGradients: [{
                              timeFraction: 0,
                              factor: 1,
                              factor2: 1
                            }],
                            blendMode: Np.f.Standard
                          };

                          function bp(II, JI, iI) {
                            return JI + (iI - JI) * II()
                          }

                          function Wp(II, JI, iI) {
                            return II + (JI - II) * iI
                          }

                          function Gp(II) {
                            return II.length > 0 && "timeFraction" in II[0]
                          }

                          function jp(II, JI) {
                            if (0 === II.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Gp(II.colorGradients)) {
                              const iI = II.colorGradients,
                                {
                                  color: pI
                                } = iI[Math.floor(JI() * iI.length) % iI.length];
                              return [{
                                at: 0,
                                colour: [pI[0] / 255, pI[1] / 255, pI[2] / 255, 1]
                              }]
                            }
                            return [...II.colorGradients].sort(((II, JI) => II.timeFraction - JI.timeFraction)).map((II => {
                              var iI, pI, rI;
                              const mI = II.minColor,
                                EI = null !== (iI = II.maxColor) && void 0 !== iI ? iI : mI,
                                gI = JI(),
                                wI = [Wp(mI[0], EI[0], gI) / 255, Wp(mI[1], EI[1], gI) / 255, Wp(mI[2], EI[2], gI) / 255, Wp(null !== (pI = mI[3]) && void 0 !== pI ? pI : 1, null !== (rI = EI[3]) && void 0 !== rI ? rI : 1, gI)];
                              return {
                                at: II.timeFraction,
                                colour: wI
                              }
                            }))
                          }

                          function op(II, JI, iI, pI) {
                            const rI = bp(pI, II.minEmitPower, II.maxEmitPower),
                              mI = JI => bp(pI, Math.min(II.dir1[JI], II.dir2[JI]), Math.max(II.dir1[JI], II.dir2[JI])) * rI,
                              EI = [...II.velocityGradients].sort(((II, JI) => II.timeFraction - JI.timeFraction)).map((II => ({
                                at: II.timeFraction,
                                factor: bp(pI, II.factor, II.factor2)
                              })));
                            return {
                              pos: [bp(pI, JI[0], iI[0]), bp(pI, JI[1], iI[1]), bp(pI, JI[2], iI[2])],
                              dir: [mI(0), mI(1), mI(2)],
                              age: 0,
                              life: bp(pI, II.minLifeTime, II.maxLifeTime),
                              size: bp(pI, II.minSize, II.maxSize),
                              colours: jp(II, pI),
                              velocityFactors: EI
                            }
                          }

                          function fp(II, JI, iI, pI) {
                            if (JI < II[0].at) return iI(Math.min(1, II.length - 1));
                            for (let rI = 0; rI < II.length - 1; rI++)
                              if (JI <= II[rI + 1].at) {
                                const mI = II[rI + 1].at - II[rI].at;
                                return pI(iI(rI), iI(rI + 1), mI > 0 ? (JI - II[rI].at) / mI : 1)
                              } return iI(II.length - 1)
                          }

                          function sp(II) {
                            return fp(II.colours, II.age / II.life, (JI => II.colours[JI].colour), ((II, JI, iI) => [Wp(II[0], JI[0], iI), Wp(II[1], JI[1], iI), Wp(II[2], JI[2], iI), Wp(II[3], JI[3], iI)]))
                          }

                          function tp(II, JI, iI) {
                            if (II.age += iI, II.age >= II.life) return !1;
                            const pI = function(II) {
                              return 0 === II.velocityFactors.length ? 1 : fp(II.velocityFactors, II.age / II.life, (JI => II.velocityFactors[JI].factor), Wp)
                            }(II) * iI;
                            for (let mI = 0; mI < 3; mI++) {
                              var rI;
                              II.pos[mI] += II.dir[mI] * pI, II.dir[mI] += (null !== (rI = JI[mI]) && void 0 !== rI ? rI : 0) * iI
                            }
                            return !0
                          }

                          function Sp(II) {
                            return String(Math.round(1e6 * II) / 1e6)
                          }

                          function Tp(II) {
                            return `[${II.map(Sp).join(", ")}]`
                          }

                          function dp(II, JI) {
                            const iI = `${JI}    `;
                            return `[\n${(Gp(II)?II.map((II=>{const JI=[`${iI}    timeFraction: ${Sp(II.timeFraction)},`,`${iI}    minColor: ${Tp(II.minColor)},`];return II.maxColor&&JI.push(`${iI}    maxColor: ${Tp(II.maxColor)},`),`${iI}{\n${JI.join("\n")}\n${iI}},`})):II.map((II=>`
                            $ {
                              iI
                            } {
                              color: $ {
                                Tp(II.color)
                              }
                            }, `))).join("\n")}\n${JI}]`
                          }
                          const ap = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Op = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Yp = .6;

                          function Rp(II, JI) {
                            return `${JI?"song":"sound"}:${II}`
                          }
                          let Qp = {
                              track: null,
                              volume: Yp
                            },
                            Up = null,
                            lp = 0,
                            vp = 0;
                          const zp = new Set;

                          function Bp(II) {
                            Qp = {
                              ...Qp,
                              ...II
                            }, zp.forEach((II => {
                              II()
                            }))
                          }

                          function Ir(II) {
                            Qp.track && Bp({
                              track: {
                                ...Qp.track,
                                ...II
                              }
                            })
                          }

                          function Jr(II) {
                            const [JI, iI] = (0, pI.useState)((() => II(Qp))), rI = (0, pI.useRef)(II);
                            return rI.current = II, (0, pI.useEffect)((() => {
                              const II = () => {
                                iI((() => rI.current(Qp)))
                              };
                              return zp.add(II), II(), () => {
                                zp.delete(II)
                              }
                            }), []), JI
                          }

                          function ir() {
                            lp++;
                            const II = Up;
                            Up = null, null === II || void 0 === II || II.stop()
                          }

                          function pr(II, JI) {
                            let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            ir();
                            const rI = lp,
                              {
                                track: mI
                              } = Qp,
                              EI = mI && mI.name === II && mI.isSong === JI ? mI.duration : 0;
                            vp = pI, Bp({
                              track: {
                                name: II,
                                isSong: JI,
                                status: "loading",
                                duration: EI
                              }
                            }), Promise.all([iI.e(253), iI.e(338)]).then((() => iI(43144))).then((iI => {
                              let {
                                playDocsSound: mI
                              } = iI;
                              rI === lp && (Up = mI(II, JI, Qp.volume, pI, {
                                onPlay: II => {
                                  rI === lp && Ir({
                                    status: "playing",
                                    duration: II
                                  })
                                },
                                onEnd: II => {
                                  var JI, iI;
                                  rI === lp && (Up = null, II ? Bp({
                                    track: null
                                  }) : (vp = null !== (JI = null === (iI = Qp.track) || void 0 === iI ? void 0 : iI.duration) && void 0 !== JI ? JI : 0, Ir({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((JI => {
                              console.error(`Could not play docs sound ${II}`, JI), rI === lp && Bp({
                                track: null
                              })
                            }))
                          }

                          function rr() {
                            const {
                              track: II
                            } = Qp;
                            if (!II) return;
                            if ("playing" === II.status && Up) return vp = Up.wZ(), Up.pause(), void Ir({
                              status: "paused"
                            });
                            if ("loading" === II.status) return ir(), void Ir({
                              status: "paused"
                            });
                            if (Up) return void Up.resume();
                            const JI = II.duration > 0 && vp >= II.duration - .05;
                            pr(II.name, II.isSong, JI ? 0 : vp)
                          }

                          function mr() {
                            var II;
                            return Up && "playing" === (null === (II = Qp.track) || void 0 === II ? void 0 : II.status) ? Up.wZ() : vp
                          }

                          function Er(II) {
                            var JI;
                            null === (JI = Up) || void 0 === JI || JI.setVolume(II), Bp({
                              volume: II
                            })
                          }

                          function gr() {
                            ir(), vp = 0, Bp({
                              track: null
                            })
                          }
                          const wr = (0, pI.createContext)(null);
                          let Mr = null;

                          function ur() {
                            const [II, JI] = (0, pI.useState)(null);
                            return (0, pI.useEffect)((() => {
                              let II = !1;
                              return Mr ??= Promise.all([iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(259), iI.e(40), iI.e(337)]).then((() => iI(43091))), Mr.then((iI => {
                                II || JI(iI)
                              }), (II => {
                                console.error("Could not load the docs gallery's textures", II), Mr = null
                              })), () => {
                                II = !0
                              }
                            }), []), II
                          }
                          const xr = 24,
                            kr = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function er(II, JI) {
                            const iI = "skins" === II ? function(II, JI) {
                              const iI = Cp.find((JI => II.startsWith(JI.heading)));
                              return iI ? function(II, JI) {
                                return `${II}-${JI}`
                              }(iI.prefix, JI) : null
                            }(JI.heading, JI.name) : null;
                            return null === iI ? null : `${np}/${iI}.webp`
                          }

                          function Pr(II) {
                            let {
                              kind: JI,
                              entry: iI,
                              assets: rI,
                              renderedUrl: EI
                            } = II;
                            const {
                              name: gI
                            } = iI, [wI, MI] = (0, pI.useState)(!1);
                            if ("icons" === JI && Ni(gI)) return (0, PI.jsx)(xp.d, {
                              className: "DocsTileIcon",
                              name: gI
                            });
                            let uI = null;
                            var xI;
                            if ("icons" === JI) uI = null !== (xI = null === rI || void 0 === rI ? void 0 : rI.getIngameIconUrl(gI)) && void 0 !== xI ? xI : null;
                            else if ("particles" === JI) {
                              var kI, eI, DI;
                              uI = null !== (kI = null === rI || void 0 === rI ? void 0 : rI.getParticleTextureUrl(null !== (eI = null === (DI = Ap(gI)) || void 0 === DI ? void 0 : DI.texture) && void 0 !== eI ? eI : gI)) && void 0 !== kI ? kI : null
                            } else "skins" === JI && (uI = null !== EI && void 0 !== EI ? EI : kr.test(gI) ? `/textures/charSkins/previews/${gI}_preview.png` : null);
                            return !uI || wI ? (0, PI.jsx)(LI, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === JI ? "person" : "image"
                            }) : (0, PI.jsx)("img", {
                              className: mI()("DocsTileImage", {
                                Pixelated: "skins" !== JI
                              }),
                              src: uI,
                              srcSet: uI === EI ? `${uI} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${uI}`), MI(!0)
                              }
                            })
                          }

                          function Dr(II) {
                            let {
                              entry: JI,
                              isSong: iI
                            } = II;
                            const pI = Jr((II => {
                                let {
                                  track: pI
                                } = II;
                                return (null === pI || void 0 === pI ? void 0 : pI.name) === JI.name && pI.isSong === iI ? pI.status : null
                              })),
                              rI = null !== pI && "paused" !== pI;
                            return (0, PI.jsxs)("button", {
                              type: "button",
                              id: JI.anchor,
                              className: mI()("DocsSoundTile", {
                                Playing: rI
                              }),
                              "data-docs-track": Rp(JI.name, iI),
                              "aria-label": rI ? `Pause ${JI.name}` : `Play ${JI.name}`,
                              onClick: () => {
                                null !== pI ? rr() : pr(JI.name, iI)
                              },
                              children: [(0, PI.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, PI.jsx)(LI, {
                                  name: rI ? "pause" : "play"
                                })
                              }), (0, PI.jsx)("code", {
                                className: "DocsSoundName",
                                children: JI.name
                              }), JI.caption && (0, PI.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: JI.caption
                              })]
                            })
                          }

                          function Lr(II) {
                            let {
                              kind: JI,
                              names: iI,
                              isSongs: rI
                            } = II;
                            const EI = ur(),
                              [gI, wI] = HI(),
                              MI = !1 === (null === gI || void 0 === gI ? void 0 : gI.failed) ? gI.text : null,
                              uI = (0, pI.useContext)(wr),
                              [xI, kI] = (0, pI.useState)(""),
                              eI = xI.trim().toLowerCase(),
                              DI = eI ? iI.filter((II => II.name.toLowerCase().includes(eI))) : iI;
                            return (0, PI.jsxs)("div", {
                              className: "DocsGallery",
                              children: [iI.length > xr && (0, PI.jsx)(Mp, {
                                className: "DocsGalleryFilter",
                                value: xI,
                                placeholder: `Filter ${iI.length} names\u2026`,
                                label: "Filter names",
                                onChange: kI,
                                count: eI ? {
                                  visible: DI.length,
                                  total: iI.length
                                } : null
                              }), (0, PI.jsx)("div", {
                                className: mI()("DocsGalleryGrid", `Kind-${JI}`, {
                                  Songs: rI
                                }),
                                children: DI.map((II => {
                                  if ("sounds" === JI) return (0, PI.jsx)(Dr, {
                                    entry: II,
                                    isSong: rI
                                  }, II.anchor);
                                  if (uI && "particles" === JI && Ap(II.name)) return (0, PI.jsxs)("button", {
                                    type: "button",
                                    id: II.anchor,
                                    className: mI()("DocsTile Previewable", {
                                      Copied: MI === II.name
                                    }),
                                    title: `Play "${II.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      uI(II.name), wI(II.name)
                                    },
                                    children: [(0, PI.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, PI.jsx)(Pr, {
                                        kind: JI,
                                        entry: II,
                                        assets: EI,
                                        renderedUrl: null
                                      }), (0, PI.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, PI.jsx)(LI, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, PI.jsx)("span", {
                                      className: "DocsTileName",
                                      children: MI === II.name ? "Copied!" : II.name
                                    })]
                                  }, II.anchor);
                                  const iI = er(JI, II);
                                  return (0, PI.jsxs)("button", {
                                    type: "button",
                                    id: II.anchor,
                                    className: mI()("DocsTile", {
                                      Copied: MI === II.name
                                    }),
                                    title: `Copy "${II.name}"`,
                                    onClick: () => {
                                      wI(II.name)
                                    },
                                    children: [(0, PI.jsx)("span", {
                                      className: mI()("DocsTilePreview", {
                                        Rendered: null !== iI
                                      }),
                                      children: (0, PI.jsx)(Pr, {
                                        kind: JI,
                                        entry: II,
                                        assets: EI,
                                        renderedUrl: iI
                                      })
                                    }), (0, PI.jsx)("span", {
                                      className: "DocsTileName",
                                      children: MI === II.name ? "Copied!" : II.name
                                    })]
                                  }, II.anchor)
                                }))
                              })]
                            })
                          }

                          function Xr(II) {
                            let {
                              kind: JI,
                              content: iI,
                              blocks: pI
                            } = II;
                            return (0, PI.jsx)(PI.Fragment, {
                              children: cp(JI, iI, pI).map(((II, iI) => "block" === II.kind ? (0, PI.jsx)(ip, {
                                block: II.block
                              }, iI) : (0, PI.jsx)(Lr, {
                                kind: JI,
                                names: II.names,
                                isSongs: II.isSongs
                              }, iI)))
                            })
                          }
                          const Hr = [{
                            pageId: "readme"
                          }, {
                            pageId: "snippets",
                            countNoun: "snippets"
                          }, {
                            pageId: "apiReference",
                            countNoun: "methods"
                          }, {
                            pageId: "callbacks",
                            countNoun: "callbacks"
                          }, {
                            pageId: "howTo"
                          }, {
                            pageId: "clientOptions",
                            countNoun: "options"
                          }];

                          function qr(II) {
                            let {
                              cards: JI = Hr,
                              label: iI = "Start here"
                            } = II;
                            const rI = (0, pI.useContext)(Ji);
                            return (0, PI.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": iI,
                              children: JI.map((II => {
                                let {
                                  pageId: JI,
                                  countNoun: iI
                                } = II;
                                const pI = cJ(JI);
                                return (0, PI.jsxs)(EI.d, {
                                  to: VJ(rI, pI),
                                  className: "DocsLandingCard",
                                  children: [(0, PI.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, PI.jsx)(LI, {
                                      name: pI.icon
                                    })
                                  }), (0, PI.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: pI.title
                                  }), (0, PI.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: pI.summary
                                  }), iI && (0, PI.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [CJ(pI).sections.length, " ", iI]
                                  })]
                                }, JI)
                              }))
                            })
                          }

                          function hr(II, JI, iI) {
                            const rI = (0, gI.r)(),
                              [mI, EI] = (0, pI.useState)(""),
                              [wI, MI] = (0, pI.useState)(null),
                              uI = (0, pI.useRef)(null);
                            return (0, pI.useEffect)((() => {
                              const pI = (0, bI.s)(rI.hash),
                                mI = II.find((II => JI(II) === pI));
                              if (void 0 !== mI) uI.current = mI, EI(mI), null === iI || void 0 === iI || iI(), MI(mI);
                              else if (null !== uI.current) {
                                const II = uI.current;
                                uI.current = null, EI((JI => JI === II ? "" : JI)), MI(null)
                              }
                            }), [II, JI, iI, rI.hash, rI.key]), (0, pI.useEffect)((() => {
                              var II;
                              null !== wI && (null === (II = document.getElementById(JI(wI))) || void 0 === II || II.scrollIntoView({
                                block: "center"
                              }))
                            }), [JI, wI]), {
                              filter: mI,
                              setFilter: EI,
                              targetName: wI
                            }
                          }
                          const Zr = 240;

                          function Kr(II) {
                            let {
                              faces: JI
                            } = II;
                            return (0, PI.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, PI.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${JI.top}")`
                                }
                              }), (0, PI.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${JI.left}")`
                                }
                              }), (0, PI.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${JI.right}")`
                                }
                              })]
                            })
                          }

                          function yr(II) {
                            let {
                              src: JI
                            } = II;
                            const [iI, rI] = (0, pI.useState)(!1);
                            return iI ? null : (0, PI.jsx)("img", {
                              src: JI,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${JI}`), rI(!0)
                              }
                            })
                          }

                          function cr(II) {
                            let {
                              kind: JI
                            } = II;
                            const iI = wp(JI),
                              rI = ur(),
                              [EI, gI] = (0, pI.useState)(null),
                              [wI, MI] = (0, pI.useState)(Zr),
                              uI = (0, pI.useMemo)((() => iI.entries.map((II => II.name))), [iI]),
                              xI = (0, pI.useCallback)((II => Kp(JI, II)), [JI]),
                              kI = (0, pI.useCallback)((() => {
                                gI(null)
                              }), []),
                              {
                                filter: eI,
                                setFilter: DI,
                                targetName: XI
                              } = hr(uI, xI, kI),
                              HI = eI.trim().toLowerCase(),
                              hI = iI.entries.filter((II => (!HI || II.name.toLowerCase().includes(HI)) && (!EI || II.variants.includes(EI))));
                            return (0, PI.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [iI.notes.length > 0 && (0, PI.jsx)("div", {
                                className: "DocsProse",
                                children: iI.notes.map((II => (0, PI.jsx)("p", {
                                  children: II
                                }, II)))
                              }), iI.legend.length > 0 && (0, PI.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, PI.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, PI.jsx)("thead", {
                                    children: (0, PI.jsxs)("tr", {
                                      children: [(0, PI.jsx)("th", {
                                        children: "Code"
                                      }), (0, PI.jsx)("th", {
                                        children: "Variant"
                                      }), (0, PI.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, PI.jsx)("tbody", {
                                    children: iI.legend.map((II => (0, PI.jsxs)("tr", {
                                      children: [(0, PI.jsx)("td", {
                                        children: (0, PI.jsx)("button", {
                                          type: "button",
                                          className: mI()("DocsVariantChip", {
                                            Active: EI === II.code
                                          }),
                                          "aria-pressed": EI === II.code,
                                          title: `Show only ${JI} with ${II.meaning} variants`,
                                          onClick: () => {
                                            gI(EI === II.code ? null : II.code)
                                          },
                                          children: II.code
                                        })
                                      }), (0, PI.jsx)("td", {
                                        children: II.meaning
                                      }), (0, PI.jsx)("td", {
                                        children: (0, PI.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: II.usage
                                        })
                                      })]
                                    }, II.code)))
                                  })]
                                })
                              }), iI.examples.length > 0 && (0, PI.jsx)(VI, {
                                lang: "text",
                                code: iI.examples.join("\n")
                              }), (0, PI.jsx)(Mp, {
                                className: "DocsFilterBar",
                                value: eI,
                                placeholder: `Search ${iI.entries.length} ${JI}\u2026`,
                                label: `Search ${JI}`,
                                onChange: II => {
                                  DI(II), MI(Zr)
                                },
                                count: HI || EI ? {
                                  visible: hI.length,
                                  total: iI.entries.length
                                } : null,
                                children: EI && (0, PI.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    gI(null)
                                  },
                                  children: [EI, " ", (0, PI.jsx)(LI, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, PI.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: hI.slice(0, wI).map((II => {
                                  const iI = "blocks" === JI ? null === rI || void 0 === rI ? void 0 : rI.getBlockFaces(II.name) : null,
                                    pI = rI && !iI ? rI.getItemTextureUrl(II.name) : null;
                                  return (0, PI.jsxs)("div", {
                                    id: Kp(JI, II.name),
                                    className: mI()("DocsCatalogueTile", {
                                      Linked: II.name === XI
                                    }),
                                    children: [(0, PI.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [iI && (0, PI.jsx)(Kr, {
                                        faces: iI
                                      }), pI && (0, PI.jsx)(yr, {
                                        src: pI
                                      })]
                                    }), (0, PI.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: II.name
                                    }), II.variants.length > 0 && (0, PI.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: II.variants.map((II => (0, PI.jsx)("span", {
                                        children: II
                                      }, II)))
                                    }), (0, PI.jsx)(qI, {
                                      text: II.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, II.name)
                                }))
                              }), hI.length > wI && (0, PI.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  MI(hI.length)
                                },
                                children: ["Show all ", hI.length]
                              }), 0 === hI.length && (0, PI.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", JI, " match."]
                              })]
                            })
                          }
                          var nr = iI(2163),
                            Cr = iI(820);
                          const Fr = .95 * nr.d;

                          function Nr(II) {
                            return /^\s*```/.test(II)
                          }

                          function Ar(II, JI) {
                            const iI = [
                              []
                            ];
                            let pI = !1;
                            for (const rI of II.split("\n")) !pI && JI(rI) && iI.at(-1).length > 0 && iI.push([]), Nr(rI) && (pI = !pI), iI.at(-1).push(rI);
                            return iI.map((II => II.join("\n").trim())).filter(Boolean)
                          }

                          function Vr(II, JI) {
                            const iI = `${"#".repeat(JI)} `,
                              pI = [];
                            let rI = !1;
                            for (const mI of II.split("\n")) Nr(mI) ? rI = !rI : !rI && mI.startsWith(iI) && pI.push(mI.slice(iI.length).trim());
                            return pI
                          }

                          function br(II) {
                            return II.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class Wr {
                            constructor(II, JI) {
                              this.origin = JI, this.pages = void 0, this.partPaths = new Map;
                              const iI = II.map((II => {
                                const JI = JI => this.resolveLinks(II, JI).length,
                                  iI = function(II, JI) {
                                    const iI = II.map((II => JI(II.markdown) + 2)),
                                      pI = iI.reduce(((II, JI) => II + JI), 0),
                                      rI = pI / Math.ceil(pI / Fr),
                                      mI = [];
                                    let EI = 0;
                                    return II.forEach(((II, JI) => {
                                      const pI = iI[JI];
                                      (0 === mI.length || EI + pI > Fr || EI + pI / 2 > rI) && (mI.push([]), EI = 0), mI.at(-1).push(II), EI += pI
                                    })), mI
                                  }(function(II, JI) {
                                    return Ar(II, (II => II.startsWith("## "))).flatMap((II => {
                                      var iI;
                                      const pI = null !== (iI = Vr(II, 2)[0]) && void 0 !== iI ? iI : "";
                                      if (JI(II) <= Fr) return [{
                                        markdown: II,
                                        section: pI
                                      }];
                                      let rI = !1,
                                        mI = "";
                                      return Ar(II, (II => {
                                        const JI = rI && "" !== II.trim();
                                        return rI = "" === II.trim(), JI
                                      })).map((II => {
                                        var JI;
                                        const iI = Vr(II, 3),
                                          rI = II.startsWith("### ") ? iI[0] : mI;
                                        return mI = null !== (JI = iI.at(-1)) && void 0 !== JI ? JI : mI, {
                                          markdown: II,
                                          section: pI || rI
                                        }
                                      }))
                                    }))
                                  }(br(II), JI), JI);
                                return {
                                  page: II,
                                  groups: iI.length > 1 ? iI : []
                                }
                              }));
                              for (const {
                                  page: pI,
                                  groups: rI
                                }
                                of iI) rI.forEach(((II, JI) => {
                                const iI = (0, nr.w)(pI.slug, JI);
                                for (const rI of II.flatMap((II => [...Vr(II.markdown, 2), ...Vr(II.markdown, 3)]))) {
                                  const II = `${pI.id}#${(0,bI.v)(rI)}`;
                                  this.partPaths.has(II) || this.partPaths.set(II, iI)
                                }
                              }));
                              this.pages = iI.map((II => {
                                let {
                                  page: JI,
                                  groups: iI
                                } = II;
                                return {
                                  page: JI,
                                  path: (0, nr.u)(JI.slug),
                                  markdown: `# ${JI.title}\n\n${this.resolveLinks(JI,br(JI))}\n`,
                                  parts: iI.map(((II, pI) => this.renderPart(JI, II, pI, iI.length)))
                                }
                              }))
                            }
                            url(II) {
                              return `${this.origin}${II}`
                            }
                            getPage(II) {
                              return this.pages.find((JI => JI.page.id === II))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((II => (II.parts.length > 0 ? II.parts : [{
                                path: II.path,
                                label: "",
                                markdown: II.markdown
                              }]).filter((II => II.markdown.length > nr.d))))
                            }
                            markdownUrl(II, JI) {
                              const iI = JI && this.partPaths.get(`${II.id}#${JI}`) || (0, nr.u)(II.slug);
                              return this.url(JI ? `${iI}#${JI}` : iI)
                            }
                            resolveLinks(II, JI) {
                              return JI.replace(/\]\((#[^)]+)\)/g, ((JI, iI) => {
                                var pI;
                                const rI = null !== (pI = NJ(iI)) && void 0 !== pI ? pI : this.samePageTarget(II, iI);
                                return rI ? `](${this.markdownUrl(rI.page,rI.anchor)})` : JI
                              }))
                            }
                            samePageTarget(II, JI) {
                              const iI = (0, bI.v)(JI.slice(1));
                              return FJ(II, iI) ? {
                                page: II,
                                anchor: iI
                              } : null
                            }
                            renderPart(II, JI, iI, pI) {
                              const rI = function(II) {
                                  const JI = II.map((II => II.section)).filter(Boolean);
                                  if (0 === JI.length) return "";
                                  const iI = JI[0],
                                    pI = JI.at(-1);
                                  return iI === pI ? iI : `${iI} to ${pI}`
                                }(JI),
                                mI = JI.map((II => II.markdown)).join("\n\n"),
                                EI = rI ? `It covers ${rI}. ` : "",
                                gI = `Part ${iI+1} of ${pI} of [${II.title}](${this.url((0,nr.u)(II.slug))}). ${EI}[llms.txt](${this.url(nr.i)}) lists every part.`;
                              return {
                                path: (0, nr.w)(II.slug, iI),
                                label: rI,
                                markdown: `# ${II.title}, part ${iI+1} of ${pI}\n\n${gI}\n\n${this.resolveLinks(II,mI)}\n`
                              }
                            }
                            llmsTxt(II) {
                              const JI = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Gr(nr.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const iI of yJ) {
                                JI.push("", `## ${iI.title}`, "");
                                for (const II of iI.pageIds) {
                                  const iI = this.getPage(II),
                                    {
                                      page: pI,
                                      parts: rI
                                    } = iI,
                                    mI = `About ${Gr(iI.markdown.length)} tokens${rI.length>0?`, in ${rI.length} parts:`:"."}`;
                                  JI.push(`- [${pI.title}](${this.url(iI.path)}): ${pI.summary} ${mI}`), rI.forEach(((II, iI) => {
                                    JI.push(`  - [Part ${iI+1}${II.label?`: ${II.label}`:""}](${this.url(II.path)})`)
                                  }))
                                }
                              }
                              return JI.push("", "## Optional", "", `- [Every page in one file](${this.url(nr.e)}): About ${Gr(II.length)} tokens, for a model with a large context window.`, ""), JI.join("\n")
                            }
                            llmsFullTxt() {
                              return yJ.flatMap((II => II.pageIds.map((II => this.getPage(II).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const II = this.llmsFullTxt(),
                                JI = this.llmsTxt(II),
                                iI = new Map([
                                  [nr.o, JI],
                                  [nr.i, JI],
                                  [nr.e, II]
                                ]);
                              for (const pI of this.pages) {
                                iI.set(pI.path, pI.markdown);
                                for (const II of pI.parts) iI.set(II.path, II.markdown)
                              }
                              return iI
                            }
                          }

                          function Gr(II) {
                            return `${Math.max(1,Math.round(II/4e3))}K`
                          }
                          let jr = null;

                          function or() {
                            return jr ??= new Wr(KJ, Cr.c), jr
                          }
                          var fr = iI(7878);
                          const sr = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: fr.i
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: EJ,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${nr.j} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function tr(II, JI) {
                            const iI = new Set;
                            return yJ.flatMap((pI => {
                              if (pI.section === II) return [{
                                key: pI.title,
                                title: pI.title,
                                links: pI.pageIds.map((II => ({
                                  pageId: II
                                })))
                              }];
                              const rI = sr[pI.section];
                              return iI.has(pI.section) || JI && !rI.inStudio ? [] : (iI.add(pI.section), [{
                                key: pI.section,
                                title: rI.groupTitle,
                                links: [{
                                  pageId: rI.landingPageId,
                                  label: rI.linkTitle
                                }]
                              }])
                            }))
                          }
                          const Sr = [fr.e, fr.l];

                          function Tr(II) {
                            return or().getPage(II.id).parts.length > 0 ? `Read ${nr.j}, then the parts of ${sr[II.section].promptOwner} ${II.title} page it lists, so I can ask questions about it.` : `Read ${Cr.c}${(0,nr.u)(II.slug)} so I can ask questions about it. ${sr[II.section].promptIndex}`
                          }

                          function dr(II) {
                            let {
                              page: JI
                            } = II;
                            const [iI, pI] = HI();
                            return (0, PI.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, PI.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  pI(or().getPage(JI.id).markdown)
                                },
                                children: [(0, PI.jsx)(LI, {
                                  name: !1 === (null === iI || void 0 === iI ? void 0 : iI.failed) ? "check" : "copy"
                                }), (0, PI.jsx)("span", {
                                  children: iI ? iI.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Sr.map((II => (0, PI.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, fr.c)(II, Tr(JI)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, PI.jsx)(LI, {
                                  name: "external-link"
                                }), (0, PI.jsxs)("span", {
                                  children: ["Open in ", II.name]
                                })]
                              }, II.name)))]
                            })
                          }
                          var ar = iI(7886);

                          function Or(II) {
                            let {
                              label: JI,
                              min: iI,
                              max: pI,
                              step: rI,
                              low: mI,
                              high: EI,
                              onChange: gI
                            } = II;
                            return (0, PI.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, PI.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, PI.jsx)("span", {
                                  children: JI
                                }), (0, PI.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: mI === EI ? mI : `${mI}\u2013${EI}`
                                })]
                              }), (0, PI.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, PI.jsx)("input", {
                                  type: "range",
                                  min: iI,
                                  max: pI,
                                  step: rI,
                                  value: Math.min(pI, mI),
                                  "aria-label": `Minimum ${JI.toLowerCase()}`,
                                  onChange: II => {
                                    const JI = Number(II.target.value);
                                    gI(JI, Math.max(JI, EI))
                                  }
                                }), (0, PI.jsx)("input", {
                                  type: "range",
                                  min: iI,
                                  max: pI,
                                  step: rI,
                                  value: Math.min(pI, EI),
                                  "aria-label": `Maximum ${JI.toLowerCase()}`,
                                  onChange: II => {
                                    const JI = Number(II.target.value);
                                    gI(Math.min(JI, mI), JI)
                                  }
                                })]
                              })]
                            })
                          }

                          function Yr(II) {
                            let {
                              label: JI,
                              min: iI,
                              max: pI,
                              step: rI,
                              value: mI,
                              onChange: EI,
                              format: gI = String
                            } = II;
                            return (0, PI.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, PI.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, PI.jsx)("span", {
                                  children: JI
                                }), (0, PI.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: gI(mI)
                                })]
                              }), (0, PI.jsx)("input", {
                                type: "range",
                                min: iI,
                                max: pI,
                                step: rI,
                                value: Math.min(pI, Math.max(iI, mI)),
                                "aria-label": JI,
                                onChange: II => {
                                  EI(Number(II.target.value))
                                }
                              })]
                            })
                          }

                          function Rr(II) {
                            let {
                              opts: JI,
                              onChange: iI
                            } = II;
                            const pI = JI.colorGradients;
                            if (!Gp(pI)) return (0, PI.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, PI.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, PI.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, PI.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: pI.map(((II, JI) => (0, PI.jsx)("input", {
                                  type: "color",
                                  value: (0, ar.c)(II.color),
                                  "aria-label": `Colour ${JI+1}`,
                                  onChange: II => {
                                    const rI = [...pI];
                                    rI[JI] = {
                                      color: (0, ar.b)(II.target.value)
                                    }, iI(rI)
                                  }
                                }, JI)))
                              })]
                            });
                            const rI = (II, JI) => {
                              const rI = [...pI];
                              rI[II] = JI, iI(rI)
                            };
                            return (0, PI.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, PI.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, PI.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, PI.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), pI.map(((II, JI) => {
                                var iI;
                                const pI = null !== (iI = II.maxColor) && void 0 !== iI ? iI : II.minColor;
                                return (0, PI.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, PI.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * II.timeFraction), "%"]
                                  }), (0, PI.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,ar.c)(II.minColor)}, ${(0,ar.c)(pI)})`
                                    }
                                  }), (0, PI.jsx)("input", {
                                    type: "color",
                                    value: (0, ar.c)(II.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*II.timeFraction)}%`,
                                    onChange: iI => {
                                      rI(JI, {
                                        ...II,
                                        minColor: [...(0, ar.b)(iI.target.value), II.minColor[3]]
                                      })
                                    }
                                  }), (0, PI.jsx)("input", {
                                    type: "color",
                                    value: (0, ar.c)(pI),
                                    "aria-label": `Maximum colour at ${Math.round(100*II.timeFraction)}%`,
                                    onChange: iI => {
                                      rI(JI, {
                                        ...II,
                                        maxColor: [...(0, ar.b)(iI.target.value), pI[3]]
                                      })
                                    }
                                  })]
                                }, JI)
                              }))]
                            })
                          }
                          const Qr = [-.5, -.5, -.5],
                            Ur = [.5, .5, .5],
                            lr = [0, 1, 2, 3, 4, 5, 6, 7].map((II => [1 & II ? Ur[0] : Qr[0], 2 & II ? Ur[1] : Qr[1], 4 & II ? Ur[2] : Qr[2]]));class vr {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(II, JI, iI, pI) {
                              const rI = Math.round(31 * JI),
                                mI = Math.round(31 * iI),
                                EI = Math.round(31 * pI),
                                gI = `${rI}|${mI}|${EI}`;
                              let wI = this.tints.get(II);
                              (!wI || wI.size > 2e3) && (wI = new Map, this.tints.set(II, wI));
                              let MI = wI.get(gI);
                              if (MI) return MI;
                              MI = document.createElement("canvas"), MI.width = II.naturalWidth || 16, MI.height = II.naturalHeight || 16;
                              const uI = MI.getContext("2d");
                              return uI ? (uI.imageSmoothingEnabled = !1, uI.drawImage(II, 0, 0, MI.width, MI.height), uI.globalCompositeOperation = "multiply", uI.fillStyle = `rgb(${rI/31*255}, ${mI/31*255}, ${EI/31*255})`, uI.fillRect(0, 0, MI.width, MI.height), uI.globalCompositeOperation = "destination-in", uI.drawImage(II, 0, 0, MI.width, MI.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), wI.set(gI, MI), MI
                            }
                          }

                          function zr(II) {
                            let {
                              opts: JI,
                              textureUrl: iI,
                              burst: rI,
                              paused: mI
                            } = II;
                            const EI = (0, pI.useRef)(null),
                              gI = (0, pI.useRef)(JI);
                            gI.current = JI;
                            const wI = (0, pI.useRef)(mI);
                            wI.current = mI;
                            const MI = (0, pI.useRef)(null),
                              uI = (0, pI.useRef)(null),
                              xI = (0, pI.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(II) {
                                let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const iI = [-.5, -.5, -.5],
                                  pI = [.5, .5, .5];
                                let rI = .5;
                                for (let mI = 0; mI < 40; mI++) {
                                  const mI = op(II, iI, pI, JI),
                                    EI = Math.max(mI.life / 30, .001);
                                  for (; tp(mI, II.gravity, EI);) rI = Math.max(rI, Math.hypot(mI.pos[0], mI.pos[1], mI.pos[2]) + mI.size / 2)
                                }
                                return rI
                              }(JI)))), [JI]),
                              kI = (0, pI.useRef)(xI);
                            return kI.current = xI, (0, pI.useEffect)((() => {
                              if (MI.current = null, !iI) return;
                              const II = new Image;
                              let JI = !1;
                              return II.onload = () => {
                                JI || (MI.current = II)
                              }, II.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${iI}`)
                              }, II.src = iI, () => {
                                JI = !0
                              }
                            }), [iI]), (0, pI.useEffect)((() => {
                              var II;
                              null === (II = uI.current) || void 0 === II || II.call(uI)
                            }), [JI, rI]), (0, pI.useEffect)((() => {
                              const II = EI.current,
                                JI = null === II || void 0 === II ? void 0 : II.getContext("2d");
                              if (!II || !JI) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const iI = new vr;
                              let pI = [],
                                rI = 0,
                                mI = -.7,
                                xI = kI.current,
                                eI = performance.now(),
                                PI = 0,
                                DI = !0,
                                LI = null;
                              const XI = () => {
                                const II = gI.current,
                                  JI = Math.min(400, Math.max(0, Math.ceil(II.manualEmitCount)));
                                pI = [];
                                for (let iI = 0; iI < JI; iI++) pI.push(op(II, Qr, Ur, Math.random));
                                rI = 0
                              };
                              uI.current = XI, XI();
                              const HI = EI => {
                                PI = requestAnimationFrame(HI);
                                const uI = Math.min(.05, (EI - eI) / 1e3);
                                if (eI = EI, !DI) return;
                                const qI = window.devicePixelRatio || 1,
                                  hI = Math.round(II.clientWidth * qI),
                                  ZI = Math.round(II.clientHeight * qI);
                                if (0 === hI || 0 === ZI) return;
                                II.width === hI && II.height === ZI || (II.width = hI, II.height = ZI);
                                const KI = gI.current;
                                null === LI && (mI += .18 * uI), xI += (kI.current - xI) * Math.min(1, 4 * uI);
                                const yI = .6 * uI;
                                pI = pI.filter((II => tp(II, KI.gravity, yI))), 0 !== pI.length || wI.current || (rI += uI, rI > .6 && XI());
                                const cI = function(II, JI, iI, pI) {
                                  const rI = 3.2 * pI,
                                    mI = .44 * Math.min(II, JI) * rI / pI,
                                    EI = Math.cos(iI),
                                    gI = Math.sin(iI),
                                    wI = Math.cos(.42),
                                    MI = Math.sin(.42);
                                  return (iI, pI, uI) => {
                                    const xI = iI * gI + uI * EI,
                                      kI = rI - (pI * MI + xI * wI);
                                    if (kI < .05) return null;
                                    const eI = mI / kI;
                                    return {
                                      x: II / 2 + (iI * EI - uI * gI) * eI,
                                      y: JI / 2 - (pI * wI - xI * MI) * eI,
                                      scale: eI,
                                      depth: kI
                                    }
                                  }
                                }(hI, ZI, mI, xI);
                                ! function(II, JI, iI, pI, rI) {
                                  const mI = II.createLinearGradient(0, 0, 0, iI);
                                  mI.addColorStop(0, "#23262d"), mI.addColorStop(1, "#16181c"), II.globalCompositeOperation = "source-over", II.globalAlpha = 1, II.fillStyle = mI, II.fillRect(0, 0, JI, iI);
                                  const EI = (JI, iI) => {
                                      const rI = pI(JI[0], JI[1], JI[2]),
                                        mI = pI(iI[0], iI[1], iI[2]);
                                      rI && mI && (II.beginPath(), II.moveTo(rI.x, rI.y), II.lineTo(mI.x, mI.y), II.stroke())
                                    },
                                    gI = Math.ceil(rI) + 1,
                                    wI = Qr[1];
                                  II.lineWidth = 1, II.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let MI = -gI; MI <= gI; MI++) EI([MI + .5, wI, .5 - gI], [MI + .5, wI, gI + .5]), EI([.5 - gI, wI, MI + .5], [gI + .5, wI, MI + .5]);
                                  II.strokeStyle = "rgba(255, 255, 255, 0.28)", II.setLineDash([4, 4]);
                                  for (const MI of lr)
                                    for (const II of lr) {
                                      const JI = [0, 1, 2].filter((JI => MI[JI] !== II[JI]));
                                      1 === JI.length && MI[JI[0]] < II[JI[0]] && EI(MI, II)
                                    }
                                  II.setLineDash([])
                                }(JI, hI, ZI, cI, xI);
                                const nI = MI.current,
                                  CI = pI.map((II => ({
                                    particle: II,
                                    at: cI(II.pos[0], II.pos[1], II.pos[2])
                                  }))).filter((II => null !== II.at)).sort(((II, JI) => JI.at.depth - II.at.depth));
                                JI.imageSmoothingEnabled = !1;
                                for (const II of function(II) {
                                    switch (II) {
                                      case Np.f.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case Np.f.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case Np.f.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case Np.f.MultiplyAdd:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }, {
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      default:
                                        return [{
                                          operation: "source-over",
                                          usesAlpha: !0
                                        }]
                                    }
                                  }(KI.blendMode)) {
                                  JI.globalCompositeOperation = II.operation;
                                  for (const {
                                      particle: pI,
                                      at: rI
                                    }
                                    of CI) {
                                    const [mI, EI, gI, wI] = sp(pI), MI = Math.max(1, pI.size * rI.scale);
                                    JI.globalAlpha = II.usesAlpha ? Math.min(1, Math.max(0, wI)) : 1, nI ? JI.drawImage(iI.get(nI, mI, EI, gI), rI.x - MI / 2, rI.y - MI / 2, MI, MI) : (JI.fillStyle = `rgb(${255*mI}, ${255*EI}, ${255*gI})`, JI.fillRect(rI.x - MI / 2, rI.y - MI / 2, MI, MI))
                                  }
                                }
                                JI.globalCompositeOperation = "source-over", JI.globalAlpha = 1
                              };
                              PI = requestAnimationFrame(HI);
                              const qI = new IntersectionObserver((II => {
                                let [JI] = II;
                                DI = JI.isIntersecting
                              }));
                              qI.observe(II);
                              const hI = JI => {
                                  LI = JI.clientX, II.setPointerCapture(JI.pointerId)
                                },
                                ZI = II => {
                                  null !== LI && (mI += .01 * (II.clientX - LI), LI = II.clientX)
                                },
                                KI = () => {
                                  LI = null
                                };
                              return II.addEventListener("pointerdown", hI), II.addEventListener("pointermove", ZI), II.addEventListener("pointerup", KI), II.addEventListener("pointercancel", KI), () => {
                                cancelAnimationFrame(PI), qI.disconnect(), uI.current = null, II.removeEventListener("pointerdown", hI), II.removeEventListener("pointermove", ZI), II.removeEventListener("pointerup", KI), II.removeEventListener("pointercancel", KI)
                              }
                            }), []), (0, PI.jsx)("canvas", {
                              ref: EI,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${JI.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const Br = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Im = [{
                              mode: Np.f.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: Np.f.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: Np.f.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: Np.f.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: Np.f.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Jm = (0, pI.forwardRef)((function(II, JI) {
                              var iI, rI;
                              let {
                                textures: EI
                              } = II;
                              const gI = ur(),
                                wI = (0, pI.useRef)(null),
                                [MI, uI] = (0, pI.useState)(Vp),
                                [xI, kI] = (0, pI.useState)("example"),
                                [eI, DI] = (0, pI.useState)(0),
                                [XI, HI] = (0, pI.useState)(!1),
                                hI = II => {
                                  const JI = "example" === II ? Vp : Ap(II);
                                  JI && (uI(JI), kI(II))
                                };
                              (0, pI.useImperativeHandle)(JI, (() => ({
                                preview: II => {
                                  var JI;
                                  hI(II), null === (JI = wI.current) || void 0 === JI || JI.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const ZI = II => {
                                  uI({
                                    ...MI,
                                    ...II
                                  }), kI(null)
                                },
                                KI = function(II, JI) {
                                  if (null !== JI) return `${ap}    presetId: "${JI}",\n${Op}\n})`;
                                  const iI = II.velocityGradients.map((II => `        {\n            timeFraction: ${Sp(II.timeFraction)},\n            factor: ${Sp(II.factor)},\n            factor2: ${Sp(II.factor2)},\n        },`)),
                                    pI = [`    dir1: ${Tp(II.dir1)},`, `    dir2: ${Tp(II.dir2)},`, Op, `    texture: "${II.texture}",`, `    minLifeTime: ${Sp(II.minLifeTime)},`, `    maxLifeTime: ${Sp(II.maxLifeTime)},`, `    minEmitPower: ${Sp(II.minEmitPower)},`, `    maxEmitPower: ${Sp(II.maxEmitPower)},`, `    minSize: ${Sp(II.minSize)},`, `    maxSize: ${Sp(II.maxSize)},`, `    manualEmitCount: ${Sp(II.manualEmitCount)},`, `    gravity: ${Tp(II.gravity)},`, `    colorGradients: ${dp(II.colorGradients,"    ")},`, `    velocityGradients: ${iI.length>0?`[\n${iI.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Sp(II.blendMode)},`];
                                  return void 0 !== II.hideDist && pI.push(`    hideDist: ${Sp(II.hideDist)},`), `${ap}${pI.join("\n")}\n})`
                                }(MI, null === xI || "example" === xI ? null : xI),
                                yI = EI.includes(MI.texture) ? EI : [...EI, MI.texture];
                              return (0, PI.jsxs)("section", {
                                ref: wI,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, PI.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, PI.jsxs)("div", {
                                    children: [(0, PI.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, PI.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, PI.jsx)(qI, {
                                    text: KI,
                                    label: "Copy code"
                                  })]
                                }), (0, PI.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, PI.jsx)("button", {
                                    type: "button",
                                    className: mI()("DocsVariantChip", {
                                      Active: "example" === xI
                                    }),
                                    onClick: () => {
                                      hI("example")
                                    },
                                    children: "Example"
                                  }), Br.filter((II => null !== Ap(II))).map((II => (0, PI.jsx)("button", {
                                    type: "button",
                                    className: mI()("DocsVariantChip", {
                                      Active: xI === II
                                    }),
                                    onClick: () => {
                                      hI(II)
                                    },
                                    children: II
                                  }, II))), (0, PI.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== xI && void 0 !== xI ? xI : "custom",
                                    "aria-label": "Preset",
                                    onChange: II => {
                                      hI(II.target.value)
                                    },
                                    children: [(0, PI.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === xI && (0, PI.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Fp.d.map((II => (0, PI.jsx)("option", {
                                      value: II,
                                      children: II
                                    }, II)))]
                                  })]
                                }), (0, PI.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, PI.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, PI.jsx)(zr, {
                                      opts: MI,
                                      textureUrl: null !== (iI = null === gI || void 0 === gI ? void 0 : gI.getParticleTextureUrl(MI.texture)) && void 0 !== iI ? iI : null,
                                      burst: eI,
                                      paused: XI
                                    }), (0, PI.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, PI.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          DI(eI + 1)
                                        },
                                        children: [(0, PI.jsx)(LI, {
                                          name: "replay"
                                        }), (0, PI.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, PI.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": XI,
                                        onClick: () => {
                                          HI(!XI)
                                        },
                                        children: [(0, PI.jsx)(LI, {
                                          name: XI ? "play" : "pause"
                                        }), (0, PI.jsx)("span", {
                                          children: XI ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, PI.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, PI.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, PI.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, PI.jsx)("span", {
                                          children: "Texture"
                                        }), (0, PI.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: MI.texture
                                        })]
                                      }), (0, PI.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: yI.map((II => {
                                          var JI;
                                          const iI = null !== (JI = null === gI || void 0 === gI ? void 0 : gI.getParticleTextureUrl(II)) && void 0 !== JI ? JI : null;
                                          return (0, PI.jsx)("button", {
                                            type: "button",
                                            className: mI()("DocsParticleTexture", {
                                              Active: MI.texture === II
                                            }),
                                            title: II,
                                            "aria-label": II,
                                            "aria-pressed": MI.texture === II,
                                            onClick: () => {
                                              ZI({
                                                texture: II
                                              })
                                            },
                                            children: iI ? (0, PI.jsx)("img", {
                                              src: iI,
                                              alt: ""
                                            }) : (0, PI.jsx)(LI, {
                                              name: "image"
                                            })
                                          }, II)
                                        }))
                                      })]
                                    }), (0, PI.jsx)(Yr, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: MI.manualEmitCount,
                                      onChange: II => {
                                        ZI({
                                          manualEmitCount: II
                                        })
                                      }
                                    }), (0, PI.jsx)(Or, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: MI.minLifeTime,
                                      high: MI.maxLifeTime,
                                      onChange: (II, JI) => {
                                        ZI({
                                          minLifeTime: II,
                                          maxLifeTime: JI
                                        })
                                      }
                                    }), (0, PI.jsx)(Or, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: MI.minEmitPower,
                                      high: MI.maxEmitPower,
                                      onChange: (II, JI) => {
                                        ZI({
                                          minEmitPower: II,
                                          maxEmitPower: JI
                                        })
                                      }
                                    }), (0, PI.jsx)(Or, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: MI.minSize,
                                      high: MI.maxSize,
                                      onChange: (II, JI) => {
                                        ZI({
                                          minSize: II,
                                          maxSize: JI
                                        })
                                      }
                                    }), (0, PI.jsx)(Yr, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (rI = MI.gravity[1]) && void 0 !== rI ? rI : 0,
                                      onChange: II => {
                                        var JI, iI;
                                        ZI({
                                          gravity: [null !== (JI = MI.gravity[0]) && void 0 !== JI ? JI : 0, II, null !== (iI = MI.gravity[2]) && void 0 !== iI ? iI : 0]
                                        })
                                      }
                                    }), (0, PI.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, PI.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, PI.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, PI.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: MI.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: II => {
                                          ZI({
                                            blendMode: Number(II.target.value)
                                          })
                                        },
                                        children: Im.map((II => {
                                          let {
                                            mode: JI,
                                            label: iI
                                          } = II;
                                          return (0, PI.jsx)("option", {
                                            value: JI,
                                            children: iI
                                          }, JI)
                                        }))
                                      })]
                                    }), (0, PI.jsx)(Rr, {
                                      opts: MI,
                                      onChange: II => {
                                        ZI({
                                          colorGradients: II
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, PI.jsx)(VI, {
                                  code: KI,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var im = iI(7895),
                            pm = iI(2640);

                          function rm(II, JI) {
                            return II ? im.e.includes(JI) ? II.getIngameIconUrl(JI) : II.getItemIconUrl(JI) : null
                          }

                          function mm(II) {
                            var JI, iI, pI;
                            let {
                              part: rI,
                              assets: EI
                            } = II;
                            const gI = rm(EI, rI.icon),
                              wI = null !== (JI = null === (iI = rI.style) || void 0 === iI ? void 0 : iI.fontSize) && void 0 !== JI ? JI : "1.8em",
                              MI = (0, Ci.Dc)(rI.style);
                            return (0, PI.jsxs)("span", {
                              className: mI()("DocsBloxdTextIcon", {
                                Missing: !gI
                              }),
                              style: {
                                width: wI,
                                height: wI,
                                opacity: null === (pI = rI.style) || void 0 === pI ? void 0 : pI.opacity
                              },
                              title: gI ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [gI && MI && (0, PI.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: MI,
                                  maskImage: `url("${gI}")`,
                                  WebkitMaskImage: `url("${gI}")`
                                }
                              }), gI ? (0, PI.jsx)("img", {
                                src: gI,
                                alt: "",
                                className: mI()({
                                  Tinted: MI
                                })
                              }) : (0, PI.jsx)(LI, {
                                name: "image"
                              })]
                            })
                          }

                          function Em(II) {
                            let {
                              parts: JI,
                              className: iI
                            } = II;
                            const pI = ur(),
                              rI = [];
                            let EI = [];
                            const gI = II => {
                              EI.length > 0 && (rI.push((0, PI.jsx)(pm.c, {
                                text: EI
                              }, `run-${II}`)), EI = [])
                            };
                            return JI.forEach(((II, JI) => {
                              "icon" !== bi(II) || Ni(II.icon) ? EI.push(II) : (gI(JI), rI.push((0, PI.jsx)(mm, {
                                part: II,
                                assets: pI
                              }, `icon-${JI}`)))
                            })), gI(JI.length), (0, PI.jsx)("div", {
                              className: mI()("DocsStyledTextPreview", iI),
                              children: rI
                            })
                          }
                          const gm = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let wm = null;

                          function Mm(II) {
                            if (wm ??= document.createElement("canvas").getContext("2d"), !wm) return "#000000";
                            wm.fillStyle = "#000000", wm.fillStyle = II;
                            const JI = wm.fillStyle;
                            return JI.startsWith("#") ? JI : "#000000"
                          }

                          function um(II) {
                            let {
                              value: JI,
                              label: iI,
                              onChange: pI
                            } = II;
                            return (0, PI.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, PI.jsx)("input", {
                                type: "color",
                                value: Mm(JI),
                                "aria-label": `${iI} picker`,
                                onChange: II => {
                                  pI(II.target.value)
                                }
                              }), (0, PI.jsx)("input", {
                                type: "text",
                                value: JI,
                                placeholder: "#ffb914 or gold",
                                "aria-label": iI,
                                spellCheck: !1,
                                onChange: II => {
                                  pI(II.target.value)
                                }
                              })]
                            })
                          }

                          function xm(II) {
                            let {
                              value: JI,
                              fontAwesomeIcons: iI,
                              onChange: rI
                            } = II;
                            const EI = ur(),
                              [gI, wI] = (0, pI.useState)(Ni(JI) ? "fontAwesome" : "bloxd"),
                              [MI, uI] = (0, pI.useState)(""),
                              xI = MI.trim().toLowerCase(),
                              kI = "bloxd" === gI ? im.e : iI,
                              eI = xI ? kI.filter((II => II.toLowerCase().includes(xI))) : kI;
                            return (0, PI.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, PI.jsx)("input", {
                                type: "text",
                                value: JI,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: II => {
                                  rI(II.target.value)
                                }
                              }), (0, PI.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, PI.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((II => (0, PI.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": gI === II,
                                    className: mI()("DocsVariantChip", {
                                      Active: gI === II
                                    }),
                                    onClick: () => {
                                      wI(II)
                                    },
                                    children: "bloxd" === II ? `Bloxd icons (${im.e.length})` : `Font Awesome (${iI.length})`
                                  }, II))), (0, PI.jsx)("input", {
                                    type: "search",
                                    value: MI,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: II => {
                                      uI(II.target.value)
                                    }
                                  })
                                ]
                              }), (0, PI.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [eI.map((II => {
                                  const iI = "bloxd" === gI ? rm(EI, II) : null;
                                  return (0, PI.jsx)("button", {
                                    type: "button",
                                    title: II,
                                    "aria-label": II,
                                    "aria-pressed": II === JI,
                                    className: mI()("DocsIconPickerOption", {
                                      Active: II === JI
                                    }),
                                    onClick: () => {
                                      rI(II)
                                    },
                                    children: "fontAwesome" === gI ? (0, PI.jsx)(xp.d, {
                                      name: II
                                    }) : iI ? (0, PI.jsx)("img", {
                                      src: iI,
                                      alt: ""
                                    }) : (0, PI.jsx)(LI, {
                                      name: "image"
                                    })
                                  }, II)
                                })), 0 === eI.length && (0, PI.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", MI, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function km(II) {
                            let {
                              property: JI,
                              value: iI,
                              fontAwesomeIcons: pI,
                              onChange: rI
                            } = II;
                            const {
                              field: mI,
                              label: EI
                            } = JI, gI = II => "" !== II || JI.isRequired ? II : void 0;
                            switch (mI.kind) {
                              case "text":
                                return mI.multiline ? (0, PI.jsx)("textarea", {
                                  value: String(null !== iI && void 0 !== iI ? iI : ""),
                                  rows: 2,
                                  "aria-label": EI,
                                  onChange: II => {
                                    rI(II.target.value)
                                  }
                                }) : (0, PI.jsx)("input", {
                                  type: "text",
                                  value: String(null !== iI && void 0 !== iI ? iI : ""),
                                  "aria-label": EI,
                                  onChange: II => {
                                    rI(gI(II.target.value))
                                  }
                                });
                              case "size":
                                return (0, PI.jsx)("input", {
                                  type: "text",
                                  value: String(null !== iI && void 0 !== iI ? iI : ""),
                                  placeholder: JI.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": EI,
                                  spellCheck: !1,
                                  onChange: II => {
                                    rI(gI(II.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, PI.jsx)(um, {
                                  value: String(null !== iI && void 0 !== iI ? iI : ""),
                                  label: EI,
                                  onChange: II => {
                                    rI(gI(II))
                                  }
                                });
                              case "colours": {
                                const II = Array.isArray(iI) ? iI : [],
                                  JI = II => {
                                    rI(II.length > 0 ? II : void 0)
                                  };
                                return (0, PI.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [II.map(((iI, pI) => (0, PI.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, PI.jsx)(um, {
                                      value: iI,
                                      label: `${EI} ${pI+1}`,
                                      onChange: iI => {
                                        JI(II.map(((II, JI) => JI === pI ? iI : II)))
                                      }
                                    }), (0, PI.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${pI+1}`,
                                      onClick: () => {
                                        JI(II.filter(((II, JI) => JI !== pI)))
                                      },
                                      children: (0, PI.jsx)(LI, {
                                        name: "cross"
                                      })
                                    })]
                                  }, pI))), (0, PI.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var iI;
                                      JI([...II, null !== (iI = II.at(-1)) && void 0 !== iI ? iI : "#ffffff"])
                                    },
                                    children: [(0, PI.jsx)(LI, {
                                      name: "plus"
                                    }), 0 === II.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var wI;
                                const II = "number" === typeof iI ? iI : Number(null !== (wI = JI.defaultText) && void 0 !== wI ? wI : 0);
                                return (0, PI.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, PI.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: II,
                                    "aria-label": EI,
                                    onChange: II => {
                                      rI(Number(II.target.value))
                                    }
                                  }), (0, PI.jsx)("output", {
                                    children: II.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, PI.jsxs)("select", {
                                  value: String(null !== iI && void 0 !== iI ? iI : ""),
                                  "aria-label": EI,
                                  onChange: II => {
                                    rI(gI(II.target.value))
                                  },
                                  children: [!JI.isRequired && (0, PI.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", JI.defaultText, ")"]
                                  }), mI.options.map((II => (0, PI.jsx)("option", {
                                    value: II,
                                    children: II
                                  }, II)))]
                                });
                              case "icon":
                                return (0, PI.jsx)(xm, {
                                  value: String(null !== iI && void 0 !== iI ? iI : ""),
                                  fontAwesomeIcons: pI,
                                  onChange: rI
                                })
                            }
                          }

                          function em(II) {
                            let JI;
                            try {
                              JI = JSON.parse(II)
                            } catch (iI) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${iI.message}`
                              }
                            }
                            return Yi(JI) ? {
                              part: JI,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Pm(II) {
                            let {
                              parts: JI,
                              index: iI,
                              fontAwesomeIcons: rI,
                              onChange: mI,
                              QV: EI,
                              onClose: gI
                            } = II;
                            const wI = (0, pI.useContext)(ri),
                              uI = (0, pI.useRef)(null),
                              xI = JI[iI],
                              kI = bi(xI),
                              [eI, DI] = (0, pI.useState)((() => JSON.stringify(xI, null, 2))),
                              XI = (0, pI.useMemo)((() => "other" === kI ? em(eI).error : null), [kI, eI]);
                            (0, pI.useEffect)((() => {
                              var II;
                              null === (II = uI.current) || void 0 === II || II.focus()
                            }), []);
                            const HI = (0, PI.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: II => {
                                II.target === II.currentTarget && gI()
                              },
                              children: (0, PI.jsxs)("div", {
                                ref: uI,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${iI+1}: ${Ai[kI]}`,
                                tabIndex: -1,
                                onKeyDown: II => {
                                  "Escape" === II.key ? (II.stopPropagation(), gI()) : "Tab" === II.key && uI.current && function(II, JI) {
                                    const iI = Array.from(II.querySelectorAll(Ii.d)),
                                      pI = iI[0],
                                      rI = iI.at(-1);
                                    if (!pI || !rI) return;
                                    const mI = document.activeElement;
                                    !JI.shiftKey || mI !== pI && mI !== II ? JI.shiftKey || mI !== rI || (JI.preventDefault(), pI.focus()) : (JI.preventDefault(), rI.focus())
                                  }(uI.current, II)
                                },
                                children: [(0, PI.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, PI.jsxs)("div", {
                                    children: [(0, PI.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", iI + 1]
                                    }), (0, PI.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Ai[kI]
                                    })]
                                  }), (0, PI.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: gI,
                                    children: (0, PI.jsx)(LI, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, PI.jsx)(Em, {
                                  parts: JI,
                                  className: "DocsTextDialogPreview"
                                }), (0, PI.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === kI ? (0, PI.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, PI.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, PI.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: eI,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: II => {
                                        DI(II.target.value);
                                        const JI = em(II.target.value);
                                        null !== JI.part && mI(JI.part)
                                      }
                                    }), XI && (0, PI.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: XI
                                    })]
                                  }) : Gi[kI].map((II => {
                                    const JI = oi(xI, II.path),
                                      iI = II.isRequired ? JSON.stringify(si(xI, II.path)) === JSON.stringify(xI) : void 0 === JI;
                                    return (0, PI.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, PI.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, PI.jsx)("span", {
                                          children: II.label
                                        }), (0, PI.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: iI,
                                          "aria-label": `Reset ${II.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            mI(si(xI, II.path))
                                          },
                                          children: [(0, PI.jsx)(LI, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, PI.jsx)(km, {
                                        property: II,
                                        value: JI,
                                        fontAwesomeIcons: rI,
                                        onChange: JI => {
                                          mI(fi(xI, II.path, JI))
                                        }
                                      }), !II.isRequired && (0, PI.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", II.defaultText]
                                      })]
                                    }, II.path.join("."))
                                  }))
                                }), (0, PI.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, PI.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: EI,
                                    children: [(0, PI.jsx)(LI, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, PI.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: gI,
                                    children: "Done"
                                  })]
                                }), (0, PI.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: gm.map((II => (0, PI.jsx)("option", {
                                    value: II
                                  }, II)))
                                })]
                              })
                            });
                            return wI ? (0, MI.createPortal)(HI, wI) : HI
                          }
                          const Dm = [{
                              label: "Icon and text",
                              parts: [{
                                icon: "Pixelated Heart"
                              }, " You gained a life!"]
                            }, {
                              label: "Coloured words",
                              parts: ["Welcome to ", {
                                str: "Sky Castle",
                                style: {
                                  color: "#ffb914",
                                  fontWeight: "bold"
                                }
                              }, ", adventurer!"]
                            }, {
                              label: "Achievement",
                              parts: [{
                                icon: "fa-solid fa-trophy",
                                style: {
                                  color: "gold"
                                }
                              }, {
                                str: " Achievement unlocked: ",
                                style: {
                                  opacity: .8
                                }
                              }, {
                                str: "Master Builder",
                                style: {
                                  color: "#4f94f1",
                                  fontStyle: "italic"
                                }
                              }]
                            }, {
                              label: "Loading bar",
                              parts: ["Charging ", {
                                type: "ProgressBar",
                                progress: .65,
                                colours: ["#4f94f1", "#9be15d"]
                              }, " Press ", {
                                type: "StyledKeyBinding",
                                action: "jump"
                              }]
                            }],
                            Lm = Object.keys(Vi);

                          function Xm(II) {
                            let {
                              fontAwesomeIcons: JI
                            } = II;
                            const [iI, rI] = (0, pI.useState)(Dm[0].parts), [EI, gI] = (0, pI.useState)((() => di(Dm[0].parts))), [wI, MI] = (0, pI.useState)(null), [uI, xI] = (0, pI.useState)(!1), [kI, eI] = (0, pI.useState)(null), [DI, XI] = (0, pI.useState)(!1), [HI, qI] = (0, pI.useState)(null), hI = (0, pI.useRef)(null), ZI = di(iI);
                            (0, pI.useLayoutEffect)((() => {
                              var II;
                              if (!HI) return;
                              const JI = II => {
                                  var JI;
                                  return null === (JI = hI.current) || void 0 === JI ? void 0 : JI.querySelector(`[data-focus-key="${II}"]`)
                                },
                                iI = JI(HI.key);
                              null === (II = iI && !iI.disabled ? iI : JI(HI.fallback)) || void 0 === II || II.focus(), qI(null)
                            }), [HI]);
                            const KI = II => {
                                rI(II), gI(di(II)), MI(null)
                              },
                              yI = II => {
                                KI(iI.filter(((JI, iI) => iI !== II))), qI({
                                  key: `edit-${Math.min(II,iI.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              cI = (II, JI) => {
                                const pI = [...iI],
                                  [rI] = pI.splice(II, 1);
                                pI.splice(II + JI, 0, rI), KI(pI);
                                qI({
                                  key: `${JI<0?"up":"down"}-${II+JI}`,
                                  fallback: `edit-${II+JI}`
                                })
                              };
                            return (0, PI.jsxs)("section", {
                              ref: hI,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, PI.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, PI.jsxs)("div", {
                                  children: [(0, PI.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, PI.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, PI.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Dm.map((II => (0, PI.jsx)("button", {
                                  type: "button",
                                  className: mI()("DocsVariantChip", {
                                    Active: ZI === di(II.parts)
                                  }),
                                  onClick: () => {
                                    KI(II.parts)
                                  },
                                  children: II.label
                                }, II.label)))
                              }), (0, PI.jsx)(Em, {
                                parts: iI,
                                className: "DocsTextEditorPreview"
                              }), (0, PI.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, PI.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, PI.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, PI.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [iI.map(((II, JI) => {
                                      const pI = bi(II);
                                      return (0, PI.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, PI.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${JI}`,
                                          "aria-label": `Edit part ${JI+1}, ${Ai[pI]}`,
                                          onClick: () => {
                                            eI(JI)
                                          },
                                          children: [(0, PI.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Ai[pI]
                                          }), (0, PI.jsx)(Em, {
                                            parts: [II],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== pI && (0, PI.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: ti(II)
                                          })]
                                        }), (0, PI.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, PI.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${JI+1} up`,
                                            "data-focus-key": `up-${JI}`,
                                            disabled: 0 === JI,
                                            onClick: () => {
                                              cI(JI, -1)
                                            },
                                            children: (0, PI.jsx)(LI, {
                                              name: "chevron-up"
                                            })
                                          }), (0, PI.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${JI+1} down`,
                                            "data-focus-key": `down-${JI}`,
                                            disabled: JI === iI.length - 1,
                                            onClick: () => {
                                              cI(JI, 1)
                                            },
                                            children: (0, PI.jsx)(LI, {
                                              name: "chevron-down"
                                            })
                                          }), (0, PI.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${JI+1}`,
                                            onClick: () => {
                                              yI(JI)
                                            },
                                            children: (0, PI.jsx)(LI, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, JI)
                                    })), 0 === iI.length && (0, PI.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, PI.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: II => {
                                      "Escape" === II.key && DI && (II.stopPropagation(), XI(!1), qI({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, PI.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": DI,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        XI(!DI)
                                      },
                                      children: [(0, PI.jsx)(LI, {
                                        name: "plus"
                                      }), "Add a part", (0, PI.jsx)(LI, {
                                        name: DI ? "chevron-up" : "chevron-down"
                                      })]
                                    }), DI && (0, PI.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Lm.map((II => (0, PI.jsx)("li", {
                                        children: (0, PI.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (II => {
                                              KI([...iI, Vi[II]]), XI(!1), eI(iI.length)
                                            })(II)
                                          },
                                          children: Ai[II]
                                        })
                                      }, II)))
                                    })]
                                  })]
                                }), (0, PI.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, PI.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, PI.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": uI,
                                      onClick: () => {
                                        xI(!uI)
                                      },
                                      children: [(0, PI.jsx)(LI, {
                                        name: uI ? "check" : "pencil"
                                      }), uI ? "Done" : "Edit"]
                                    })]
                                  }), uI ? (0, PI.jsxs)(PI.Fragment, {
                                    children: [(0, PI.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: EI,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: II => {
                                        gI(II.target.value);
                                        const JI = Ri(II.target.value);
                                        MI(JI.error), JI.parts && rI(JI.parts)
                                      }
                                    }), wI && (0, PI.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: wI
                                    })]
                                  }) : (0, PI.jsx)(VI, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${ZI})`
                                  })]
                                })]
                              }), null !== kI && kI < iI.length && (0, PI.jsx)(Pm, {
                                parts: iI,
                                index: kI,
                                fontAwesomeIcons: JI,
                                onChange: II => {
                                  ((II, JI) => {
                                    KI(iI.map(((iI, pI) => pI === II ? JI : iI)))
                                  })(kI, II)
                                },
                                QV: () => {
                                  yI(kI), eI(null)
                                },
                                onClose: () => {
                                  eI(null), qI({
                                    key: `edit-${kI}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Hm = iI(7921),
                            qm = iI(7900),
                            hm = iI(7915),
                            Zm = iI(7923),
                            Km = iI(6857);
                          const ym = 40,
                            cm = 800,
                            nm = 150,
                            Cm = 8e3,
                            Fm = 2e3;

                          function Nm(II, JI) {
                            return 12 * Math.log2(JI / II)
                          }

                          function Am(II, JI) {
                            return Math.round(II * 2 ** (JI / 12) * 10) / 10
                          }

                          function Vm(II) {
                            return `${II} ms`
                          }

                          function bm(II) {
                            return `${II} st`
                          }
                          const Wm = [{
                            key: "variationSemitones",
                            label: "Word variation",
                            max: 6
                          }, {
                            key: "declineSemitones",
                            label: "Fall over a sentence",
                            max: 12
                          }, {
                            key: "questionRiseSemitones",
                            label: "Question rise",
                            max: 12
                          }, {
                            key: "exclaimLiftSemitones",
                            label: "Exclamation lift",
                            max: 12
                          }];

                          function Gm(II) {
                            let {
                              synth: JI,
                              onChange: iI
                            } = II;
                            const pI = (0, Hm.i)(JI);
                            return (0, PI.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, PI.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, PI.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, PI.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, PI.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, PI.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, PI.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Hm.e.map((II => (0, PI.jsx)("button", {
                                      type: "button",
                                      className: mI()("DocsVariantChip", {
                                        Active: JI.waveform === II
                                      }),
                                      "aria-pressed": JI.waveform === II,
                                      onClick: () => {
                                        iI({
                                          waveform: II
                                        })
                                      },
                                      children: II
                                    }, II)))
                                  })]
                                }), (0, PI.jsx)(Yr, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Nm(ym, cm),
                                  step: .1,
                                  value: Nm(ym, JI.pitchHz),
                                  format: () => `${JI.pitchHz} Hz`,
                                  onChange: II => {
                                    iI({
                                      pitchHz: Am(ym, II)
                                    })
                                  }
                                }), (0, PI.jsx)(Yr, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: JI.syllableMs,
                                  format: Vm,
                                  onChange: II => {
                                    iI({
                                      syllableMs: II
                                    })
                                  }
                                }), (0, PI.jsx)(Yr, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: JI.volume,
                                  onChange: II => {
                                    iI({
                                      volume: II
                                    })
                                  }
                                })]
                              }), (0, PI.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, PI.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, PI.jsx)(Yr, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: JI.durationMs,
                                  format: Vm,
                                  onChange: II => {
                                    iI({
                                      durationMs: II
                                    })
                                  }
                                }), (0, PI.jsx)(Yr, {
                                  label: "Fade in",
                                  min: 0,
                                  max: pI.durationMs,
                                  step: 1,
                                  value: pI.attackMs,
                                  format: Vm,
                                  onChange: II => {
                                    iI({
                                      attackMs: II
                                    })
                                  }
                                }), (0, PI.jsx)(Yr, {
                                  label: "Fade out",
                                  min: 0,
                                  max: pI.durationMs - pI.attackMs,
                                  step: 1,
                                  value: pI.releaseMs,
                                  format: Vm,
                                  onChange: II => {
                                    iI({
                                      releaseMs: II
                                    })
                                  }
                                }), (0, PI.jsx)(Yr, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: JI.glideSemitones,
                                  format: bm,
                                  onChange: II => {
                                    iI({
                                      glideSemitones: II
                                    })
                                  }
                                }), (0, PI.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, PI.jsx)(Km.b, {
                                    checked: null !== JI.lowpassHz,
                                    onChange: II => {
                                      iI({
                                        lowpassHz: II.target.checked ? Fm : null
                                      })
                                    }
                                  }), (0, PI.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== JI.lowpassHz && (0, PI.jsx)(Yr, {
                                  label: "Filter",
                                  min: 0,
                                  max: Nm(nm, Cm),
                                  step: .1,
                                  value: Nm(nm, JI.lowpassHz),
                                  format: () => `${JI.lowpassHz} Hz`,
                                  onChange: II => {
                                    iI({
                                      lowpassHz: Am(nm, II)
                                    })
                                  }
                                })]
                              }), (0, PI.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, PI.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Wm.map((II => {
                                  let {
                                    key: pI,
                                    label: rI,
                                    max: mI
                                  } = II;
                                  return (0, PI.jsx)(Yr, {
                                    label: rI,
                                    min: 0,
                                    max: mI,
                                    step: .1,
                                    value: JI.intonation[pI],
                                    format: bm,
                                    onChange: II => {
                                      iI({
                                        intonation: {
                                          ...JI.intonation,
                                          [pI]: II
                                        }
                                      })
                                    }
                                  }, pI)
                                }))]
                              })]
                            })
                          }
                          const jm = Object.keys(Hm.g),
                            om = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function fm(II) {
                            var JI;
                            const iI = JSON.stringify((0, Hm.i)(II));
                            return null !== (JI = jm.find((II => JSON.stringify((0, Hm.i)(Hm.g[II])) === iI))) && void 0 !== JI ? JI : null
                          }

                          function sm(II) {
                            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof II || null === II) return JSON.stringify(II);
                            return `{\n${Object.entries(II).map((II=>{let[iI,pI]=II;return`${JI}    ${iI}: ${sm(pI,`${JI}    `)},`})).join("\n")}\n${JI}}`
                          }

                          function tm(II, JI, iI) {
                            const pI = fm(II),
                              rI = [`    line: ${JSON.stringify(JI)},`];
                            return iI && rI.push(`    speakerName: ${JSON.stringify(iI)},`), rI.push("    voice,"), `const voice = ${pI?JSON.stringify(pI):sm((0,Hm.i)(II))}\n\napi.setClientOption(playerId, "dialogue", {\n${rI.join("\n")}\n})`
                          }
                          const Sm = 400,
                            Tm = 90;
                          let dm = null;

                          function am(II, JI, iI) {
                            return dm ??= new AudioContext, dm.resume(), (0, Zm.b)(dm, dm.destination, II, JI, iI, (() => {}))
                          }

                          function Om() {
                            const [II, JI] = (0, pI.useState)(Hm.g.regular), [iI, rI] = (0, pI.useState)(om[0]), [EI, gI] = (0, pI.useState)("Innkeeper"), [wI, MI] = (0, pI.useState)(0), uI = Jr((II => II.volume)), xI = (0, pI.useRef)(null), kI = (0, pI.useRef)(0), eI = (0, pI.useRef)(0), DI = () => {
                              var II;
                              null === (II = xI.current) || void 0 === II || II.call(xI), xI.current = null
                            };
                            (0, pI.useEffect)((() => () => {
                              var II;
                              null === (II = xI.current) || void 0 === II || II.call(xI), window.clearTimeout(kI.current)
                            }), []);
                            const XI = (0, pI.useMemo)((() => ({
                                line: iI,
                                speakerName: EI || void 0,
                                voice: II
                              })), [iI, EI, II]),
                              HI = (0, pI.useRef)(XI);
                            HI.current = XI;
                            const hI = fm(II),
                              ZI = II => {
                                window.clearTimeout(kI.current), DI();
                                const {
                                  plan: JI,
                                  synth: iI
                                } = (0, hm.e)(II);
                                iI && (xI.current = am(iI, JI.blips, uI)), MI((II => II + 1))
                              },
                              KI = tm(II, iI, EI);
                            return (0, PI.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, PI.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, PI.jsxs)("div", {
                                  children: [(0, PI.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, PI.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, PI.jsx)(qI, {
                                  text: KI,
                                  label: "Copy code"
                                })]
                              }), (0, PI.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [jm.map((II => (0, PI.jsx)("button", {
                                  type: "button",
                                  className: mI()("DocsVariantChip", {
                                    Active: hI === II
                                  }),
                                  "aria-pressed": hI === II,
                                  onClick: () => {
                                    (II => {
                                      const iI = Hm.g[II];
                                      JI(iI), ZI({
                                        ...XI,
                                        voice: iI
                                      })
                                    })(II)
                                  },
                                  children: II
                                }, II))), !hI && (0, PI.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, PI.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, PI.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, PI.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, PI.jsx)(qm.d, {
                                      display: XI
                                    }, wI)
                                  }), (0, PI.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: II => {
                                      II.preventDefault(), ZI(XI)
                                    },
                                    children: [(0, PI.jsx)("input", {
                                      value: iI,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: II => {
                                        rI(II.target.value)
                                      }
                                    }), (0, PI.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, PI.jsx)(LI, {
                                        name: "play"
                                      }), (0, PI.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, PI.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: om.map((II => (0, PI.jsx)("button", {
                                      type: "button",
                                      className: mI()("DocsVariantChip", {
                                        Active: iI === II
                                      }),
                                      onClick: () => {
                                        var JI;
                                        rI(JI = II), ZI({
                                          ...XI,
                                          line: JI
                                        })
                                      },
                                      children: II
                                    }, II)))
                                  }), (0, PI.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, PI.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, PI.jsx)("input", {
                                      value: EI,
                                      placeholder: "No name",
                                      onChange: II => {
                                        gI(II.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, PI.jsx)(Gm, {
                                  synth: II,
                                  onChange: iI => {
                                    const pI = {
                                      ...II,
                                      ...iI
                                    };
                                    JI(pI);
                                    const rI = {
                                        ...XI,
                                        voice: pI
                                      },
                                      mI = performance.now();
                                    if (mI - eI.current >= Tm) {
                                      eI.current = mI, DI();
                                      const II = (0, hm.e)(rI).plan.blips[0];
                                      II && (xI.current = am((0, Hm.i)(pI), [{
                                        ...II,
                                        atMs: 0
                                      }], uI))
                                    }
                                    window.clearTimeout(kI.current), kI.current = window.setTimeout((() => {
                                      ZI(HI.current)
                                    }), Sm)
                                  }
                                })]
                              }), (0, PI.jsx)(VI, {
                                code: KI,
                                lang: "ts"
                              })]
                            })
                          }
                          var Ym = iI(7935);
                          const Rm = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            Qm = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Um = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${Qm}`, "g"), Ym.j],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, Ym.j]
                            ];

                          function lm(II) {
                            return `${II.pageId}#${II.anchor}`
                          }
                          let zm, Bm, IE;

                          function JE(II) {
                            const JI = (0, bI.i)(II),
                              iI = new Set;
                            for (const [, , pI] of JI.matchAll(bI.d)) {
                              const II = pI.startsWith("#") ? NJ(pI) : null,
                                JI = II ? lm({
                                  pageId: II.page.id,
                                  anchor: II.anchor
                                }) : null;
                              null !== JI && (zm || (zm = new Set(KJ.flatMap((II => DJ(II.layout) ? CJ(II).sections.map((JI => lm({
                                pageId: II.id,
                                anchor: JI.heading.anchor
                              }))) : [])))), zm).has(JI) && iI.add(JI)
                            }
                            for (const [, , pI] of JI.matchAll(Rm)) {
                              const II = BJ(pI);
                              II && iI.add(lm(II))
                            }
                            return iI
                          }

                          function iE(II, JI) {
                            const iI = new Set,
                              pI = function(II) {
                                return II.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(II);
                            for (const [, rI] of pI.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) iI.add(rI);
                            for (const [rI, mI] of Um)
                              for (const [, II] of(0, Ym.f)(pI, rI, mI)) JI.has(II) && iI.add(II);
                            return iI
                          }

                          function pE(II, JI, iI, pI) {
                            const rI = II.get(JI);
                            rI ? !pI && rI.some((II => II.pageId === iI.pageId)) || rI.push(iI) : II.set(JI, [iI])
                          }
                          const rE = /^[A-Za-z_$][\w$]*$/;

                          function mE(II) {
                            return rE.test(II.name) ? II.name : "options"
                          }

                          function EE(II, JI) {
                            const iI = II.params.map(mE).join(", ");
                            return JI ? `${II.name} = (${iI}) => {\n\t\n}` : `api.${II.name}(${iI})`
                          }

                          function gE(II) {
                            let {
                              method: JI,
                              isCallback: iI
                            } = II;
                            return (0, PI.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, PI.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [iI ? (0, PI.jsxs)(PI.Fragment, {
                                  children: [(0, PI.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: JI.name
                                  }), (0, PI.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, PI.jsxs)(PI.Fragment, {
                                  children: [(0, PI.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, PI.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: JI.name
                                  }), (0, PI.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), JI.params.map(((II, iI) => (0, PI.jsxs)(pI.Fragment, {
                                  children: [iI > 0 && (0, PI.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, PI.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${JI.name}-${mE(II)}`,
                                    children: II.name
                                  })]
                                }, II.name))), (0, PI.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: iI ? ") => " : ")"
                                }), iI && !JI.returns && (0, PI.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), JI.returns && JI.returns.type && (0, PI.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!iI && (0, PI.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, PI.jsx)(Di, {
                                  type: JI.returns.type
                                })]
                              })]
                            })
                          }

                          function wE(II) {
                            let {
                              title: JI,
                              references: iI
                            } = II;
                            const rI = (0, pI.useContext)(Ji);
                            return (0, PI.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, PI.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: JI
                              }), iI.map((II => (0, PI.jsx)(EI.d, {
                                to: VJ(rI, cJ(II.pageId), II.anchor),
                                children: II.label
                              }, `${II.pageId}#${II.anchor}`)))]
                            })
                          }

                          function ME(II) {
                            var JI, iI;
                            let {
                              pageId: pI,
                              anchor: rI
                            } = II;
                            const mI = lm({
                                pageId: pI,
                                anchor: rI
                              }),
                              EI = null !== (JI = function() {
                                if (!IE) {
                                  IE = new Map;
                                  const pI = new Set(KJ.filter((II => "callbacks" === II.layout)).flatMap((II => CJ(II).sections.map((II => II.heading.text)))));
                                  for (const rI of KJ)
                                    if (("article" === rI.layout || "snippets" === rI.layout) && "codeApi" === rI.section)
                                      for (const mI of (0, bI.w)(CJ(rI)))
                                        for (const {
                                            code: EI
                                          }
                                          of(0, bI.l)(mI.blocks))
                                          for (const gI of iE(EI, pI)) {
                                            const pI = zJ().get(gI);
                                            if (pI) {
                                              var II, JI, iI;
                                              const EI = {
                                                pageId: rI.id,
                                                anchor: null !== (II = null === (JI = mI.heading) || void 0 === JI ? void 0 : JI.anchor) && void 0 !== II ? II : "",
                                                label: null !== (iI = rI.navTitle) && void 0 !== iI ? iI : rI.title
                                              };
                                              pE(IE, lm(pI), EI, !1)
                                            }
                                          }
                                }
                                return IE
                              }().get(mI)) && void 0 !== JI ? JI : [],
                              gI = null !== (iI = function() {
                                if (!Bm) {
                                  Bm = new Map;
                                  const II = cJ("changelog");
                                  for (const JI of CJ(II).sections) {
                                    const iI = new Set(JI.blocks.flatMap((II => [...JE(II)])));
                                    for (const pI of iI) {
                                      const iI = {
                                        pageId: II.id,
                                        anchor: JI.heading.anchor,
                                        label: JI.heading.text
                                      };
                                      pE(Bm, pI, iI, !0)
                                    }
                                  }
                                }
                                return Bm
                              }().get(mI)) && void 0 !== iI ? iI : [];
                            return 0 === EI.length && 0 === gI.length ? null : (0, PI.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [EI.length > 0 && (0, PI.jsx)(wE, {
                                title: "Used in",
                                references: EI
                              }), gI.length > 0 && (0, PI.jsx)(wE, {
                                title: "Changelog",
                                references: gI
                              })]
                            })
                          }

                          function uE(II) {
                            let {
                              method: JI,
                              pageId: iI,
                              anchor: pI,
                              isCallback: rI
                            } = II;
                            const mI = rI ? void 0 : QJ().get(JI.name),
                              EI = JI.description.length > 0 || null === mI || void 0 === mI || !mI.description ? JI.description : (0, bI.C)(mI.description);
                            return (0, PI.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, PI.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, PI.jsx)(Bi, {
                                  level: 2,
                                  text: JI.name,
                                  anchor: pI,
                                  className: "DocsCardTitle"
                                }), (0, PI.jsx)(qI, {
                                  text: EE(JI, rI),
                                  label: rI ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, PI.jsx)(gE, {
                                method: JI,
                                isCallback: rI
                              }), mI && null !== mI.deprecation && (0, PI.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, PI.jsx)("strong", {
                                  children: "Deprecated"
                                }), mI.deprecation && (0, PI.jsxs)(PI.Fragment, {
                                  children: [": ", (0, PI.jsx)(ki, {
                                    text: (gI = mI.deprecation, (0, Ym.p)(gI, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, Ym.i)("`\\w"), (II => {
                                      let [JI] = II;
                                      return zJ().has(JI) ? `\`${JI}\`` : JI
                                    })))
                                  })]
                                })]
                              }), EI.length > 0 && (0, PI.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, PI.jsx)(pp, {
                                  blocks: EI
                                })
                              }), JI.params.length > 0 && (0, PI.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, PI.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, PI.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: JI.params.map((II => (0, PI.jsxs)("div", {
                                    id: `${JI.name}-${mE(II)}`,
                                    className: "DocsParam",
                                    children: [(0, PI.jsxs)("dt", {
                                      children: [(0, PI.jsx)("code", {
                                        className: "DocsParamName",
                                        children: II.name
                                      }), (0, PI.jsx)(Di, {
                                        type: II.type
                                      })]
                                    }), II.description && (0, PI.jsx)("dd", {
                                      children: (0, PI.jsx)(ki, {
                                        text: II.description
                                      })
                                    })]
                                  }, II.name)))
                                })]
                              }), JI.returns && (JI.returns.type || JI.returns.description.length > 0) && (0, PI.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, PI.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, PI.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [JI.returns.type && (0, PI.jsx)(Di, {
                                    type: JI.returns.type
                                  }), JI.returns.description.length > 0 && (0, PI.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, PI.jsx)(pp, {
                                      blocks: JI.returns.description
                                    })
                                  })]
                                })]
                              }), (0, PI.jsx)(ME, {
                                pageId: iI,
                                anchor: pI
                              })]
                            });
                            var gI
                          }

                          function xE(II) {
                            var JI;
                            return null !== II.defaultValue && "undefined" !== II.defaultValue ? II.defaultValue : null !== (JI = II.example) && void 0 !== JI ? JI : "value"
                          }

                          function kE(II) {
                            let {
                              setting: JI,
                              pageId: iI,
                              anchor: pI,
                              setterSnippet: rI
                            } = II;
                            const mI = null === JI.defaultValue ? null : gi(JI.defaultValue);
                            return (0, PI.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, PI.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, PI.jsx)(Bi, {
                                  level: 2,
                                  text: JI.name,
                                  anchor: pI,
                                  className: "DocsCardTitle"
                                }), (0, PI.jsx)(qI, {
                                  text: rI(JI.name, xE(JI)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, PI.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, PI.jsxs)("div", {
                                  children: [(0, PI.jsx)("dt", {
                                    children: "Type"
                                  }), (0, PI.jsx)("dd", {
                                    children: (0, PI.jsx)(Di, {
                                      type: JI.type
                                    })
                                  })]
                                }), null !== JI.defaultValue && (0, PI.jsxs)("div", {
                                  children: [(0, PI.jsx)("dt", {
                                    children: "Default"
                                  }), (0, PI.jsx)("dd", {
                                    children: (0, PI.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [mI && (0, PI.jsx)(wi, {
                                        colour: mI
                                      }), JI.defaultValue]
                                    })
                                  })]
                                }), null !== JI.example && (0, PI.jsxs)("div", {
                                  children: [(0, PI.jsx)("dt", {
                                    children: "Example"
                                  }), (0, PI.jsx)("dd", {
                                    children: (0, PI.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: JI.example
                                    })
                                  })]
                                })]
                              }), JI.description.length > 0 && (0, PI.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, PI.jsx)(pp, {
                                  blocks: JI.description
                                })
                              }), (0, PI.jsx)(ME, {
                                pageId: iI,
                                anchor: pI
                              })]
                            })
                          }

                          function eE(II) {
                            let {
                              section: JI
                            } = II;
                            return (0, PI.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, PI.jsx)(Bi, {
                                level: 2,
                                text: JI.heading.text,
                                anchor: JI.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, PI.jsx)("div", {
                                className: "DocsProse",
                                children: (0, PI.jsx)(pp, {
                                  blocks: JI.blocks
                                })
                              })]
                            })
                          }

                          function PE(II) {
                            let {
                              section: JI
                            } = II;
                            return (0, PI.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, PI.jsx)(Bi, {
                                level: JI.heading.level,
                                text: JI.heading.text,
                                anchor: JI.heading.anchor
                              }), (0, PI.jsx)(pp, {
                                blocks: JI.blocks
                              })]
                            })
                          }
                          var DE = iI(2428);

                          function LE(II) {
                            let {
                              action: JI,
                              detail: iI
                            } = II;
                            return (0, PI.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [JI, (0, PI.jsx)("span", {
                                className: "DocsActionDetail",
                                children: iI
                              })]
                            })
                          }

                          function XE(II) {
                            let {
                              label: JI,
                              fileName: iI,
                              detail: pI,
                              blob: rI
                            } = II;
                            return (0, PI.jsx)(LE, {
                              action: (0, PI.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, DE.e)(rI(), iI)
                                },
                                "aria-label": `Download ${iI}`,
                                children: [(0, PI.jsx)(LI, {
                                  name: "layers"
                                }), (0, PI.jsx)("span", {
                                  children: JI
                                })]
                              }),
                              detail: (0, PI.jsxs)(PI.Fragment, {
                                children: [(0, PI.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: iI
                                }), pI && (0, PI.jsx)("span", {
                                  children: pI
                                })]
                              })
                            })
                          }

                          function HE(II) {
                            let {
                              title: JI,
                              downloads: iI
                            } = II;
                            return (0, PI.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, PI.jsx)(Bi, {
                                level: 2,
                                text: JI,
                                anchor: (0, bI.v)(JI)
                              }), iI.map((II => (0, PI.jsx)(XE, {
                                label: II.name,
                                fileName: II.fileName,
                                detail: II.detail,
                                blob: II.blob
                              }, II.fileName)))]
                            })
                          }

                          function qE() {
                            const [II, JI] = (0, pI.useState)(null), [rI, mI] = (0, pI.useState)(!1);
                            return (0, pI.useEffect)((() => {
                              let II = !1;
                              return iI.e(171).then((() => iI(43146))).then((iI => {
                                const pI = iI.getShaderKitDownloads();
                                II || JI(pI)
                              })).catch((JI => {
                                console.error("Could not load the shader pack downloads", JI), II || mI(!0)
                              })), () => {
                                II = !0
                              }
                            }), []), rI ? (0, PI.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : II ? (0, PI.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, PI.jsx)(HE, {
                                title: "Packs",
                                downloads: II.packs
                              }), (0, PI.jsx)(HE, {
                                title: "Presets",
                                downloads: II.presets
                              }), (0, PI.jsx)(HE, {
                                title: "API files",
                                downloads: II.apiFiles
                              })]
                            }) : (0, PI.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var hE = iI(7938);

                          function ZE() {
                            return (0, PI.jsx)(LE, {
                              action: (0, PI.jsxs)(EI.d, {
                                className: "DocsActionButton",
                                to: hE.Y,
                                children: [(0, PI.jsx)(LI, {
                                  name: "sparkle"
                                }), (0, PI.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function KE() {
                            const II = OI(),
                              JI = ur(),
                              [iI, rI] = (0, pI.useState)(Zr),
                              EI = (0, pI.useMemo)((() => II.map((II => II.name))), [II]),
                              {
                                filter: gI,
                                setFilter: wI,
                                targetName: MI
                              } = hr(EI, YI),
                              uI = gI.trim().toLowerCase(),
                              xI = (0, pI.useMemo)((() => uI ? II.filter((II => [II.name, II.file, II.blocks].some((II => II.toLowerCase().includes(uI))))) : II), [II, uI]);
                            return (0, PI.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, PI.jsx)(XE, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([tI], {
                                  type: "text/markdown"
                                })
                              }), (0, PI.jsx)(Mp, {
                                className: "DocsFilterBar",
                                value: gI,
                                placeholder: `Search ${II.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: II => {
                                  wI(II), rI(Zr)
                                },
                                count: uI ? {
                                  visible: xI.length,
                                  total: II.length
                                } : null
                              }), (0, PI.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: xI.slice(0, iI).map((II => {
                                  var iI;
                                  const pI = null !== (iI = null === JI || void 0 === JI ? void 0 : JI.getBlockTextureUrl(II.file)) && void 0 !== iI ? iI : null;
                                  return (0, PI.jsxs)("div", {
                                    id: YI(II.name),
                                    className: mI()("DocsCatalogueTile", {
                                      Linked: II.name === MI
                                    }),
                                    children: [(0, PI.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: pI && (0, PI.jsx)(yr, {
                                        src: pI
                                      })
                                    }), (0, PI.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: II.name,
                                      children: [(0, PI.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: SI
                                      }), II.name.slice(SI.length)]
                                    }), (0, PI.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [II.file, II.frames && ` (${II.frames})`]
                                    }), II.blocks && (0, PI.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: II.blocks
                                    }), (0, PI.jsx)(qI, {
                                      text: II.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, II.name)
                                }))
                              }), xI.length > iI && (0, PI.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  rI(xI.length)
                                },
                                children: ["Show all ", xI.length]
                              }), 0 === xI.length && (0, PI.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function yE(II) {
                            let {
                              section: JI,
                              query: iI
                            } = II;
                            const {
                              intro: pI
                            } = pJ(JI);
                            return (0, PI.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, PI.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, PI.jsx)(Bi, {
                                  level: JI.heading.level,
                                  text: JI.heading.text,
                                  anchor: JI.heading.anchor
                                }), (!iI || rJ("", pI, iI)) && (0, PI.jsx)(pp, {
                                  blocks: pI
                                })]
                              }), mJ(JI, iI).map((II => (0, PI.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, PI.jsx)(Bi, {
                                  level: 3,
                                  text: II.heading.text,
                                  anchor: II.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, PI.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, PI.jsx)(pp, {
                                    blocks: II.blocks
                                  })
                                })]
                              }, II.heading.anchor)))]
                            })
                          }
                          const cE = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function nE(II) {
                            var JI, iI;
                            return null !== (JI = null === (iI = II.cardKind) || void 0 === iI ? void 0 : iI.many) && void 0 !== JI ? JI : cE[II.layout]
                          }

                          function CE(II, JI, iI) {
                            return "wgsl" !== II.layout ? JI.length : JI.reduce(((II, JI) => II + mJ(JI, iI).length), 0)
                          }

                          function FE(II) {
                            let {
                              page: JI,
                              section: iI,
                              query: pI
                            } = II;
                            if ("wgsl" === JI.layout) return (0, PI.jsx)(yE, {
                              section: iI,
                              query: pI
                            });
                            if ("methods" === JI.layout || "callbacks" === JI.layout) return (0, PI.jsx)(uE, {
                              method: Pp(iI),
                              pageId: JI.id,
                              anchor: iI.heading.anchor,
                              isCallback: "callbacks" === JI.layout
                            });
                            if ("settings" === JI.layout) {
                              const II = function(II) {
                                const JI = {
                                  name: II.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const pI of II.blocks) {
                                  var iI;
                                  if (ep(pI)) continue;
                                  const II = "paragraph" === pI.kind ? pI.text.match(Dp) : null;
                                  if (!II) {
                                    JI.description.push(pI);
                                    continue
                                  }
                                  const rI = null !== (iI = kp(II[2])) && void 0 !== iI ? iI : II[2];
                                  "Type" === II[1] ? JI.type = rI : "Default" === II[1] ? JI.defaultValue = rI : "" !== rI && (JI.example = rI)
                                }
                                return JI.type ? JI : null
                              }(iI);
                              if (II) return (0, PI.jsx)(kE, {
                                setting: II,
                                pageId: JI.id,
                                anchor: iI.heading.anchor,
                                setterSnippet: JI.setterSnippet
                              })
                            }
                            return "snippets" === JI.layout ? (0, PI.jsx)(eE, {
                              section: iI
                            }) : "changelog" === JI.layout ? (0, PI.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, PI.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, PI.jsx)(Bi, {
                                  level: 2,
                                  text: iI.heading.text,
                                  anchor: iI.heading.anchor
                                })
                              }), (0, PI.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, PI.jsx)(pp, {
                                  blocks: Lp(iI.blocks)
                                })
                              })]
                            }) : JI.gallery ? (0, PI.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, PI.jsx)(Bi, {
                                level: iI.heading.level,
                                text: iI.heading.text,
                                anchor: iI.heading.anchor
                              }), (0, PI.jsx)(Xr, {
                                kind: JI.gallery,
                                content: CJ(JI),
                                blocks: iI.blocks
                              })]
                            }) : (0, PI.jsx)(PE, {
                              section: iI
                            })
                          }

                          function NE(II) {
                            var JI;
                            let {
                              page: iI,
                              onTocChange: rI
                            } = II;
                            const mI = CJ(iI),
                              [EI, gI] = (0, pI.useState)(""),
                              wI = "article" !== iI.layout,
                              MI = Ep(iI.gallery) ? iI.gallery : null,
                              uI = null !== MI,
                              xI = EI.trim().toLowerCase(),
                              kI = (0, pI.useRef)(null),
                              eI = (0, pI.useCallback)((II => {
                                var JI;
                                null === (JI = kI.current) || void 0 === JI || JI.preview(II)
                              }), []),
                              DI = (0, pI.useMemo)((() => {
                                if (!iI.hasParticlePlayground) return [];
                                const II = hp(mI.intro).find((II => "names" === II.kind && !II.names.some((II => null !== Ap(II.name)))));
                                return "names" === (null === II || void 0 === II ? void 0 : II.kind) ? II.names.map((II => II.name)) : []
                              }), [iI, mI]),
                              LI = (0, pI.useMemo)((() => {
                                if (!iI.hasTextPlayground) return [];
                                const II = mI.sections.flatMap((II => II.blocks.flatMap((II => {
                                  var JI;
                                  return (null !== (JI = qp(II)) && void 0 !== JI ? JI : []).flatMap((II => Ni(II.name) ? [II.name] : []))
                                }))));
                                return [...new Set(II)]
                              }), [iI, mI]),
                              XI = (0, pI.useMemo)((() => xI ? mI.sections.filter((II => rJ(II.heading.text, II.blocks, xI))) : mI.sections), [mI, xI]),
                              HI = (0, pI.useMemo)((() => function(II, JI) {
                                let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return II.hasTextureCatalogue ? [] : "wgsl" === II.layout ? JI.flatMap((II => {
                                  const JI = mJ(II, iI).map((II => ({
                                    anchor: II.heading.anchor,
                                    text: II.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: II.heading.anchor,
                                    text: II.heading.text,
                                    level: 2
                                  }, ...JI]
                                })) : "article" !== II.layout ? JI.map((II => ({
                                  anchor: II.heading.anchor,
                                  text: II.heading.text,
                                  level: 2
                                }))) : JI.flatMap((II => {
                                  const JI = II.blocks.flatMap((II => "heading" === II.kind && 3 === II.level ? [{
                                    anchor: II.anchor,
                                    text: II.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: II.heading.anchor,
                                    text: II.heading.text,
                                    level: 2
                                  }, ...JI]
                                }))
                              }(iI, XI, xI)), [iI, XI, xI]),
                              qI = CE(iI, mI.sections, ""),
                              hI = null !== (JI = iI.childPageIds) && void 0 !== JI ? JI : iI.cardPageIds;
                            return (0, pI.useEffect)((() => {
                              rI(HI)
                            }), [HI, rI]), (0, PI.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, PI.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, PI.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: mI.title || iI.title
                                }), (0, PI.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: iI.summary
                                }), (0, PI.jsx)(dr, {
                                  page: iI
                                }), wI && (0, PI.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, PI.jsxs)("span", {
                                    children: [(0, PI.jsx)("strong", {
                                      children: qI
                                    }), " ", nE(iI)]
                                  })
                                })]
                              }), "" === iI.slug && (0, PI.jsx)(qr, {}), MI && (0, PI.jsx)(cr, {
                                kind: MI
                              }, MI), iI.hasParticlePlayground && (0, PI.jsx)(Jm, {
                                ref: kI,
                                textures: DI
                              }), !uI && mI.intro.length > 0 && (0, PI.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: iI.gallery ? (0, PI.jsx)(wr.Provider, {
                                  value: iI.hasParticlePlayground ? eI : null,
                                  children: (0, PI.jsx)(Xr, {
                                    kind: iI.gallery,
                                    content: mI,
                                    blocks: mI.intro
                                  })
                                }) : (0, PI.jsx)(pp, {
                                  blocks: Lp(mI.intro)
                                })
                              }), iI.hasShaderPackBrowse && (0, PI.jsx)(ZE, {}), iI.hasTextPlayground && (0, PI.jsx)(Xm, {
                                fontAwesomeIcons: LI
                              }), iI.hasVoicePlayground && (0, PI.jsx)(Om, {}), hI && (0, PI.jsx)(qr, {
                                cards: hI.map((II => ({
                                  pageId: II
                                }))),
                                label: iI.title
                              }), iI.hasTextureCatalogue && (0, PI.jsx)(KE, {}), iI.hasShaderDownloads && (0, PI.jsx)(qE, {}), wI && (0, PI.jsx)(Mp, {
                                className: "DocsFilterBar",
                                value: EI,
                                placeholder: `Filter ${qI} ${nE(iI)}\u2026`,
                                label: `Filter ${nE(iI)}`,
                                onChange: gI,
                                count: xI ? {
                                  visible: CE(iI, XI, xI),
                                  total: qI
                                } : null
                              }), !uI && !iI.hasTextureCatalogue && (0, PI.jsxs)("div", {
                                className: `DocsSections Layout-${iI.layout}`,
                                children: [XI.map((II => (0, PI.jsx)(FE, {
                                  page: iI,
                                  section: II,
                                  query: xI
                                }, II.heading.anchor))), xI && 0 === XI.length && (0, PI.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", nE(iI), " match \u201c", EI, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const AE = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function VE(II) {
                            let {
                              entry: JI,
                              isActive: iI,
                              onNavigate: pI,
                              label: rI,
                              children: EI
                            } = II;
                            return (0, PI.jsx)("a", {
                              href: `#${JI.anchor}`,
                              "aria-label": rI,
                              className: mI()(`Level${JI.level}`, {
                                Active: iI
                              }),
                              "aria-current": iI ? "location" : void 0,
                              onClick: II => {
                                II.preventDefault(), pI(JI.anchor)
                              },
                              children: EI
                            })
                          }

                          function bE(II) {
                            let {
                              toc: JI,
                              activeAnchor: iI,
                              onNavigate: rI
                            } = II;
                            const EI = Math.max(0, JI.findIndex((II => II.anchor === iI))),
                              gI = (0, pI.useRef)(null),
                              wI = (0, pI.useRef)(!1);
                            (0, pI.useEffect)((() => {
                              var II, iI;
                              const pI = null === (II = gI.current) || void 0 === II ? void 0 : II.closest(".DocsToc"),
                                rI = null === (iI = gI.current) || void 0 === iI ? void 0 : iI.querySelector(".DocsTimelineNotch.Active");
                              if (!pI || !rI) return;
                              let mI = 0;
                              if (EI === JI.length - 1) mI = pI.scrollHeight;
                              else if (EI > 0) {
                                const II = pI.getBoundingClientRect(),
                                  JI = rI.getBoundingClientRect();
                                mI = pI.scrollTop + JI.top + JI.height / 2 - (II.top + pI.clientHeight / 2)
                              }
                              pI.scrollTo({
                                top: mI,
                                behavior: wI.current ? "smooth" : "auto"
                              }), wI.current = !0
                            }), [EI, JI.length]);
                            const MI = [];
                            return JI.forEach(((II, JI) => {
                              var iI, pI, rI;
                              const mI = function(II) {
                                  const JI = II.trim().match(AE);
                                  return JI ? {
                                    day: JI[1],
                                    month: `${JI[2]} ${JI[3]}`
                                  } : null
                                }(II.text),
                                EI = null !== (iI = null === mI || void 0 === mI ? void 0 : mI.month) && void 0 !== iI ? iI : null;
                              null !== EI && (null === (pI = MI.at(-1)) || void 0 === pI ? void 0 : pI.month) === EI || MI.push({
                                month: EI,
                                entries: []
                              }), MI.at(-1).entries.push({
                                entry: II,
                                day: null !== (rI = null === mI || void 0 === mI ? void 0 : mI.day) && void 0 !== rI ? rI : null,
                                index: JI
                              })
                            })), (0, PI.jsx)("ol", {
                              ref: gI,
                              className: "DocsTimeline",
                              children: MI.map((II => {
                                let {
                                  month: JI,
                                  entries: iI
                                } = II;
                                return (0, PI.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [JI && (0, PI.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: JI
                                  }), (0, PI.jsx)("ol", {
                                    children: iI.map((II => {
                                      let {
                                        entry: JI,
                                        day: iI,
                                        index: pI
                                      } = II;
                                      return (0, PI.jsx)("li", {
                                        className: mI()("DocsTimelineNotch", {
                                          Passed: pI < EI,
                                          Active: pI === EI
                                        }),
                                        children: (0, PI.jsx)(VE, {
                                          entry: JI,
                                          isActive: pI === EI,
                                          onNavigate: rI,
                                          label: JI.text,
                                          children: (0, PI.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== iI && void 0 !== iI ? iI : JI.text
                                          })
                                        })
                                      }, JI.anchor)
                                    }))
                                  })]
                                }, iI[0].entry.anchor)
                              }))
                            })
                          }

                          function WE(II) {
                            let {
                              isChangelog: JI,
                              toc: iI,
                              activeAnchor: pI,
                              onNavigate: rI
                            } = II;
                            return 0 === iI.length ? null : (0, PI.jsxs)(PI.Fragment, {
                              children: [(0, PI.jsx)("div", {
                                className: "DocsTocTitle",
                                children: JI ? "Updates" : "On this page"
                              }), JI ? (0, PI.jsx)(bE, {
                                toc: iI,
                                activeAnchor: pI,
                                onNavigate: rI
                              }) : (0, PI.jsx)("ul", {
                                children: iI.map((II => (0, PI.jsx)("li", {
                                  children: (0, PI.jsx)(VE, {
                                    entry: II,
                                    isActive: II.anchor === pI,
                                    onNavigate: rI,
                                    children: II.text.replace(/`/g, "")
                                  })
                                }, II.anchor)))
                              })]
                            })
                          }
                          const GE = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            jE = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            oE = 20,
                            fE = 10,
                            sE = 40,
                            tE = 120,
                            SE = new Map;

                          function TE(II) {
                            if (II.hasTextureCatalogue) return OI().map((JI => ({
                              page: II,
                              anchor: YI(JI.name),
                              title: JI.name,
                              kind: "Texture",
                              text: JI.blocks,
                              listedUnder: II.title
                            })));
                            const JI = II.gallery;
                            if (!JI) return [];
                            if (Ep(JI)) return function(II) {
                              return wp(II).entries.map((II => II.name))
                            }(JI).map((iI => ({
                              page: II,
                              anchor: Kp(JI, iI),
                              title: iI,
                              kind: jE[JI],
                              text: "",
                              listedUnder: II.title
                            })));
                            const iI = CJ(II);
                            return (0, bI.w)(iI).flatMap((pI => {
                              const rI = pI.heading ? `${II.title} \u203a ${pI.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : II.title;
                              return cp(JI, iI, pI.blocks).flatMap((iI => "names" !== iI.kind ? [] : iI.names.map((pI => {
                                const mI = iI.isSongs ? "Song" : jE[JI];
                                return {
                                  page: II,
                                  anchor: pI.anchor,
                                  title: pI.name,
                                  kind: mI,
                                  text: "",
                                  listedUnder: rI
                                }
                              }))))
                            }))
                          }

                          function dE(II) {
                            return II.filter((II => "paragraph" === II.kind)).map(bI.i).join(" ").replace(/[`*]/g, "")
                          }

                          function aE(II) {
                            return CJ(II).sections.flatMap((JI => pJ(JI).cards.map((JI => {
                              var iI, pI;
                              return {
                                page: II,
                                anchor: JI.heading.anchor,
                                title: JI.heading.text,
                                kind: null !== (iI = null === (pI = II.cardKind) || void 0 === pI ? void 0 : pI.one) && void 0 !== iI ? iI : "Section",
                                text: dE(JI.blocks)
                              }
                            }))))
                          }

                          function OE(II, JI, iI) {
                            const pI = II.title.toLowerCase();
                            let rI = 0;
                            if (pI === JI) rI = 100;
                            else if (pI.startsWith(JI)) rI = 80;
                            else if (pI.includes(JI)) rI = 60;
                            else if (iI.every((II => pI.includes(II)))) rI = 45;
                            else {
                              if (!II.text.toLowerCase().includes(JI)) return 0;
                              rI = 20
                            }
                            return rI - Math.min(pI.length / 10, 9) + ("Page" === II.kind ? 8 : "Method" === II.kind ? 3 : 0) - (II.listedUnder ? oE : 0)
                          }

                          function YE(II, JI) {
                            const iI = II.toLowerCase().indexOf(JI),
                              pI = Math.max(0, iI - tE / 3);
                            return `${pI>0?"\u2026":""}${II.slice(pI,pI+tE)}${pI+tE<II.length?"\u2026":""}`
                          }

                          function RE(II) {
                            let {
                              text: JI,
                              query: iI
                            } = II;
                            const pI = iI ? JI.toLowerCase().indexOf(iI) : -1;
                            return -1 === pI ? (0, PI.jsx)(PI.Fragment, {
                              children: JI
                            }) : (0, PI.jsxs)(PI.Fragment, {
                              children: [JI.slice(0, pI), (0, PI.jsx)("mark", {
                                children: JI.slice(pI, pI + iI.length)
                              }), JI.slice(pI + iI.length)]
                            })
                          }

                          function QE(II) {
                            let {
                              basePath: JI,
                              section: iI,
                              onClose: rI
                            } = II;
                            const EI = (0, gI.v)(),
                              [wI, MI] = (0, pI.useState)(""),
                              [uI, xI] = (0, pI.useState)(0),
                              kI = (0, pI.useRef)(null),
                              eI = (0, pI.useRef)(null),
                              DI = wI.trim().toLowerCase(),
                              XI = (0, pI.useMemo)((() => {
                                const II = function(II) {
                                  let JI = SE.get(II);
                                  JI || (JI = KJ.filter((JI => JI.section === II)).flatMap((II => {
                                    const JI = CJ(II),
                                      iI = {
                                        page: II,
                                        anchor: "",
                                        title: II.title,
                                        kind: "Page",
                                        text: II.summary
                                      };
                                    if (II.hasTextureCatalogue) return [iI, ...TE(II)];
                                    if ("wgsl" === II.layout) return [iI, ...JI.sections.map((JI => ({
                                      page: II,
                                      anchor: JI.heading.anchor,
                                      title: JI.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...aE(II)];
                                    const pI = JI.sections.flatMap((JI => {
                                      const iI = {
                                          page: II,
                                          anchor: JI.heading.anchor,
                                          title: JI.heading.text.replace(/`/g, ""),
                                          kind: GE[II.layout],
                                          text: dE(JI.blocks)
                                        },
                                        pI = JI.blocks.flatMap((JI => "article" === II.layout && "heading" === JI.kind && 3 === JI.level ? [{
                                          page: II,
                                          anchor: JI.anchor,
                                          title: JI.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: iI.title
                                        }] : []));
                                      return [iI, ...pI]
                                    }));
                                    return [iI, ...pI, ...TE(II)]
                                  })), SE.set(II, JI));
                                  return JI
                                }(iI);
                                if (!DI) return II.filter((II => "Page" === II.kind));
                                const JI = DI.split(/\s+/);
                                let pI = 0;
                                return II.map((II => ({
                                  entry: II,
                                  score: OE(II, DI, JI)
                                }))).filter((II => II.score > 0)).sort(((II, JI) => JI.score - II.score)).filter((II => !II.entry.listedUnder || (pI++, pI <= fE))).slice(0, sE).map((II => II.entry))
                              }), [DI, iI]);
                            (0, pI.useEffect)((() => {
                              xI(0)
                            }), [DI]), (0, pI.useEffect)((() => {
                              const II = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === II || void 0 === II || II.focus()
                              }
                            }), []), (0, pI.useEffect)((() => {
                              var II, JI;
                              null === (II = kI.current) || void 0 === II || null === (JI = II.querySelector(".Active")) || void 0 === JI || JI.scrollIntoView({
                                block: "nearest"
                              })
                            }), [uI]);
                            const HI = II => {
                              EI(VJ(JI, II.page, II.anchor)), rI()
                            };
                            return (0, PI.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: II => {
                                II.target === II.currentTarget && rI()
                              },
                              children: (0, PI.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: II => {
                                  II.target !== eI.current && II.preventDefault()
                                },
                                onKeyDown: II => {
                                  if ("Escape" === II.key) rI();
                                  else if ("Tab" === II.key) {
                                    var JI;
                                    II.preventDefault(), null === (JI = eI.current) || void 0 === JI || JI.focus()
                                  }
                                },
                                children: [(0, PI.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, PI.jsx)(LI, {
                                    name: "magnifying-glass"
                                  }), (0, PI.jsx)("input", {
                                    ref: eI,
                                    autoFocus: !0,
                                    value: wI,
                                    placeholder: sr[iI].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": XI.length > 0 ? `DocsSearchResult-${uI}` : void 0,
                                    onChange: II => {
                                      MI(II.target.value)
                                    },
                                    onKeyDown: II => {
                                      if ("ArrowDown" === II.key || "ArrowUp" === II.key) {
                                        II.preventDefault();
                                        const JI = "ArrowDown" === II.key ? 1 : -1;
                                        xI((uI + JI + XI.length) % Math.max(XI.length, 1))
                                      } else "Enter" === II.key && XI[uI] && HI(XI[uI])
                                    }
                                  }), (0, PI.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, PI.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: kI,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!DI && (0, PI.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), XI.map(((II, JI) => {
                                    var iI;
                                    return (0, PI.jsxs)("li", {
                                      id: `DocsSearchResult-${JI}`,
                                      role: "option",
                                      "aria-selected": JI === uI,
                                      className: mI()("DocsSearchResult", {
                                        Active: JI === uI
                                      }),
                                      onMouseMove: () => {
                                        xI(JI)
                                      },
                                      onClick: () => {
                                        HI(II)
                                      },
                                      children: [(0, PI.jsx)(LI, {
                                        name: II.page.icon
                                      }), (0, PI.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, PI.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, PI.jsx)(RE, {
                                            text: II.title,
                                            query: DI
                                          })
                                        }), II.text && (0, PI.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, PI.jsx)(RE, {
                                            text: YE(II.text, DI),
                                            query: DI
                                          })
                                        })]
                                      }), (0, PI.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === II.kind ? "Page" : null !== (iI = II.listedUnder) && void 0 !== iI ? iI : `${II.kind} \xb7 ${II.page.title}`
                                      })]
                                    }, `${II.page.id}#${II.anchor}`)
                                  })), DI && 0 === XI.length && (0, PI.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", wI, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function UE(II, JI) {
                            if (JI < 10) return `${II.toFixed(1)}s`;
                            const iI = Math.floor(II);
                            return `${Math.floor(iI/60)}:${String(iI%60).padStart(2,"0")}`
                          }

                          function lE() {
                            const II = Jr((II => II.track)),
                              JI = Jr((II => II.volume)),
                              [iI, rI] = (0, pI.useState)(0),
                              EI = (0, pI.useRef)(Yp);
                            if ((0, pI.useEffect)((() => {
                                if (!II) return;
                                if (rI(mr()), "playing" !== II.status) return;
                                let JI = 0;
                                const iI = () => {
                                  rI(mr()), JI = requestAnimationFrame(iI)
                                };
                                return JI = requestAnimationFrame(iI), () => {
                                  cancelAnimationFrame(JI)
                                }
                              }), [II]), !II) return null;
                            const gI = "paused" !== II.status,
                              wI = Math.min(iI, II.duration);
                            return (0, PI.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, PI.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, PI.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": gI ? `Pause ${II.name}` : `Play ${II.name}`,
                                  onClick: rr,
                                  children: (0, PI.jsx)(LI, {
                                    name: gI ? "pause" : "play"
                                  })
                                }), (0, PI.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, PI.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, PI.jsx)("code", {
                                      children: II.name
                                    }), (0, PI.jsx)("span", {
                                      children: II.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, PI.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, PI.jsx)("span", {
                                      children: UE(wI, II.duration)
                                    }), (0, PI.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: II.duration || 1,
                                      step: .01,
                                      value: wI,
                                      disabled: 0 === II.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${UE(wI,II.duration)} of ${UE(II.duration,II.duration)}`,
                                      onChange: II => {
                                        const JI = Number(II.target.value);
                                        ! function(II) {
                                          var JI;
                                          vp = II, null === (JI = Up) || void 0 === JI || JI.seek(II)
                                        }(JI), rI(JI)
                                      }
                                    }), (0, PI.jsx)("span", {
                                      children: II.duration > 0 ? UE(II.duration, II.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, PI.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, PI.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === JI ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === JI ? Er(EI.current) : (EI.current = JI, Er(0))
                                    },
                                    children: (0, PI.jsx)(LI, {
                                      name: "volume",
                                      className: mI()({
                                        Muted: 0 === JI
                                      })
                                    })
                                  }), (0, PI.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: JI,
                                    "aria-label": "Volume",
                                    onChange: II => {
                                      Er(Number(II.target.value))
                                    }
                                  })]
                                }), (0, PI.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var JI;
                                    null === (JI = document.querySelector(`[data-docs-track="${CSS.escape(Rp(II.name,II.isSong))}"]`)) || void 0 === JI || JI.focus(), gr()
                                  },
                                  children: (0, PI.jsx)(LI, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var vE = iI(32);
                          const zE = "docsTheme",
                            BE = window.matchMedia("(prefers-color-scheme: light)");

                          function Ig(II) {
                            let {
                              theme: JI,
                              onChange: iI
                            } = II;
                            const pI = "dark" === JI ? "light" : "dark";
                            return (0, PI.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${pI} theme`,
                              title: `Switch to ${pI} theme`,
                              onClick: () => {
                                iI(pI)
                              },
                              children: (0, PI.jsx)(LI, {
                                name: "dark" === JI ? "moon" : "sun"
                              })
                            })
                          }
                          const Jg = "https://github.com/Bloxdy/code-api",
                            ig = "https://discord.gg/playbloxd",
                            pg = 180,
                            rg = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function mg(II) {
                            let {
                              basePath: JI,
                              activePage: iI,
                              embedded: pI,
                              onNavigate: rI
                            } = II;
                            return (0, PI.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: tr(iI.section, pI).map((II => (0, PI.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, PI.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: II.title
                                }), II.links.map((II => {
                                  var pI;
                                  let {
                                    pageId: gI,
                                    label: wI
                                  } = II;
                                  const MI = cJ(gI);
                                  return (0, PI.jsxs)(EI.d, {
                                    to: VJ(JI, MI),
                                    className: mI()("DocsNavLink", {
                                      Active: MI.id === iI.id
                                    }),
                                    "aria-current": MI.id === iI.id ? "page" : void 0,
                                    onClick: rI,
                                    children: [(0, PI.jsx)(LI, {
                                      name: MI.icon
                                    }), (0, PI.jsx)("span", {
                                      children: null !== (pI = null !== wI && void 0 !== wI ? wI : MI.navTitle) && void 0 !== pI ? pI : MI.title
                                    })]
                                  }, MI.id)
                                }))]
                              }, II.key)))
                            })
                          }

                          function Eg(II) {
                            let {
                              basePath: JI,
                              page: iI
                            } = II;
                            const pI = (rI = iI.section, yJ.filter((II => II.section === rI)).flatMap((II => II.pageIds)));
                            var rI;
                            const mI = pI.indexOf(iI.id),
                              gI = mI > 0 ? cJ(pI[mI - 1]) : null,
                              wI = mI < pI.length - 1 ? cJ(pI[mI + 1]) : null;
                            return (0, PI.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [gI ? (0, PI.jsxs)(EI.d, {
                                className: "DocsPagerLink Previous",
                                to: VJ(JI, gI),
                                children: [(0, PI.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, PI.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: gI.title
                                })]
                              }) : (0, PI.jsx)("span", {}), wI && (0, PI.jsxs)(EI.d, {
                                className: "DocsPagerLink Next",
                                to: VJ(JI, wI),
                                children: [(0, PI.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, PI.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: wI.title
                                })]
                              })]
                            })
                          }

                          function gg(II) {
                            let {
                              basePath: JI,
                              embedded: iI = !1
                            } = II;
                            const {
                              pageSlug: rI = "",
                              subPageSlug: MI
                            } = (0, gI.A)(), uI = (0, gI.r)(), xI = (0, gI.v)(), kI = (eI = MI ? `${rI}/${MI}` : rI, KJ.find((II => II.slug === eI)));
                            var eI;
                            const [DI, XI] = function() {
                              const [II, JI] = (0, pI.useState)((() => {
                                const II = vE.g.getItem(zE);
                                return "dark" === II || "light" === II ? II : null
                              })), [iI, rI] = (0, pI.useState)(BE.matches ? "light" : "dark");
                              return (0, pI.useEffect)((() => {
                                const II = () => {
                                  rI(BE.matches ? "light" : "dark")
                                };
                                return BE.addEventListener("change", II), () => {
                                  BE.removeEventListener("change", II)
                                }
                              }), []), [null !== II && void 0 !== II ? II : iI, II => {
                                vE.g.setItem(zE, II), JI(II)
                              }]
                            }(), [HI, qI] = (0, pI.useState)(null), [hI, ZI] = (0, pI.useState)(!1), [KI, yI] = (0, pI.useState)(!1), [cI, nI] = (0, pI.useState)([]), CI = function(II, JI) {
                              const [iI, rI] = (0, pI.useState)("");
                              return (0, pI.useEffect)((() => {
                                if (!JI) return;
                                let iI = 0;
                                const pI = () => {
                                    var pI, mI;
                                    iI = 0;
                                    const EI = JI.getBoundingClientRect().top + pg;
                                    let gI = null !== (pI = null === (mI = II[0]) || void 0 === mI ? void 0 : mI.anchor) && void 0 !== pI ? pI : "";
                                    for (const JI of II) {
                                      const II = document.getElementById(JI.anchor);
                                      II && II.getBoundingClientRect().top <= EI && (gI = JI.anchor)
                                    }
                                    JI.scrollTop + JI.clientHeight >= JI.scrollHeight - 2 && JI.scrollTop > 0 && II.length > 0 && (gI = II[II.length - 1].anchor), rI(gI)
                                  },
                                  mI = () => {
                                    iI || (iI = requestAnimationFrame(pI))
                                  };
                                return pI(), JI.addEventListener("scroll", mI, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(iI), JI.removeEventListener("scroll", mI)
                                }
                              }), [II, JI]), iI
                            }(cI, HI), FI = "" === rI && uI.hash ? function(II) {
                              const JI = (0, bI.s)(II);
                              if (FJ(cJ("welcome"), JI)) return null;
                              const iI = Object.hasOwn(AJ, JI) ? AJ[JI] : null;
                              if (iI) return {
                                page: cJ(iI.pageId),
                                anchor: iI.anchor
                              };
                              const pI = cJ("readme");
                              return FJ(pI, JI) ? {
                                page: pI,
                                anchor: JI
                              } : NJ(`#${JI}`)
                            }(uI.hash) : null;
                            (0, pI.useEffect)((() => (wI.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              wI.d.set({
                                musicOnFromPage: !0
                              }), gr()
                            })), []), (0, pI.useEffect)((() => {
                              const II = II => {
                                const JI = II.target;
                                if (JI.closest(".DocsTextDialog")) return;
                                const iI = JI.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(JI.tagName);
                                "k" === II.key && (II.metaKey || II.ctrlKey) || "/" === II.key && !iI ? (II.preventDefault(), yI(!0)) : "Escape" === II.key && ZI(!1)
                              };
                              return window.addEventListener("keydown", II), () => {
                                window.removeEventListener("keydown", II)
                              }
                            }), []);
                            const NI = (0, pI.useRef)(null);
                            (0, pI.useLayoutEffect)((() => {
                              var II, JI;
                              if (!HI) return;
                              const iI = NI.current === uI.pathname;
                              NI.current = uI.pathname;
                              const pI = (0, bI.s)(uI.hash),
                                rI = pI ? document.getElementById(pI) : null;
                              if (null === (II = HI.querySelector(".DocsTargeted")) || void 0 === II || II.classList.remove("DocsTargeted"), null === rI || void 0 === rI || null === (JI = rI.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === JI || JI.classList.add("DocsTargeted"), rI) {
                                var mI;
                                const II = rI.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (mI = rI.closest(".DocsChangelogEntry")) && void 0 !== mI ? mI : rI).scrollIntoView({
                                  block: II ? "center" : "start",
                                  behavior: iI ? "smooth" : "auto"
                                })
                              } else iI || HI.scrollTo({
                                top: 0
                              })
                            }), [HI, uI.pathname, uI.hash, uI.key]);
                            const AI = (0, pI.useCallback)((() => {
                                ZI(!1)
                              }), []),
                              VI = (0, pI.useCallback)((II => {
                                xI({
                                  hash: II
                                })
                              }), [xI]);
                            if (FI) return (0, PI.jsx)(gI.c, {
                              replace: !0,
                              to: VJ(JI, FI.page, FI.anchor)
                            });
                            if (!kI) return (0, PI.jsx)(gI.c, {
                              replace: !0,
                              to: JI
                            });
                            const WI = iI ? "div" : "main",
                              GI = sr[kI.section];
                            return (0, PI.jsx)(Ji.Provider, {
                              value: JI,
                              children: (0, PI.jsx)(ri.Provider, {
                                value: HI,
                                children: (0, PI.jsxs)("div", {
                                  ref: qI,
                                  className: mI()("DocsSite", {
                                    Embedded: iI,
                                    NavOpen: hI
                                  }),
                                  "data-theme": DI,
                                  children: [(0, PI.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, PI.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": hI ? "Close menu" : "Open menu",
                                      "aria-expanded": hI,
                                      onClick: () => {
                                        ZI(!hI)
                                      },
                                      children: (0, PI.jsx)(LI, {
                                        name: hI ? "cross" : "menu"
                                      })
                                    }), (0, PI.jsxs)(EI.d, {
                                      to: VJ(JI, cJ(GI.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, PI.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, PI.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, PI.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: GI.name
                                      })]
                                    }), (0, PI.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        yI(!0)
                                      },
                                      children: [(0, PI.jsx)(LI, {
                                        name: "magnifying-glass"
                                      }), (0, PI.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, PI.jsxs)("kbd", {
                                        children: [rg ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, PI.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, PI.jsxs)("a", {
                                        href: ig,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, PI.jsx)(LI, {
                                          name: "discord"
                                        }), (0, PI.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === kI.section && (0, PI.jsxs)("a", {
                                        href: Jg,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, PI.jsx)(LI, {
                                          name: "external-link"
                                        }), (0, PI.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !iI && (0, PI.jsxs)(EI.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, PI.jsx)(LI, {
                                          name: "play"
                                        }), (0, PI.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, PI.jsx)(Ig, {
                                        theme: DI,
                                        onChange: XI
                                      })]
                                    })]
                                  }), (0, PI.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, PI.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, PI.jsx)(mg, {
                                        basePath: JI,
                                        activePage: kI,
                                        embedded: iI,
                                        onNavigate: AI
                                      })
                                    }), (0, PI.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: AI
                                    }), (0, PI.jsxs)(WI, {
                                      className: "DocsMain",
                                      children: [(0, PI.jsx)(ii.Provider, {
                                        value: kI.section,
                                        children: (0, PI.jsx)(NE, {
                                          page: kI,
                                          onTocChange: nI
                                        }, kI.id)
                                      }), (0, PI.jsx)(Eg, {
                                        basePath: JI,
                                        page: kI
                                      })]
                                    }), (0, PI.jsx)("aside", {
                                      className: mI()("DocsToc", {
                                        Timeline: "changelog" === kI.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, PI.jsx)(WE, {
                                        isChangelog: "changelog" === kI.layout,
                                        toc: cI,
                                        activeAnchor: CI,
                                        onNavigate: VI
                                      })
                                    })]
                                  }), (0, PI.jsx)(lE, {}), KI && (0, PI.jsx)(QE, {
                                    basePath: JI,
                                    section: kI.section,
                                    onClose: () => {
                                      yI(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7938: (II, JI, iI) => {
                          iI.d(JI, {
                            A: () => WI,
                            B: () => SI,
                            C: () => DI,
                            E: () => HI,
                            H: () => NI,
                            K: () => xI,
                            O: () => VI,
                            S: () => LI,
                            T: () => tI,
                            U: () => fI,
                            Y: () => EI,
                            _: () => sI,
                            bb: () => MI,
                            c: () => wI,
                            d: () => qI,
                            db: () => gI,
                            fb: () => jI,
                            h: () => CI,
                            ib: () => oI,
                            j: () => XI,
                            jb: () => hI,
                            kb: () => AI,
                            m: () => eI,
                            p: () => kI,
                            t: () => bI,
                            w: () => PI
                          });
                          var pI = iI(7943),
                            rI = iI(765),
                            mI = iI(7121);
                          const EI = "/shader-packs",
                            gI = `${EI}/publish`,
                            wI = "/docs/shaders";

                          function MI(II) {
                            return `${EI}/${encodeURIComponent(II)}`
                          }
                          let uI = null;

                          function xI(II) {
                            uI = II
                          }

                          function kI() {
                            return uI
                          }

                          function eI() {
                            uI = null
                          }

                          function PI(II) {
                            return II.playerHasRank("developer") || II.playerHasRank("admin")
                          }
                          const DI = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            LI = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function XI(II, JI) {
                            return II.withFeatures.includes(JI) ? "with" : II.withoutFeatures.includes(JI) ? "without" : null
                          }

                          function HI(II) {
                            return null === II ? "with" : "with" === II ? "without" : null
                          }

                          function qI(II) {
                            return "with" === II ? "only" : null === II ? "include" : void 0
                          }

                          function hI(II, JI) {
                            const iI = XI(II, JI),
                              pI = II => II.filter((II => II !== JI));
                            return {
                              withFeatures: null === iI ? [...II.withFeatures, JI] : pI(II.withFeatures),
                              withoutFeatures: "with" === iI ? [...II.withoutFeatures, JI] : pI(II.withoutFeatures)
                            }
                          }
                          const ZI = "section",
                            KI = "sort",
                            yI = "filters",
                            cI = "q",
                            nI = "banned",
                            CI = "popular",
                            FI = "strict";

                          function NI(II) {
                            var JI, iI, rI;
                            const EI = II.get(ZI),
                              gI = (null !== (JI = II.get(yI)) && void 0 !== JI ? JI : FI).split(","),
                              wI = II.get(nI);
                            return {
                              section: "favourites" === EI || "mine" === EI ? EI : "explore",
                              sort: null !== (iI = pI.B.find((JI => JI === II.get(KI)))) && void 0 !== iI ? iI : CI,
                              withFeatures: DI.filter((II => gI.includes(II) && !gI.includes(`-${II}`))),
                              withoutFeatures: DI.filter((II => gI.includes(`-${II}`))),
                              searchQuery: (null === (rI = II.get(cI)) || void 0 === rI ? void 0 : rI.slice(0, pI.K)) || null,
                              pageNumber: (0, mI.f)(II.get(mI.d)),
                              banned: "only" === wI ? "with" : "include" === wI ? null : "without"
                            }
                          }

                          function AI(II, JI) {
                            var iI;
                            const pI = GI(JI);
                            (0, mI.i)(II, ZI, "explore" === JI.section ? null : JI.section), (0, mI.i)(II, KI, JI.sort === CI ? null : JI.sort), (0, mI.i)(II, yI, pI === FI ? null : pI), (0, mI.i)(II, cI, JI.searchQuery), (0, mI.i)(II, nI, null !== (iI = qI(JI.banned)) && void 0 !== iI ? iI : null), (0, mI.j)(II, JI.pageNumber)
                          }

                          function VI(II) {
                            const JI = new URLSearchParams;
                            return AI(JI, {
                              section: "explore",
                              sort: CI,
                              withFeatures: "strict" === II ? [II] : [II, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${EI}?${JI.toString()}`
                          }

                          function bI(II) {
                            return GI(II) === FI
                          }

                          function WI(II) {
                            return null !== II.searchQuery || "with" === II.banned || GI(II) !== FI
                          }

                          function GI(II) {
                            return DI.flatMap((JI => {
                              const iI = XI(II, JI);
                              return "with" === iI ? [JI] : "without" === iI ? [`-${JI}`] : []
                            })).join(",")
                          }
                          const jI = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            oI = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function fI(II) {
                            return Math.round(100 * Math.max(0, 1 - 1 / II))
                          }

                          function sI(II, JI, iI, rI) {
                            const mI = [];
                            II.isBanned && mI.push({
                              tone: "warning",
                              text: rI("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: EI
                            } = II;
                            if (null === II.brokenError || EI && !EI.error || mI.push({
                                tone: "warning",
                                text: rI("shaderPackListing:ownerBroken"),
                                detail: II.brokenError
                              }), null !== EI && void 0 !== EI && EI.error) mI.push({
                              tone: "warning",
                              text: rI(JI ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, pI.i)(EI.error) ? null : EI.error
                            });
                            else if (EI) {
                              const II = null === EI.renderNotBefore ? 0 : EI.renderNotBefore - iI,
                                pI = String(Math.ceil(II / 6e4)),
                                gI = rI(JI ? II > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : II > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: pI
                                });
                              mI.push({
                                tone: "info",
                                text: gI,
                                detail: null
                              })
                            }
                            return II.listed || mI.push({
                              tone: "info",
                              text: rI("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), mI
                          }

                          function tI(II) {
                            return Math.max(1, Math.round(II / 1024))
                          }

                          function SI(II, JI, iI) {
                            return II instanceof rI.b && II.errorMessageForUser ? II.errorMessageForUser : JI(iI)
                          }
                        }, 7923: (II, JI, iI) => {
                          iI.d(JI, {
                            b: () => uI,
                            e: () => xI
                          });
                          var pI = iI(7927),
                            rI = iI(12);
                          const mI = .25,
                            EI = .85,
                            gI = .02,
                            wI = .01;

                          function MI(II, JI, iI, pI, rI, mI, gI) {
                            const {
                              waveform: wI,
                              pitchHz: MI,
                              attackMs: uI,
                              releaseMs: xI,
                              lowpassHz: kI
                            } = iI, eI = rI + pI.durationMs / 1e3, PI = MI * 2 ** (pI.semitones / 12), DI = II.createOscillator();
                            DI.type = wI, DI.frequency.setValueAtTime(PI, rI), DI.frequency.exponentialRampToValueAtTime(PI * 2 ** (pI.glideSemitones / 12), eI);
                            const LI = rI + Math.min(uI, pI.durationMs) / 1e3,
                              XI = II.createGain();
                            XI.gain.setValueAtTime(0, rI), XI.gain.linearRampToValueAtTime(mI, LI), XI.gain.linearRampToValueAtTime(mI * EI, Math.max(LI, eI - xI / 1e3)), XI.gain.linearRampToValueAtTime(0, eI);
                            const HI = [DI];
                            if (null !== kI) {
                              const JI = II.createBiquadFilter();
                              JI.type = "lowpass", JI.frequency.value = kI, HI.push(JI)
                            }
                            HI.push(XI, JI);
                            for (let EI = 1; EI < HI.length; EI++) HI[EI - 1].connect(HI[EI]);
                            return DI.onended = () => {
                              for (const II of HI.slice(0, -1)) II.disconnect();
                              gI()
                            }, DI.start(rI), DI.stop(eI), DI
                          }

                          function uI(II, JI, iI, pI, rI, EI) {
                            if (0 === pI.length) return EI(), () => {};
                            const uI = mI * iI.volume * rI,
                              xI = II.createGain();
                            xI.connect(JI);
                            const kI = II.currentTime + gI,
                              eI = new Set;
                            for (const mI of pI) {
                              const JI = MI(II, xI, iI, mI, kI + mI.atMs / 1e3, uI * mI.level, (() => {
                                eI.delete(JI), 0 === eI.size && (xI.disconnect(), EI())
                              }));
                              eI.add(JI)
                            }
                            return () => {
                              const JI = II.currentTime;
                              xI.gain.setTargetAtTime(0, JI, wI);
                              for (const II of eI) try {
                                II.stop(JI + 5 * wI)
                              } catch {}
                            }
                          }

                          function xI(II, JI) {
                            var iI;
                            const mI = pI.Howler.ctx,
                              EI = pI.Howler.masterGain;
                            if (!mI || !EI || !rI.d.get("soundOnFromAd")) return () => {};
                            const gI = pI.Howler;
                            return null === (iI = gI._autoResume) || void 0 === iI || iI.call(gI), uI(mI, EI, II, JI, rI.d.get("soundVolume"), (() => {
                              var II;
                              null === (II = gI._autoSuspend) || void 0 === II || II.call(gI)
                            }))
                          }
                        }, 7878: (II, JI, iI) => {
                          iI.d(JI, {
                            c: () => gI,
                            e: () => rI,
                            h: () => wI,
                            i: () => EI,
                            l: () => mI
                          });
                          var pI = iI(2163);
                          const rI = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            mI = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            EI = `${pI.j} lists every page of the Bloxd Code API docs.`;

                          function gI(II, JI) {
                            return `${II.url}${encodeURIComponent(JI.toWellFormed())}`
                          }

                          function wI(II) {
                            const JI = gI(rI, II);
                            return JI.length <= 3e4 ? {
                              url: JI,
                              sendsPrompt: !0
                            } : {
                              url: new URL(rI.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7927: (II, JI, iI) => {
                          iI.r(JI), iI.d(JI, {
                            Howl: () => rI.Howl,
                            Howler: () => rI.Howler,
                            howlerOutput: () => wI,
                            howlerResumed: () => yI,
                            musicOutput: () => hI,
                            readyAudioContext: () => nI,
                            resumeHowler: () => KI,
                            whenAudioOutput: () => LI
                          });
                          var pI, rI = iI(7931),
                            mI = iI(6468),
                            EI = iI(7280);
                          const gI = rI.Howler,
                            wI = gI;

                          function MI() {
                            var II, JI;
                            if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, EI.k)()) return;
                            const iI = navigator.audioSession;
                            let pI;
                            "auto" === (null === iI || void 0 === iI ? void 0 : iI.type) && (iI.type = "ambient");
                            try {
                              pI = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const rI = pI.createGain();
                            rI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, pI.currentTime), rI.connect(pI.destination), gI.ctx = pI, gI.masterGain = rI, null === (JI = gI._setup) || void 0 === JI || JI.call(gI)
                          }
                          gI._mobileUnloaded = !0;
                          const uI = gI.volume.bind(rI.Howler);
                          gI.volume = function() {
                            return MI(), uI(...arguments)
                          };
                          const xI = gI.mute.bind(rI.Howler);
                          gI.mute = II => (MI(), xI(II));
                          const kI = rI.Howl.prototype,
                            eI = kI.init;
                          kI.init = function(II) {
                            return MI(), eI.call(this, II)
                          };
                          let PI = [];
                          const DI = gI._setup;

                          function LI(II) {
                            gI.ctx && gI.masterGain ? II() : PI.push(II)
                          }

                          function XI() {
                            for (; gI._html5AudioPool.length < gI.html5PoolSize;) {
                              const II = new Audio;
                              II._unlocked = !0, gI._releaseHtml5Audio(II)
                            }
                            for (const JI of gI._howls)
                              if (!JI._webAudio)
                                for (const iI of JI._getSoundIds()) {
                                  var II;
                                  const pI = null === (II = JI._soundById(iI)) || void 0 === II ? void 0 : II._node;
                                  pI && !pI._unlocked && (pI._unlocked = !0, pI.load())
                                }
                          }
                          gI._setup = function() {
                            if (null === DI || void 0 === DI || DI.call(this), gI.ctx && gI.masterGain && PI.length > 0) {
                              const JI = PI;
                              PI = [];
                              for (const iI of JI) try {
                                iI()
                              } catch (II) {
                                console.error("Audio output waiter failed", II)
                              }
                            }
                          }, (0, EI.k)() && (gI._unlockAudio = () => {
                            const II = gI.ctx;
                            if (gI._audioUnlocked || !II) return;
                            gI.autoUnlock = !1;
                            const JI = II.createBuffer(1, 1, 22050);
                            gI._scratchBuffer = JI;
                            const iI = new AbortController;
                            let pI = "afterPaint";
                            const rI = () => {
                                var pI;
                                if (gI._audioUnlocked) return;
                                null === (pI = gI._autoResume) || void 0 === pI || pI.call(gI);
                                const rI = II.createBufferSource();
                                rI.buffer = JI, rI.connect(II.destination), rI.start(0), II.resume().catch((() => {})), rI.onended = () => {
                                  rI.disconnect(0), gI._audioUnlocked = !0, iI.abort();
                                  for (const II of gI._howls) II._emit("unlock")
                                }
                              },
                              wI = () => {
                                XI(), rI()
                              },
                              MI = JI => {
                                if (XI(), "inTap" === pI) {
                                  if ("running" === II.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), rI()
                                } else "afterPaint" === pI && (pI = "queued", (0, mI.e)(JI.timeStamp, (() => {
                                  pI = "inTap", rI()
                                })))
                              };
                            for (const mI of ["touchstart", "touchend"]) document.addEventListener(mI, wI, {
                              capture: !0,
                              signal: iI.signal
                            });
                            for (const mI of EI.c) document.addEventListener(mI, MI, {
                              capture: !0,
                              signal: iI.signal
                            })
                          });
                          let HI = 0;
                          const qI = null === (pI = gI._autoSuspend) || void 0 === pI ? void 0 : pI.bind(rI.Howler);

                          function hI() {
                            nI();
                            const {
                              ctx: II,
                              masterGain: JI
                            } = gI;
                            return II && JI ? {
                              ctx: II,
                              destination: JI,
                              holdAwake: II => {
                                var JI, iI;
                                (HI += II ? 1 : -1, II) ? null === (JI = gI._autoResume) || void 0 === JI || JI.call(gI): null === (iI = gI._autoSuspend) || void 0 === iI || iI.call(gI)
                              },
                              sleep: () => {
                                var JI;
                                if (HI > 0 || "suspending" === gI.state || "running" !== II.state) return;
                                ZI(), null === (JI = gI._autoSuspend) || void 0 === JI || JI.call(gI);
                                const iI = gI._suspendTimer;
                                if (null === iI || void 0 === iI) return;
                                clearTimeout(iI), gI._suspendTimer = null, gI.state = "suspending";
                                const pI = () => {
                                  var II, JI;
                                  (gI.state = "suspended", gI._resumeAfterSuspend) && (delete gI._resumeAfterSuspend, null === (II = gI._autoResume) || void 0 === II || II.call(gI), null === (JI = gI._autoSuspend) || void 0 === JI || JI.call(gI))
                                };
                                II.suspend().then(pI, pI)
                              },
                              wake: KI
                            } : null
                          }

                          function ZI() {
                            gI._suspendTimer && (clearTimeout(gI._suspendTimer), gI._suspendTimer = null)
                          }

                          function KI() {
                            const II = gI.ctx;
                            if (II && "running" !== II.state) {
                              if ("suspending" === gI.state) return gI._resumeAfterSuspend = !0, void II.resume().catch((() => {}));
                              ZI(), II.resume().then(cI, (() => {}))
                            }
                          }

                          function yI() {
                            "suspending" !== gI.state ? cI() : gI._resumeAfterSuspend = !0
                          }

                          function cI() {
                            var II;
                            gI.state = "running";
                            for (const JI of gI._howls) JI._emit("resume");
                            null === (II = gI._autoSuspend) || void 0 === II || II.call(gI)
                          }

                          function nI() {
                            var II;
                            (gI.volume(), gI.ctx && gI.autoUnlock) && (null === (II = gI._unlockAudio) || void 0 === II || II.call(gI))
                          }
                          qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
                            console.error("Button click sound failed to load", II)
                          }))
                        }, 7844: (II, JI, iI) => {
                          iI.d(JI, {
                            B: () => FI,
                            C: () => NI,
                            E: () => HI,
                            G: () => EI,
                            J: () => gI,
                            M: () => nI,
                            b: () => cI,
                            e: () => hI,
                            h: () => VI,
                            k: () => AI,
                            l: () => XI,
                            m: () => KI,
                            p: () => qI,
                            t: () => ZI,
                            x: () => CI
                          });
                          var pI = iI(7850);
                          const rI = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let mI = rI;

                          function EI(II) {
                            mI = null !== II && void 0 !== II ? II : rI
                          }

                          function gI() {
                            return mI
                          }
                          const wI = new Set,
                            MI = new Set;
                          let uI = -1;
                          const xI = new Set,
                            kI = new Set;
                          let eI = 0,
                            PI = 0;
                          const DI = new Set,
                            LI = new Set;

                          function XI(II) {
                            return wI.add(II), () => {
                              wI.delete(II)
                            }
                          }

                          function HI(II, JI) {
                            for (const pI of wI) try {
                              pI(II)
                            } catch (iI) {
                              JI(iI)
                            }
                          }

                          function qI(II) {
                            return MI.add(II), () => {
                              MI.delete(II)
                            }
                          }

                          function hI(II, JI) {
                            const iI = uI < 0 ? 0 : II - uI;
                            uI = II;
                            for (const rI of MI) try {
                              rI(iI)
                            } catch (pI) {
                              JI(pI)
                            }
                          }

                          function ZI(II) {
                            return xI.add(II), () => {
                              xI.delete(II)
                            }
                          }

                          function KI(II) {
                            return kI.add(II), () => {
                              kI.delete(II)
                            }
                          }
                          let yI = 0;

                          function cI(II) {
                            yI += II
                          }

                          function nI() {
                            const II = yI;
                            return yI = 0, II
                          }

                          function CI(II) {
                            return DI.add(II), () => {
                              DI.delete(II)
                            }
                          }

                          function FI(II) {
                            return LI.add(II), () => {
                              LI.delete(II)
                            }
                          }

                          function NI() {
                            eI = 0, PI = 0, uI = -1
                          }

                          function AI(II, JI) {
                            if ("paced" === II) return PI += JI, null;
                            if ("drawn" !== II && "skipped" !== II) return null;
                            const iI = JI + PI;
                            return PI = 0, iI
                          }

                          function VI(II, JI, iI, rI) {
                            const mI = (0, pI.j)(JI),
                              EI = II > 0 ? performance.now() : 0;
                            for (let pI = 0; pI < II; pI++)
                              for (const II of DI) try {
                                II()
                              } catch (gI) {
                                rI(gI)
                              }
                            if (II > 0 && cI(performance.now() - EI), null !== iI) {
                              for (const II of xI) try {
                                II(iI)
                              } catch (gI) {
                                rI(gI)
                              }
                              eI += iI
                            }
                            if ("drawn" === JI) {
                              const II = eI;
                              eI = 0;
                              for (const JI of kI) try {
                                JI(II)
                              } catch (gI) {
                                rI(gI)
                              }
                            }
                            for (const pI of LI) try {
                              pI(II, mI)
                            } catch (gI) {
                              rI(gI)
                            }
                          }
                        }, 7869: (II, JI, iI) => {
                          iI.d(JI, {
                            d: () => wI,
                            e: () => mI,
                            f: () => gI
                          });
                          var pI = iI(4343),
                            rI = iI(7873);

                          function mI(II) {
                            let {
                              action: JI,
                              flags: iI
                            } = II;
                            return "mid-fire" === JI && 0 !== (iI & pI.d.AltLeftClick)
                          }
                          const EI = new Set;

                          function gI(II) {
                            return EI.add(II), () => {
                              EI.delete(II)
                            }
                          }

                          function wI(II) {
                            const JI = rI.e[255 & II];
                            if (void 0 === JI) return;
                            const iI = II >>> 8 & 255,
                              mI = {
                                action: JI,
                                down: 0 !== (iI & pI.d.Down),
                                flags: iI,
                                press: II >>> 16
                              };
                            for (const pI of EI) pI(mI)
                          }
                        }, 7873: (II, JI, iI) => {
                          iI.d(JI, {
                            e: () => rI,
                            f: () => mI,
                            h: () => EI,
                            j: () => pI,
                            l: () => gI
                          });
                          const pI = {
                              Mouse1: 1,
                              Mouse2: 2,
                              Mouse3: 3,
                              "Alt+Left Click": 4,
                              F2: 5,
                              F4: 6,
                              F5: 7,
                              F8: 8,
                              F9: 9,
                              Digit0: 10,
                              Digit1: 11,
                              Digit2: 12,
                              Digit3: 13,
                              Digit4: 14,
                              Digit5: 15,
                              Digit6: 16,
                              Digit7: 17,
                              Digit8: 18,
                              Digit9: 19,
                              KeyQ: 20,
                              KeyW: 21,
                              KeyE: 22,
                              KeyR: 23,
                              KeyT: 24,
                              KeyY: 25,
                              KeyU: 26,
                              KeyI: 27,
                              KeyO: 28,
                              KeyP: 29,
                              KeyA: 30,
                              KeyS: 31,
                              KeyD: 32,
                              KeyF: 33,
                              KeyG: 34,
                              KeyH: 35,
                              KeyJ: 36,
                              KeyK: 37,
                              KeyL: 38,
                              KeyZ: 39,
                              KeyX: 40,
                              KeyC: 41,
                              KeyV: 42,
                              KeyB: 43,
                              KeyN: 44,
                              KeyM: 45,
                              ArrowUp: 46,
                              ArrowLeft: 47,
                              ArrowRight: 48,
                              ArrowDown: 49,
                              ShiftLeft: 50,
                              ShiftRight: 51,
                              ControlLeft: 52,
                              ControlRight: 53,
                              Minus: 54,
                              Equal: 55,
                              BracketLeft: 56,
                              BracketRight: 57,
                              Tab: 58,
                              Space: 59,
                              CapsLock: 60,
                              Backslash: 61,
                              IntlBackslash: 62,
                              PageUp: 63,
                              PageDown: 64,
                              Backquote: 65,
                              Comma: 66,
                              IntlRo: 67,
                              IntlYen: 68,
                              Period: 69,
                              Quote: 70,
                              Semicolon: 71,
                              Slash: 72,
                              AltLeft: 73,
                              AltRight: 74,
                              Backspace: 75,
                              ContextMenu: 76,
                              Enter: 77,
                              MetaLeft: 78,
                              MetaRight: 79,
                              Convert: 80,
                              KanaMode: 81,
                              Lang1: 82,
                              Lang2: 83,
                              Lang3: 84,
                              Lang4: 85,
                              Lang5: 86,
                              NonConvert: 87,
                              Delete: 88,
                              End: 89,
                              Help: 90,
                              Home: 91,
                              Insert: 92,
                              NumLock: 93,
                              Numpad0: 94,
                              Numpad1: 95,
                              Numpad2: 96,
                              Numpad3: 97,
                              Numpad4: 98,
                              Numpad5: 99,
                              Numpad6: 100,
                              Numpad7: 101,
                              Numpad8: 102,
                              Numpad9: 103,
                              NumpadAdd: 104,
                              NumpadBackspace: 105,
                              NumpadClear: 106,
                              NumpadClearEntry: 107,
                              NumpadComma: 108,
                              NumpadDecimal: 109,
                              NumpadDivide: 110,
                              NumpadEnter: 111,
                              NumpadEqual: 112,
                              NumpadHash: 113,
                              NumpadMemoryAdd: 114,
                              NumpadMemoryClear: 115,
                              NumpadMemoryRecall: 116,
                              NumpadMemoryStore: 117,
                              NumpadMemorySubtract: 118,
                              NumpadMultiply: 119,
                              NumpadParenLeft: 120,
                              NumpadParenRight: 121,
                              NumpadStar: 122,
                              NumpadSubtract: 123,
                              Escape: 124,
                              F1: 125,
                              F3: 126,
                              F6: 127,
                              F7: 128,
                              F10: 129,
                              F11: 130,
                              F12: 131,
                              F13: 132,
                              F14: 133,
                              F15: 134,
                              F16: 135,
                              F17: 136,
                              F18: 137,
                              F19: 138,
                              F20: 139,
                              F21: 140,
                              F22: 141,
                              F23: 142,
                              F24: 143,
                              Fn: 144,
                              FnLock: 145,
                              PrintScreen: 146,
                              ScrollLock: 147,
                              Pause: 148,
                              BrowserBack: 149,
                              BrowserFavorites: 150,
                              BrowserForward: 151,
                              BrowserHome: 152,
                              BrowserRefresh: 153,
                              BrowserSearch: 154,
                              BrowserStop: 155,
                              Eject: 156,
                              LaunchApp1: 157,
                              LaunchApp2: 158,
                              LaunchMail: 159,
                              MediaPlayPause: 160,
                              MediaSelect: 161,
                              MediaStop: 162,
                              MediaTrackNext: 163,
                              MediaTrackPrevious: 164,
                              Power: 165,
                              Sleep: 166,
                              AudioVolumeDown: 167,
                              AudioVolumeMute: 168,
                              AudioVolumeUp: 169,
                              WakeUp: 170,
                              Hyper: 171,
                              Super: 172,
                              Turbo: 173,
                              Abort: 174,
                              Resume: 175,
                              Suspend: 176,
                              Again: 177,
                              Copy: 178,
                              Cut: 179,
                              Find: 180,
                              Open: 181,
                              Paste: 182,
                              Props: 183,
                              Select: 184,
                              Undo: 185,
                              Hiragana: 186,
                              Katakana: 187,
                              TouchJump: 188,
                              TouchCrouch: 189,
                              TouchPov: 190,
                              TouchZoom: 191,
                              TouchAction1: 192,
                              TouchAction2: 193,
                              TouchAction3: 194,
                              TouchAttack: 195,
                              TouchUse: 196
                            },
                            rI = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            mI = {
                              forward: [21, 46],
                              backward: [31, 49],
                              left: [30, 47],
                              right: [32, 48],
                              sprint: [50, 51],
                              jump: [59],
                              crouch: [52, 41, 60, 61, 62, 53],
                              "primary-fire": [1],
                              "alt-fire": [3, 22],
                              SpecialAction1: [23],
                              SpecialAction2: [33],
                              ReloadGun: [23],
                              DropItem: [20],
                              "mid-fire": [2, 4],
                              Zoom: [42],
                              SwapCameraZoom: [29, 7],
                              OpenInventory: [58],
                              OpenLobbyLeaderboard: [34],
                              OpenShop: [43],
                              OpenCharacterCustomization: [44],
                              OpenSettings: [28],
                              OpenInviteLink: [27],
                              OpenTasksAndLeaderboard: [45],
                              OpenCodeEditor: [8],
                              OpenEmoteWheel: [39, 2],
                              HideUi: [6],
                              ShowDebugOverlay: [5],
                              HotBarSlot1: [11],
                              HotBarSlot2: [12],
                              HotBarSlot3: [13],
                              HotBarSlot4: [14],
                              HotBarSlot5: [15],
                              HotBarSlot6: [16],
                              HotBarSlot7: [17],
                              HotBarSlot8: [18],
                              HotBarSlot9: [19],
                              HotBarSlot10: [10],
                              toggleFreeCam: [9],
                              freeCamForward: [46],
                              freeCamBackward: [49],
                              freeCamLeft: [47],
                              freeCamRight: [48],
                              freeCamUp: [63],
                              freeCamDown: [64],
                              recordGame: [56],
                              recordClip: [35],
                              replayViewerOpen: [26],
                              replayPlayPause: [42, 58],
                              replaySkipBack: [20],
                              replaySkipForward: [22],
                              replayChangeCameraMode: [23],
                              replayLoad: [38],
                              replaySave: [37],
                              replaySaveAs: [36],
                              replayExit: [29],
                              replaySpeedUp: [55],
                              replaySpeedDown: [54],
                              replayTimelineZoomIn: [10],
                              replayTimelineZoomOut: [19],
                              replayRecordKeyframe: [24],
                              replayExportVideo: [40]
                            },
                            EI = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            gI = [16]
                        }, 7724: (II, JI, iI) => {
                          iI.d(JI, {
                            b: () => gI,
                            e: () => EI,
                            i: () => MI
                          });
                          var pI = iI(4343),
                            rI = iI(4349);
                          const mI = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function EI(II) {
                            return II instanceof HTMLElement && (!!(II.isContentEditable || II instanceof HTMLTextAreaElement || II instanceof HTMLSelectElement) || II instanceof HTMLInputElement && !mI.has(II.type))
                          }

                          function gI(II) {
                            let JI = null;
                            const iI = iI => {
                                const rI = EI(iI);
                                rI !== JI && (JI = rI, II(pI.f.UiCapture, pI.t.Keyboard, 0, 0, rI ? pI.t.Keyboard : 0))
                              },
                              rI = II => {
                                iI(II.target)
                              },
                              mI = II => {
                                iI(II.relatedTarget)
                              },
                              gI = () => {
                                iI(document.activeElement)
                              },
                              wI = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", rI, wI), document.addEventListener("focusout", mI, wI), document.addEventListener("keydown", gI, wI), iI(document.activeElement), () => {
                              document.removeEventListener("focusin", rI, wI), document.removeEventListener("focusout", mI, wI), document.removeEventListener("keydown", gI, wI)
                            }
                          }
                          const wI = new Map;

                          function MI(II, JI) {
                            var iI;
                            let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            wI.set(pI, (null !== (iI = wI.get(pI)) && void 0 !== iI ? iI : 0) & ~II | JI & II);
                            let mI = 0;
                            for (const rI of wI.values()) mI |= rI;
                            return (0, rI.A)(II, mI & II)
                          }
                        }, 7815: (II, JI, iI) => {
                          iI.d(JI, {
                            C: () => kI,
                            d: () => pI,
                            f: () => EI,
                            i: () => LI,
                            l: () => DI,
                            o: () => gI,
                            s: () => rI,
                            v: () => mI,
                            w: () => PI,
                            z: () => eI
                          });
                          const pI = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function rI(II) {
                            try {
                              return decodeURIComponent(II.slice(1))
                            } catch {
                              return II.slice(1)
                            }
                          }

                          function mI(II) {
                            return II.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const EI = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${pI.source}`, "g");

                          function gI(II, JI) {
                            return 2 === II.length ? JI.replace(/^ (.*) $/, "$1") : JI
                          }

                          function wI(II) {
                            return "" === II.trim()
                          }

                          function MI(II) {
                            const JI = [];
                            for (const iI of II.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) JI.length > 0 && JI[JI.length - 1].endsWith("\\") ? JI[JI.length - 1] += `|${iI}` : JI.push(iI);
                            return JI.map((II => II.trim().replaceAll("\\|", "|")))
                          }
                          const uI = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function xI(II) {
                            const JI = [],
                              iI = [{
                                indent: -1,
                                items: JI
                              }];
                            let pI = null;
                            for (const rI of II) {
                              const II = rI.match(uI);
                              if (!II) {
                                pI && (pI.text += ` ${rI.trim()}`);
                                continue
                              }
                              const JI = II[1].replace(/\t/g, "  ").length;
                              for (; JI <= iI[iI.length - 1].indent;) iI.pop();
                              pI = {
                                text: II[3].trim(),
                                children: []
                              }, iI[iI.length - 1].items.push(pI), iI.push({
                                indent: JI,
                                items: pI.children
                              })
                            }
                            return JI
                          }

                          function kI(II) {
                            const JI = II.replace(/\r\n/g, "\n").split("\n"),
                              iI = [];
                            let pI = 0;
                            for (; pI < JI.length;) {
                              const II = JI[pI];
                              if (wI(II)) {
                                pI++;
                                continue
                              }
                              const rI = II.match(/^\s*```\s*(\w*)\s*$/);
                              if (rI) {
                                const II = [];
                                for (pI++; pI < JI.length && !/^\s*```\s*$/.test(JI[pI]);) II.push(JI[pI]), pI++;
                                pI++, iI.push({
                                  kind: "code",
                                  lang: rI[1] || "text",
                                  code: II.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const EI = II.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (EI) {
                                const II = EI[2].trim();
                                iI.push({
                                  kind: "heading",
                                  level: EI[1].length,
                                  text: II,
                                  anchor: mI(II)
                                }), pI++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(II)) {
                                iI.push({
                                  kind: "rule"
                                }), pI++;
                                continue
                              }
                              if (II.trim().startsWith("|") && pI + 1 < JI.length && /^\s*\|[\s:|-]+\|\s*$/.test(JI[pI + 1])) {
                                const rI = MI(II),
                                  mI = [];
                                for (pI += 2; pI < JI.length && JI[pI].trim().startsWith("|");) mI.push(MI(JI[pI])), pI++;
                                iI.push({
                                  kind: "table",
                                  header: rI,
                                  rows: mI
                                });
                                continue
                              }
                              if (II.startsWith(">")) {
                                const II = [];
                                for (; pI < JI.length && JI[pI].startsWith(">");) II.push(JI[pI].replace(/^>\s?/, "")), pI++;
                                iI.push({
                                  kind: "quote",
                                  blocks: kI(II.join("\n"))
                                });
                                continue
                              }
                              if (uI.test(II)) {
                                const rI = [],
                                  mI = /^\s*\d+\./.test(II);
                                for (; pI < JI.length && !wI(JI[pI]) && (uI.test(JI[pI]) || /^\s+\S/.test(JI[pI]));) rI.push(JI[pI]), pI++;
                                iI.push({
                                  kind: "list",
                                  ordered: mI,
                                  items: xI(rI)
                                });
                                continue
                              }
                              const gI = [];
                              for (; pI < JI.length && !wI(JI[pI]) && !/^\s*```/.test(JI[pI]) && !/^#{1,6}\s/.test(JI[pI]) && !JI[pI].startsWith(">") && !uI.test(JI[pI]) && (!JI[pI].trim().startsWith("|") || 0 !== gI.length);) gI.push(JI[pI].trim()), pI++;
                              0 === gI.length && (gI.push(JI[pI].trim()), pI++), iI.push({
                                kind: "paragraph",
                                text: gI.join(" ")
                              })
                            }
                            return iI
                          }

                          function eI(II) {
                            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const iI = kI(II);
                            let pI = "";
                            const rI = [],
                              mI = [],
                              EI = new Map;
                            for (const MI of iI) {
                              if ("heading" === MI.kind) {
                                var gI;
                                const II = (null !== (gI = EI.get(MI.anchor)) && void 0 !== gI ? gI : 0) + 1;
                                EI.set(MI.anchor, II), II > 1 && (MI.anchor = `${MI.anchor}-${II}`)
                              }
                              if ("heading" === MI.kind && 1 === MI.level && !pI) {
                                pI = MI.text;
                                continue
                              }
                              if ("heading" === MI.kind && MI.level <= JI) {
                                mI.push({
                                  heading: MI,
                                  blocks: []
                                });
                                continue
                              }
                              const II = mI.at(-1);
                              II ? II.blocks.push(MI) : rI.push(MI)
                            }
                            const wI = II => {
                              for (;
                                "rule" === (null === (JI = II.at(-1)) || void 0 === JI ? void 0 : JI.kind);) {
                                var JI;
                                II.pop()
                              }
                            };
                            wI(rI);
                            for (const MI of mI) wI(MI.blocks);
                            return {
                              title: pI,
                              intro: rI,
                              sections: mI
                            }
                          }

                          function PI(II) {
                            return [{
                              heading: null,
                              blocks: II.intro
                            }, ...II.sections.map((II => ({
                              heading: II.heading,
                              blocks: II.blocks
                            })))]
                          }

                          function DI(II) {
                            return II.flatMap((II => "code" === II.kind ? [II] : "quote" === II.kind ? DI(II.blocks) : []))
                          }

                          function LI(II) {
                            switch (II.kind) {
                              case "heading":
                              case "paragraph":
                                return II.text;
                              case "code":
                                return II.code;
                              case "table":
                                return [II.header, ...II.rows].map((II => II.join(" "))).join(" ");
                              case "list": {
                                const JI = II => II.map((II => `${II.text} ${JI(II.children)}`)).join(" ");
                                return JI(II.items)
                              }
                              case "quote":
                                return II.blocks.map(LI).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 7935: (II, JI, iI) => {
                          function pI(II) {
                            return {
                              notAfter: II
                            }
                          }
                          iI.d(JI, {
                            c: () => wI,
                            f: () => MI,
                            g: () => gI,
                            i: () => pI,
                            j: () => rI,
                            l: () => mI,
                            n: () => EI,
                            p: () => uI,
                            r: () => xI
                          });
                          const rI = pI("\\w$."),
                            mI = pI("\\w.,");

                          function EI(II) {
                            return JI => wI(JI, II)
                          }

                          function gI(II) {
                            return JI => !II.test(JI.input.slice(0, JI.index))
                          }

                          function wI(II, JI) {
                            return II.index > 0 && new RegExp(`[${JI}]`).test(II.input[II.index - 1])
                          }

                          function MI(II, JI, iI) {
                            return function(II) {
                              return void 0 !== II && "function" !== typeof II
                            }(iI) ? function(II, JI, iI) {
                              const pI = JI.flags.replace(/[gy]/g, ""),
                                rI = new RegExp(`[^${iI}](?:${JI.source})`, `${pI}g`),
                                mI = [],
                                EI = iI => {
                                  const pI = iI.index + iI[0].length;
                                  return ("" === iI[0] ? kI(II, JI, pI) : pI) - 1
                                },
                                gI = new RegExp(`(?:${JI.source})`, `${pI}y`).exec(II);
                              if (gI) {
                                if (mI.push(gI), !JI.global) return mI;
                                rI.lastIndex = EI(gI)
                              }
                              for (let wI = rI.exec(II); wI; wI = rI.exec(II)) {
                                const iI = kI(II, JI, wI.index) - wI.index;
                                if (wI[0] = wI[0].slice(iI), wI.index += iI, mI.push(wI), !JI.global) break;
                                rI.lastIndex = EI(wI)
                              }
                              return mI
                            }(II, JI, iI.notAfter) : function(II, JI, iI) {
                              const pI = new RegExp(JI.source, `${JI.flags.replace(/[gy]/g,"")}g`),
                                rI = [];
                              for (let mI = pI.exec(II); mI; mI = pI.exec(II))
                                if (!iI || iI(mI)) {
                                  if (rI.push(mI), !JI.global) break;
                                  "" === mI[0] && (pI.lastIndex = kI(II, JI, pI.lastIndex))
                                } else pI.lastIndex = kI(II, JI, mI.index);
                              return rI
                            }(II, JI, iI)
                          }

                          function uI(II, JI, iI, pI) {
                            let rI = "",
                              mI = 0;
                            for (const EI of MI(II, JI, iI)) rI += II.slice(mI, EI.index) + pI(EI), mI = EI.index + EI[0].length;
                            return rI + II.slice(mI)
                          }

                          function xI(II, JI, iI) {
                            const pI = [];
                            let rI = 0;
                            for (const mI of MI(II, JI, iI)) pI.push(II.slice(rI, mI.index)), rI = mI.index + mI[0].length;
                            return [...pI, II.slice(rI)]
                          }

                          function kI(II, JI, iI) {
                            var pI;
                            return iI + (JI.unicode && (null !== (pI = II.codePointAt(iI)) && void 0 !== pI ? pI : 0) > 65535 ? 2 : 1)
                          }
                        }, 7943: (II, JI, iI) => {
                          iI.d(JI, {
                            B: () => mI,
                            C: () => gI,
                            E: () => EI,
                            G: () => pI,
                            H: () => kI,
                            K: () => uI,
                            L: () => ZI,
                            P: () => xI,
                            S: () => MI,
                            c: () => DI,
                            e: () => XI,
                            f: () => LI,
                            h: () => eI,
                            i: () => hI,
                            m: () => PI,
                            n: () => yI,
                            q: () => wI,
                            u: () => rI,
                            y: () => KI
                          });
                          const pI = ["forest", "desert", "water", "night", "cave"];
                          const rI = {
                              full: {
                                width: 3840,
                                height: 2160
                              },
                              large: {
                                width: 1920,
                                height: 1080
                              },
                              thumb: {
                                width: 640,
                                height: 360
                              }
                            },
                            mI = ["popular", "updated", "newest"],
                            EI = 3,
                            gI = 32,
                            wI = 300;

                          function MI(II, JI) {
                            return II.slice(0, JI).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const uI = 64,
                            xI = 512,
                            kI = 18e5;

                          function eI(II) {
                            const JI = II,
                              iI = null === JI || void 0 === JI ? void 0 : JI.files;
                            return "number" === typeof(null === JI || void 0 === JI ? void 0 : JI.apiVersion) && "string" === typeof JI.name && (null === JI.author || "string" === typeof JI.author) && (void 0 === JI.keepCircleShadows || "boolean" === typeof JI.keepCircleShadows) && "object" === typeof iI && null !== iI && Object.values(iI).every((II => "string" === typeof II))
                          }

                          function PI(II, JI) {
                            return {
                              apiVersion: JI.apiVersion,
                              name: II.name,
                              author: II.ownerName,
                              description: II.description || null,
                              keepCircleShadows: !0 === JI.keepCircleShadows
                            }
                          }
                          const DI = "Bloxdhub",
                            LI = "https://bloxdhub.com/shaders";

                          function XI(II) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
                          }
                          const HI = "Screenshot generation failed.",
                            qI = "Its screenshots couldn't be generated:";

                          function hI(II) {
                            var JI;
                            return II === HI || null !== (JI = null === II || void 0 === II ? void 0 : II.startsWith(qI)) && void 0 !== JI && JI
                          }

                          function ZI(II, JI) {
                            return `shaderPacks/${II}/${JI}.json`
                          }

                          function KI(II, JI, iI, pI) {
                            return null === JI.renderId ? yI(II, JI.baselineVersion, iI, pI) : `${II}/${function(II,JI,iI,pI){return`shaderPacks/${II}/${JI}/${iI}-${pI}.webp`}(JI.packId,JI.renderId,iI,pI)}`
                          }

                          function yI(II, JI, iI, pI) {
                            return `${II}/${function(II,JI,iI){return`shaderPacks/baseline/${II}/${JI}-${iI}.webp`}(JI,iI,pI)}`
                          }
                        }, 7895: (II, JI, iI) => {
                          iI.d(JI, {
                            e: () => pI
                          });
                          const pI = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 7802: II => {
                          II.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 7811: II => {
                          II.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 7805: II => {
                          II.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const II in modules) Object.freeze(modules[II]);