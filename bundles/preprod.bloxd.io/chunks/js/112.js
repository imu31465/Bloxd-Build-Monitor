export const id = 112;
export const ids = [112, 129];
export const modules = {
    7432: (DD, JD, FD) => {
        FD.r(JD), FD.d(JD, {
          default: () => xd
        });
        var kD = FD(66),
          sD = FD(1319),
          UD = FD.n(sD),
          xD = FD(1948),
          dD = FD(1952),
          uD = FD(18),
          pD = FD(84),
          zD = FD(7440),
          jD = FD(7455),
          tD = FD(7458),
          eD = FD(5199),
          yD = FD(1349);
        const hD = "/textures/docs/icons";

        function rD(DD) {
          let {
            name: JD,
            isTinted: FD,
            className: kD,
            style: sD
          } = DD;
          const xD = `${hD}/${JD}.png`;
          return FD ? (0, yD.jsxs)("span", {
            className: UD()("DocsPixelIcon", "Tinted", kD),
            "aria-hidden": "true",
            style: sD,
            children: [(0, yD.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${xD}")`,
                WebkitMaskImage: `url("${xD}")`
              }
            }), (0, yD.jsx)("img", {
              src: xD,
              alt: ""
            })]
          }) : (0, yD.jsx)("img", {
            className: UD()("DocsPixelIcon", kD),
            src: xD,
            alt: "",
            "aria-hidden": "true",
            style: sD
          })
        }
        const GD = 1500;

        function BD() {
          const [DD, JD] = (0, kD.useState)(null);
          (0, kD.useEffect)((() => {
            if (null === DD) return;
            const FD = setTimeout((() => {
              JD(null)
            }), GD);
            return () => {
              clearTimeout(FD)
            }
          }), [DD]);
          return [DD, DD => {
            (0, eD.j)(DD).then((() => {
              JD({
                text: DD,
                failed: !1
              })
            }), (FD => {
              console.error("Could not copy to the clipboard", FD), JD({
                text: DD,
                failed: !0
              })
            }))
          }]
        }

        function LD(DD) {
          let {
            text: JD,
            label: FD,
            className: kD
          } = DD;
          const [sD, xD] = BD(), dD = !1 === (null === sD || void 0 === sD ? void 0 : sD.failed);
          return (0, yD.jsxs)("button", {
            type: "button",
            className: UD()("DocsCopyButton", kD, {
              Copied: dD
            }),
            title: "Copy to clipboard",
            "aria-label": FD ? void 0 : `Copy ${JD}`,
            onClick: DD => {
              DD.stopPropagation(), xD(JD)
            },
            children: [(0, yD.jsx)(rD, {
              name: dD ? "check" : "copy"
            }), FD && (0, yD.jsx)("span", {
              children: dD ? "Copied" : null !== sD && void 0 !== sD && sD.failed ? "Copy failed" : FD
            })]
          })
        }
        const SD = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          fD = new RegExp(`(?:${SD}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function nD(DD, JD) {
          let FD = "",
            kD = 0;
          for (; kD < DD.length;) {
            var sD;
            const UD = null !== (sD = DD[kD - 1]) && void 0 !== sD ? sD : " ",
              xD = !/[\w`#.]/.test(UD) ? qD(DD, kD, JD) : 0;
            xD > 0 ? (FD += `\`${DD.slice(kD,kD+xD)}\``, kD += xD) : (FD += DD[kD], kD++)
          }
          return FD
        }

        function qD(DD, JD, FD) {
          var kD;
          const sD = DD.slice(JD),
            UD = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(sD);
          if (UD) return UD[0].length;
          const xD = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(sD);
          if (xD) return xD[0].length;
          fD.lastIndex = 0;
          const dD = fD.exec(sD);
          if (dD) return dD[0].length + cD(sD, dD[0].length);
          const uD = /^!?([A-Za-z_]\w*)/.exec(sD);
          if (!uD) return 0;
          const pD = uD[1],
            zD = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(pD);
          let jD = uD[0].length;
          if ((zD || /^[a-z]/.test(pD)) && "*" === sD[jD] && !/\w/.test(null !== (kD = sD[jD + 1]) && void 0 !== kD ? kD : "")) return jD + 1;
          const tD = /^<[\w<>, ]*>/.exec(sD.slice(jD)),
            eD = jD + (tD && FD.has(pD) ? tD[0].length : 0),
            yD = cD(sD, eD);
          if (yD > 0 && (zD || FD.has(pD))) jD = eD + yD;
          else if (!zD && ! function(DD, JD) {
              return JD.has(DD) && !ID.has(DD) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(DD)
            }(pD, FD)) return 0;
          const hD = /^(?:\.[A-Za-z_]\w*)+/.exec(sD.slice(jD));
          return jD + (hD ? hD[0].length : 0)
        }
        const ID = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function cD(DD, JD) {
          if ("(" !== DD[JD]) return 0;
          let FD = 0;
          for (let kD = JD; kD < DD.length; kD++)
            if ("(" === DD[kD]) FD++;
            else if (")" === DD[kD] && (FD--, 0 === FD)) return kD - JD + 1;
          return 0
        }

        function CD(DD, JD) {
          const FD = [];
          let kD = [],
            sD = [],
            UD = !1;
          const xD = () => {
              kD.length > 0 && (FD.push(nD(kD.join(" "), JD)), kD = [])
            },
            dD = () => {
              sD.length > 0 && (FD.push(sD.map((DD => `- ${nD(DD,JD)}`)).join("\n")), sD = []), UD = !1
            };
          for (const uD of DD) {
            const DD = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(uD);
            "" === uD.trim() ? (xD(), dD()) : uD.startsWith("- ") ? (xD(), sD.push(uD.slice(2))) : DD ? (xD(), sD.push(`**${DD[1]}**: ${DD[2]}`)) : /^\s/.test(uD) && sD.length > 0 ? sD[sD.length - 1] += ` ${uD.trim()}` : UD ? sD.push(uD) : /^\w+:$/.test(uD) && 0 === kD.length ? (dD(), kD.push(uD), xD(), UD = !0) : (dD(), kD.push(uD))
          }
          return xD(), dD(), FD.join("\n\n")
        }
        zD.e.registerLanguage("javascript", jD.e), zD.e.registerLanguage("typescript", tD.e), zD.e.registerLanguage("wgsl", (function(DD) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [DD.C_LINE_COMMENT_MODE, DD.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${SD}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const ZD = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          VD = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          bD = 24;

        function TD(DD) {
          let {
            code: JD,
            lang: FD,
            compact: sD = !1
          } = DD;
          const xD = (0, kD.useMemo)((() => function(DD, JD) {
              const FD = ZD[JD];
              return FD ? zD.e.highlight(DD, {
                language: FD
              }).value : DD.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(JD, FD)), [JD, FD]),
            dD = JD.split("\n").length,
            uD = !sD && dD > bD + 6,
            [pD, jD] = (0, kD.useState)(!1),
            tD = ZD[FD];
          return (0, yD.jsxs)("div", {
            className: UD()("DocsCodeBlock", {
              Compact: sD,
              Collapsed: uD && !pD
            }),
            children: [!sD && (0, yD.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, yD.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: tD ? VD[tD] : "Text"
              }), (0, yD.jsx)(LD, {
                text: JD,
                label: "Copy"
              })]
            }), (0, yD.jsx)("pre", {
              children: (0, yD.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: xD
                }
              })
            }), uD && (0, yD.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": pD,
              onClick: () => {
                jD(!pD)
              },
              children: [(0, yD.jsx)(rD, {
                name: pD ? "chevron-up" : "chevron-down"
              }), pD ? "Show less" : `Show all ${dD} lines`]
            })]
          })
        }
        var iD = FD(7502);
        var mD = FD(7461);
        const KD = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function ED(DD) {
          const JD = new Map;
          let FD, kD = [],
            sD = !1;
          const UD = () => {
            FD && JD.set(FD.name, FD.lines.join("\n").trimEnd())
          };
          for (const xD of DD.split("\n")) {
            const DD = xD.match(KD);
            sD || xD.startsWith("/*") ? (sD || (UD(), FD = void 0), kD.push(xD), sD = !xD.includes("*/")) : DD ? (UD(), FD = {
              name: DD[1],
              lines: [...kD, xD]
            }, kD = []) : FD && (xD.startsWith(" ") || xD.startsWith("\t") || /^[}\])|]/.test(xD)) ? FD.lines.push(xD) : FD && "" !== xD.trim() && (UD(), FD = void 0)
          }
          return UD(), JD
        }
        var YD = FD(7483),
          MD = FD(7488),
          ND = FD(7493);
        const aD = "# Block Textures\n\nThe 1018 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          RD = "bloxdTextureId",
          HD = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let oD = null;

        function gD() {
          return oD ??= function(DD) {
            var JD, FD;
            const kD = DD.replace(/\r\n/g, "\n").split("\n"),
              sD = kD.findIndex((DD => DD.startsWith("|")));
            if (-1 === sD) throw new Error("BLOCK_TEXTURES.md has no table");
            const UD = kD.slice(0, sD),
              xD = null === (JD = /^# (.+)$/.exec(null !== (FD = UD[0]) && void 0 !== FD ? FD : "")) || void 0 === JD ? void 0 : JD[1];
            if (!xD) throw new Error("BLOCK_TEXTURES.md has no title");
            const dD = kD.slice(sD + 2).filter((DD => DD.startsWith("|"))).map((DD => {
              var JD;
              const FD = HD.exec(DD);
              if (!FD) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${DD}`);
              return {
                name: FD[1],
                file: FD[2],
                frames: null !== (JD = FD[3]) && void 0 !== JD ? JD : FD[4] ? `to ${FD[4]}` : null,
                blocks: FD[5]
              }
            }));
            return {
              title: xD,
              intro: UD.slice(1).join("\n").trim(),
              textures: dD
            }
          }(aD), oD
        }

        function vD() {
          return gD().textures
        }

        function PD(DD) {
          return `texture-${DD.slice(RD.length)}`
        }
        const lD = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function OD(DD) {
          return /^fn\b/.test(DD) ? "Gj" : /^struct\b/.test(DD) ? "struct" : "const"
        }
        const QD = /^fn (bloxd\w+)\(/;

        function XD(DD) {
          return DD.replace(/^\/\/ ?/, "")
        }

        function wD(DD) {
          const JD = DD.replace(/\r\n/g, "\n").split("\n"),
            FD = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let kD = [],
            sD = null,
            UD = null,
            xD = -2,
            dD = 0;
          const uD = (DD, JD, dD, uD, pD) => {
            const zD = FD.declarations.at(-1);
            var jD;
            "Gj" !== DD || null !== sD || 0 !== kD.length || "Gj" !== (null === zD || void 0 === zD ? void 0 : zD.kind) || !zD.names.includes(JD) && xD !== uD - 1 || zD.condition !== UD ? (FD.declarations.push({
              kind: DD,
              names: [JD],
              doc: null !== (jD = sD) && void 0 !== jD ? jD : [],
              notes: kD,
              code: dD,
              condition: UD
            }), kD = []) : (zD.code.push(...xD === uD - 1 ? [] : [""], ...dD), zD.names.includes(JD) || zD.names.push(JD));
            sD = null, xD = pD
          };
          for (; dD < JD.length;) {
            const DD = JD[dD];
            if (DD.startsWith("//")) {
              var pD;
              const DD = dD,
                UD = [];
              for (; dD < JD.length && JD[dD].startsWith("//");) UD.push(XD(JD[dD])), dD++;
              if (UD.every((DD => QD.test(DD)))) {
                UD.forEach(((JD, FD) => {
                  uD("hook", QD.exec(JD)[1], [JD], DD + FD, DD + FD)
                }));
                continue
              }
              const xD = null !== (pD = JD[dD]) && void 0 !== pD ? pD : "";
              "" === xD.trim() || xD.startsWith("#") ? 0 === FD.declarations.length && 0 === kD.length && "" === xD.trim() ? FD.intro.push(UD) : kD.push(UD) : sD = UD;
              continue
            }
            if ("" === DD.trim()) {
              dD++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(DD)) {
              UD = DD.trim(), dD++;
              continue
            }
            if ("#endif" === DD.trim()) {
              UD = null, dD++;
              continue
            }
            const xD = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(DD);
            if (xD) {
              var zD;
              sD = xD[2] ? [xD[2]] : null !== (zD = sD) && void 0 !== zD ? zD : [], uD("define", xD[1], [`#define ${xD[1]}`], dD, dD), dD++;
              continue
            }
            const jD = lD.exec(DD);
            if (!jD) throw new Error(`Unexpected line ${dD+1} of a kit .wgsl file: ${DD}`);
            const tD = dD,
              eD = [DD],
              yD = !DD.endsWith("{");
            if (!yD)
              do {
                if (dD++, dD >= JD.length) throw new Error(`${jD[1]}, from line ${tD+1}, never closes`);
                eD.push(JD[dD])
              } while ("}" !== JD[dD]);
            const hD = yD ? [DD.replace(/\s*\{ \.\.\. \}$/, "")] : eD;
            uD(OD(DD), jD[1], hD, tD, dD), dD++
          }
          return FD.endNotes = kD, FD
        }

        function WD(DD) {
          const JD = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? DD.doc.map((DD => `// ${DD}`)) : [], ...DD.code];
          return (DD.condition ? [DD.condition, ...JD, "#endif"] : JD).join("\n")
        }

        function AD(DD) {
          var JD, FD, kD;
          const [sD, ...UD] = DD.split(/^(?=## )/m);
          return {
            title: null !== (JD = null === (FD = /^# (.+)$/m.exec(sD)) || void 0 === FD || null === (kD = FD[1]) || void 0 === kD ? void 0 : kD.trim()) && void 0 !== JD ? JD : "",
            intro: sD.replace(/^# .+\n/m, "").trim(),
            groups: UD.map((DD => {
              var JD;
              const FD = DD.indexOf("\n"),
                kD = DD.slice(3, -1 === FD ? void 0 : FD).trim();
              let sD = -1 === FD ? "" : DD.slice(FD + 1);
              const UD = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(sD);
              return UD && (sD = sD.slice(UD[0].length)), {
                heading: kD,
                from: UD ? null !== (JD = UD[1]) && void 0 !== JD ? JD : "end" : null,
                prose: sD.trim()
              }
            }))
          }
        }

        function DJ(DD) {
          var JD;
          const {
            guide: FD,
            declarations: kD,
            functionNames: sD
          } = DD, UD = DD => DD.map((DD => CD(DD, sD))), xD = new Map;
          let dD = -1;
          for (const tD of FD.groups) {
            if (null === tD.from || "end" === tD.from) continue;
            const DD = kD.findIndex((DD => DD.names.includes(tD.from)));
            if (-1 === DD) throw new Error(`"${FD.title}" starts its group "${tD.heading}" at ${tD.from}, which it doesn't show`);
            if (DD <= dD) throw new Error(`"${FD.title}"'s group "${tD.heading}" starts before the group above it`);
            xD.set(tD.heading, DD), dD = DD
          }
          if (kD.length > 0 && (0 === xD.size || 0 !== Math.min(...xD.values()))) throw new Error(`"${FD.title}" has no group for ${kD[0].names[0]}`);
          const uD = [...xD.values()].sort(((DD, JD) => DD - JD)),
            pD = [];
          for (const tD of FD.groups) {
            const JD = [`## ${tD.heading}`];
            var zD;
            if ("end" === tD.from) JD.push(...UD(null !== (zD = DD.endNotes) && void 0 !== zD ? zD : []));
            const FD = xD.get(tD.heading),
              sD = [];
            if (void 0 !== FD) {
              const xD = uD.find((DD => DD > FD));
              kD.slice(FD, xD).forEach(((FD, kD) => {
                var xD, dD;
                0 === kD && JD.push(...UD(FD.notes), ...UD(null !== (xD = null === (dD = DD.groupNotes) || void 0 === dD ? void 0 : dD.call(DD, FD)) && void 0 !== xD ? xD : []));
                sD.push(JJ(FD, 0 === kD ? [] : FD.notes, DD))
              }))
            }
            JD.push(tD.prose, ...sD), pD.push(JD.filter(Boolean).join("\n\n"))
          }
          const jD = [FD.intro, ...UD(null !== (JD = DD.intro) && void 0 !== JD ? JD : [])];
          return [`# ${FD.title}`, jD.filter(Boolean).join("\n\n"), ...pD].join("\n\n") + "\n"
        }

        function JJ(DD, JD, FD) {
          var kD, sD;
          const UD = null !== (kD = null === (sD = FD.source) || void 0 === sD ? void 0 : sD.call(FD, DD)) && void 0 !== kD ? kD : WD(DD),
            xD = [DD.doc, ...JD].filter((DD => DD.length > 0)).map((DD => CD(DD, FD.functionNames)));
          return [`### ${DD.names.join(", ")}`, `\`\`\`wgsl\n${UD}\n\`\`\``, ...xD].join("\n\n")
        }
        const FJ = new WeakMap;

        function kJ(DD) {
          let JD = FJ.get(DD);
          if (!JD) {
            JD = {
              intro: [],
              cards: []
            };
            for (const FD of DD.blocks) "heading" === FD.kind && 3 === FD.level ? JD.cards.push({
              heading: FD,
              blocks: []
            }) : JD.cards.length > 0 ? JD.cards[JD.cards.length - 1].blocks.push(FD) : JD.intro.push(FD);
            FJ.set(DD, JD)
          }
          return JD
        }

        function sJ(DD, JD, FD) {
          return DD.toLowerCase().includes(FD) || JD.some((DD => (0, iD.g)(DD).toLowerCase().includes(FD)))
        }

        function UJ(DD, JD) {
          const {
            cards: FD
          } = kJ(DD);
          return !JD || DD.heading.text.toLowerCase().includes(JD) ? FD : FD.filter((DD => sJ(DD.heading.text, DD.blocks, JD)))
        }
        const xJ = "shaders",
          dJ = "shaders";
        let uJ = null;

        function pJ() {
          return uJ ??= {
            api: wD(YD),
            wgsl: wD(MD),
            defaultPack: wD(ND)
          }, uJ
        }

        function zJ() {
          const {
            api: DD,
            wgsl: JD
          } = pJ();
          return new Set([...DD.declarations, ...JD.declarations].filter((DD => "Gj" === DD.kind || "hook" === DD.kind)).flatMap((DD => DD.names)))
        }
        const jJ = {
            define: 0,
            const: 1,
            struct: 2
          },
          tJ = [{
            id: xJ,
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
            build: DD => {
              const {
                api: JD,
                defaultPack: FD
              } = pJ(), [kD, ...sD] = JD.declarations.filter((DD => "hook" === DD.kind)), UD = new Map(FD.declarations.map((DD => [DD.names[0], DD])));
              return DJ({
                guide: AD(DD),
                intro: kD.notes,
                declarations: [{
                  ...kD,
                  notes: []
                }, ...sD],
                functionNames: zJ(),
                source: DD => {
                  const JD = UD.get(DD.names[0]);
                  return JD ? WD(JD, !0) : WD(DD)
                },
                groupNotes: DD => {
                  const JD = UD.get(DD.names[0]);
                  return JD && JD.notes.length > 0 ? [JD.notes[JD.notes.length - 1]] : []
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
            build: DD => {
              const {
                api: JD
              } = pJ();
              return DJ({
                guide: AD(DD),
                declarations: JD.declarations.filter((DD => "Gj" === DD.kind)),
                intro: JD.intro,
                functionNames: zJ()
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
            build: DD => {
              const {
                api: JD
              } = pJ(), FD = JD.declarations.filter((DD => void 0 !== jJ[DD.kind])).sort(((DD, JD) => jJ[DD.kind] - jJ[JD.kind]));
              return DJ({
                guide: AD(DD),
                declarations: FD,
                functionNames: zJ()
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
            build: DD => {
              const {
                wgsl: JD
              } = pJ();
              return DJ({
                guide: AD(DD),
                declarations: JD.declarations,
                intro: JD.intro,
                endNotes: JD.endNotes,
                functionNames: zJ()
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
                title: DD,
                intro: JD,
                textures: FD
              } = gD(), kD = new Map;
              for (const UD of FD) {
                var sD;
                const DD = UD.name.charAt(RD.length).toUpperCase();
                kD.set(DD, [...null !== (sD = kD.get(DD)) && void 0 !== sD ? sD : [], UD])
              }
              return [`# ${DD}`, JD, ...[...kD].map((DD => {
                let [JD, FD] = DD;
                return [`## ${JD}`, "| Name | File | Blocks |\n|---|---|---|\n" + FD.map((DD => {
                  const JD = DD.frames ? ` (${DD.frames})` : "";
                  return `| \`${DD.name}\` | \`${DD.file}\`${JD} | ${DD.blocks} |`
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
          eJ = Object.fromEntries(tJ.flatMap((DD => DD.file ? [
            [DD.file, DD.id]
          ] : []))),
          yJ = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function hJ(DD) {
          return "methods" === DD || "callbacks" === DD || "settings" === DD
        }
        const rJ = {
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
              setterSnippet: (DD, JD) => `api.setClientOption(playerId, "${DD}", ${JD})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (DD, JD) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${DD}", ${JD})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (DD, JD) => `api.setMobSetting(mobId, "${DD}", ${JD})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (DD, JD) => `api.setVehicleSetting(vehicleId, "${DD}", ${JD})`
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
          GJ = {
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

        function BJ(DD) {
          return DD.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function LJ(DD) {
          let JD = !1;
          return DD.split("\n").map((DD => (DD.startsWith("```") && (JD = !JD), !JD && /^#{3,} /.test(DD) ? DD.slice(1) : DD))).join("\n")
        }

        function SJ(DD) {
          return "readme" === DD ? "getting-started" : BJ(DD)
        }
        const fJ = "## Glossary of Referenced Types";
        const nJ = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...mD.e.flatMap((DD => {
            const JD = {
              id: DD.id,
              slug: SJ(DD.id),
              section: "codeApi",
              title: DD.title,
              markdown: DD.content,
              ...rJ[DD.id]
            };
            if ("readme" === DD.id) return function(DD) {
              const JD = DD.markdown.indexOf(fJ),
                FD = DD.markdown.indexOf("\n```", JD),
                kD = DD.markdown.indexOf("\n```", FD + 1);
              if (-1 === JD || -1 === FD || -1 === kD) throw new Error(`Getting started has no "${fJ}" section with a code block`);
              const sD = DD.markdown.slice(JD + 31, FD).trim(),
                UD = [...ED(DD.markdown.slice(DD.markdown.indexOf("\n", FD + 1) + 1, kD))].map((DD => {
                  let [JD, FD] = DD;
                  return `## ${JD}\n\n\`\`\`ts\n${FD}\n\`\`\`\n`
                })),
                xD = DD.markdown.slice(DD.markdown.indexOf("\n", kD + 1) + 1);
              return [{
                ...DD,
                markdown: `${DD.markdown.slice(0,JD)}${xD}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${sD}\n\n${UD.join("\n")}`
              }]
            }(JD);
            if ("howTo" === DD.id) {
              const {
                parent: DD,
                guides: FD
              } = function(DD) {
                const [JD, ...FD] = DD.markdown.split(/^(?=## )/m), kD = [JD], sD = [];
                for (const xD of FD) {
                  var UD;
                  const JD = xD.indexOf("\n"),
                    FD = xD.slice(3, JD).trim(),
                    dD = xD.slice(JD + 1);
                  if (!dD.includes("```")) {
                    kD.push(xD);
                    continue
                  }
                  const uD = null !== (UD = GJ[FD]) && void 0 !== UD ? UD : {
                    icon: "lightbulb",
                    summary: `How to use ${FD.toLowerCase()} in World Code.`
                  };
                  sD.push({
                    section: DD.section,
                    id: `${DD.id}${FD.split(/[^A-Za-z0-9]+/).map((DD=>DD.charAt(0).toUpperCase()+DD.slice(1))).join("")}`,
                    slug: `${DD.slug}-${BJ(FD)}`,
                    title: FD,
                    layout: "article",
                    sourceAnchor: (0, iD.r)(FD),
                    markdown: `# ${FD}\n\n${LJ(dD)}`,
                    ...uD
                  })
                }
                return {
                  parent: {
                    ...DD,
                    markdown: kD.join(""),
                    childPageIds: sD.map((DD => DD.id))
                  },
                  guides: sD
                }
              }(JD);
              return [DD, ...FD]
            }
            return [JD]
          })), ... function() {
            const DD = tJ.map((DD => {
              var JD, FD;
              let {
                id: kD,
                file: sD,
                path: UD,
                source: xD,
                build: dD,
                ...uD
              } = DD;
              const pD = function(DD) {
                  return DD.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((DD, JD, FD) => {
                    var kD;
                    const sD = null !== (kD = eJ[JD]) && void 0 !== kD ? kD : yJ[JD];
                    if (!sD) throw new Error(`A link to ${JD}, which isn't a docs page`);
                    return `](#${sD}${FD?`-${FD}`:""})`
                  }))
                }(null !== xD && void 0 !== xD ? xD : ""),
                zD = function(DD) {
                  return DD.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${eJ["BLOCK_TEXTURES.md"]})`)
                }(dD ? dD(pD) : pD),
                jD = null === (JD = /^# (.+)$/m.exec(zD)) || void 0 === JD || null === (FD = JD[1]) || void 0 === FD ? void 0 : FD.trim();
              if (!jD) throw new Error(`The shader docs page ${kD} has no # title`);
              return {
                id: kD,
                slug: UD ? `${dJ}/${UD}` : dJ,
                title: jD,
                markdown: zD,
                section: "shaders",
                ...uD
              }
            }));
            return DD[0].cardPageIds = DD.slice(1).map((DD => DD.id)), DD
          }()],
          qJ = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...nJ.filter((DD => void 0 !== DD.sourceAnchor)).map((DD => DD.id))]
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
            pageIds: nJ.filter((DD => "shaders" === DD.section)).map((DD => DD.id))
          }];

        function IJ(DD) {
          return nJ.find((JD => JD.id === DD))
        }
        const cJ = new Map;

        function CJ(DD) {
          let JD = cJ.get(DD.id);
          return JD || (JD = (0, iD.u)(DD.markdown, "changelog" === DD.layout ? 3 : 2), cJ.set(DD.id, JD)), JD
        }

        function ZJ(DD, JD) {
          return CJ(DD).sections.some((DD => DD.heading.anchor === JD || DD.blocks.some((DD => "heading" === DD.kind && DD.anchor === JD))))
        }

        function VJ(DD) {
          const [JD, ...FD] = DD.replace(/^#/, "").split("-"), kD = nJ.find((DD => DD.id === JD));
          if (!kD) return null;
          const sD = FD.length > 0 ? (0, iD.r)(FD.join("-")) : "";
          for (const xD of null !== (UD = kD.childPageIds) && void 0 !== UD ? UD : []) {
            var UD;
            const DD = IJ(xD);
            if (DD.sourceAnchor === sD) return {
              page: DD,
              anchor: ""
            };
            if (ZJ(DD, sD)) return {
              page: DD,
              anchor: sD
            }
          }
          return {
            page: kD,
            anchor: sD
          }
        }
        const bJ = {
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

        function TJ(DD, JD) {
          let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const kD = JD.slug ? `${DD}/${JD.slug}` : DD;
          return FD ? `${kD}#${FD}` : kD
        }
        var iJ = FD(7511);
        const mJ = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          KJ = new Set(["GameApi", "Console", "_TypeOf"]),
          EJ = 4;

        function YJ(DD) {
          let JD = DD.length;
          for (; JD > 0 && "" === DD[JD - 1].trim();) JD--;
          return DD.slice(0, JD)
        }

        function MJ(DD) {
          var JD;
          const FD = YJ(DD);
          if (null === (JD = FD.at(-1)) || void 0 === JD || !JD.trimEnd().endsWith("*/")) return {
            lines: FD,
            doc: ""
          };
          const kD = FD.findLastIndex((DD => DD.startsWith("/**")));
          return -1 === kD ? {
            lines: FD,
            doc: ""
          } : {
            lines: YJ(FD.slice(0, kD)),
            doc: FD.slice(kD).join("\n")
          }
        }

        function NJ(DD) {
          var JD;
          const FD = DD.split("\n"),
            kD = FD.flatMap(((DD, JD) => mJ.test(DD) ? [JD] : []));
          let sD = MJ(FD.slice(0, null !== (JD = kD[0]) && void 0 !== JD ? JD : FD.length)).doc;
          return kD.map(((DD, JD) => {
            var UD;
            const xD = MJ(FD.slice(DD, null !== (UD = kD[JD + 1]) && void 0 !== UD ? UD : FD.length)),
              dD = {
                name: FD[DD].match(mJ)[1],
                doc: sD,
                lines: xD.lines
              };
            return sD = xD.doc, dD
          }))
        }

        function aJ(DD) {
          var JD;
          const FD = DD.match(/^readonly \[([\s\S]*)\]$/);
          return FD ? null !== (JD = FD[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== JD ? JD : [] : null
        }

        function RJ(DD) {
          if (!DD.startsWith("{") || !DD.endsWith("}")) return null;
          const JD = {
              keys: [],
              values: []
            },
            FD = DD => {
              const FD = DD.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              FD && (JD.keys.push(FD[1].startsWith('"') ? FD[1] : `"${FD[1]}"`), JD.values.push(FD[2].trim()))
            };
          let kD = 0,
            sD = "";
          for (const UD of DD.slice(1, -1)) "{[(".includes(UD) ? kD++ : "}])".includes(UD) && kD--, ";" === UD && 0 === kD ? (FD(sD), sD = "") : sD += UD;
          return FD(sD), JD
        }

        function HJ(DD) {
          return DD.length > EJ ? `\n\t| ${DD.join("\n\t| ")}` : DD.join(" | ")
        }

        function oJ(DD, JD) {
          const FD = function(DD, JD) {
            return DD.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((DD, FD) => {
              var kD;
              const sD = null === (kD = JD.get(FD)) || void 0 === kD ? void 0 : kD.object;
              return sD ? HJ(sD.values) : DD
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((DD, FD) => {
              var kD, sD;
              const UD = null === (kD = JD.get(FD)) || void 0 === kD || null === (sD = kD.object) || void 0 === sD ? void 0 : sD.values.map(aJ);
              return null !== UD && void 0 !== UD && UD.every((DD => null !== DD)) ? HJ([...new Set(UD.flat())]) : DD
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((DD, FD) => {
              var kD;
              const sD = null === (kD = JD.get(FD)) || void 0 === kD ? void 0 : kD.members;
              return sD ? HJ(sD) : DD
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((DD, FD) => {
              var kD;
              const sD = null === (kD = JD.get(FD)) || void 0 === kD ? void 0 : kD.object;
              return sD ? HJ(sD.keys) : DD
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((DD, FD) => {
              var kD, sD;
              return null !== (kD = null === (sD = JD.get(FD)) || void 0 === sD ? void 0 : sD.text) && void 0 !== kD ? kD : DD
            }))
          }(DD.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), JD);
          return [DD.doc, FD].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function gJ(DD) {
          const JD = NJ(DD),
            FD = function(DD) {
              const JD = new Map,
                FD = DD.find((DD => "_TypeOf" === DD.name));
              let kD = null;
              const sD = () => {
                if (kD) {
                  const DD = kD.lines.join("\n");
                  JD.set(kD.name, {
                    text: DD,
                    members: aJ(DD),
                    object: RJ(DD)
                  })
                }
              };
              for (const UD of FD.lines.slice(1, -1)) {
                const DD = UD.match(/^\t([\w$]+): (.+)$/);
                DD ? (sD(), kD = {
                  name: DD[1],
                  lines: [DD[2]]
                }) : kD && kD.lines.push(UD.replace(/^\t/, ""))
              }
              return sD(), JD
            }(JD),
            kD = new Map;
          for (const sD of JD) KJ.has(sD.name) || kD.has(sD.name) || kD.set(sD.name, oJ(sD, FD));
          return kD
        }
        let vJ, PJ, lJ;

        function OJ() {
          return PJ ??= function(DD) {
            const JD = NJ(DD).find((DD => "GameApi" === DD.name)),
              FD = new Map,
              kD = JD.lines;
            for (let UD = 0; UD < kD.length; UD++) {
              var sD;
              if (!kD[UD].trimStart().startsWith("/**")) continue;
              const DD = UD;
              for (; UD < kD.length && !kD[UD].includes("*/");) UD++;
              const JD = null === (sD = kD[UD + 1]) || void 0 === sD ? void 0 : sD.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!JD) continue;
              let xD = null;
              const dD = [];
              let uD = "description",
                pD = !1;
              for (const FD of kD.slice(DD, UD + 1).join("\n").split("\n").map((DD => DD.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const DD = FD.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                DD ? (xD = DD[1].trim(), uD = "deprecation") : FD.startsWith("@") ? (uD = "otherTag", pD = !0) : "" === FD.trim() ? pD || (uD = "description", dD.push(FD)) : "deprecation" !== uD || /^[A-Z]/.test(FD.trim()) ? "otherTag" !== uD && (uD = "description", dD.push(FD)) : xD = `${xD} ${FD.trim()}`.trim()
              }
              FD.set(JD[1], {
                deprecation: xD,
                description: dD.join("\n").trim()
              })
            }
            return FD
          }(iJ.default), PJ
        }

        function QJ() {
          if (!lJ) {
            lJ = new Map;
            for (const DD of nJ) {
              const JD = (0, iD.t)(CJ(DD)).flatMap((DD => DD.blocks));
              for (const DD of (0, iD.h)(JD))
                if ("ts" === DD.lang || "typescript" === DD.lang)
                  for (const [JD, FD] of ED(DD.code)) lJ.set(JD, FD)
            }
            for (const [DD, JD] of(vJ ??= gJ(iJ.default), vJ)) lJ.has(DD) || lJ.set(DD, JD)
          }
          return lJ
        }
        const XJ = {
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
          wJ = new Map;

        function WJ() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            JD = wJ.get(DD);
          if (!JD) {
            JD = new Map;
            const FD = (DD, FD) => {
              JD.has(DD) || JD.set(DD, FD)
            };
            for (const JD of nJ)
              if (JD.section === DD)
                for (const DD of CJ(JD).sections)
                  if (hJ(JD.layout)) FD(DD.heading.text, {
                    pageId: JD.id,
                    anchor: DD.heading.anchor
                  });
                  else if ("wgsl" === JD.layout)
              for (const kD of kJ(DD).cards)
                for (const DD of kD.heading.text.split(", ")) FD(DD, {
                  pageId: JD.id,
                  anchor: kD.heading.anchor
                });
            wJ.set(DD, JD)
          }
          return JD
        }

        function AJ(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const FD = "shaders" === JD ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            kD = DD.trim().match(FD);
          return kD ? WJ(JD).get(kD[1]) : void 0
        }
        var DF = FD(1551);
        const JF = (0, kD.createContext)("/docs"),
          FF = (0, kD.createContext)("codeApi"),
          kF = (0, kD.createContext)(null),
          sF = (0, kD.createContext)(!1),
          UF = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function xF(DD) {
          const JD = DD.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return JD ? JD[1] : null
        }

        function dF(DD) {
          let {
            colour: JD
          } = DD;
          return (0, yD.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: JD
            },
            "aria-hidden": "true"
          })
        }

        function uF(DD) {
          const JD = [];
          let FD = 0;
          for (const kD of DD.matchAll(UF)) JD.push(DD.slice(FD, kD.index), (0, yD.jsx)(dF, {
            colour: kD[0]
          }), kD[0]), FD = kD.index + kD[0].length;
          return JD.push(DD.slice(FD)), JD
        }

        function pF(DD) {
          let {
            href: JD,
            children: FD
          } = DD;
          const sD = (0, kD.useContext)(JF);
          if (JD.startsWith("#")) {
            const DD = VJ(JD);
            if (DD) return (0, yD.jsx)(xD.d, {
              to: TJ(sD, DD.page, DD.anchor),
              children: (0, yD.jsx)(sF.Provider, {
                value: !0,
                children: FD
              })
            })
          }
          return (0, yD.jsx)("a", {
            href: JD,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, yD.jsx)(sF.Provider, {
              value: !0,
              children: FD
            })
          })
        }

        function zF(DD) {
          let {
            code: JD
          } = DD;
          const FD = (0, kD.useContext)(JF),
            sD = (0, kD.useContext)(FF);
          if ((0, kD.useContext)(sF)) return (0, yD.jsx)("code", {
            className: "DocsInlineCode",
            children: JD
          });
          if ("codeApi" === sD && QJ().has(JD)) return (0, yD.jsx)(yF, {
            type: JD
          });
          const UD = AJ(JD, sD);
          if (UD) return (0, yD.jsx)(xD.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: TJ(FD, IJ(UD.pageId), UD.anchor),
            children: JD
          });
          const dD = xF(JD);
          return (0, yD.jsxs)("code", {
            className: "DocsInlineCode",
            children: [dD && (0, yD.jsx)(dF, {
              colour: dD
            }), JD]
          })
        }

        function jF(DD) {
          let {
            text: JD
          } = DD;
          const FD = [];
          let sD = 0;
          for (const kD of JD.matchAll(iD.f)) {
            kD.index > sD && FD.push(...uF(JD.slice(sD, kD.index)));
            const [, DD, UD, xD, dD, uD] = kD;
            DD ? FD.push((0, yD.jsx)(zF, {
              code: (0, iD.k)(DD, UD)
            })) : xD ? FD.push((0, yD.jsx)("strong", {
              children: (0, yD.jsx)(jF, {
                text: xD
              })
            })) : FD.push((0, yD.jsx)(pF, {
              href: uD,
              children: (0, yD.jsx)(jF, {
                text: dD
              })
            })), sD = kD.index + kD[0].length
          }
          return sD < JD.length && FD.push(...uF(JD.slice(sD))), (0, yD.jsx)(yD.Fragment, {
            children: FD.map(((DD, JD) => (0, yD.jsx)(kD.Fragment, {
              children: DD
            }, JD)))
          })
        }
        const tF = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          eF = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function yF(DD) {
          let {
            type: JD
          } = DD;
          const FD = QJ(),
            sD = [];
          for (const kD of JD.trim().matchAll(tF)) {
            const [DD, JD, UD, xD, dD] = kD;
            JD ? sD.push((0, yD.jsx)("span", {
              className: "DocsTypeString",
              children: DD
            })) : UD && FD.has(UD) ? sD.push((0, yD.jsx)(BF, {
              name: UD,
              definition: FD.get(UD)
            })) : UD ? sD.push((0, yD.jsx)("span", {
              className: eF.has(UD) ? "DocsTypeKeyword" : "DocsTypeName",
              children: DD
            })) : xD ? sD.push((0, yD.jsx)("span", {
              className: "DocsTypeNumber",
              children: DD
            })) : dD ? sD.push(" ") : sD.push((0, yD.jsx)("span", {
              className: "DocsTypePunctuation",
              children: DD
            }))
          }
          return (0, yD.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: sD.map(((DD, JD) => (0, yD.jsx)(kD.Fragment, {
              children: DD
            }, JD)))
          })
        }
        const hF = 480,
          rF = 6;
        let GF = 0;

        function BF(DD) {
          let {
            name: JD,
            definition: FD
          } = DD;
          const sD = (0, kD.useContext)(JF),
            UD = XJ[JD],
            dD = (0, kD.useRef)(null),
            uD = (0, kD.useRef)(null),
            zD = (0, kD.useRef)(null),
            [jD, tD] = (0, kD.useState)(!1),
            [eD, hD] = (0, kD.useState)(null),
            GD = (0, kD.useRef)(),
            BD = (0, kD.useContext)(kF),
            [LD] = (0, kD.useState)((() => "DocsTypePopover-" + GF++)),
            SD = () => {
              clearTimeout(GD.current), tD(!0)
            },
            fD = () => {
              clearTimeout(GD.current), GD.current = setTimeout((() => {
                tD(!1)
              }), 120)
            };
          return (0, kD.useEffect)((() => {
            if (!jD) return;
            const DD = DD => {
              if ("Escape" === DD.key) {
                var JD, FD;
                if (null !== (JD = uD.current) && void 0 !== JD && JD.contains(document.activeElement)) null === (FD = dD.current) || void 0 === FD || FD.focus();
                tD(!1)
              }
            };
            return document.addEventListener("keydown", DD), () => {
              document.removeEventListener("keydown", DD)
            }
          }), [jD]), (0, kD.useEffect)((() => () => {
            clearTimeout(GD.current)
          }), []), (0, kD.useLayoutEffect)((() => {
            if (!jD || !dD.current || !uD.current) return void hD(null);
            const DD = dD.current.getBoundingClientRect(),
              JD = uD.current.offsetHeight,
              FD = Math.min(hF, window.innerWidth - 32),
              kD = Math.min(Math.max(16, DD.left), window.innerWidth - FD - 16),
              sD = DD.bottom + rF + JD < window.innerHeight;
            hD({
              left: kD,
              top: sD ? DD.bottom + rF : Math.max(16, DD.top - rF - JD)
            })
          }), [jD]), (0, yD.jsxs)(yD.Fragment, {
            children: [(0, yD.jsx)("button", {
              type: "button",
              ref: dD,
              className: "DocsTypeLink",
              "aria-expanded": jD,
              "aria-describedby": jD ? LD : void 0,
              onMouseEnter: SD,
              onMouseLeave: fD,
              onFocus: SD,
              onBlur: fD,
              onKeyDown: DD => {
                "Tab" === DD.key && !DD.shiftKey && zD.current && (DD.preventDefault(), zD.current.focus())
              },
              onClick: SD,
              children: JD
            }), jD && (0, pD.createPortal)((0, yD.jsxs)("span", {
              ref: uD,
              id: LD,
              className: "DocsTypePopover",
              role: "tooltip",
              style: eD ? {
                left: eD.left,
                top: eD.top,
                maxWidth: hF
              } : {
                visibility: "hidden"
              },
              onMouseEnter: SD,
              onMouseLeave: fD,
              onFocus: SD,
              onBlur: fD,
              children: [(0, yD.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, yD.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: JD
                }), UD && (0, yD.jsxs)(xD.d, {
                  ref: zD,
                  className: "DocsTypePopoverLink",
                  to: TJ(sD, IJ(UD)),
                  onClick: () => {
                    tD(!1)
                  },
                  onKeyDown: DD => {
                    if ("Tab" === DD.key) {
                      var JD;
                      if (DD.preventDefault(), DD.shiftKey || !dD.current || ! function(DD, JD) {
                          const FD = [...document.querySelectorAll(DF.d)],
                            kD = FD.slice(FD.indexOf(DD) + 1).find((DD => DD.getClientRects().length > 0 && !(null !== JD && void 0 !== JD && JD.contains(DD))));
                          return null === kD || void 0 === kD || kD.focus(), void 0 !== kD
                        }(dD.current, uD.current)) null === (JD = dD.current) || void 0 === JD || JD.focus();
                      DD.shiftKey || tD(!1)
                    }
                  },
                  children: [IJ(UD).title, (0, yD.jsx)(rD, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, yD.jsx)(TD, {
                lang: "ts",
                code: FD,
                compact: !0
              })]
            }), null !== BD && void 0 !== BD ? BD : document.body)]
          })
        }
        var LF = FD(870),
          SF = FD(7518),
          fF = FD(7527),
          nF = FD(7529);
        const qF = {
          progressBar: {
            jU: 30,
            tU: .075,
            eU: 5,
            yU: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            hU: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            GU: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            BU: !0,
            scale: 3,
            rotation: 15,
            LU: !1
          },
          gravityBar: {
            jU: 30,
            fU: .25,
            nU: 3,
            qU: .8,
            gravity: 1,
            IU: 1.5,
            cU: 8,
            CU: 4,
            yU: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            VU: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            TU: 5,
            iU: 1200,
            mU: .15,
            KU: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var IF = FD(414),
          cF = FD(2688);

        function CF(DD) {
          return DD.startsWith("fa-")
        }
        const ZF = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          VF = {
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

        function bF(DD) {
          return "string" === typeof DD ? "text" : "entityName" in DD || "translationKey" in DD ? "other" : (0, IF.xb)(DD) ? "progressBar" : (0, IF.ub)(DD) ? "keyBinding" : "icon" in DD ? "icon" : "str" in DD && "string" === typeof DD.str ? "text" : "other"
        }
        const TF = [{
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
          iF = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...TF],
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
                options: cF.k
              },
              isRequired: !0
            }, ...TF],
            other: []
          };

        function mF(DD) {
          return "string" === typeof DD ? {
            str: DD
          } : DD
        }

        function KF(DD, JD) {
          let FD = mF(DD);
          for (const kD of JD) FD = FD && "object" === typeof FD ? FD[kD] : void 0;
          return FD
        }

        function EF(DD, JD, FD) {
          const kD = (DD, sD) => {
            var UD;
            const xD = JD[sD],
              dD = {
                ...DD
              };
            if (sD === JD.length - 1) return void 0 === FD ? delete dD[xD] : dD[xD] = FD, dD;
            const uD = kD(null !== (UD = DD[xD]) && void 0 !== UD ? UD : {}, sD + 1);
            return 0 === Object.keys(uD).length ? delete dD[xD] : dD[xD] = uD, dD
          };
          return function(DD) {
            const JD = Object.keys(DD);
            return "string" === typeof DD.str && 1 === JD.length ? DD.str : DD
          }(kD(mF(DD), 0))
        }

        function YF(DD, JD) {
          const FD = bF(DD),
            kD = iF[FD].find((DD => DD.path.join(".") === JD.join("."))),
            sD = null !== kD && void 0 !== kD && kD.isRequired && "other" !== FD ? KF(VF[FD], JD) : void 0;
          return EF(DD, JD, sD)
        }

        function MF(DD) {
          switch (bF(DD)) {
            case "text":
              return String(KF(DD, ["str"]));
            case "icon":
              return String(KF(DD, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(KF(DD,["progress"])))}%`;
            case "keyBinding":
              return String(KF(DD, ["action"]));
            case "other":
              return JSON.stringify(DD)
          }
        }
        const NF = /^[A-Za-z_$][\w$]*$/;

        function aF(DD) {
          if (Array.isArray(DD)) return `[${DD.map(aF).join(", ")}]`;
          if (DD && "object" === typeof DD) {
            const JD = Object.entries(DD).map((DD => {
              let [JD, FD] = DD;
              return `${NF.test(JD)?JD:JSON.stringify(JD)}: ${aF(FD)}`
            }));
            return 0 === JD.length ? "{}" : `{ ${JD.join(", ")} }`
          }
          return JSON.stringify(DD)
        }

        function RF(DD) {
          const JD = DD.map(aF),
            FD = `[${JD.join(", ")}]`;
          return FD.length <= 60 ? FD : `[\n${JD.map((DD=>`    ${DD},`)).join("\n")}\n]`
        }
        const HF = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function oF(DD) {
          let JD = "";
          for (let sD = 0; sD < DD.length; sD++) {
            const UD = DD[sD];
            if ("\\" === UD) {
              var FD;
              const kD = null !== (FD = DD[sD + 1]) && void 0 !== FD ? FD : "";
              JD += "'" === kD ? "'" : UD + kD, sD++
            } else if ('"' === UD) JD += '\\"';
            else {
              var kD;
              JD += null !== (kD = HF[UD]) && void 0 !== kD ? kD : UD
            }
          }
          return `"${JD}"`
        }

        function gF(DD) {
          if ("string" === typeof DD) return !0;
          if (!DD || "object" !== typeof DD || Array.isArray(DD)) return !1;
          const JD = DD;
          return "ProgressBar" === JD.type ? "number" === typeof JD.progress : "StyledKeyBinding" === JD.type ? cF.k.includes(JD.action) : "string" === typeof JD.icon || "string" === typeof JD.str || "string" === typeof JD.entityName || "string" === typeof JD.translationKey
        }

        function vF(DD) {
          let JD;
          try {
            JD = function(DD) {
              let JD = "",
                FD = "",
                kD = 0;
              const sD = () => {
                JD += FD.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), FD = ""
              };
              for (; kD < DD.length;) {
                const UD = DD.slice(kD).search(/["'`]|\/\//);
                if (-1 === UD) {
                  FD += DD.slice(kD);
                  break
                }
                FD += DD.slice(kD, kD + UD);
                const xD = kD + UD,
                  dD = DD[xD];
                if ("/" === dD) {
                  const JD = DD.indexOf("\n", xD);
                  kD = -1 === JD ? DD.length : JD;
                  continue
                }
                if (sD(), "`" === dD) throw new Error("Use quotes rather than template strings.");
                let uD = xD + 1;
                for (; uD < DD.length && DD[uD] !== dD;) uD += "\\" === DD[uD] ? 2 : 1;
                if (uD >= DD.length) throw new Error("A string is missing its closing quote.");
                const pD = DD.slice(xD + 1, uD);
                JD += oF(pD), kD = uD + 1
              }
              return sD(), JSON.parse(JD)
            }(DD.trim())
          } catch (kD) {
            return {
              parts: null,
              error: kD instanceof SyntaxError ? "This isn't a valid array yet." : kD.message
            }
          }
          if (!Array.isArray(JD)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const FD = JD.findIndex((DD => !gF(DD)));
          return -1 !== FD ? {
            parts: null,
            error: `Part ${FD+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: JD,
            error: null
          }
        }
        const PF = 1 / LF.g.clientTicksPerSecond,
          lF = 700,
          OF = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          QF = {
            progressBar: qF.progressBar.hU,
            timedClick: qF.timedClick.icon,
            gravityBar: qF.gravityBar.icon,
            precisionBar: qF.precisionBar.icon,
            rhythmClick: qF.rhythmClick.icon
          };

        function XF(DD) {
          let {
            type: JD
          } = DD;
          const [FD, sD] = (0, kD.useState)("ready"), [xD, dD] = (0, kD.useState)(1), [uD, pD] = (0, kD.useState)(!0), zD = (0, kD.useRef)(null), jD = (0, kD.useRef)(null), tD = (0, kD.useRef)(null), eD = (0, kD.useRef)(new Set), hD = (0, kD.useRef)(!1), GD = QF[JD], BD = (0, kD.useMemo)((() => ({
            getState: () => {
              var DD, JD;
              return null !== (DD = null === (JD = tD.current) || void 0 === JD ? void 0 : JD.getState()) && void 0 !== DD ? DD : OF
            },
            onFrame: DD => (eD.current.add(DD), () => {
              eD.current.delete(DD)
            })
          })), []);
          (0, kD.useEffect)((() => {
            const DD = zD.current,
              JD = jD.current;
            if (!DD || !JD) return;
            const FD = new ResizeObserver((() => {
              dD(DD.clientWidth / Math.max(1, JD.offsetWidth))
            }));
            return FD.observe(DD), () => {
              FD.disconnect()
            }
          }), []), (0, kD.useEffect)((() => {
            var DD;
            if ("playing" !== FD) return;
            let kD = !1;
            const UD = new nF.g[JD](qF[JD], (DD => {
              kD = !0, pD(!1), sD(DD ? "succeeded" : "failed")
            }), (() => {}));
            tD.current = UD;
            let xD = 0,
              dD = performance.now(),
              uD = requestAnimationFrame((function DD(JD) {
                for (xD += Math.min(.25, (JD - dD) / 1e3), dD = JD; xD >= PF && !kD;) xD -= PF, UD.handleTick(PF);
                for (const FD of eD.current) FD();
                kD || (uD = requestAnimationFrame(DD))
              }));
            return null === (DD = zD.current) || void 0 === DD || DD.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(uD), UD.tearDown(), tD.current = null, hD.current = !1
            }
          }), [FD, JD]), (0, kD.useEffect)((() => {
            if (uD) return;
            const DD = setTimeout((() => {
              pD(!0)
            }), lF);
            return () => {
              clearTimeout(DD)
            }
          }), [uD]);
          const LD = DD => {
            var JD;
            "playing" === FD && hD.current !== DD && (hD.current = DD, null === (JD = tD.current) || void 0 === JD || JD.handleMouseInput(DD))
          };
          return (0, yD.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, yD.jsxs)("div", {
              ref: zD,
              className: UD()("DocsQteStage", {
                Playing: "playing" === FD
              }),
              tabIndex: "playing" === FD ? 0 : -1,
              role: "playing" === FD ? "button" : void 0,
              "aria-label": "playing" === FD ? `${JD} quick time event: click or press Space` : void 0,
              onPointerDown: DD => {
                0 === DD.button && LD(!0)
              },
              onPointerUp: () => {
                LD(!1)
              },
              onPointerLeave: () => {
                LD(!1)
              },
              onPointerCancel: () => {
                LD(!1)
              },
              onKeyDown: DD => {
                "playing" !== FD || " " !== DD.key && "Enter" !== DD.key || (DD.preventDefault(), LD(!0))
              },
              onKeyUp: DD => {
                "playing" !== FD || " " !== DD.key && "Enter" !== DD.key || LD(!1)
              },
              children: [(0, yD.jsx)("div", {
                ref: jD,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${xD})`
                },
                children: "playing" === FD && (0, yD.jsx)(fF.b.Provider, {
                  value: BD,
                  children: (0, yD.jsx)(SF.d, {
                    qte: {
                      type: JD,
                      parameters: qF[JD]
                    }
                  })
                })
              }), "playing" !== FD && (0, yD.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== FD && (0, yD.jsxs)("div", {
                  className: UD()("DocsQteResult", "succeeded" === FD ? "Succeeded" : "Failed"),
                  children: [(0, yD.jsx)(rD, {
                    name: "succeeded" === FD ? "check" : "cross",
                    isTinted: !0
                  }), (0, yD.jsx)("span", {
                    children: "succeeded" === FD ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, yD.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !uD,
                  onClick: () => {
                    sD("playing")
                  },
                  children: [(0, yD.jsx)(rD, {
                    name: "ready" === FD ? "play" : "replay"
                  }), (0, yD.jsx)("span", {
                    children: "ready" === FD ? `Try ${JD}` : "Play again"
                  })]
                })]
              })]
            }), GD && !CF(GD) && (0, yD.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, yD.jsx)("code", {
                children: GD
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function wF(DD) {
          let {
            level: JD,
            text: FD,
            anchor: kD,
            className: sD
          } = DD;
          const xD = `h${Math.min(JD,6)}`;
          return (0, yD.jsxs)(xD, {
                id: kD,
                className: UD()("DocsHeading", sD),
                children: [(0, yD.jsx)(jF, {
                      text: FD
                    }), (0, yD.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${kD}`,
                        "aria-label": `Link to ${FD.replace(/`/g,"")}`,children:"#"})]})}function WF(DD){let{items:JD,ordered:FD}=DD;const kD=FD?"ol":"ul";return(0,yD.jsx)(kD,{className:"DocsList",children:JD.map(((DD,JD)=>(0,yD.jsxs)("li",{children:[(0,yD.jsx)(jF,{text:DD.text}),DD.children.length>0&&(0,yD.jsx)(WF,{items:DD.children,ordered:FD})]},JD)))})}function AF(DD){const JD=DD[0],FD="paragraph"===(null===JD||void 0===JD?void 0:JD.kind)?JD.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(FD)?"warning":/^\*\*(tip|prefer)/.test(FD)?"tip":"note"}function Dk(DD){let{block:JD}=DD;switch(JD.kind){case"heading":return(0,yD.jsx)(wF,{level:JD.level,text:JD.text,anchor:JD.anchor});case"paragraph":return(0,yD.jsx)("p",{children:(0,yD.jsx)(jF,{text:JD.text})});case"code":{const DD="ts"===JD.lang?function(DD){const JD=DD.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return JD&&Object.hasOwn(qF,JD[1])?JD[1]:null}(JD.code):null;return(0,yD.jsxs)(yD.Fragment,{children:[(0,yD.jsx)(TD,{code:JD.code,lang:JD.lang}),DD&&(0,yD.jsx)(XF,{type:DD})]})}case"table":return(0,yD.jsx)("div",{className:"DocsTableScroll",children:(0,yD.jsxs)("table",{className:"DocsTable",children:[(0,yD.jsx)("thead",{children:(0,yD.jsx)("tr",{children:JD.header.map(((DD,JD)=>(0,yD.jsx)("th",{children:(0,yD.jsx)(jF,{text:DD})},JD)))})}),(0,yD.jsx)("tbody",{children:JD.rows.map(((DD,JD)=>(0,yD.jsx)("tr",{children:DD.map(((DD,JD)=>(0,yD.jsx)("td",{children:(0,yD.jsx)(jF,{text:DD})},JD)))},JD)))})]})});case"list":return(0,yD.jsx)(WF,{items:JD.items,ordered:JD.ordered});case"quote":return(0,yD.jsx)("aside",{className:UD()("DocsCallout",AF(JD.blocks)),children:(0,yD.jsx)(Jk,{blocks:JD.blocks})});case"rule":return(0,yD.jsx)("hr",{className:"DocsRule"})}}function Jk(DD){let{blocks:JD}=DD;return(0,yD.jsx)(yD.Fragment,{children:JD.map(((DD,JD)=>(0,yD.jsx)(Dk,{block:DD},JD)))})}var Fk=FD(7469),kk=FD(7478);function sk(DD){return"blocks"===DD||"items"===DD}const Uk=new Map;function xk(DD){let JD=Uk.get(DD);return JD||(JD=function(DD){const JD={entries:[],legend:[],notes:[],examples:[]};let FD=!1;for(const UD of DD.split(/\r?\n/).slice(1)){if(UD.startsWith("#")){const DD=UD.replace(/^# ?/,""),kD=DD.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);kD?JD.legend.push({code:kD[1],meaning:kD[2],usage:kD[3].trim()}):/^Examples:/.test(DD.trim())?FD=!0:FD&&DD.trim()?JD.examples.push(DD.trim()):DD.trim()&&!/^\s/.test(DD)&&JD.notes.push(DD.trim());continue}const DD=UD.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var kD,sD;DD&&JD.entries.push({name:DD[1],variants:null!==(kD=null===(sD=DD[2])||void 0===sD?void 0:sD.split(","))&&void 0!==kD?kD:[]})}return JD}("blocks"===DD?Fk:kk),Uk.set(DD,JD)),JD}function dk(DD){let{className:JD,value:FD,placeholder:kD,label:sD,onChange:UD,count:xD,children:dD}=DD;return(0,yD.jsxs)("div",{className:JD,children:[(0,yD.jsx)(rD,{name:"magnifying-glass"}),(0,yD.jsx)("input",{type:"search",value:FD,placeholder:kD,"aria-label":sD,onChange:DD=>{UD(DD.target.value)}}),dD,xD&&(0,yD.jsxs)("span",{className:"DocsFilterCount",children:[xD.visible," of ",xD.total]})]})}var uk=FD(1788);function pk(DD){const JD=DD.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return JD?JD[2]:null}function zk(DD){return"paragraph"===DD.kind&&""===DD.text.trim()}function jk(DD){const JD={name:DD.heading.text,description:[],params:[],returns:null};let FD="description";for(const sD of DD.blocks)if(!zk(sD))if("heading"===sD.kind&&/^Parameters:?$/.test(sD.text))FD="params";else if("heading"===sD.kind&&/^Returns:?$/.test(sD.text))FD="returns",JD.returns={type:"",description:[]};else if("params"!==FD||"table"!==sD.kind){if("returns"===FD&&"paragraph"===sD.kind&&""===JD.returns.type){const DD=pk(sD.text);if(null!==DD){JD.returns.type=DD.replaceAll("\\|","|");continue}}"returns"===FD?JD.returns.description.push(sD):JD.description.push(sD)}else for(const[DD,FD,UD]of sD.rows){var kD;JD.params.push({name:DD,type:null!==(kD=pk(FD))&&void 0!==kD?kD:FD,description:null!==UD&&void 0!==UD?UD:""})}return JD}const tk=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function ek(DD){return DD.filter((DD=>!zk(DD)))}const yk=/^[\w][\w .'&!:()-]*$/,hk=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function rk(DD){var JD;if("code"===DD.kind&&"text"===DD.lang){const JD=DD.code.split("\n").map((DD=>DD.trim())).filter(Boolean);return JD.length>0&&JD.every((DD=>yk.test(DD)))?JD.map((DD=>({name:DD}))):null}return"paragraph"===DD.kind&&hk.test(DD.text.trim())?[...DD.text.matchAll(/`([ ^ `]+)` / g)].flatMap((DD => DD[1].split(/,\s*/).map((DD => ({
                              name: DD.trim()
                            }))))): "table" === DD.kind && null !== (JD = DD.header[0]) && void 0 !== JD && JD.startsWith("Song") ? DD.rows.map((DD => {
                              let [JD, FD] = DD;
                              return {
                                name: JD.replace(/`/g, ""),
                                caption: FD
                              }
                            })) : null
                          }

                          function Gk(DD) {
                            const JD = [];
                            for (const FD of DD) {
                              const DD = rk(FD),
                                kD = JD.at(-1),
                                sD = "table" === FD.kind;
                              DD ? "names" === (null === kD || void 0 === kD ? void 0 : kD.kind) && kD.isSongs === sD ? kD.names.push(...DD) : JD.push({
                                kind: "names",
                                names: DD,
                                isSongs: sD
                              }) : JD.push({
                                kind: "block",
                                block: FD
                              })
                            }
                            return JD
                          }
                          const Bk = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Lk(DD, JD) {
                            return `${Bk[DD]}-${(0,iD.r)(JD)}`
                          }
                          const Sk = new WeakMap;

                          function fk(DD, JD, FD) {
                            let kD = Sk.get(JD);
                            if (!kD) {
                              kD = new Map;
                              const FD = new Set;
                              for (const sD of (0, iD.t)(JD)) {
                                const JD = Gk(ek(sD.blocks)).map((JD => {
                                  if ("block" === JD.kind) return JD;
                                  return {
                                    kind: "names",
                                    names: JD.names.map((JD => {
                                      var kD, UD;
                                      const xD = Lk(DD, JD.name);
                                      let dD = xD;
                                      for (let DD = 2; FD.has(dD); DD++) dD = `${xD}-${DD}`;
                                      return FD.add(dD), {
                                        ...JD,
                                        anchor: dD,
                                        heading: null !== (kD = null === (UD = sD.heading) || void 0 === UD ? void 0 : UD.text) && void 0 !== kD ? kD : ""
                                      }
                                    })),
                                    isSongs: JD.isSongs
                                  }
                                }));
                                kD.set(sD.blocks, JD)
                              }
                              Sk.set(JD, kD)
                            }
                            const sD = kD.get(FD);
                            if (!sD) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return sD
                          }
                          const nk = "/textures/docs/skinPreviews",
                            qk = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Ik = FD(3831),
                            ck = FD(3853);

                          function Ck(DD) {
                            return Object.hasOwn(Ik.f, DD) ? Ik.f[DD] : null
                          }
                          const Zk = {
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
                            blendMode: ck.e.Standard
                          };

                          function Vk(DD, JD, FD) {
                            return JD + (FD - JD) * DD()
                          }

                          function bk(DD, JD, FD) {
                            return DD + (JD - DD) * FD
                          }

                          function Tk(DD) {
                            return DD.length > 0 && "timeFraction" in DD[0]
                          }

                          function ik(DD, JD) {
                            if (0 === DD.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Tk(DD.colorGradients)) {
                              const FD = DD.colorGradients,
                                {
                                  color: kD
                                } = FD[Math.floor(JD() * FD.length) % FD.length];
                              return [{
                                at: 0,
                                colour: [kD[0] / 255, kD[1] / 255, kD[2] / 255, 1]
                              }]
                            }
                            return [...DD.colorGradients].sort(((DD, JD) => DD.timeFraction - JD.timeFraction)).map((DD => {
                              var FD, kD, sD;
                              const UD = DD.minColor,
                                xD = null !== (FD = DD.maxColor) && void 0 !== FD ? FD : UD,
                                dD = JD(),
                                uD = [bk(UD[0], xD[0], dD) / 255, bk(UD[1], xD[1], dD) / 255, bk(UD[2], xD[2], dD) / 255, bk(null !== (kD = UD[3]) && void 0 !== kD ? kD : 1, null !== (sD = xD[3]) && void 0 !== sD ? sD : 1, dD)];
                              return {
                                at: DD.timeFraction,
                                colour: uD
                              }
                            }))
                          }

                          function mk(DD, JD, FD, kD) {
                            const sD = Vk(kD, DD.minEmitPower, DD.maxEmitPower),
                              UD = JD => Vk(kD, Math.min(DD.dir1[JD], DD.dir2[JD]), Math.max(DD.dir1[JD], DD.dir2[JD])) * sD,
                              xD = [...DD.velocityGradients].sort(((DD, JD) => DD.timeFraction - JD.timeFraction)).map((DD => ({
                                at: DD.timeFraction,
                                factor: Vk(kD, DD.factor, DD.factor2)
                              })));
                            return {
                              pos: [Vk(kD, JD[0], FD[0]), Vk(kD, JD[1], FD[1]), Vk(kD, JD[2], FD[2])],
                              dir: [UD(0), UD(1), UD(2)],
                              age: 0,
                              life: Vk(kD, DD.minLifeTime, DD.maxLifeTime),
                              size: Vk(kD, DD.minSize, DD.maxSize),
                              colours: ik(DD, kD),
                              velocityFactors: xD
                            }
                          }

                          function Kk(DD, JD, FD, kD) {
                            if (JD < DD[0].at) return FD(Math.min(1, DD.length - 1));
                            for (let sD = 0; sD < DD.length - 1; sD++)
                              if (JD <= DD[sD + 1].at) {
                                const UD = DD[sD + 1].at - DD[sD].at;
                                return kD(FD(sD), FD(sD + 1), UD > 0 ? (JD - DD[sD].at) / UD : 1)
                              } return FD(DD.length - 1)
                          }

                          function Ek(DD) {
                            return Kk(DD.colours, DD.age / DD.life, (JD => DD.colours[JD].colour), ((DD, JD, FD) => [bk(DD[0], JD[0], FD), bk(DD[1], JD[1], FD), bk(DD[2], JD[2], FD), bk(DD[3], JD[3], FD)]))
                          }

                          function Yk(DD, JD, FD) {
                            if (DD.age += FD, DD.age >= DD.life) return !1;
                            const kD = function(DD) {
                              return 0 === DD.velocityFactors.length ? 1 : Kk(DD.velocityFactors, DD.age / DD.life, (JD => DD.velocityFactors[JD].factor), bk)
                            }(DD) * FD;
                            for (let UD = 0; UD < 3; UD++) {
                              var sD;
                              DD.pos[UD] += DD.dir[UD] * kD, DD.dir[UD] += (null !== (sD = JD[UD]) && void 0 !== sD ? sD : 0) * FD
                            }
                            return !0
                          }

                          function Mk(DD) {
                            return String(Math.round(1e6 * DD) / 1e6)
                          }

                          function Nk(DD) {
                            return `[${DD.map(Mk).join(", ")}]`
                          }

                          function ak(DD, JD) {
                            const FD = `${JD}    `;
                            return `[\n${(Tk(DD)?DD.map((DD=>{const JD=[`${FD}    timeFraction: ${Mk(DD.timeFraction)},`,`${FD}    minColor: ${Nk(DD.minColor)},`];return DD.maxColor&&JD.push(`${FD}    maxColor: ${Nk(DD.maxColor)},`),`${FD}{\n${JD.join("\n")}\n${FD}},`})):DD.map((DD=>`
                            $ {
                              FD
                            } {
                              color: $ {
                                Nk(DD.color)
                              }
                            }, `))).join("\n")}\n${JD}]`
                          }
                          const Rk = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Hk = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const gk = .6;

                          function vk(DD, JD) {
                            return `${JD?"song":"sound"}:${DD}`
                          }
                          let Pk = {
                              track: null,
                              volume: gk
                            },
                            lk = null,
                            Ok = 0,
                            Qk = 0;
                          const Xk = new Set;

                          function wk(DD) {
                            Pk = {
                              ...Pk,
                              ...DD
                            }, Xk.forEach((DD => {
                              DD()
                            }))
                          }

                          function Wk(DD) {
                            Pk.track && wk({
                              track: {
                                ...Pk.track,
                                ...DD
                              }
                            })
                          }

                          function Ak(DD) {
                            const [JD, FD] = (0, kD.useState)((() => DD(Pk))), sD = (0, kD.useRef)(DD);
                            return sD.current = DD, (0, kD.useEffect)((() => {
                              const DD = () => {
                                FD((() => sD.current(Pk)))
                              };
                              return Xk.add(DD), DD(), () => {
                                Xk.delete(DD)
                              }
                            }), []), JD
                          }

                          function Ds() {
                            Ok++;
                            const DD = lk;
                            lk = null, null === DD || void 0 === DD || DD.stop()
                          }

                          function Fs(DD, JD) {
                            let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Ds();
                            const sD = Ok,
                              {
                                track: UD
                              } = Pk,
                              xD = UD && UD.name === DD && UD.isSong === JD ? UD.duration : 0;
                            Qk = kD, wk({
                              track: {
                                name: DD,
                                isSong: JD,
                                status: "loading",
                                duration: xD
                              }
                            }), Promise.all([FD.e(247), FD.e(332)]).then((() => FD(42781))).then((FD => {
                              let {
                                playDocsSound: UD
                              } = FD;
                              sD === Ok && (lk = UD(DD, JD, Pk.volume, kD, {
                                onPlay: DD => {
                                  sD === Ok && Wk({
                                    status: "playing",
                                    duration: DD
                                  })
                                },
                                onEnd: DD => {
                                  var JD, FD;
                                  sD === Ok && (lk = null, DD ? wk({
                                    track: null
                                  }) : (Qk = null !== (JD = null === (FD = Pk.track) || void 0 === FD ? void 0 : FD.duration) && void 0 !== JD ? JD : 0, Wk({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((JD => {
                              console.error(`Could not play docs sound ${DD}`, JD), sD === Ok && wk({
                                track: null
                              })
                            }))
                          }

                          function ks() {
                            const {
                              track: DD
                            } = Pk;
                            if (!DD) return;
                            if ("playing" === DD.status && lk) return Qk = lk.PB(), lk.pause(), void Wk({
                              status: "paused"
                            });
                            if ("loading" === DD.status) return Ds(), void Wk({
                              status: "paused"
                            });
                            if (lk) return void lk.resume();
                            const JD = DD.duration > 0 && Qk >= DD.duration - .05;
                            Fs(DD.name, DD.isSong, JD ? 0 : Qk)
                          }

                          function ss() {
                            var DD;
                            return lk && "playing" === (null === (DD = Pk.track) || void 0 === DD ? void 0 : DD.status) ? lk.PB() : Qk
                          }

                          function Us(DD) {
                            var JD;
                            null === (JD = lk) || void 0 === JD || JD.setVolume(DD), wk({
                              volume: DD
                            })
                          }

                          function xs() {
                            Ds(), Qk = 0, wk({
                              track: null
                            })
                          }
                          const ds = (0, kD.createContext)(null);
                          let us = null;

                          function ps() {
                            const [DD, JD] = (0, kD.useState)(null);
                            return (0, kD.useEffect)((() => {
                              let DD = !1;
                              return us ??= Promise.all([FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(257), FD.e(40), FD.e(331)]).then((() => FD(42732))), us.then((FD => {
                                DD || JD(FD)
                              }), (DD => {
                                console.error("Could not load the docs gallery's textures", DD), us = null
                              })), () => {
                                DD = !0
                              }
                            }), []), DD
                          }
                          const zs = 24,
                            ts = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function es(DD, JD) {
                            const FD = "skins" === DD ? function(DD, JD) {
                              const FD = qk.find((JD => DD.startsWith(JD.heading)));
                              return FD ? function(DD, JD) {
                                return `${DD}-${JD}`
                              }(FD.prefix, JD) : null
                            }(JD.heading, JD.name) : null;
                            return null === FD ? null : `${nk}/${FD}.webp`
                          }

                          function ys(DD) {
                            let {
                              kind: JD,
                              entry: FD,
                              assets: sD,
                              renderedUrl: xD
                            } = DD;
                            const {
                              name: dD
                            } = FD, [uD, pD] = (0, kD.useState)(!1);
                            if ("icons" === JD && CF(dD)) return (0, yD.jsx)(uk.e, {
                              className: "DocsTileIcon",
                              name: dD
                            });
                            let zD = null;
                            var jD;
                            if ("icons" === JD) zD = null !== (jD = null === sD || void 0 === sD ? void 0 : sD.getIngameIconUrl(dD)) && void 0 !== jD ? jD : null;
                            else if ("particles" === JD) {
                              var tD, eD, hD;
                              zD = null !== (tD = null === sD || void 0 === sD ? void 0 : sD.getParticleTextureUrl(null !== (eD = null === (hD = Ck(dD)) || void 0 === hD ? void 0 : hD.texture) && void 0 !== eD ? eD : dD)) && void 0 !== tD ? tD : null
                            } else "skins" === JD && (zD = null !== xD && void 0 !== xD ? xD : ts.test(dD) ? `/textures/charSkins/previews/${dD}_preview.png` : null);
                            return !zD || uD ? (0, yD.jsx)(rD, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === JD ? "person" : "image"
                            }) : (0, yD.jsx)("img", {
                              className: UD()("DocsTileImage", {
                                Pixelated: "skins" !== JD
                              }),
                              src: zD,
                              srcSet: zD === xD ? `${zD} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${zD}`), pD(!0)
                              }
                            })
                          }

                          function hs(DD) {
                            let {
                              entry: JD,
                              isSong: FD
                            } = DD;
                            const kD = Ak((DD => {
                                let {
                                  track: kD
                                } = DD;
                                return (null === kD || void 0 === kD ? void 0 : kD.name) === JD.name && kD.isSong === FD ? kD.status : null
                              })),
                              sD = null !== kD && "paused" !== kD;
                            return (0, yD.jsxs)("button", {
                              type: "button",
                              id: JD.anchor,
                              className: UD()("DocsSoundTile", {
                                Playing: sD
                              }),
                              "data-docs-track": vk(JD.name, FD),
                              "aria-label": sD ? `Pause ${JD.name}` : `Play ${JD.name}`,
                              onClick: () => {
                                null !== kD ? ks() : Fs(JD.name, FD)
                              },
                              children: [(0, yD.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, yD.jsx)(rD, {
                                  name: sD ? "pause" : "play"
                                })
                              }), (0, yD.jsx)("code", {
                                className: "DocsSoundName",
                                children: JD.name
                              }), JD.caption && (0, yD.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: JD.caption
                              })]
                            })
                          }

                          function rs(DD) {
                            let {
                              kind: JD,
                              names: FD,
                              isSongs: sD
                            } = DD;
                            const xD = ps(),
                              [dD, uD] = BD(),
                              pD = !1 === (null === dD || void 0 === dD ? void 0 : dD.failed) ? dD.text : null,
                              zD = (0, kD.useContext)(ds),
                              [jD, tD] = (0, kD.useState)(""),
                              eD = jD.trim().toLowerCase(),
                              hD = eD ? FD.filter((DD => DD.name.toLowerCase().includes(eD))) : FD;
                            return (0, yD.jsxs)("div", {
                              className: "DocsGallery",
                              children: [FD.length > zs && (0, yD.jsx)(dk, {
                                className: "DocsGalleryFilter",
                                value: jD,
                                placeholder: `Filter ${FD.length} names\u2026`,
                                label: "Filter names",
                                onChange: tD,
                                count: eD ? {
                                  visible: hD.length,
                                  total: FD.length
                                } : null
                              }), (0, yD.jsx)("div", {
                                className: UD()("DocsGalleryGrid", `Kind-${JD}`, {
                                  Songs: sD
                                }),
                                children: hD.map((DD => {
                                  if ("sounds" === JD) return (0, yD.jsx)(hs, {
                                    entry: DD,
                                    isSong: sD
                                  }, DD.anchor);
                                  if (zD && "particles" === JD && Ck(DD.name)) return (0, yD.jsxs)("button", {
                                    type: "button",
                                    id: DD.anchor,
                                    className: UD()("DocsTile Previewable", {
                                      Copied: pD === DD.name
                                    }),
                                    title: `Play "${DD.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      zD(DD.name), uD(DD.name)
                                    },
                                    children: [(0, yD.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, yD.jsx)(ys, {
                                        kind: JD,
                                        entry: DD,
                                        assets: xD,
                                        renderedUrl: null
                                      }), (0, yD.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, yD.jsx)(rD, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, yD.jsx)("span", {
                                      className: "DocsTileName",
                                      children: pD === DD.name ? "Copied!" : DD.name
                                    })]
                                  }, DD.anchor);
                                  const FD = es(JD, DD);
                                  return (0, yD.jsxs)("button", {
                                    type: "button",
                                    id: DD.anchor,
                                    className: UD()("DocsTile", {
                                      Copied: pD === DD.name
                                    }),
                                    title: `Copy "${DD.name}"`,
                                    onClick: () => {
                                      uD(DD.name)
                                    },
                                    children: [(0, yD.jsx)("span", {
                                      className: UD()("DocsTilePreview", {
                                        Rendered: null !== FD
                                      }),
                                      children: (0, yD.jsx)(ys, {
                                        kind: JD,
                                        entry: DD,
                                        assets: xD,
                                        renderedUrl: FD
                                      })
                                    }), (0, yD.jsx)("span", {
                                      className: "DocsTileName",
                                      children: pD === DD.name ? "Copied!" : DD.name
                                    })]
                                  }, DD.anchor)
                                }))
                              })]
                            })
                          }

                          function Gs(DD) {
                            let {
                              kind: JD,
                              content: FD,
                              blocks: kD
                            } = DD;
                            return (0, yD.jsx)(yD.Fragment, {
                              children: fk(JD, FD, kD).map(((DD, FD) => "block" === DD.kind ? (0, yD.jsx)(Dk, {
                                block: DD.block
                              }, FD) : (0, yD.jsx)(rs, {
                                kind: JD,
                                names: DD.names,
                                isSongs: DD.isSongs
                              }, FD)))
                            })
                          }
                          const Bs = [{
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

                          function Ls(DD) {
                            let {
                              cards: JD = Bs,
                              label: FD = "Start here"
                            } = DD;
                            const sD = (0, kD.useContext)(JF);
                            return (0, yD.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": FD,
                              children: JD.map((DD => {
                                let {
                                  pageId: JD,
                                  countNoun: FD
                                } = DD;
                                const kD = IJ(JD);
                                return (0, yD.jsxs)(xD.d, {
                                  to: TJ(sD, kD),
                                  className: "DocsLandingCard",
                                  children: [(0, yD.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, yD.jsx)(rD, {
                                      name: kD.icon
                                    })
                                  }), (0, yD.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: kD.title
                                  }), (0, yD.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: kD.summary
                                  }), FD && (0, yD.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [CJ(kD).sections.length, " ", FD]
                                  })]
                                }, JD)
                              }))
                            })
                          }

                          function Ss(DD, JD, FD) {
                            const sD = (0, dD.p)(),
                              [UD, xD] = (0, kD.useState)(""),
                              [uD, pD] = (0, kD.useState)(null),
                              zD = (0, kD.useRef)(null);
                            return (0, kD.useEffect)((() => {
                              const kD = (0, iD.o)(sD.hash),
                                UD = DD.find((DD => JD(DD) === kD));
                              if (void 0 !== UD) zD.current = UD, xD(UD), null === FD || void 0 === FD || FD(), pD(UD);
                              else if (null !== zD.current) {
                                const DD = zD.current;
                                zD.current = null, xD((JD => JD === DD ? "" : JD)), pD(null)
                              }
                            }), [DD, JD, FD, sD.hash, sD.key]), (0, kD.useEffect)((() => {
                              var DD;
                              null !== uD && (null === (DD = document.getElementById(JD(uD))) || void 0 === DD || DD.scrollIntoView({
                                block: "center"
                              }))
                            }), [JD, uD]), {
                              filter: UD,
                              setFilter: xD,
                              targetName: uD
                            }
                          }
                          const fs = 240;

                          function ns(DD) {
                            let {
                              faces: JD
                            } = DD;
                            return (0, yD.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, yD.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${JD.top}")`
                                }
                              }), (0, yD.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${JD.left}")`
                                }
                              }), (0, yD.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${JD.right}")`
                                }
                              })]
                            })
                          }

                          function qs(DD) {
                            let {
                              src: JD
                            } = DD;
                            const [FD, sD] = (0, kD.useState)(!1);
                            return FD ? null : (0, yD.jsx)("img", {
                              src: JD,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${JD}`), sD(!0)
                              }
                            })
                          }

                          function Is(DD) {
                            let {
                              kind: JD
                            } = DD;
                            const FD = xk(JD),
                              sD = ps(),
                              [xD, dD] = (0, kD.useState)(null),
                              [uD, pD] = (0, kD.useState)(fs),
                              zD = (0, kD.useMemo)((() => FD.entries.map((DD => DD.name))), [FD]),
                              jD = (0, kD.useCallback)((DD => Lk(JD, DD)), [JD]),
                              tD = (0, kD.useCallback)((() => {
                                dD(null)
                              }), []),
                              {
                                filter: eD,
                                setFilter: hD,
                                targetName: GD
                              } = Ss(zD, jD, tD),
                              BD = eD.trim().toLowerCase(),
                              SD = FD.entries.filter((DD => (!BD || DD.name.toLowerCase().includes(BD)) && (!xD || DD.variants.includes(xD))));
                            return (0, yD.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [FD.notes.length > 0 && (0, yD.jsx)("div", {
                                className: "DocsProse",
                                children: FD.notes.map((DD => (0, yD.jsx)("p", {
                                  children: DD
                                }, DD)))
                              }), FD.legend.length > 0 && (0, yD.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, yD.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, yD.jsx)("thead", {
                                    children: (0, yD.jsxs)("tr", {
                                      children: [(0, yD.jsx)("th", {
                                        children: "Code"
                                      }), (0, yD.jsx)("th", {
                                        children: "Variant"
                                      }), (0, yD.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, yD.jsx)("tbody", {
                                    children: FD.legend.map((DD => (0, yD.jsxs)("tr", {
                                      children: [(0, yD.jsx)("td", {
                                        children: (0, yD.jsx)("button", {
                                          type: "button",
                                          className: UD()("DocsVariantChip", {
                                            Active: xD === DD.code
                                          }),
                                          "aria-pressed": xD === DD.code,
                                          title: `Show only ${JD} with ${DD.meaning} variants`,
                                          onClick: () => {
                                            dD(xD === DD.code ? null : DD.code)
                                          },
                                          children: DD.code
                                        })
                                      }), (0, yD.jsx)("td", {
                                        children: DD.meaning
                                      }), (0, yD.jsx)("td", {
                                        children: (0, yD.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: DD.usage
                                        })
                                      })]
                                    }, DD.code)))
                                  })]
                                })
                              }), FD.examples.length > 0 && (0, yD.jsx)(TD, {
                                lang: "text",
                                code: FD.examples.join("\n")
                              }), (0, yD.jsx)(dk, {
                                className: "DocsFilterBar",
                                value: eD,
                                placeholder: `Search ${FD.entries.length} ${JD}\u2026`,
                                label: `Search ${JD}`,
                                onChange: DD => {
                                  hD(DD), pD(fs)
                                },
                                count: BD || xD ? {
                                  visible: SD.length,
                                  total: FD.entries.length
                                } : null,
                                children: xD && (0, yD.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    dD(null)
                                  },
                                  children: [xD, " ", (0, yD.jsx)(rD, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, yD.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: SD.slice(0, uD).map((DD => {
                                  const FD = "blocks" === JD ? null === sD || void 0 === sD ? void 0 : sD.getBlockFaces(DD.name) : null,
                                    kD = sD && !FD ? sD.getItemTextureUrl(DD.name) : null;
                                  return (0, yD.jsxs)("div", {
                                    id: Lk(JD, DD.name),
                                    className: UD()("DocsCatalogueTile", {
                                      Linked: DD.name === GD
                                    }),
                                    children: [(0, yD.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [FD && (0, yD.jsx)(ns, {
                                        faces: FD
                                      }), kD && (0, yD.jsx)(qs, {
                                        src: kD
                                      })]
                                    }), (0, yD.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: DD.name
                                    }), DD.variants.length > 0 && (0, yD.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: DD.variants.map((DD => (0, yD.jsx)("span", {
                                        children: DD
                                      }, DD)))
                                    }), (0, yD.jsx)(LD, {
                                      text: DD.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, DD.name)
                                }))
                              }), SD.length > uD && (0, yD.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  pD(SD.length)
                                },
                                children: ["Show all ", SD.length]
                              }), 0 === SD.length && (0, yD.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", JD, " match."]
                              })]
                            })
                          }
                          var cs = FD(2024),
                            Cs = FD(762);
                          const Zs = .95 * cs.c;

                          function Vs(DD) {
                            return /^\s*```/.test(DD)
                          }

                          function bs(DD, JD) {
                            const FD = [
                              []
                            ];
                            let kD = !1;
                            for (const sD of DD.split("\n")) !kD && JD(sD) && FD.at(-1).length > 0 && FD.push([]), Vs(sD) && (kD = !kD), FD.at(-1).push(sD);
                            return FD.map((DD => DD.join("\n").trim())).filter(Boolean)
                          }

                          function Ts(DD, JD) {
                            const FD = `${"#".repeat(JD)} `,
                              kD = [];
                            let sD = !1;
                            for (const UD of DD.split("\n")) Vs(UD) ? sD = !sD : !sD && UD.startsWith(FD) && kD.push(UD.slice(FD.length).trim());
                            return kD
                          }

                          function is(DD) {
                            return DD.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class ms {
                            constructor(DD, JD) {
                              this.origin = JD, this.pages = void 0, this.partPaths = new Map;
                              const FD = DD.map((DD => {
                                const JD = JD => this.resolveLinks(DD, JD).length,
                                  FD = function(DD, JD) {
                                    const FD = DD.map((DD => JD(DD.markdown) + 2)),
                                      kD = FD.reduce(((DD, JD) => DD + JD), 0),
                                      sD = kD / Math.ceil(kD / Zs),
                                      UD = [];
                                    let xD = 0;
                                    return DD.forEach(((DD, JD) => {
                                      const kD = FD[JD];
                                      (0 === UD.length || xD + kD > Zs || xD + kD / 2 > sD) && (UD.push([]), xD = 0), UD.at(-1).push(DD), xD += kD
                                    })), UD
                                  }(function(DD, JD) {
                                    return bs(DD, (DD => DD.startsWith("## "))).flatMap((DD => {
                                      var FD;
                                      const kD = null !== (FD = Ts(DD, 2)[0]) && void 0 !== FD ? FD : "";
                                      if (JD(DD) <= Zs) return [{
                                        markdown: DD,
                                        section: kD
                                      }];
                                      let sD = !1,
                                        UD = "";
                                      return bs(DD, (DD => {
                                        const JD = sD && "" !== DD.trim();
                                        return sD = "" === DD.trim(), JD
                                      })).map((DD => {
                                        var JD;
                                        const FD = Ts(DD, 3),
                                          sD = DD.startsWith("### ") ? FD[0] : UD;
                                        return UD = null !== (JD = FD.at(-1)) && void 0 !== JD ? JD : UD, {
                                          markdown: DD,
                                          section: kD || sD
                                        }
                                      }))
                                    }))
                                  }(is(DD), JD), JD);
                                return {
                                  page: DD,
                                  groups: FD.length > 1 ? FD : []
                                }
                              }));
                              for (const {
                                  page: kD,
                                  groups: sD
                                }
                                of FD) sD.forEach(((DD, JD) => {
                                const FD = (0, cs.s)(kD.slug, JD);
                                for (const sD of DD.flatMap((DD => [...Ts(DD.markdown, 2), ...Ts(DD.markdown, 3)]))) {
                                  const DD = `${kD.id}#${(0,iD.r)(sD)}`;
                                  this.partPaths.has(DD) || this.partPaths.set(DD, FD)
                                }
                              }));
                              this.pages = FD.map((DD => {
                                let {
                                  page: JD,
                                  groups: FD
                                } = DD;
                                return {
                                  page: JD,
                                  path: (0, cs.q)(JD.slug),
                                  markdown: `# ${JD.title}\n\n${this.resolveLinks(JD,is(JD))}\n`,
                                  parts: FD.map(((DD, kD) => this.renderPart(JD, DD, kD, FD.length)))
                                }
                              }))
                            }
                            url(DD) {
                              return `${this.origin}${DD}`
                            }
                            getPage(DD) {
                              return this.pages.find((JD => JD.page.id === DD))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((DD => (DD.parts.length > 0 ? DD.parts : [{
                                path: DD.path,
                                label: "",
                                markdown: DD.markdown
                              }]).filter((DD => DD.markdown.length > cs.c))))
                            }
                            markdownUrl(DD, JD) {
                              const FD = JD && this.partPaths.get(`${DD.id}#${JD}`) || (0, cs.q)(DD.slug);
                              return this.url(JD ? `${FD}#${JD}` : FD)
                            }
                            resolveLinks(DD, JD) {
                              return JD.replace(/\]\((#[^)]+)\)/g, ((JD, FD) => {
                                var kD;
                                const sD = null !== (kD = VJ(FD)) && void 0 !== kD ? kD : this.samePageTarget(DD, FD);
                                return sD ? `](${this.markdownUrl(sD.page,sD.anchor)})` : JD
                              }))
                            }
                            samePageTarget(DD, JD) {
                              const FD = (0, iD.r)(JD.slice(1));
                              return ZJ(DD, FD) ? {
                                page: DD,
                                anchor: FD
                              } : null
                            }
                            renderPart(DD, JD, FD, kD) {
                              const sD = function(DD) {
                                  const JD = DD.map((DD => DD.section)).filter(Boolean);
                                  if (0 === JD.length) return "";
                                  const FD = JD[0],
                                    kD = JD.at(-1);
                                  return FD === kD ? FD : `${FD} to ${kD}`
                                }(JD),
                                UD = JD.map((DD => DD.markdown)).join("\n\n"),
                                xD = sD ? `It covers ${sD}. ` : "",
                                dD = `Part ${FD+1} of ${kD} of [${DD.title}](${this.url((0,cs.q)(DD.slug))}). ${xD}[llms.txt](${this.url(cs.h)}) lists every part.`;
                              return {
                                path: (0, cs.s)(DD.slug, FD),
                                label: sD,
                                markdown: `# ${DD.title}, part ${FD+1} of ${kD}\n\n${dD}\n\n${this.resolveLinks(DD,UD)}\n`
                              }
                            }
                            llmsTxt(DD) {
                              const JD = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Ks(cs.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const FD of qJ) {
                                JD.push("", `## ${FD.title}`, "");
                                for (const DD of FD.pageIds) {
                                  const FD = this.getPage(DD),
                                    {
                                      page: kD,
                                      parts: sD
                                    } = FD,
                                    UD = `About ${Ks(FD.markdown.length)} tokens${sD.length>0?`, in ${sD.length} parts:`:"."}`;
                                  JD.push(`- [${kD.title}](${this.url(FD.path)}): ${kD.summary} ${UD}`), sD.forEach(((DD, FD) => {
                                    JD.push(`  - [Part ${FD+1}${DD.label?`: ${DD.label}`:""}](${this.url(DD.path)})`)
                                  }))
                                }
                              }
                              return JD.push("", "## Optional", "", `- [Every page in one file](${this.url(cs.d)}): About ${Ks(DD.length)} tokens, for a model with a large context window.`, ""), JD.join("\n")
                            }
                            llmsFullTxt() {
                              return qJ.flatMap((DD => DD.pageIds.map((DD => this.getPage(DD).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const DD = this.llmsFullTxt(),
                                JD = this.llmsTxt(DD),
                                FD = new Map([
                                  [cs.n, JD],
                                  [cs.h, JD],
                                  [cs.d, DD]
                                ]);
                              for (const kD of this.pages) {
                                FD.set(kD.path, kD.markdown);
                                for (const DD of kD.parts) FD.set(DD.path, DD.markdown)
                              }
                              return FD
                            }
                          }

                          function Ks(DD) {
                            return `${Math.max(1,Math.round(DD/4e3))}K`
                          }
                          let Es = null;

                          function Ys() {
                            return Es ??= new ms(nJ, Cs.b), Es
                          }
                          var Ms = FD(7571);
                          const Ns = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: Ms.h
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: xJ,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${cs.k} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function as(DD, JD) {
                            const FD = new Set;
                            return qJ.flatMap((kD => {
                              if (kD.section === DD) return [{
                                key: kD.title,
                                title: kD.title,
                                links: kD.pageIds.map((DD => ({
                                  pageId: DD
                                })))
                              }];
                              const sD = Ns[kD.section];
                              return FD.has(kD.section) || JD && !sD.inStudio ? [] : (FD.add(kD.section), [{
                                key: kD.section,
                                title: sD.groupTitle,
                                links: [{
                                  pageId: sD.landingPageId,
                                  label: sD.linkTitle
                                }]
                              }])
                            }))
                          }
                          const Rs = [Ms.e, Ms.l];

                          function Hs(DD) {
                            return Ys().getPage(DD.id).parts.length > 0 ? `Read ${cs.k}, then the parts of ${Ns[DD.section].promptOwner} ${DD.title} page it lists, so I can ask questions about it.` : `Read ${Cs.b}${(0,cs.q)(DD.slug)} so I can ask questions about it. ${Ns[DD.section].promptIndex}`
                          }

                          function os(DD) {
                            let {
                              page: JD
                            } = DD;
                            const [FD, kD] = BD();
                            return (0, yD.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, yD.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  kD(Ys().getPage(JD.id).markdown)
                                },
                                children: [(0, yD.jsx)(rD, {
                                  name: !1 === (null === FD || void 0 === FD ? void 0 : FD.failed) ? "check" : "copy"
                                }), (0, yD.jsx)("span", {
                                  children: FD ? FD.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Rs.map((DD => (0, yD.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Ms.d)(DD, Hs(JD)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, yD.jsx)(rD, {
                                  name: "external-link"
                                }), (0, yD.jsxs)("span", {
                                  children: ["Open in ", DD.name]
                                })]
                              }, DD.name)))]
                            })
                          }
                          var gs = FD(7579);

                          function vs(DD) {
                            let {
                              label: JD,
                              min: FD,
                              max: kD,
                              step: sD,
                              low: UD,
                              high: xD,
                              onChange: dD
                            } = DD;
                            return (0, yD.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, yD.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, yD.jsx)("span", {
                                  children: JD
                                }), (0, yD.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: UD === xD ? UD : `${UD}\u2013${xD}`
                                })]
                              }), (0, yD.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, yD.jsx)("input", {
                                  type: "range",
                                  min: FD,
                                  max: kD,
                                  step: sD,
                                  value: Math.min(kD, UD),
                                  "aria-label": `Minimum ${JD.toLowerCase()}`,
                                  onChange: DD => {
                                    const JD = Number(DD.target.value);
                                    dD(JD, Math.max(JD, xD))
                                  }
                                }), (0, yD.jsx)("input", {
                                  type: "range",
                                  min: FD,
                                  max: kD,
                                  step: sD,
                                  value: Math.min(kD, xD),
                                  "aria-label": `Maximum ${JD.toLowerCase()}`,
                                  onChange: DD => {
                                    const JD = Number(DD.target.value);
                                    dD(Math.min(JD, UD), JD)
                                  }
                                })]
                              })]
                            })
                          }

                          function Ps(DD) {
                            let {
                              label: JD,
                              min: FD,
                              max: kD,
                              step: sD,
                              value: UD,
                              onChange: xD,
                              format: dD = String
                            } = DD;
                            return (0, yD.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, yD.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, yD.jsx)("span", {
                                  children: JD
                                }), (0, yD.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: dD(UD)
                                })]
                              }), (0, yD.jsx)("input", {
                                type: "range",
                                min: FD,
                                max: kD,
                                step: sD,
                                value: Math.min(kD, Math.max(FD, UD)),
                                "aria-label": JD,
                                onChange: DD => {
                                  xD(Number(DD.target.value))
                                }
                              })]
                            })
                          }

                          function ls(DD) {
                            let {
                              opts: JD,
                              onChange: FD
                            } = DD;
                            const kD = JD.colorGradients;
                            if (!Tk(kD)) return (0, yD.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, yD.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, yD.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, yD.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: kD.map(((DD, JD) => (0, yD.jsx)("input", {
                                  type: "color",
                                  value: (0, gs.f)(DD.color),
                                  "aria-label": `Colour ${JD+1}`,
                                  onChange: DD => {
                                    const sD = [...kD];
                                    sD[JD] = {
                                      color: (0, gs.d)(DD.target.value)
                                    }, FD(sD)
                                  }
                                }, JD)))
                              })]
                            });
                            const sD = (DD, JD) => {
                              const sD = [...kD];
                              sD[DD] = JD, FD(sD)
                            };
                            return (0, yD.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, yD.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, yD.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, yD.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), kD.map(((DD, JD) => {
                                var FD;
                                const kD = null !== (FD = DD.maxColor) && void 0 !== FD ? FD : DD.minColor;
                                return (0, yD.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, yD.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * DD.timeFraction), "%"]
                                  }), (0, yD.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,gs.f)(DD.minColor)}, ${(0,gs.f)(kD)})`
                                    }
                                  }), (0, yD.jsx)("input", {
                                    type: "color",
                                    value: (0, gs.f)(DD.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*DD.timeFraction)}%`,
                                    onChange: FD => {
                                      sD(JD, {
                                        ...DD,
                                        minColor: [...(0, gs.d)(FD.target.value), DD.minColor[3]]
                                      })
                                    }
                                  }), (0, yD.jsx)("input", {
                                    type: "color",
                                    value: (0, gs.f)(kD),
                                    "aria-label": `Maximum colour at ${Math.round(100*DD.timeFraction)}%`,
                                    onChange: FD => {
                                      sD(JD, {
                                        ...DD,
                                        maxColor: [...(0, gs.d)(FD.target.value), kD[3]]
                                      })
                                    }
                                  })]
                                }, JD)
                              }))]
                            })
                          }
                          const Os = [-.5, -.5, -.5],
                            Qs = [.5, .5, .5],
                            Xs = [0, 1, 2, 3, 4, 5, 6, 7].map((DD => [1 & DD ? Qs[0] : Os[0], 2 & DD ? Qs[1] : Os[1], 4 & DD ? Qs[2] : Os[2]]));class ws {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(DD, JD, FD, kD) {
                              const sD = Math.round(31 * JD),
                                UD = Math.round(31 * FD),
                                xD = Math.round(31 * kD),
                                dD = `${sD}|${UD}|${xD}`;
                              let uD = this.tints.get(DD);
                              (!uD || uD.size > 2e3) && (uD = new Map, this.tints.set(DD, uD));
                              let pD = uD.get(dD);
                              if (pD) return pD;
                              pD = document.createElement("canvas"), pD.width = DD.naturalWidth || 16, pD.height = DD.naturalHeight || 16;
                              const zD = pD.getContext("2d");
                              return zD ? (zD.imageSmoothingEnabled = !1, zD.drawImage(DD, 0, 0, pD.width, pD.height), zD.globalCompositeOperation = "multiply", zD.fillStyle = `rgb(${sD/31*255}, ${UD/31*255}, ${xD/31*255})`, zD.fillRect(0, 0, pD.width, pD.height), zD.globalCompositeOperation = "destination-in", zD.drawImage(DD, 0, 0, pD.width, pD.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), uD.set(dD, pD), pD
                            }
                          }

                          function Ws(DD) {
                            let {
                              opts: JD,
                              textureUrl: FD,
                              burst: sD,
                              paused: UD
                            } = DD;
                            const xD = (0, kD.useRef)(null),
                              dD = (0, kD.useRef)(JD);
                            dD.current = JD;
                            const uD = (0, kD.useRef)(UD);
                            uD.current = UD;
                            const pD = (0, kD.useRef)(null),
                              zD = (0, kD.useRef)(null),
                              jD = (0, kD.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(DD) {
                                let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const FD = [-.5, -.5, -.5],
                                  kD = [.5, .5, .5];
                                let sD = .5;
                                for (let UD = 0; UD < 40; UD++) {
                                  const UD = mk(DD, FD, kD, JD),
                                    xD = Math.max(UD.life / 30, .001);
                                  for (; Yk(UD, DD.gravity, xD);) sD = Math.max(sD, Math.hypot(UD.pos[0], UD.pos[1], UD.pos[2]) + UD.size / 2)
                                }
                                return sD
                              }(JD)))), [JD]),
                              tD = (0, kD.useRef)(jD);
                            return tD.current = jD, (0, kD.useEffect)((() => {
                              if (pD.current = null, !FD) return;
                              const DD = new Image;
                              let JD = !1;
                              return DD.onload = () => {
                                JD || (pD.current = DD)
                              }, DD.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${FD}`)
                              }, DD.src = FD, () => {
                                JD = !0
                              }
                            }), [FD]), (0, kD.useEffect)((() => {
                              var DD;
                              null === (DD = zD.current) || void 0 === DD || DD.call(zD)
                            }), [JD, sD]), (0, kD.useEffect)((() => {
                              const DD = xD.current,
                                JD = null === DD || void 0 === DD ? void 0 : DD.getContext("2d");
                              if (!DD || !JD) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const FD = new ws;
                              let kD = [],
                                sD = 0,
                                UD = -.7,
                                jD = tD.current,
                                eD = performance.now(),
                                yD = 0,
                                hD = !0,
                                rD = null;
                              const GD = () => {
                                const DD = dD.current,
                                  JD = Math.min(400, Math.max(0, Math.ceil(DD.manualEmitCount)));
                                kD = [];
                                for (let FD = 0; FD < JD; FD++) kD.push(mk(DD, Os, Qs, Math.random));
                                sD = 0
                              };
                              zD.current = GD, GD();
                              const BD = xD => {
                                yD = requestAnimationFrame(BD);
                                const zD = Math.min(.05, (xD - eD) / 1e3);
                                if (eD = xD, !hD) return;
                                const LD = window.devicePixelRatio || 1,
                                  SD = Math.round(DD.clientWidth * LD),
                                  fD = Math.round(DD.clientHeight * LD);
                                if (0 === SD || 0 === fD) return;
                                DD.width === SD && DD.height === fD || (DD.width = SD, DD.height = fD);
                                const nD = dD.current;
                                null === rD && (UD += .18 * zD), jD += (tD.current - jD) * Math.min(1, 4 * zD);
                                const qD = .6 * zD;
                                kD = kD.filter((DD => Yk(DD, nD.gravity, qD))), 0 !== kD.length || uD.current || (sD += zD, sD > .6 && GD());
                                const ID = function(DD, JD, FD, kD) {
                                  const sD = 3.2 * kD,
                                    UD = .44 * Math.min(DD, JD) * sD / kD,
                                    xD = Math.cos(FD),
                                    dD = Math.sin(FD),
                                    uD = Math.cos(.42),
                                    pD = Math.sin(.42);
                                  return (FD, kD, zD) => {
                                    const jD = FD * dD + zD * xD,
                                      tD = sD - (kD * pD + jD * uD);
                                    if (tD < .05) return null;
                                    const eD = UD / tD;
                                    return {
                                      x: DD / 2 + (FD * xD - zD * dD) * eD,
                                      y: JD / 2 - (kD * uD - jD * pD) * eD,
                                      scale: eD,
                                      depth: tD
                                    }
                                  }
                                }(SD, fD, UD, jD);
                                ! function(DD, JD, FD, kD, sD) {
                                  const UD = DD.createLinearGradient(0, 0, 0, FD);
                                  UD.addColorStop(0, "#23262d"), UD.addColorStop(1, "#16181c"), DD.globalCompositeOperation = "source-over", DD.globalAlpha = 1, DD.fillStyle = UD, DD.fillRect(0, 0, JD, FD);
                                  const xD = (JD, FD) => {
                                      const sD = kD(JD[0], JD[1], JD[2]),
                                        UD = kD(FD[0], FD[1], FD[2]);
                                      sD && UD && (DD.beginPath(), DD.moveTo(sD.x, sD.y), DD.lineTo(UD.x, UD.y), DD.stroke())
                                    },
                                    dD = Math.ceil(sD) + 1,
                                    uD = Os[1];
                                  DD.lineWidth = 1, DD.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let pD = -dD; pD <= dD; pD++) xD([pD + .5, uD, .5 - dD], [pD + .5, uD, dD + .5]), xD([.5 - dD, uD, pD + .5], [dD + .5, uD, pD + .5]);
                                  DD.strokeStyle = "rgba(255, 255, 255, 0.28)", DD.setLineDash([4, 4]);
                                  for (const pD of Xs)
                                    for (const DD of Xs) {
                                      const JD = [0, 1, 2].filter((JD => pD[JD] !== DD[JD]));
                                      1 === JD.length && pD[JD[0]] < DD[JD[0]] && xD(pD, DD)
                                    }
                                  DD.setLineDash([])
                                }(JD, SD, fD, ID, jD);
                                const cD = pD.current,
                                  CD = kD.map((DD => ({
                                    particle: DD,
                                    at: ID(DD.pos[0], DD.pos[1], DD.pos[2])
                                  }))).filter((DD => null !== DD.at)).sort(((DD, JD) => JD.at.depth - DD.at.depth));
                                JD.imageSmoothingEnabled = !1;
                                for (const DD of function(DD) {
                                    switch (DD) {
                                      case ck.e.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case ck.e.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case ck.e.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case ck.e.MultiplyAdd:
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
                                  }(nD.blendMode)) {
                                  JD.globalCompositeOperation = DD.operation;
                                  for (const {
                                      particle: kD,
                                      at: sD
                                    }
                                    of CD) {
                                    const [UD, xD, dD, uD] = Ek(kD), pD = Math.max(1, kD.size * sD.scale);
                                    JD.globalAlpha = DD.usesAlpha ? Math.min(1, Math.max(0, uD)) : 1, cD ? JD.drawImage(FD.get(cD, UD, xD, dD), sD.x - pD / 2, sD.y - pD / 2, pD, pD) : (JD.fillStyle = `rgb(${255*UD}, ${255*xD}, ${255*dD})`, JD.fillRect(sD.x - pD / 2, sD.y - pD / 2, pD, pD))
                                  }
                                }
                                JD.globalCompositeOperation = "source-over", JD.globalAlpha = 1
                              };
                              yD = requestAnimationFrame(BD);
                              const LD = new IntersectionObserver((DD => {
                                let [JD] = DD;
                                hD = JD.isIntersecting
                              }));
                              LD.observe(DD);
                              const SD = JD => {
                                  rD = JD.clientX, DD.setPointerCapture(JD.pointerId)
                                },
                                fD = DD => {
                                  null !== rD && (UD += .01 * (DD.clientX - rD), rD = DD.clientX)
                                },
                                nD = () => {
                                  rD = null
                                };
                              return DD.addEventListener("pointerdown", SD), DD.addEventListener("pointermove", fD), DD.addEventListener("pointerup", nD), DD.addEventListener("pointercancel", nD), () => {
                                cancelAnimationFrame(yD), LD.disconnect(), zD.current = null, DD.removeEventListener("pointerdown", SD), DD.removeEventListener("pointermove", fD), DD.removeEventListener("pointerup", nD), DD.removeEventListener("pointercancel", nD)
                              }
                            }), []), (0, yD.jsx)("canvas", {
                              ref: xD,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${JD.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const As = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            DU = [{
                              mode: ck.e.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: ck.e.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: ck.e.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: ck.e.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: ck.e.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            JU = (0, kD.forwardRef)((function(DD, JD) {
                              var FD, sD;
                              let {
                                textures: xD
                              } = DD;
                              const dD = ps(),
                                uD = (0, kD.useRef)(null),
                                [pD, zD] = (0, kD.useState)(Zk),
                                [jD, tD] = (0, kD.useState)("example"),
                                [eD, hD] = (0, kD.useState)(0),
                                [GD, BD] = (0, kD.useState)(!1),
                                SD = DD => {
                                  const JD = "example" === DD ? Zk : Ck(DD);
                                  JD && (zD(JD), tD(DD))
                                };
                              (0, kD.useImperativeHandle)(JD, (() => ({
                                preview: DD => {
                                  var JD;
                                  SD(DD), null === (JD = uD.current) || void 0 === JD || JD.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const fD = DD => {
                                  zD({
                                    ...pD,
                                    ...DD
                                  }), tD(null)
                                },
                                nD = function(DD, JD) {
                                  if (null !== JD) return `${Rk}    presetId: "${JD}",\n${Hk}\n})`;
                                  const FD = DD.velocityGradients.map((DD => `        {\n            timeFraction: ${Mk(DD.timeFraction)},\n            factor: ${Mk(DD.factor)},\n            factor2: ${Mk(DD.factor2)},\n        },`)),
                                    kD = [`    dir1: ${Nk(DD.dir1)},`, `    dir2: ${Nk(DD.dir2)},`, Hk, `    texture: "${DD.texture}",`, `    minLifeTime: ${Mk(DD.minLifeTime)},`, `    maxLifeTime: ${Mk(DD.maxLifeTime)},`, `    minEmitPower: ${Mk(DD.minEmitPower)},`, `    maxEmitPower: ${Mk(DD.maxEmitPower)},`, `    minSize: ${Mk(DD.minSize)},`, `    maxSize: ${Mk(DD.maxSize)},`, `    manualEmitCount: ${Mk(DD.manualEmitCount)},`, `    gravity: ${Nk(DD.gravity)},`, `    colorGradients: ${ak(DD.colorGradients,"    ")},`, `    velocityGradients: ${FD.length>0?`[\n${FD.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Mk(DD.blendMode)},`];
                                  return void 0 !== DD.hideDist && kD.push(`    hideDist: ${Mk(DD.hideDist)},`), `${Rk}${kD.join("\n")}\n})`
                                }(pD, null === jD || "example" === jD ? null : jD),
                                qD = xD.includes(pD.texture) ? xD : [...xD, pD.texture];
                              return (0, yD.jsxs)("section", {
                                ref: uD,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, yD.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, yD.jsxs)("div", {
                                    children: [(0, yD.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, yD.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, yD.jsx)(LD, {
                                    text: nD,
                                    label: "Copy code"
                                  })]
                                }), (0, yD.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, yD.jsx)("button", {
                                    type: "button",
                                    className: UD()("DocsVariantChip", {
                                      Active: "example" === jD
                                    }),
                                    onClick: () => {
                                      SD("example")
                                    },
                                    children: "Example"
                                  }), As.filter((DD => null !== Ck(DD))).map((DD => (0, yD.jsx)("button", {
                                    type: "button",
                                    className: UD()("DocsVariantChip", {
                                      Active: jD === DD
                                    }),
                                    onClick: () => {
                                      SD(DD)
                                    },
                                    children: DD
                                  }, DD))), (0, yD.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== jD && void 0 !== jD ? jD : "custom",
                                    "aria-label": "Preset",
                                    onChange: DD => {
                                      SD(DD.target.value)
                                    },
                                    children: [(0, yD.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === jD && (0, yD.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Ik.e.map((DD => (0, yD.jsx)("option", {
                                      value: DD,
                                      children: DD
                                    }, DD)))]
                                  })]
                                }), (0, yD.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, yD.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, yD.jsx)(Ws, {
                                      opts: pD,
                                      textureUrl: null !== (FD = null === dD || void 0 === dD ? void 0 : dD.getParticleTextureUrl(pD.texture)) && void 0 !== FD ? FD : null,
                                      burst: eD,
                                      paused: GD
                                    }), (0, yD.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, yD.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          hD(eD + 1)
                                        },
                                        children: [(0, yD.jsx)(rD, {
                                          name: "replay"
                                        }), (0, yD.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, yD.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": GD,
                                        onClick: () => {
                                          BD(!GD)
                                        },
                                        children: [(0, yD.jsx)(rD, {
                                          name: GD ? "play" : "pause"
                                        }), (0, yD.jsx)("span", {
                                          children: GD ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, yD.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, yD.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, yD.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, yD.jsx)("span", {
                                          children: "Texture"
                                        }), (0, yD.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: pD.texture
                                        })]
                                      }), (0, yD.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: qD.map((DD => {
                                          var JD;
                                          const FD = null !== (JD = null === dD || void 0 === dD ? void 0 : dD.getParticleTextureUrl(DD)) && void 0 !== JD ? JD : null;
                                          return (0, yD.jsx)("button", {
                                            type: "button",
                                            className: UD()("DocsParticleTexture", {
                                              Active: pD.texture === DD
                                            }),
                                            title: DD,
                                            "aria-label": DD,
                                            "aria-pressed": pD.texture === DD,
                                            onClick: () => {
                                              fD({
                                                texture: DD
                                              })
                                            },
                                            children: FD ? (0, yD.jsx)("img", {
                                              src: FD,
                                              alt: ""
                                            }) : (0, yD.jsx)(rD, {
                                              name: "image"
                                            })
                                          }, DD)
                                        }))
                                      })]
                                    }), (0, yD.jsx)(Ps, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: pD.manualEmitCount,
                                      onChange: DD => {
                                        fD({
                                          manualEmitCount: DD
                                        })
                                      }
                                    }), (0, yD.jsx)(vs, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: pD.minLifeTime,
                                      high: pD.maxLifeTime,
                                      onChange: (DD, JD) => {
                                        fD({
                                          minLifeTime: DD,
                                          maxLifeTime: JD
                                        })
                                      }
                                    }), (0, yD.jsx)(vs, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: pD.minEmitPower,
                                      high: pD.maxEmitPower,
                                      onChange: (DD, JD) => {
                                        fD({
                                          minEmitPower: DD,
                                          maxEmitPower: JD
                                        })
                                      }
                                    }), (0, yD.jsx)(vs, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: pD.minSize,
                                      high: pD.maxSize,
                                      onChange: (DD, JD) => {
                                        fD({
                                          minSize: DD,
                                          maxSize: JD
                                        })
                                      }
                                    }), (0, yD.jsx)(Ps, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (sD = pD.gravity[1]) && void 0 !== sD ? sD : 0,
                                      onChange: DD => {
                                        var JD, FD;
                                        fD({
                                          gravity: [null !== (JD = pD.gravity[0]) && void 0 !== JD ? JD : 0, DD, null !== (FD = pD.gravity[2]) && void 0 !== FD ? FD : 0]
                                        })
                                      }
                                    }), (0, yD.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, yD.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, yD.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, yD.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: pD.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: DD => {
                                          fD({
                                            blendMode: Number(DD.target.value)
                                          })
                                        },
                                        children: DU.map((DD => {
                                          let {
                                            mode: JD,
                                            label: FD
                                          } = DD;
                                          return (0, yD.jsx)("option", {
                                            value: JD,
                                            children: FD
                                          }, JD)
                                        }))
                                      })]
                                    }), (0, yD.jsx)(ls, {
                                      opts: pD,
                                      onChange: DD => {
                                        fD({
                                          colorGradients: DD
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, yD.jsx)(TD, {
                                  code: nD,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var FU = FD(7582),
                            kU = FD(2677);

                          function sU(DD, JD) {
                            return DD ? FU.b.includes(JD) ? DD.getIngameIconUrl(JD) : DD.getItemIconUrl(JD) : null
                          }

                          function UU(DD) {
                            var JD, FD, kD;
                            let {
                              part: sD,
                              assets: xD
                            } = DD;
                            const dD = sU(xD, sD.icon),
                              uD = null !== (JD = null === (FD = sD.style) || void 0 === FD ? void 0 : FD.fontSize) && void 0 !== JD ? JD : "1.8em",
                              pD = (0, IF.ec)(sD.style);
                            return (0, yD.jsxs)("span", {
                              className: UD()("DocsBloxdTextIcon", {
                                Missing: !dD
                              }),
                              style: {
                                width: uD,
                                height: uD,
                                opacity: null === (kD = sD.style) || void 0 === kD ? void 0 : kD.opacity
                              },
                              title: dD ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [dD && pD && (0, yD.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: pD,
                                  maskImage: `url("${dD}")`,
                                  WebkitMaskImage: `url("${dD}")`
                                }
                              }), dD ? (0, yD.jsx)("img", {
                                src: dD,
                                alt: "",
                                className: UD()({
                                  Tinted: pD
                                })
                              }) : (0, yD.jsx)(rD, {
                                name: "image"
                              })]
                            })
                          }

                          function xU(DD) {
                            let {
                              parts: JD,
                              className: FD
                            } = DD;
                            const kD = ps(),
                              sD = [];
                            let xD = [];
                            const dD = DD => {
                              xD.length > 0 && (sD.push((0, yD.jsx)(kU.d, {
                                text: xD
                              }, `run-${DD}`)), xD = [])
                            };
                            return JD.forEach(((DD, JD) => {
                              "icon" !== bF(DD) || CF(DD.icon) ? xD.push(DD) : (dD(JD), sD.push((0, yD.jsx)(UU, {
                                part: DD,
                                assets: kD
                              }, `icon-${JD}`)))
                            })), dD(JD.length), (0, yD.jsx)("div", {
                              className: UD()("DocsStyledTextPreview", FD),
                              children: sD
                            })
                          }
                          const dU = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let uU = null;

                          function pU(DD) {
                            if (uU ??= document.createElement("canvas").getContext("2d"), !uU) return "#000000";
                            uU.fillStyle = "#000000", uU.fillStyle = DD;
                            const JD = uU.fillStyle;
                            return JD.startsWith("#") ? JD : "#000000"
                          }

                          function zU(DD) {
                            let {
                              value: JD,
                              label: FD,
                              onChange: kD
                            } = DD;
                            return (0, yD.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, yD.jsx)("input", {
                                type: "color",
                                value: pU(JD),
                                "aria-label": `${FD} picker`,
                                onChange: DD => {
                                  kD(DD.target.value)
                                }
                              }), (0, yD.jsx)("input", {
                                type: "text",
                                value: JD,
                                placeholder: "#ffb914 or gold",
                                "aria-label": FD,
                                spellCheck: !1,
                                onChange: DD => {
                                  kD(DD.target.value)
                                }
                              })]
                            })
                          }

                          function jU(DD) {
                            let {
                              value: JD,
                              fontAwesomeIcons: FD,
                              onChange: sD
                            } = DD;
                            const xD = ps(),
                              [dD, uD] = (0, kD.useState)(CF(JD) ? "fontAwesome" : "bloxd"),
                              [pD, zD] = (0, kD.useState)(""),
                              jD = pD.trim().toLowerCase(),
                              tD = "bloxd" === dD ? FU.b : FD,
                              eD = jD ? tD.filter((DD => DD.toLowerCase().includes(jD))) : tD;
                            return (0, yD.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, yD.jsx)("input", {
                                type: "text",
                                value: JD,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: DD => {
                                  sD(DD.target.value)
                                }
                              }), (0, yD.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, yD.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((DD => (0, yD.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": dD === DD,
                                    className: UD()("DocsVariantChip", {
                                      Active: dD === DD
                                    }),
                                    onClick: () => {
                                      uD(DD)
                                    },
                                    children: "bloxd" === DD ? `Bloxd icons (${FU.b.length})` : `Font Awesome (${FD.length})`
                                  }, DD))), (0, yD.jsx)("input", {
                                    type: "search",
                                    value: pD,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: DD => {
                                      zD(DD.target.value)
                                    }
                                  })
                                ]
                              }), (0, yD.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [eD.map((DD => {
                                  const FD = "bloxd" === dD ? sU(xD, DD) : null;
                                  return (0, yD.jsx)("button", {
                                    type: "button",
                                    title: DD,
                                    "aria-label": DD,
                                    "aria-pressed": DD === JD,
                                    className: UD()("DocsIconPickerOption", {
                                      Active: DD === JD
                                    }),
                                    onClick: () => {
                                      sD(DD)
                                    },
                                    children: "fontAwesome" === dD ? (0, yD.jsx)(uk.e, {
                                      name: DD
                                    }) : FD ? (0, yD.jsx)("img", {
                                      src: FD,
                                      alt: ""
                                    }) : (0, yD.jsx)(rD, {
                                      name: "image"
                                    })
                                  }, DD)
                                })), 0 === eD.length && (0, yD.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", pD, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function tU(DD) {
                            let {
                              property: JD,
                              value: FD,
                              fontAwesomeIcons: kD,
                              onChange: sD
                            } = DD;
                            const {
                              field: UD,
                              label: xD
                            } = JD, dD = DD => "" !== DD || JD.isRequired ? DD : void 0;
                            switch (UD.kind) {
                              case "text":
                                return UD.multiline ? (0, yD.jsx)("textarea", {
                                  value: String(null !== FD && void 0 !== FD ? FD : ""),
                                  rows: 2,
                                  "aria-label": xD,
                                  onChange: DD => {
                                    sD(DD.target.value)
                                  }
                                }) : (0, yD.jsx)("input", {
                                  type: "text",
                                  value: String(null !== FD && void 0 !== FD ? FD : ""),
                                  "aria-label": xD,
                                  onChange: DD => {
                                    sD(dD(DD.target.value))
                                  }
                                });
                              case "size":
                                return (0, yD.jsx)("input", {
                                  type: "text",
                                  value: String(null !== FD && void 0 !== FD ? FD : ""),
                                  placeholder: JD.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": xD,
                                  spellCheck: !1,
                                  onChange: DD => {
                                    sD(dD(DD.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, yD.jsx)(zU, {
                                  value: String(null !== FD && void 0 !== FD ? FD : ""),
                                  label: xD,
                                  onChange: DD => {
                                    sD(dD(DD))
                                  }
                                });
                              case "colours": {
                                const DD = Array.isArray(FD) ? FD : [],
                                  JD = DD => {
                                    sD(DD.length > 0 ? DD : void 0)
                                  };
                                return (0, yD.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [DD.map(((FD, kD) => (0, yD.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, yD.jsx)(zU, {
                                      value: FD,
                                      label: `${xD} ${kD+1}`,
                                      onChange: FD => {
                                        JD(DD.map(((DD, JD) => JD === kD ? FD : DD)))
                                      }
                                    }), (0, yD.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${kD+1}`,
                                      onClick: () => {
                                        JD(DD.filter(((DD, JD) => JD !== kD)))
                                      },
                                      children: (0, yD.jsx)(rD, {
                                        name: "cross"
                                      })
                                    })]
                                  }, kD))), (0, yD.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var FD;
                                      JD([...DD, null !== (FD = DD.at(-1)) && void 0 !== FD ? FD : "#ffffff"])
                                    },
                                    children: [(0, yD.jsx)(rD, {
                                      name: "plus"
                                    }), 0 === DD.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var uD;
                                const DD = "number" === typeof FD ? FD : Number(null !== (uD = JD.defaultText) && void 0 !== uD ? uD : 0);
                                return (0, yD.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, yD.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: DD,
                                    "aria-label": xD,
                                    onChange: DD => {
                                      sD(Number(DD.target.value))
                                    }
                                  }), (0, yD.jsx)("output", {
                                    children: DD.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, yD.jsxs)("select", {
                                  value: String(null !== FD && void 0 !== FD ? FD : ""),
                                  "aria-label": xD,
                                  onChange: DD => {
                                    sD(dD(DD.target.value))
                                  },
                                  children: [!JD.isRequired && (0, yD.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", JD.defaultText, ")"]
                                  }), UD.options.map((DD => (0, yD.jsx)("option", {
                                    value: DD,
                                    children: DD
                                  }, DD)))]
                                });
                              case "icon":
                                return (0, yD.jsx)(jU, {
                                  value: String(null !== FD && void 0 !== FD ? FD : ""),
                                  fontAwesomeIcons: kD,
                                  onChange: sD
                                })
                            }
                          }

                          function eU(DD) {
                            let JD;
                            try {
                              JD = JSON.parse(DD)
                            } catch (FD) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${FD.message}`
                              }
                            }
                            return gF(JD) ? {
                              part: JD,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function yU(DD) {
                            let {
                              parts: JD,
                              index: FD,
                              fontAwesomeIcons: sD,
                              onChange: UD,
                              YK: xD,
                              onClose: dD
                            } = DD;
                            const uD = (0, kD.useContext)(kF),
                              zD = (0, kD.useRef)(null),
                              jD = JD[FD],
                              tD = bF(jD),
                              [eD, hD] = (0, kD.useState)((() => JSON.stringify(jD, null, 2))),
                              GD = (0, kD.useMemo)((() => "other" === tD ? eU(eD).error : null), [tD, eD]);
                            (0, kD.useEffect)((() => {
                              var DD;
                              null === (DD = zD.current) || void 0 === DD || DD.focus()
                            }), []);
                            const BD = (0, yD.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: DD => {
                                DD.target === DD.currentTarget && dD()
                              },
                              children: (0, yD.jsxs)("div", {
                                ref: zD,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${FD+1}: ${ZF[tD]}`,
                                tabIndex: -1,
                                onKeyDown: DD => {
                                  "Escape" === DD.key ? (DD.stopPropagation(), dD()) : "Tab" === DD.key && zD.current && function(DD, JD) {
                                    const FD = Array.from(DD.querySelectorAll(DF.d)),
                                      kD = FD[0],
                                      sD = FD.at(-1);
                                    if (!kD || !sD) return;
                                    const UD = document.activeElement;
                                    !JD.shiftKey || UD !== kD && UD !== DD ? JD.shiftKey || UD !== sD || (JD.preventDefault(), kD.focus()) : (JD.preventDefault(), sD.focus())
                                  }(zD.current, DD)
                                },
                                children: [(0, yD.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, yD.jsxs)("div", {
                                    children: [(0, yD.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", FD + 1]
                                    }), (0, yD.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: ZF[tD]
                                    })]
                                  }), (0, yD.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: dD,
                                    children: (0, yD.jsx)(rD, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, yD.jsx)(xU, {
                                  parts: JD,
                                  className: "DocsTextDialogPreview"
                                }), (0, yD.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === tD ? (0, yD.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, yD.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, yD.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: eD,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: DD => {
                                        hD(DD.target.value);
                                        const JD = eU(DD.target.value);
                                        null !== JD.part && UD(JD.part)
                                      }
                                    }), GD && (0, yD.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: GD
                                    })]
                                  }) : iF[tD].map((DD => {
                                    const JD = KF(jD, DD.path),
                                      FD = DD.isRequired ? JSON.stringify(YF(jD, DD.path)) === JSON.stringify(jD) : void 0 === JD;
                                    return (0, yD.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, yD.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, yD.jsx)("span", {
                                          children: DD.label
                                        }), (0, yD.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: FD,
                                          "aria-label": `Reset ${DD.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            UD(YF(jD, DD.path))
                                          },
                                          children: [(0, yD.jsx)(rD, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, yD.jsx)(tU, {
                                        property: DD,
                                        value: JD,
                                        fontAwesomeIcons: sD,
                                        onChange: JD => {
                                          UD(EF(jD, DD.path, JD))
                                        }
                                      }), !DD.isRequired && (0, yD.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", DD.defaultText]
                                      })]
                                    }, DD.path.join("."))
                                  }))
                                }), (0, yD.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, yD.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: xD,
                                    children: [(0, yD.jsx)(rD, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, yD.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: dD,
                                    children: "Done"
                                  })]
                                }), (0, yD.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: dU.map((DD => (0, yD.jsx)("option", {
                                    value: DD
                                  }, DD)))
                                })]
                              })
                            });
                            return uD ? (0, pD.createPortal)(BD, uD) : BD
                          }
                          const hU = [{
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
                            rU = Object.keys(VF);

                          function GU(DD) {
                            let {
                              fontAwesomeIcons: JD
                            } = DD;
                            const [FD, sD] = (0, kD.useState)(hU[0].parts), [xD, dD] = (0, kD.useState)((() => RF(hU[0].parts))), [uD, pD] = (0, kD.useState)(null), [zD, jD] = (0, kD.useState)(!1), [tD, eD] = (0, kD.useState)(null), [hD, GD] = (0, kD.useState)(!1), [BD, LD] = (0, kD.useState)(null), SD = (0, kD.useRef)(null), fD = RF(FD);
                            (0, kD.useLayoutEffect)((() => {
                              var DD;
                              if (!BD) return;
                              const JD = DD => {
                                  var JD;
                                  return null === (JD = SD.current) || void 0 === JD ? void 0 : JD.querySelector(`[data-focus-key="${DD}"]`)
                                },
                                FD = JD(BD.key);
                              null === (DD = FD && !FD.disabled ? FD : JD(BD.fallback)) || void 0 === DD || DD.focus(), LD(null)
                            }), [BD]);
                            const nD = DD => {
                                sD(DD), dD(RF(DD)), pD(null)
                              },
                              qD = DD => {
                                nD(FD.filter(((JD, FD) => FD !== DD))), LD({
                                  key: `edit-${Math.min(DD,FD.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              ID = (DD, JD) => {
                                const kD = [...FD],
                                  [sD] = kD.splice(DD, 1);
                                kD.splice(DD + JD, 0, sD), nD(kD);
                                LD({
                                  key: `${JD<0?"up":"down"}-${DD+JD}`,
                                  fallback: `edit-${DD+JD}`
                                })
                              };
                            return (0, yD.jsxs)("section", {
                              ref: SD,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, yD.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, yD.jsxs)("div", {
                                  children: [(0, yD.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, yD.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, yD.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: hU.map((DD => (0, yD.jsx)("button", {
                                  type: "button",
                                  className: UD()("DocsVariantChip", {
                                    Active: fD === RF(DD.parts)
                                  }),
                                  onClick: () => {
                                    nD(DD.parts)
                                  },
                                  children: DD.label
                                }, DD.label)))
                              }), (0, yD.jsx)(xU, {
                                parts: FD,
                                className: "DocsTextEditorPreview"
                              }), (0, yD.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, yD.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, yD.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, yD.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [FD.map(((DD, JD) => {
                                      const kD = bF(DD);
                                      return (0, yD.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, yD.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${JD}`,
                                          "aria-label": `Edit part ${JD+1}, ${ZF[kD]}`,
                                          onClick: () => {
                                            eD(JD)
                                          },
                                          children: [(0, yD.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: ZF[kD]
                                          }), (0, yD.jsx)(xU, {
                                            parts: [DD],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== kD && (0, yD.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: MF(DD)
                                          })]
                                        }), (0, yD.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, yD.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${JD+1} up`,
                                            "data-focus-key": `up-${JD}`,
                                            disabled: 0 === JD,
                                            onClick: () => {
                                              ID(JD, -1)
                                            },
                                            children: (0, yD.jsx)(rD, {
                                              name: "chevron-up"
                                            })
                                          }), (0, yD.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${JD+1} down`,
                                            "data-focus-key": `down-${JD}`,
                                            disabled: JD === FD.length - 1,
                                            onClick: () => {
                                              ID(JD, 1)
                                            },
                                            children: (0, yD.jsx)(rD, {
                                              name: "chevron-down"
                                            })
                                          }), (0, yD.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${JD+1}`,
                                            onClick: () => {
                                              qD(JD)
                                            },
                                            children: (0, yD.jsx)(rD, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, JD)
                                    })), 0 === FD.length && (0, yD.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, yD.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: DD => {
                                      "Escape" === DD.key && hD && (DD.stopPropagation(), GD(!1), LD({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, yD.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": hD,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        GD(!hD)
                                      },
                                      children: [(0, yD.jsx)(rD, {
                                        name: "plus"
                                      }), "Add a part", (0, yD.jsx)(rD, {
                                        name: hD ? "chevron-up" : "chevron-down"
                                      })]
                                    }), hD && (0, yD.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: rU.map((DD => (0, yD.jsx)("li", {
                                        children: (0, yD.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (DD => {
                                              nD([...FD, VF[DD]]), GD(!1), eD(FD.length)
                                            })(DD)
                                          },
                                          children: ZF[DD]
                                        })
                                      }, DD)))
                                    })]
                                  })]
                                }), (0, yD.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, yD.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, yD.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": zD,
                                      onClick: () => {
                                        jD(!zD)
                                      },
                                      children: [(0, yD.jsx)(rD, {
                                        name: zD ? "check" : "pencil"
                                      }), zD ? "Done" : "Edit"]
                                    })]
                                  }), zD ? (0, yD.jsxs)(yD.Fragment, {
                                    children: [(0, yD.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: xD,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: DD => {
                                        dD(DD.target.value);
                                        const JD = vF(DD.target.value);
                                        pD(JD.error), JD.parts && sD(JD.parts)
                                      }
                                    }), uD && (0, yD.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: uD
                                    })]
                                  }) : (0, yD.jsx)(TD, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${fD})`
                                  })]
                                })]
                              }), null !== tD && tD < FD.length && (0, yD.jsx)(yU, {
                                parts: FD,
                                index: tD,
                                fontAwesomeIcons: JD,
                                onChange: DD => {
                                  ((DD, JD) => {
                                    nD(FD.map(((FD, kD) => kD === DD ? JD : FD)))
                                  })(tD, DD)
                                },
                                YK: () => {
                                  qD(tD), eD(null)
                                },
                                onClose: () => {
                                  eD(null), LD({
                                    key: `edit-${tD}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var BU = FD(7608),
                            LU = FD(7589),
                            SU = FD(7600),
                            fU = FD(7613),
                            nU = FD(6565);
                          const qU = 40,
                            IU = 800,
                            cU = 150,
                            CU = 8e3,
                            ZU = 2e3;

                          function VU(DD, JD) {
                            return 12 * Math.log2(JD / DD)
                          }

                          function bU(DD, JD) {
                            return Math.round(DD * 2 ** (JD / 12) * 10) / 10
                          }

                          function TU(DD) {
                            return `${DD} ms`
                          }

                          function iU(DD) {
                            return `${DD} st`
                          }
                          const mU = [{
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

                          function KU(DD) {
                            let {
                              synth: JD,
                              onChange: FD
                            } = DD;
                            const kD = (0, BU.n)(JD);
                            return (0, yD.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, yD.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, yD.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, yD.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, yD.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, yD.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, yD.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: BU.f.map((DD => (0, yD.jsx)("button", {
                                      type: "button",
                                      className: UD()("DocsVariantChip", {
                                        Active: JD.waveform === DD
                                      }),
                                      "aria-pressed": JD.waveform === DD,
                                      onClick: () => {
                                        FD({
                                          waveform: DD
                                        })
                                      },
                                      children: DD
                                    }, DD)))
                                  })]
                                }), (0, yD.jsx)(Ps, {
                                  label: "Pitch",
                                  min: 0,
                                  max: VU(qU, IU),
                                  step: .1,
                                  value: VU(qU, JD.pitchHz),
                                  format: () => `${JD.pitchHz} Hz`,
                                  onChange: DD => {
                                    FD({
                                      pitchHz: bU(qU, DD)
                                    })
                                  }
                                }), (0, yD.jsx)(Ps, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: JD.syllableMs,
                                  format: TU,
                                  onChange: DD => {
                                    FD({
                                      syllableMs: DD
                                    })
                                  }
                                }), (0, yD.jsx)(Ps, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: JD.volume,
                                  onChange: DD => {
                                    FD({
                                      volume: DD
                                    })
                                  }
                                })]
                              }), (0, yD.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, yD.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, yD.jsx)(Ps, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: JD.durationMs,
                                  format: TU,
                                  onChange: DD => {
                                    FD({
                                      durationMs: DD
                                    })
                                  }
                                }), (0, yD.jsx)(Ps, {
                                  label: "Fade in",
                                  min: 0,
                                  max: kD.durationMs,
                                  step: 1,
                                  value: kD.attackMs,
                                  format: TU,
                                  onChange: DD => {
                                    FD({
                                      attackMs: DD
                                    })
                                  }
                                }), (0, yD.jsx)(Ps, {
                                  label: "Fade out",
                                  min: 0,
                                  max: kD.durationMs - kD.attackMs,
                                  step: 1,
                                  value: kD.releaseMs,
                                  format: TU,
                                  onChange: DD => {
                                    FD({
                                      releaseMs: DD
                                    })
                                  }
                                }), (0, yD.jsx)(Ps, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: JD.glideSemitones,
                                  format: iU,
                                  onChange: DD => {
                                    FD({
                                      glideSemitones: DD
                                    })
                                  }
                                }), (0, yD.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, yD.jsx)(nU.d, {
                                    checked: null !== JD.lowpassHz,
                                    onChange: DD => {
                                      FD({
                                        lowpassHz: DD.target.checked ? ZU : null
                                      })
                                    }
                                  }), (0, yD.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== JD.lowpassHz && (0, yD.jsx)(Ps, {
                                  label: "Filter",
                                  min: 0,
                                  max: VU(cU, CU),
                                  step: .1,
                                  value: VU(cU, JD.lowpassHz),
                                  format: () => `${JD.lowpassHz} Hz`,
                                  onChange: DD => {
                                    FD({
                                      lowpassHz: bU(cU, DD)
                                    })
                                  }
                                })]
                              }), (0, yD.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, yD.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), mU.map((DD => {
                                  let {
                                    key: kD,
                                    label: sD,
                                    max: UD
                                  } = DD;
                                  return (0, yD.jsx)(Ps, {
                                    label: sD,
                                    min: 0,
                                    max: UD,
                                    step: .1,
                                    value: JD.intonation[kD],
                                    format: iU,
                                    onChange: DD => {
                                      FD({
                                        intonation: {
                                          ...JD.intonation,
                                          [kD]: DD
                                        }
                                      })
                                    }
                                  }, kD)
                                }))]
                              })]
                            })
                          }
                          const EU = Object.keys(BU.j),
                            YU = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function MU(DD) {
                            var JD;
                            const FD = JSON.stringify((0, BU.n)(DD));
                            return null !== (JD = EU.find((DD => JSON.stringify((0, BU.n)(BU.j[DD])) === FD))) && void 0 !== JD ? JD : null
                          }

                          function NU(DD) {
                            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof DD || null === DD) return JSON.stringify(DD);
                            return `{\n${Object.entries(DD).map((DD=>{let[FD,kD]=DD;return`${JD}    ${FD}: ${NU(kD,`${JD}    `)},`})).join("\n")}\n${JD}}`
                          }

                          function aU(DD, JD, FD) {
                            const kD = MU(DD),
                              sD = [`    line: ${JSON.stringify(JD)},`];
                            return FD && sD.push(`    speakerName: ${JSON.stringify(FD)},`), sD.push("    voice,"), `const voice = ${kD?JSON.stringify(kD):NU((0,BU.n)(DD))}\n\napi.setClientOption(playerId, "dialogue", {\n${sD.join("\n")}\n})`
                          }
                          const RU = 400,
                            HU = 90;
                          let oU = null;

                          function gU(DD, JD, FD) {
                            return oU ??= new AudioContext, oU.resume(), (0, fU.d)(oU, oU.destination, DD, JD, FD, (() => {}))
                          }

                          function vU() {
                            const [DD, JD] = (0, kD.useState)(BU.j.regular), [FD, sD] = (0, kD.useState)(YU[0]), [xD, dD] = (0, kD.useState)("Innkeeper"), [uD, pD] = (0, kD.useState)(0), zD = Ak((DD => DD.volume)), jD = (0, kD.useRef)(null), tD = (0, kD.useRef)(0), eD = (0, kD.useRef)(0), hD = () => {
                              var DD;
                              null === (DD = jD.current) || void 0 === DD || DD.call(jD), jD.current = null
                            };
                            (0, kD.useEffect)((() => () => {
                              var DD;
                              null === (DD = jD.current) || void 0 === DD || DD.call(jD), window.clearTimeout(tD.current)
                            }), []);
                            const GD = (0, kD.useMemo)((() => ({
                                line: FD,
                                speakerName: xD || void 0,
                                voice: DD
                              })), [FD, xD, DD]),
                              BD = (0, kD.useRef)(GD);
                            BD.current = GD;
                            const SD = MU(DD),
                              fD = DD => {
                                window.clearTimeout(tD.current), hD();
                                const {
                                  plan: JD,
                                  synth: FD
                                } = (0, SU.g)(DD);
                                FD && (jD.current = gU(FD, JD.blips, zD)), pD((DD => DD + 1))
                              },
                              nD = aU(DD, FD, xD);
                            return (0, yD.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, yD.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, yD.jsxs)("div", {
                                  children: [(0, yD.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, yD.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, yD.jsx)(LD, {
                                  text: nD,
                                  label: "Copy code"
                                })]
                              }), (0, yD.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [EU.map((DD => (0, yD.jsx)("button", {
                                  type: "button",
                                  className: UD()("DocsVariantChip", {
                                    Active: SD === DD
                                  }),
                                  "aria-pressed": SD === DD,
                                  onClick: () => {
                                    (DD => {
                                      const FD = BU.j[DD];
                                      JD(FD), fD({
                                        ...GD,
                                        voice: FD
                                      })
                                    })(DD)
                                  },
                                  children: DD
                                }, DD))), !SD && (0, yD.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, yD.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, yD.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, yD.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, yD.jsx)(LU.c, {
                                      display: GD
                                    }, uD)
                                  }), (0, yD.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: DD => {
                                      DD.preventDefault(), fD(GD)
                                    },
                                    children: [(0, yD.jsx)("input", {
                                      value: FD,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: DD => {
                                        sD(DD.target.value)
                                      }
                                    }), (0, yD.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, yD.jsx)(rD, {
                                        name: "play"
                                      }), (0, yD.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, yD.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: YU.map((DD => (0, yD.jsx)("button", {
                                      type: "button",
                                      className: UD()("DocsVariantChip", {
                                        Active: FD === DD
                                      }),
                                      onClick: () => {
                                        var JD;
                                        sD(JD = DD), fD({
                                          ...GD,
                                          line: JD
                                        })
                                      },
                                      children: DD
                                    }, DD)))
                                  }), (0, yD.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, yD.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, yD.jsx)("input", {
                                      value: xD,
                                      placeholder: "No name",
                                      onChange: DD => {
                                        dD(DD.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, yD.jsx)(KU, {
                                  synth: DD,
                                  onChange: FD => {
                                    const kD = {
                                      ...DD,
                                      ...FD
                                    };
                                    JD(kD);
                                    const sD = {
                                        ...GD,
                                        voice: kD
                                      },
                                      UD = performance.now();
                                    if (UD - eD.current >= HU) {
                                      eD.current = UD, hD();
                                      const DD = (0, SU.g)(sD).plan.blips[0];
                                      DD && (jD.current = gU((0, BU.n)(kD), [{
                                        ...DD,
                                        atMs: 0
                                      }], zD))
                                    }
                                    window.clearTimeout(tD.current), tD.current = window.setTimeout((() => {
                                      fD(BD.current)
                                    }), RU)
                                  }
                                })]
                              }), (0, yD.jsx)(TD, {
                                code: nD,
                                lang: "ts"
                              })]
                            })
                          }
                          var PU = FD(7627);
                          const lU = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            OU = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            QU = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${OU}`, "g"), PU.q],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, PU.q]
                            ];

                          function XU(DD) {
                            return `${DD.pageId}#${DD.anchor}`
                          }
                          let wU, WU, AU;

                          function Dx(DD) {
                            const JD = (0, iD.g)(DD),
                              FD = new Set;
                            for (const [, , kD] of JD.matchAll(iD.c)) {
                              const DD = kD.startsWith("#") ? VJ(kD) : null,
                                JD = DD ? XU({
                                  pageId: DD.page.id,
                                  anchor: DD.anchor
                                }) : null;
                              null !== JD && (wU || (wU = new Set(nJ.flatMap((DD => hJ(DD.layout) ? CJ(DD).sections.map((JD => XU({
                                pageId: DD.id,
                                anchor: JD.heading.anchor
                              }))) : [])))), wU).has(JD) && FD.add(JD)
                            }
                            for (const [, , kD] of JD.matchAll(lU)) {
                              const DD = AJ(kD);
                              DD && FD.add(XU(DD))
                            }
                            return FD
                          }

                          function Jx(DD, JD) {
                            const FD = new Set,
                              kD = function(DD) {
                                return DD.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(DD);
                            for (const [, sD] of kD.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) FD.add(sD);
                            for (const [sD, UD] of QU)
                              for (const [, DD] of(0, PU.g)(kD, sD, UD)) JD.has(DD) && FD.add(DD);
                            return FD
                          }

                          function Fx(DD, JD, FD, kD) {
                            const sD = DD.get(JD);
                            sD ? !kD && sD.some((DD => DD.pageId === FD.pageId)) || sD.push(FD) : DD.set(JD, [FD])
                          }
                          const kx = /^[A-Za-z_$][\w$]*$/;

                          function sx(DD) {
                            return kx.test(DD.name) ? DD.name : "options"
                          }

                          function Ux(DD, JD) {
                            const FD = DD.params.map(sx).join(", ");
                            return JD ? `${DD.name} = (${FD}) => {\n\t\n}` : `api.${DD.name}(${FD})`
                          }

                          function xx(DD) {
                            let {
                              method: JD,
                              isCallback: FD
                            } = DD;
                            return (0, yD.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, yD.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [FD ? (0, yD.jsxs)(yD.Fragment, {
                                  children: [(0, yD.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: JD.name
                                  }), (0, yD.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, yD.jsxs)(yD.Fragment, {
                                  children: [(0, yD.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, yD.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: JD.name
                                  }), (0, yD.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), JD.params.map(((DD, FD) => (0, yD.jsxs)(kD.Fragment, {
                                  children: [FD > 0 && (0, yD.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, yD.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${JD.name}-${sx(DD)}`,
                                    children: DD.name
                                  })]
                                }, DD.name))), (0, yD.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: FD ? ") => " : ")"
                                }), FD && !JD.returns && (0, yD.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), JD.returns && JD.returns.type && (0, yD.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!FD && (0, yD.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, yD.jsx)(yF, {
                                  type: JD.returns.type
                                })]
                              })]
                            })
                          }

                          function dx(DD) {
                            let {
                              title: JD,
                              references: FD
                            } = DD;
                            const sD = (0, kD.useContext)(JF);
                            return (0, yD.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, yD.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: JD
                              }), FD.map((DD => (0, yD.jsx)(xD.d, {
                                to: TJ(sD, IJ(DD.pageId), DD.anchor),
                                children: DD.label
                              }, `${DD.pageId}#${DD.anchor}`)))]
                            })
                          }

                          function ux(DD) {
                            var JD, FD;
                            let {
                              pageId: kD,
                              anchor: sD
                            } = DD;
                            const UD = XU({
                                pageId: kD,
                                anchor: sD
                              }),
                              xD = null !== (JD = function() {
                                if (!AU) {
                                  AU = new Map;
                                  const kD = new Set(nJ.filter((DD => "callbacks" === DD.layout)).flatMap((DD => CJ(DD).sections.map((DD => DD.heading.text)))));
                                  for (const sD of nJ)
                                    if (("article" === sD.layout || "snippets" === sD.layout) && "codeApi" === sD.section)
                                      for (const UD of (0, iD.t)(CJ(sD)))
                                        for (const {
                                            code: xD
                                          }
                                          of(0, iD.h)(UD.blocks))
                                          for (const dD of Jx(xD, kD)) {
                                            const kD = WJ().get(dD);
                                            if (kD) {
                                              var DD, JD, FD;
                                              const xD = {
                                                pageId: sD.id,
                                                anchor: null !== (DD = null === (JD = UD.heading) || void 0 === JD ? void 0 : JD.anchor) && void 0 !== DD ? DD : "",
                                                label: null !== (FD = sD.navTitle) && void 0 !== FD ? FD : sD.title
                                              };
                                              Fx(AU, XU(kD), xD, !1)
                                            }
                                          }
                                }
                                return AU
                              }().get(UD)) && void 0 !== JD ? JD : [],
                              dD = null !== (FD = function() {
                                if (!WU) {
                                  WU = new Map;
                                  const DD = IJ("changelog");
                                  for (const JD of CJ(DD).sections) {
                                    const FD = new Set(JD.blocks.flatMap((DD => [...Dx(DD)])));
                                    for (const kD of FD) {
                                      const FD = {
                                        pageId: DD.id,
                                        anchor: JD.heading.anchor,
                                        label: JD.heading.text
                                      };
                                      Fx(WU, kD, FD, !0)
                                    }
                                  }
                                }
                                return WU
                              }().get(UD)) && void 0 !== FD ? FD : [];
                            return 0 === xD.length && 0 === dD.length ? null : (0, yD.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [xD.length > 0 && (0, yD.jsx)(dx, {
                                title: "Used in",
                                references: xD
                              }), dD.length > 0 && (0, yD.jsx)(dx, {
                                title: "Changelog",
                                references: dD
                              })]
                            })
                          }

                          function px(DD) {
                            let {
                              method: JD,
                              pageId: FD,
                              anchor: kD,
                              isCallback: sD
                            } = DD;
                            const UD = sD ? void 0 : OJ().get(JD.name),
                              xD = JD.description.length > 0 || null === UD || void 0 === UD || !UD.description ? JD.description : (0, iD.v)(UD.description);
                            return (0, yD.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, yD.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, yD.jsx)(wF, {
                                  level: 2,
                                  text: JD.name,
                                  anchor: kD,
                                  className: "DocsCardTitle"
                                }), (0, yD.jsx)(LD, {
                                  text: Ux(JD, sD),
                                  label: sD ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, yD.jsx)(xx, {
                                method: JD,
                                isCallback: sD
                              }), UD && null !== UD.deprecation && (0, yD.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, yD.jsx)("strong", {
                                  children: "Deprecated"
                                }), UD.deprecation && (0, yD.jsxs)(yD.Fragment, {
                                  children: [": ", (0, yD.jsx)(jF, {
                                    text: (dD = UD.deprecation, (0, PU.y)(dD, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, PU.n)("`\\w"), (DD => {
                                      let [JD] = DD;
                                      return WJ().has(JD) ? `\`${JD}\`` : JD
                                    })))
                                  })]
                                })]
                              }), xD.length > 0 && (0, yD.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, yD.jsx)(Jk, {
                                  blocks: xD
                                })
                              }), JD.params.length > 0 && (0, yD.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, yD.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, yD.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: JD.params.map((DD => (0, yD.jsxs)("div", {
                                    id: `${JD.name}-${sx(DD)}`,
                                    className: "DocsParam",
                                    children: [(0, yD.jsxs)("dt", {
                                      children: [(0, yD.jsx)("code", {
                                        className: "DocsParamName",
                                        children: DD.name
                                      }), (0, yD.jsx)(yF, {
                                        type: DD.type
                                      })]
                                    }), DD.description && (0, yD.jsx)("dd", {
                                      children: (0, yD.jsx)(jF, {
                                        text: DD.description
                                      })
                                    })]
                                  }, DD.name)))
                                })]
                              }), JD.returns && (JD.returns.type || JD.returns.description.length > 0) && (0, yD.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, yD.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, yD.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [JD.returns.type && (0, yD.jsx)(yF, {
                                    type: JD.returns.type
                                  }), JD.returns.description.length > 0 && (0, yD.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, yD.jsx)(Jk, {
                                      blocks: JD.returns.description
                                    })
                                  })]
                                })]
                              }), (0, yD.jsx)(ux, {
                                pageId: FD,
                                anchor: kD
                              })]
                            });
                            var dD
                          }

                          function zx(DD) {
                            var JD;
                            return null !== DD.defaultValue && "undefined" !== DD.defaultValue ? DD.defaultValue : null !== (JD = DD.example) && void 0 !== JD ? JD : "value"
                          }

                          function jx(DD) {
                            let {
                              setting: JD,
                              pageId: FD,
                              anchor: kD,
                              setterSnippet: sD
                            } = DD;
                            const UD = null === JD.defaultValue ? null : xF(JD.defaultValue);
                            return (0, yD.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, yD.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, yD.jsx)(wF, {
                                  level: 2,
                                  text: JD.name,
                                  anchor: kD,
                                  className: "DocsCardTitle"
                                }), (0, yD.jsx)(LD, {
                                  text: sD(JD.name, zx(JD)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, yD.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, yD.jsxs)("div", {
                                  children: [(0, yD.jsx)("dt", {
                                    children: "Type"
                                  }), (0, yD.jsx)("dd", {
                                    children: (0, yD.jsx)(yF, {
                                      type: JD.type
                                    })
                                  })]
                                }), null !== JD.defaultValue && (0, yD.jsxs)("div", {
                                  children: [(0, yD.jsx)("dt", {
                                    children: "Default"
                                  }), (0, yD.jsx)("dd", {
                                    children: (0, yD.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [UD && (0, yD.jsx)(dF, {
                                        colour: UD
                                      }), JD.defaultValue]
                                    })
                                  })]
                                }), null !== JD.example && (0, yD.jsxs)("div", {
                                  children: [(0, yD.jsx)("dt", {
                                    children: "Example"
                                  }), (0, yD.jsx)("dd", {
                                    children: (0, yD.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: JD.example
                                    })
                                  })]
                                })]
                              }), JD.description.length > 0 && (0, yD.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, yD.jsx)(Jk, {
                                  blocks: JD.description
                                })
                              }), (0, yD.jsx)(ux, {
                                pageId: FD,
                                anchor: kD
                              })]
                            })
                          }

                          function tx(DD) {
                            let {
                              section: JD
                            } = DD;
                            return (0, yD.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, yD.jsx)(wF, {
                                level: 2,
                                text: JD.heading.text,
                                anchor: JD.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, yD.jsx)("div", {
                                className: "DocsProse",
                                children: (0, yD.jsx)(Jk, {
                                  blocks: JD.blocks
                                })
                              })]
                            })
                          }

                          function ex(DD) {
                            let {
                              section: JD
                            } = DD;
                            return (0, yD.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, yD.jsx)(wF, {
                                level: JD.heading.level,
                                text: JD.heading.text,
                                anchor: JD.heading.anchor
                              }), (0, yD.jsx)(Jk, {
                                blocks: JD.blocks
                              })]
                            })
                          }
                          var yx = FD(2493);

                          function hx(DD) {
                            let {
                              action: JD,
                              detail: FD
                            } = DD;
                            return (0, yD.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [JD, (0, yD.jsx)("span", {
                                className: "DocsActionDetail",
                                children: FD
                              })]
                            })
                          }

                          function rx(DD) {
                            let {
                              label: JD,
                              fileName: FD,
                              detail: kD,
                              blob: sD
                            } = DD;
                            return (0, yD.jsx)(hx, {
                              action: (0, yD.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, yx.c)(sD(), FD)
                                },
                                "aria-label": `Download ${FD}`,
                                children: [(0, yD.jsx)(rD, {
                                  name: "layers"
                                }), (0, yD.jsx)("span", {
                                  children: JD
                                })]
                              }),
                              detail: (0, yD.jsxs)(yD.Fragment, {
                                children: [(0, yD.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: FD
                                }), kD && (0, yD.jsx)("span", {
                                  children: kD
                                })]
                              })
                            })
                          }

                          function Gx(DD) {
                            let {
                              title: JD,
                              downloads: FD
                            } = DD;
                            return (0, yD.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, yD.jsx)(wF, {
                                level: 2,
                                text: JD,
                                anchor: (0, iD.r)(JD)
                              }), FD.map((DD => (0, yD.jsx)(rx, {
                                label: DD.name,
                                fileName: DD.fileName,
                                detail: DD.detail,
                                blob: DD.blob
                              }, DD.fileName)))]
                            })
                          }

                          function Bx() {
                            const [DD, JD] = (0, kD.useState)(null), [sD, UD] = (0, kD.useState)(!1);
                            return (0, kD.useEffect)((() => {
                              let DD = !1;
                              return FD.e(168).then((() => FD(42790))).then((FD => {
                                const kD = FD.getShaderKitDownloads();
                                DD || JD(kD)
                              })).catch((JD => {
                                console.error("Could not load the shader pack downloads", JD), DD || UD(!0)
                              })), () => {
                                DD = !0
                              }
                            }), []), sD ? (0, yD.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : DD ? (0, yD.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, yD.jsx)(Gx, {
                                title: "Packs",
                                downloads: DD.packs
                              }), (0, yD.jsx)(Gx, {
                                title: "Presets",
                                downloads: DD.presets
                              }), (0, yD.jsx)(Gx, {
                                title: "API files",
                                downloads: DD.apiFiles
                              })]
                            }) : (0, yD.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var Lx = FD(7630);

                          function Sx() {
                            return (0, yD.jsx)(hx, {
                              action: (0, yD.jsxs)(xD.d, {
                                className: "DocsActionButton",
                                to: Lx.$,
                                children: [(0, yD.jsx)(rD, {
                                  name: "sparkle"
                                }), (0, yD.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function fx() {
                            const DD = vD(),
                              JD = ps(),
                              [FD, sD] = (0, kD.useState)(fs),
                              xD = (0, kD.useMemo)((() => DD.map((DD => DD.name))), [DD]),
                              {
                                filter: dD,
                                setFilter: uD,
                                targetName: pD
                              } = Ss(xD, PD),
                              zD = dD.trim().toLowerCase(),
                              jD = (0, kD.useMemo)((() => zD ? DD.filter((DD => [DD.name, DD.file, DD.blocks].some((DD => DD.toLowerCase().includes(zD))))) : DD), [DD, zD]);
                            return (0, yD.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, yD.jsx)(rx, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([aD], {
                                  type: "text/markdown"
                                })
                              }), (0, yD.jsx)(dk, {
                                className: "DocsFilterBar",
                                value: dD,
                                placeholder: `Search ${DD.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: DD => {
                                  uD(DD), sD(fs)
                                },
                                count: zD ? {
                                  visible: jD.length,
                                  total: DD.length
                                } : null
                              }), (0, yD.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: jD.slice(0, FD).map((DD => {
                                  var FD;
                                  const kD = null !== (FD = null === JD || void 0 === JD ? void 0 : JD.getBlockTextureUrl(DD.file)) && void 0 !== FD ? FD : null;
                                  return (0, yD.jsxs)("div", {
                                    id: PD(DD.name),
                                    className: UD()("DocsCatalogueTile", {
                                      Linked: DD.name === pD
                                    }),
                                    children: [(0, yD.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: kD && (0, yD.jsx)(qs, {
                                        src: kD
                                      })
                                    }), (0, yD.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: DD.name,
                                      children: [(0, yD.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: RD
                                      }), DD.name.slice(RD.length)]
                                    }), (0, yD.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [DD.file, DD.frames && ` (${DD.frames})`]
                                    }), DD.blocks && (0, yD.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: DD.blocks
                                    }), (0, yD.jsx)(LD, {
                                      text: DD.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, DD.name)
                                }))
                              }), jD.length > FD && (0, yD.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  sD(jD.length)
                                },
                                children: ["Show all ", jD.length]
                              }), 0 === jD.length && (0, yD.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function nx(DD) {
                            let {
                              section: JD,
                              query: FD
                            } = DD;
                            const {
                              intro: kD
                            } = kJ(JD);
                            return (0, yD.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, yD.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, yD.jsx)(wF, {
                                  level: JD.heading.level,
                                  text: JD.heading.text,
                                  anchor: JD.heading.anchor
                                }), (!FD || sJ("", kD, FD)) && (0, yD.jsx)(Jk, {
                                  blocks: kD
                                })]
                              }), UJ(JD, FD).map((DD => (0, yD.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, yD.jsx)(wF, {
                                  level: 3,
                                  text: DD.heading.text,
                                  anchor: DD.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, yD.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, yD.jsx)(Jk, {
                                    blocks: DD.blocks
                                  })
                                })]
                              }, DD.heading.anchor)))]
                            })
                          }
                          const qx = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function Ix(DD) {
                            var JD, FD;
                            return null !== (JD = null === (FD = DD.cardKind) || void 0 === FD ? void 0 : FD.many) && void 0 !== JD ? JD : qx[DD.layout]
                          }

                          function cx(DD, JD, FD) {
                            return "wgsl" !== DD.layout ? JD.length : JD.reduce(((DD, JD) => DD + UJ(JD, FD).length), 0)
                          }

                          function Cx(DD) {
                            let {
                              page: JD,
                              section: FD,
                              query: kD
                            } = DD;
                            if ("wgsl" === JD.layout) return (0, yD.jsx)(nx, {
                              section: FD,
                              query: kD
                            });
                            if ("methods" === JD.layout || "callbacks" === JD.layout) return (0, yD.jsx)(px, {
                              method: jk(FD),
                              pageId: JD.id,
                              anchor: FD.heading.anchor,
                              isCallback: "callbacks" === JD.layout
                            });
                            if ("settings" === JD.layout) {
                              const DD = function(DD) {
                                const JD = {
                                  name: DD.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const kD of DD.blocks) {
                                  var FD;
                                  if (zk(kD)) continue;
                                  const DD = "paragraph" === kD.kind ? kD.text.match(tk) : null;
                                  if (!DD) {
                                    JD.description.push(kD);
                                    continue
                                  }
                                  const sD = null !== (FD = pk(DD[2])) && void 0 !== FD ? FD : DD[2];
                                  "Type" === DD[1] ? JD.type = sD : "Default" === DD[1] ? JD.defaultValue = sD : "" !== sD && (JD.example = sD)
                                }
                                return JD.type ? JD : null
                              }(FD);
                              if (DD) return (0, yD.jsx)(jx, {
                                setting: DD,
                                pageId: JD.id,
                                anchor: FD.heading.anchor,
                                setterSnippet: JD.setterSnippet
                              })
                            }
                            return "snippets" === JD.layout ? (0, yD.jsx)(tx, {
                              section: FD
                            }) : "changelog" === JD.layout ? (0, yD.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, yD.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, yD.jsx)(wF, {
                                  level: 2,
                                  text: FD.heading.text,
                                  anchor: FD.heading.anchor
                                })
                              }), (0, yD.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, yD.jsx)(Jk, {
                                  blocks: ek(FD.blocks)
                                })
                              })]
                            }) : JD.gallery ? (0, yD.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, yD.jsx)(wF, {
                                level: FD.heading.level,
                                text: FD.heading.text,
                                anchor: FD.heading.anchor
                              }), (0, yD.jsx)(Gs, {
                                kind: JD.gallery,
                                content: CJ(JD),
                                blocks: FD.blocks
                              })]
                            }) : (0, yD.jsx)(ex, {
                              section: FD
                            })
                          }

                          function Zx(DD) {
                            var JD;
                            let {
                              page: FD,
                              onTocChange: sD
                            } = DD;
                            const UD = CJ(FD),
                              [xD, dD] = (0, kD.useState)(""),
                              uD = "article" !== FD.layout,
                              pD = sk(FD.gallery) ? FD.gallery : null,
                              zD = null !== pD,
                              jD = xD.trim().toLowerCase(),
                              tD = (0, kD.useRef)(null),
                              eD = (0, kD.useCallback)((DD => {
                                var JD;
                                null === (JD = tD.current) || void 0 === JD || JD.preview(DD)
                              }), []),
                              hD = (0, kD.useMemo)((() => {
                                if (!FD.hasParticlePlayground) return [];
                                const DD = Gk(UD.intro).find((DD => "names" === DD.kind && !DD.names.some((DD => null !== Ck(DD.name)))));
                                return "names" === (null === DD || void 0 === DD ? void 0 : DD.kind) ? DD.names.map((DD => DD.name)) : []
                              }), [FD, UD]),
                              rD = (0, kD.useMemo)((() => {
                                if (!FD.hasTextPlayground) return [];
                                const DD = UD.sections.flatMap((DD => DD.blocks.flatMap((DD => {
                                  var JD;
                                  return (null !== (JD = rk(DD)) && void 0 !== JD ? JD : []).flatMap((DD => CF(DD.name) ? [DD.name] : []))
                                }))));
                                return [...new Set(DD)]
                              }), [FD, UD]),
                              GD = (0, kD.useMemo)((() => jD ? UD.sections.filter((DD => sJ(DD.heading.text, DD.blocks, jD))) : UD.sections), [UD, jD]),
                              BD = (0, kD.useMemo)((() => function(DD, JD) {
                                let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return DD.hasTextureCatalogue ? [] : "wgsl" === DD.layout ? JD.flatMap((DD => {
                                  const JD = UJ(DD, FD).map((DD => ({
                                    anchor: DD.heading.anchor,
                                    text: DD.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: DD.heading.anchor,
                                    text: DD.heading.text,
                                    level: 2
                                  }, ...JD]
                                })) : "article" !== DD.layout ? JD.map((DD => ({
                                  anchor: DD.heading.anchor,
                                  text: DD.heading.text,
                                  level: 2
                                }))) : JD.flatMap((DD => {
                                  const JD = DD.blocks.flatMap((DD => "heading" === DD.kind && 3 === DD.level ? [{
                                    anchor: DD.anchor,
                                    text: DD.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: DD.heading.anchor,
                                    text: DD.heading.text,
                                    level: 2
                                  }, ...JD]
                                }))
                              }(FD, GD, jD)), [FD, GD, jD]),
                              LD = cx(FD, UD.sections, ""),
                              SD = null !== (JD = FD.childPageIds) && void 0 !== JD ? JD : FD.cardPageIds;
                            return (0, kD.useEffect)((() => {
                              sD(BD)
                            }), [BD, sD]), (0, yD.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, yD.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, yD.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: UD.title || FD.title
                                }), (0, yD.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: FD.summary
                                }), (0, yD.jsx)(os, {
                                  page: FD
                                }), uD && (0, yD.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, yD.jsxs)("span", {
                                    children: [(0, yD.jsx)("strong", {
                                      children: LD
                                    }), " ", Ix(FD)]
                                  })
                                })]
                              }), "" === FD.slug && (0, yD.jsx)(Ls, {}), pD && (0, yD.jsx)(Is, {
                                kind: pD
                              }, pD), FD.hasParticlePlayground && (0, yD.jsx)(JU, {
                                ref: tD,
                                textures: hD
                              }), !zD && UD.intro.length > 0 && (0, yD.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: FD.gallery ? (0, yD.jsx)(ds.Provider, {
                                  value: FD.hasParticlePlayground ? eD : null,
                                  children: (0, yD.jsx)(Gs, {
                                    kind: FD.gallery,
                                    content: UD,
                                    blocks: UD.intro
                                  })
                                }) : (0, yD.jsx)(Jk, {
                                  blocks: ek(UD.intro)
                                })
                              }), FD.hasShaderPackBrowse && (0, yD.jsx)(Sx, {}), FD.hasTextPlayground && (0, yD.jsx)(GU, {
                                fontAwesomeIcons: rD
                              }), FD.hasVoicePlayground && (0, yD.jsx)(vU, {}), SD && (0, yD.jsx)(Ls, {
                                cards: SD.map((DD => ({
                                  pageId: DD
                                }))),
                                label: FD.title
                              }), FD.hasTextureCatalogue && (0, yD.jsx)(fx, {}), FD.hasShaderDownloads && (0, yD.jsx)(Bx, {}), uD && (0, yD.jsx)(dk, {
                                className: "DocsFilterBar",
                                value: xD,
                                placeholder: `Filter ${LD} ${Ix(FD)}\u2026`,
                                label: `Filter ${Ix(FD)}`,
                                onChange: dD,
                                count: jD ? {
                                  visible: cx(FD, GD, jD),
                                  total: LD
                                } : null
                              }), !zD && !FD.hasTextureCatalogue && (0, yD.jsxs)("div", {
                                className: `DocsSections Layout-${FD.layout}`,
                                children: [GD.map((DD => (0, yD.jsx)(Cx, {
                                  page: FD,
                                  section: DD,
                                  query: jD
                                }, DD.heading.anchor))), jD && 0 === GD.length && (0, yD.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", Ix(FD), " match \u201c", xD, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const Vx = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function bx(DD) {
                            let {
                              entry: JD,
                              isActive: FD,
                              onNavigate: kD,
                              label: sD,
                              children: xD
                            } = DD;
                            return (0, yD.jsx)("a", {
                              href: `#${JD.anchor}`,
                              "aria-label": sD,
                              className: UD()(`Level${JD.level}`, {
                                Active: FD
                              }),
                              "aria-current": FD ? "location" : void 0,
                              onClick: DD => {
                                DD.preventDefault(), kD(JD.anchor)
                              },
                              children: xD
                            })
                          }

                          function Tx(DD) {
                            let {
                              toc: JD,
                              activeAnchor: FD,
                              onNavigate: sD
                            } = DD;
                            const xD = Math.max(0, JD.findIndex((DD => DD.anchor === FD))),
                              dD = (0, kD.useRef)(null),
                              uD = (0, kD.useRef)(!1);
                            (0, kD.useEffect)((() => {
                              var DD, FD;
                              const kD = null === (DD = dD.current) || void 0 === DD ? void 0 : DD.closest(".DocsToc"),
                                sD = null === (FD = dD.current) || void 0 === FD ? void 0 : FD.querySelector(".DocsTimelineNotch.Active");
                              if (!kD || !sD) return;
                              let UD = 0;
                              if (xD === JD.length - 1) UD = kD.scrollHeight;
                              else if (xD > 0) {
                                const DD = kD.getBoundingClientRect(),
                                  JD = sD.getBoundingClientRect();
                                UD = kD.scrollTop + JD.top + JD.height / 2 - (DD.top + kD.clientHeight / 2)
                              }
                              kD.scrollTo({
                                top: UD,
                                behavior: uD.current ? "smooth" : "auto"
                              }), uD.current = !0
                            }), [xD, JD.length]);
                            const pD = [];
                            return JD.forEach(((DD, JD) => {
                              var FD, kD, sD;
                              const UD = function(DD) {
                                  const JD = DD.trim().match(Vx);
                                  return JD ? {
                                    day: JD[1],
                                    month: `${JD[2]} ${JD[3]}`
                                  } : null
                                }(DD.text),
                                xD = null !== (FD = null === UD || void 0 === UD ? void 0 : UD.month) && void 0 !== FD ? FD : null;
                              null !== xD && (null === (kD = pD.at(-1)) || void 0 === kD ? void 0 : kD.month) === xD || pD.push({
                                month: xD,
                                entries: []
                              }), pD.at(-1).entries.push({
                                entry: DD,
                                day: null !== (sD = null === UD || void 0 === UD ? void 0 : UD.day) && void 0 !== sD ? sD : null,
                                index: JD
                              })
                            })), (0, yD.jsx)("ol", {
                              ref: dD,
                              className: "DocsTimeline",
                              children: pD.map((DD => {
                                let {
                                  month: JD,
                                  entries: FD
                                } = DD;
                                return (0, yD.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [JD && (0, yD.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: JD
                                  }), (0, yD.jsx)("ol", {
                                    children: FD.map((DD => {
                                      let {
                                        entry: JD,
                                        day: FD,
                                        index: kD
                                      } = DD;
                                      return (0, yD.jsx)("li", {
                                        className: UD()("DocsTimelineNotch", {
                                          Passed: kD < xD,
                                          Active: kD === xD
                                        }),
                                        children: (0, yD.jsx)(bx, {
                                          entry: JD,
                                          isActive: kD === xD,
                                          onNavigate: sD,
                                          label: JD.text,
                                          children: (0, yD.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== FD && void 0 !== FD ? FD : JD.text
                                          })
                                        })
                                      }, JD.anchor)
                                    }))
                                  })]
                                }, FD[0].entry.anchor)
                              }))
                            })
                          }

                          function ix(DD) {
                            let {
                              isChangelog: JD,
                              toc: FD,
                              activeAnchor: kD,
                              onNavigate: sD
                            } = DD;
                            return 0 === FD.length ? null : (0, yD.jsxs)(yD.Fragment, {
                              children: [(0, yD.jsx)("div", {
                                className: "DocsTocTitle",
                                children: JD ? "Updates" : "On this page"
                              }), JD ? (0, yD.jsx)(Tx, {
                                toc: FD,
                                activeAnchor: kD,
                                onNavigate: sD
                              }) : (0, yD.jsx)("ul", {
                                children: FD.map((DD => (0, yD.jsx)("li", {
                                  children: (0, yD.jsx)(bx, {
                                    entry: DD,
                                    isActive: DD.anchor === kD,
                                    onNavigate: sD,
                                    children: DD.text.replace(/`/g, "")
                                  })
                                }, DD.anchor)))
                              })]
                            })
                          }
                          const mx = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            Kx = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Ex = 20,
                            Yx = 10,
                            Mx = 40,
                            Nx = 120,
                            ax = new Map;

                          function Rx(DD) {
                            if (DD.hasTextureCatalogue) return vD().map((JD => ({
                              page: DD,
                              anchor: PD(JD.name),
                              title: JD.name,
                              kind: "Texture",
                              text: JD.blocks,
                              listedUnder: DD.title
                            })));
                            const JD = DD.gallery;
                            if (!JD) return [];
                            if (sk(JD)) return function(DD) {
                              return xk(DD).entries.map((DD => DD.name))
                            }(JD).map((FD => ({
                              page: DD,
                              anchor: Lk(JD, FD),
                              title: FD,
                              kind: Kx[JD],
                              text: "",
                              listedUnder: DD.title
                            })));
                            const FD = CJ(DD);
                            return (0, iD.t)(FD).flatMap((kD => {
                              const sD = kD.heading ? `${DD.title} \u203a ${kD.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : DD.title;
                              return fk(JD, FD, kD.blocks).flatMap((FD => "names" !== FD.kind ? [] : FD.names.map((kD => {
                                const UD = FD.isSongs ? "Song" : Kx[JD];
                                return {
                                  page: DD,
                                  anchor: kD.anchor,
                                  title: kD.name,
                                  kind: UD,
                                  text: "",
                                  listedUnder: sD
                                }
                              }))))
                            }))
                          }

                          function Hx(DD) {
                            return DD.filter((DD => "paragraph" === DD.kind)).map(iD.g).join(" ").replace(/[`*]/g, "")
                          }

                          function ox(DD) {
                            return CJ(DD).sections.flatMap((JD => kJ(JD).cards.map((JD => {
                              var FD, kD;
                              return {
                                page: DD,
                                anchor: JD.heading.anchor,
                                title: JD.heading.text,
                                kind: null !== (FD = null === (kD = DD.cardKind) || void 0 === kD ? void 0 : kD.one) && void 0 !== FD ? FD : "Section",
                                text: Hx(JD.blocks)
                              }
                            }))))
                          }

                          function gx(DD, JD, FD) {
                            const kD = DD.title.toLowerCase();
                            let sD = 0;
                            if (kD === JD) sD = 100;
                            else if (kD.startsWith(JD)) sD = 80;
                            else if (kD.includes(JD)) sD = 60;
                            else if (FD.every((DD => kD.includes(DD)))) sD = 45;
                            else {
                              if (!DD.text.toLowerCase().includes(JD)) return 0;
                              sD = 20
                            }
                            return sD - Math.min(kD.length / 10, 9) + ("Page" === DD.kind ? 8 : "Method" === DD.kind ? 3 : 0) - (DD.listedUnder ? Ex : 0)
                          }

                          function vx(DD, JD) {
                            const FD = DD.toLowerCase().indexOf(JD),
                              kD = Math.max(0, FD - Nx / 3);
                            return `${kD>0?"\u2026":""}${DD.slice(kD,kD+Nx)}${kD+Nx<DD.length?"\u2026":""}`
                          }

                          function Px(DD) {
                            let {
                              text: JD,
                              query: FD
                            } = DD;
                            const kD = FD ? JD.toLowerCase().indexOf(FD) : -1;
                            return -1 === kD ? (0, yD.jsx)(yD.Fragment, {
                              children: JD
                            }) : (0, yD.jsxs)(yD.Fragment, {
                              children: [JD.slice(0, kD), (0, yD.jsx)("mark", {
                                children: JD.slice(kD, kD + FD.length)
                              }), JD.slice(kD + FD.length)]
                            })
                          }

                          function lx(DD) {
                            let {
                              basePath: JD,
                              section: FD,
                              onClose: sD
                            } = DD;
                            const xD = (0, dD.r)(),
                              [uD, pD] = (0, kD.useState)(""),
                              [zD, jD] = (0, kD.useState)(0),
                              tD = (0, kD.useRef)(null),
                              eD = (0, kD.useRef)(null),
                              hD = uD.trim().toLowerCase(),
                              GD = (0, kD.useMemo)((() => {
                                const DD = function(DD) {
                                  let JD = ax.get(DD);
                                  JD || (JD = nJ.filter((JD => JD.section === DD)).flatMap((DD => {
                                    const JD = CJ(DD),
                                      FD = {
                                        page: DD,
                                        anchor: "",
                                        title: DD.title,
                                        kind: "Page",
                                        text: DD.summary
                                      };
                                    if (DD.hasTextureCatalogue) return [FD, ...Rx(DD)];
                                    if ("wgsl" === DD.layout) return [FD, ...JD.sections.map((JD => ({
                                      page: DD,
                                      anchor: JD.heading.anchor,
                                      title: JD.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...ox(DD)];
                                    const kD = JD.sections.flatMap((JD => {
                                      const FD = {
                                          page: DD,
                                          anchor: JD.heading.anchor,
                                          title: JD.heading.text.replace(/`/g, ""),
                                          kind: mx[DD.layout],
                                          text: Hx(JD.blocks)
                                        },
                                        kD = JD.blocks.flatMap((JD => "article" === DD.layout && "heading" === JD.kind && 3 === JD.level ? [{
                                          page: DD,
                                          anchor: JD.anchor,
                                          title: JD.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: FD.title
                                        }] : []));
                                      return [FD, ...kD]
                                    }));
                                    return [FD, ...kD, ...Rx(DD)]
                                  })), ax.set(DD, JD));
                                  return JD
                                }(FD);
                                if (!hD) return DD.filter((DD => "Page" === DD.kind));
                                const JD = hD.split(/\s+/);
                                let kD = 0;
                                return DD.map((DD => ({
                                  entry: DD,
                                  score: gx(DD, hD, JD)
                                }))).filter((DD => DD.score > 0)).sort(((DD, JD) => JD.score - DD.score)).filter((DD => !DD.entry.listedUnder || (kD++, kD <= Yx))).slice(0, Mx).map((DD => DD.entry))
                              }), [hD, FD]);
                            (0, kD.useEffect)((() => {
                              jD(0)
                            }), [hD]), (0, kD.useEffect)((() => {
                              const DD = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === DD || void 0 === DD || DD.focus()
                              }
                            }), []), (0, kD.useEffect)((() => {
                              var DD, JD;
                              null === (DD = tD.current) || void 0 === DD || null === (JD = DD.querySelector(".Active")) || void 0 === JD || JD.scrollIntoView({
                                block: "nearest"
                              })
                            }), [zD]);
                            const BD = DD => {
                              xD(TJ(JD, DD.page, DD.anchor)), sD()
                            };
                            return (0, yD.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: DD => {
                                DD.target === DD.currentTarget && sD()
                              },
                              children: (0, yD.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: DD => {
                                  DD.target !== eD.current && DD.preventDefault()
                                },
                                onKeyDown: DD => {
                                  if ("Escape" === DD.key) sD();
                                  else if ("Tab" === DD.key) {
                                    var JD;
                                    DD.preventDefault(), null === (JD = eD.current) || void 0 === JD || JD.focus()
                                  }
                                },
                                children: [(0, yD.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, yD.jsx)(rD, {
                                    name: "magnifying-glass"
                                  }), (0, yD.jsx)("input", {
                                    ref: eD,
                                    autoFocus: !0,
                                    value: uD,
                                    placeholder: Ns[FD].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": GD.length > 0 ? `DocsSearchResult-${zD}` : void 0,
                                    onChange: DD => {
                                      pD(DD.target.value)
                                    },
                                    onKeyDown: DD => {
                                      if ("ArrowDown" === DD.key || "ArrowUp" === DD.key) {
                                        DD.preventDefault();
                                        const JD = "ArrowDown" === DD.key ? 1 : -1;
                                        jD((zD + JD + GD.length) % Math.max(GD.length, 1))
                                      } else "Enter" === DD.key && GD[zD] && BD(GD[zD])
                                    }
                                  }), (0, yD.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, yD.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: tD,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!hD && (0, yD.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), GD.map(((DD, JD) => {
                                    var FD;
                                    return (0, yD.jsxs)("li", {
                                      id: `DocsSearchResult-${JD}`,
                                      role: "option",
                                      "aria-selected": JD === zD,
                                      className: UD()("DocsSearchResult", {
                                        Active: JD === zD
                                      }),
                                      onMouseMove: () => {
                                        jD(JD)
                                      },
                                      onClick: () => {
                                        BD(DD)
                                      },
                                      children: [(0, yD.jsx)(rD, {
                                        name: DD.page.icon
                                      }), (0, yD.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, yD.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, yD.jsx)(Px, {
                                            text: DD.title,
                                            query: hD
                                          })
                                        }), DD.text && (0, yD.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, yD.jsx)(Px, {
                                            text: vx(DD.text, hD),
                                            query: hD
                                          })
                                        })]
                                      }), (0, yD.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === DD.kind ? "Page" : null !== (FD = DD.listedUnder) && void 0 !== FD ? FD : `${DD.kind} \xb7 ${DD.page.title}`
                                      })]
                                    }, `${DD.page.id}#${DD.anchor}`)
                                  })), hD && 0 === GD.length && (0, yD.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", uD, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Ox(DD, JD) {
                            if (JD < 10) return `${DD.toFixed(1)}s`;
                            const FD = Math.floor(DD);
                            return `${Math.floor(FD/60)}:${String(FD%60).padStart(2,"0")}`
                          }

                          function Qx() {
                            const DD = Ak((DD => DD.track)),
                              JD = Ak((DD => DD.volume)),
                              [FD, sD] = (0, kD.useState)(0),
                              xD = (0, kD.useRef)(gk);
                            if ((0, kD.useEffect)((() => {
                                if (!DD) return;
                                if (sD(ss()), "playing" !== DD.status) return;
                                let JD = 0;
                                const FD = () => {
                                  sD(ss()), JD = requestAnimationFrame(FD)
                                };
                                return JD = requestAnimationFrame(FD), () => {
                                  cancelAnimationFrame(JD)
                                }
                              }), [DD]), !DD) return null;
                            const dD = "paused" !== DD.status,
                              uD = Math.min(FD, DD.duration);
                            return (0, yD.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, yD.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, yD.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": dD ? `Pause ${DD.name}` : `Play ${DD.name}`,
                                  onClick: ks,
                                  children: (0, yD.jsx)(rD, {
                                    name: dD ? "pause" : "play"
                                  })
                                }), (0, yD.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, yD.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, yD.jsx)("code", {
                                      children: DD.name
                                    }), (0, yD.jsx)("span", {
                                      children: DD.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, yD.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, yD.jsx)("span", {
                                      children: Ox(uD, DD.duration)
                                    }), (0, yD.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: DD.duration || 1,
                                      step: .01,
                                      value: uD,
                                      disabled: 0 === DD.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Ox(uD,DD.duration)} of ${Ox(DD.duration,DD.duration)}`,
                                      onChange: DD => {
                                        const JD = Number(DD.target.value);
                                        ! function(DD) {
                                          var JD;
                                          Qk = DD, null === (JD = lk) || void 0 === JD || JD.seek(DD)
                                        }(JD), sD(JD)
                                      }
                                    }), (0, yD.jsx)("span", {
                                      children: DD.duration > 0 ? Ox(DD.duration, DD.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, yD.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, yD.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === JD ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === JD ? Us(xD.current) : (xD.current = JD, Us(0))
                                    },
                                    children: (0, yD.jsx)(rD, {
                                      name: "volume",
                                      className: UD()({
                                        Muted: 0 === JD
                                      })
                                    })
                                  }), (0, yD.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: JD,
                                    "aria-label": "Volume",
                                    onChange: DD => {
                                      Us(Number(DD.target.value))
                                    }
                                  })]
                                }), (0, yD.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var JD;
                                    null === (JD = document.querySelector(`[data-docs-track="${CSS.escape(vk(DD.name,DD.isSong))}"]`)) || void 0 === JD || JD.focus(), xs()
                                  },
                                  children: (0, yD.jsx)(rD, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Xx = FD(27);
                          const wx = "docsTheme",
                            Wx = window.matchMedia("(prefers-color-scheme: light)");

                          function Ax(DD) {
                            let {
                              theme: JD,
                              onChange: FD
                            } = DD;
                            const kD = "dark" === JD ? "light" : "dark";
                            return (0, yD.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${kD} theme`,
                              title: `Switch to ${kD} theme`,
                              onClick: () => {
                                FD(kD)
                              },
                              children: (0, yD.jsx)(rD, {
                                name: "dark" === JD ? "moon" : "sun"
                              })
                            })
                          }
                          const Dd = "https://github.com/Bloxdy/code-api",
                            Jd = "https://discord.gg/playbloxd",
                            Fd = 180,
                            kd = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function sd(DD) {
                            let {
                              basePath: JD,
                              activePage: FD,
                              embedded: kD,
                              onNavigate: sD
                            } = DD;
                            return (0, yD.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: as(FD.section, kD).map((DD => (0, yD.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, yD.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: DD.title
                                }), DD.links.map((DD => {
                                  var kD;
                                  let {
                                    pageId: dD,
                                    label: uD
                                  } = DD;
                                  const pD = IJ(dD);
                                  return (0, yD.jsxs)(xD.d, {
                                    to: TJ(JD, pD),
                                    className: UD()("DocsNavLink", {
                                      Active: pD.id === FD.id
                                    }),
                                    "aria-current": pD.id === FD.id ? "page" : void 0,
                                    onClick: sD,
                                    children: [(0, yD.jsx)(rD, {
                                      name: pD.icon
                                    }), (0, yD.jsx)("span", {
                                      children: null !== (kD = null !== uD && void 0 !== uD ? uD : pD.navTitle) && void 0 !== kD ? kD : pD.title
                                    })]
                                  }, pD.id)
                                }))]
                              }, DD.key)))
                            })
                          }

                          function Ud(DD) {
                            let {
                              basePath: JD,
                              page: FD
                            } = DD;
                            const kD = (sD = FD.section, qJ.filter((DD => DD.section === sD)).flatMap((DD => DD.pageIds)));
                            var sD;
                            const UD = kD.indexOf(FD.id),
                              dD = UD > 0 ? IJ(kD[UD - 1]) : null,
                              uD = UD < kD.length - 1 ? IJ(kD[UD + 1]) : null;
                            return (0, yD.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [dD ? (0, yD.jsxs)(xD.d, {
                                className: "DocsPagerLink Previous",
                                to: TJ(JD, dD),
                                children: [(0, yD.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, yD.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: dD.title
                                })]
                              }) : (0, yD.jsx)("span", {}), uD && (0, yD.jsxs)(xD.d, {
                                className: "DocsPagerLink Next",
                                to: TJ(JD, uD),
                                children: [(0, yD.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, yD.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: uD.title
                                })]
                              })]
                            })
                          }

                          function xd(DD) {
                            let {
                              basePath: JD,
                              embedded: FD = !1
                            } = DD;
                            const {
                              pageSlug: sD = "",
                              subPageSlug: pD
                            } = (0, dD.u)(), zD = (0, dD.p)(), jD = (0, dD.r)(), tD = (eD = pD ? `${sD}/${pD}` : sD, nJ.find((DD => DD.slug === eD)));
                            var eD;
                            const [hD, GD] = function() {
                              const [DD, JD] = (0, kD.useState)((() => {
                                const DD = Xx.h.getItem(wx);
                                return "dark" === DD || "light" === DD ? DD : null
                              })), [FD, sD] = (0, kD.useState)(Wx.matches ? "light" : "dark");
                              return (0, kD.useEffect)((() => {
                                const DD = () => {
                                  sD(Wx.matches ? "light" : "dark")
                                };
                                return Wx.addEventListener("change", DD), () => {
                                  Wx.removeEventListener("change", DD)
                                }
                              }), []), [null !== DD && void 0 !== DD ? DD : FD, DD => {
                                Xx.h.setItem(wx, DD), JD(DD)
                              }]
                            }(), [BD, LD] = (0, kD.useState)(null), [SD, fD] = (0, kD.useState)(!1), [nD, qD] = (0, kD.useState)(!1), [ID, cD] = (0, kD.useState)([]), CD = function(DD, JD) {
                              const [FD, sD] = (0, kD.useState)("");
                              return (0, kD.useEffect)((() => {
                                if (!JD) return;
                                let FD = 0;
                                const kD = () => {
                                    var kD, UD;
                                    FD = 0;
                                    const xD = JD.getBoundingClientRect().top + Fd;
                                    let dD = null !== (kD = null === (UD = DD[0]) || void 0 === UD ? void 0 : UD.anchor) && void 0 !== kD ? kD : "";
                                    for (const JD of DD) {
                                      const DD = document.getElementById(JD.anchor);
                                      DD && DD.getBoundingClientRect().top <= xD && (dD = JD.anchor)
                                    }
                                    JD.scrollTop + JD.clientHeight >= JD.scrollHeight - 2 && JD.scrollTop > 0 && DD.length > 0 && (dD = DD[DD.length - 1].anchor), sD(dD)
                                  },
                                  UD = () => {
                                    FD || (FD = requestAnimationFrame(kD))
                                  };
                                return kD(), JD.addEventListener("scroll", UD, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(FD), JD.removeEventListener("scroll", UD)
                                }
                              }), [DD, JD]), FD
                            }(ID, BD), ZD = "" === sD && zD.hash ? function(DD) {
                              const JD = (0, iD.o)(DD);
                              if (ZJ(IJ("welcome"), JD)) return null;
                              const FD = Object.hasOwn(bJ, JD) ? bJ[JD] : null;
                              if (FD) return {
                                page: IJ(FD.pageId),
                                anchor: FD.anchor
                              };
                              const kD = IJ("readme");
                              return ZJ(kD, JD) ? {
                                page: kD,
                                anchor: JD
                              } : VJ(`#${JD}`)
                            }(zD.hash) : null;
                            (0, kD.useEffect)((() => (uD.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              uD.e.set({
                                musicOnFromPage: !0
                              }), xs()
                            })), []), (0, kD.useEffect)((() => {
                              const DD = DD => {
                                const JD = DD.target;
                                if (JD.closest(".DocsTextDialog")) return;
                                const FD = JD.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(JD.tagName);
                                "k" === DD.key && (DD.metaKey || DD.ctrlKey) || "/" === DD.key && !FD ? (DD.preventDefault(), qD(!0)) : "Escape" === DD.key && fD(!1)
                              };
                              return window.addEventListener("keydown", DD), () => {
                                window.removeEventListener("keydown", DD)
                              }
                            }), []);
                            const VD = (0, kD.useRef)(null);
                            (0, kD.useLayoutEffect)((() => {
                              var DD, JD;
                              if (!BD) return;
                              const FD = VD.current === zD.pathname;
                              VD.current = zD.pathname;
                              const kD = (0, iD.o)(zD.hash),
                                sD = kD ? document.getElementById(kD) : null;
                              if (null === (DD = BD.querySelector(".DocsTargeted")) || void 0 === DD || DD.classList.remove("DocsTargeted"), null === sD || void 0 === sD || null === (JD = sD.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === JD || JD.classList.add("DocsTargeted"), sD) {
                                var UD;
                                const DD = sD.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (UD = sD.closest(".DocsChangelogEntry")) && void 0 !== UD ? UD : sD).scrollIntoView({
                                  block: DD ? "center" : "start",
                                  behavior: FD ? "smooth" : "auto"
                                })
                              } else FD || BD.scrollTo({
                                top: 0
                              })
                            }), [BD, zD.pathname, zD.hash, zD.key]);
                            const bD = (0, kD.useCallback)((() => {
                                fD(!1)
                              }), []),
                              TD = (0, kD.useCallback)((DD => {
                                jD({
                                  hash: DD
                                })
                              }), [jD]);
                            if (ZD) return (0, yD.jsx)(dD.c, {
                              replace: !0,
                              to: TJ(JD, ZD.page, ZD.anchor)
                            });
                            if (!tD) return (0, yD.jsx)(dD.c, {
                              replace: !0,
                              to: JD
                            });
                            const mD = FD ? "div" : "main",
                              KD = Ns[tD.section];
                            return (0, yD.jsx)(JF.Provider, {
                              value: JD,
                              children: (0, yD.jsx)(kF.Provider, {
                                value: BD,
                                children: (0, yD.jsxs)("div", {
                                  ref: LD,
                                  className: UD()("DocsSite", {
                                    Embedded: FD,
                                    NavOpen: SD
                                  }),
                                  "data-theme": hD,
                                  children: [(0, yD.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, yD.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": SD ? "Close menu" : "Open menu",
                                      "aria-expanded": SD,
                                      onClick: () => {
                                        fD(!SD)
                                      },
                                      children: (0, yD.jsx)(rD, {
                                        name: SD ? "cross" : "menu"
                                      })
                                    }), (0, yD.jsxs)(xD.d, {
                                      to: TJ(JD, IJ(KD.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, yD.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, yD.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, yD.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: KD.name
                                      })]
                                    }), (0, yD.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        qD(!0)
                                      },
                                      children: [(0, yD.jsx)(rD, {
                                        name: "magnifying-glass"
                                      }), (0, yD.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, yD.jsxs)("kbd", {
                                        children: [kd ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, yD.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, yD.jsxs)("a", {
                                        href: Jd,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, yD.jsx)(rD, {
                                          name: "discord"
                                        }), (0, yD.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === tD.section && (0, yD.jsxs)("a", {
                                        href: Dd,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, yD.jsx)(rD, {
                                          name: "external-link"
                                        }), (0, yD.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !FD && (0, yD.jsxs)(xD.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, yD.jsx)(rD, {
                                          name: "play"
                                        }), (0, yD.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, yD.jsx)(Ax, {
                                        theme: hD,
                                        onChange: GD
                                      })]
                                    })]
                                  }), (0, yD.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, yD.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, yD.jsx)(sd, {
                                        basePath: JD,
                                        activePage: tD,
                                        embedded: FD,
                                        onNavigate: bD
                                      })
                                    }), (0, yD.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: bD
                                    }), (0, yD.jsxs)(mD, {
                                      className: "DocsMain",
                                      children: [(0, yD.jsx)(FF.Provider, {
                                        value: tD.section,
                                        children: (0, yD.jsx)(Zx, {
                                          page: tD,
                                          onTocChange: cD
                                        }, tD.id)
                                      }), (0, yD.jsx)(Ud, {
                                        basePath: JD,
                                        page: tD
                                      })]
                                    }), (0, yD.jsx)("aside", {
                                      className: UD()("DocsToc", {
                                        Timeline: "changelog" === tD.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, yD.jsx)(ix, {
                                        isChangelog: "changelog" === tD.layout,
                                        toc: ID,
                                        activeAnchor: CD,
                                        onNavigate: TD
                                      })
                                    })]
                                  }), (0, yD.jsx)(Qx, {}), nD && (0, yD.jsx)(lx, {
                                    basePath: JD,
                                    section: tD.section,
                                    onClose: () => {
                                      qD(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7630: (DD, JD, FD) => {
                          FD.d(JD, {
                            $: () => xD,
                            C: () => RD,
                            E: () => hD,
                            F: () => BD,
                            H: () => VD,
                            J: () => jD,
                            N: () => TD,
                            R: () => rD,
                            T: () => aD,
                            X: () => MD,
                            db: () => ND,
                            e: () => uD,
                            eb: () => pD,
                            hb: () => dD,
                            i: () => LD,
                            kb: () => ED,
                            m: () => CD,
                            nb: () => YD,
                            o: () => GD,
                            pb: () => SD,
                            q: () => eD,
                            sb: () => bD,
                            t: () => tD,
                            v: () => iD,
                            y: () => yD,
                            z: () => mD
                          });
                          var kD = FD(7637),
                            sD = FD(708),
                            UD = FD(6774);
                          const xD = "/shader-packs",
                            dD = `${xD}/publish`,
                            uD = "/docs/shaders";

                          function pD(DD) {
                            return `${xD}/${encodeURIComponent(DD)}`
                          }
                          let zD = null;

                          function jD(DD) {
                            zD = DD
                          }

                          function tD() {
                            return zD
                          }

                          function eD() {
                            zD = null
                          }

                          function yD(DD) {
                            return DD.playerHasRank("developer") || DD.playerHasRank("admin")
                          }
                          const hD = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            rD = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function GD(DD, JD) {
                            return DD.withFeatures.includes(JD) ? "with" : DD.withoutFeatures.includes(JD) ? "without" : null
                          }

                          function BD(DD) {
                            return null === DD ? "with" : "with" === DD ? "without" : null
                          }

                          function LD(DD) {
                            return "with" === DD ? "only" : null === DD ? "include" : void 0
                          }

                          function SD(DD, JD) {
                            const FD = GD(DD, JD),
                              kD = DD => DD.filter((DD => DD !== JD));
                            return {
                              withFeatures: null === FD ? [...DD.withFeatures, JD] : kD(DD.withFeatures),
                              withoutFeatures: "with" === FD ? [...DD.withoutFeatures, JD] : kD(DD.withoutFeatures)
                            }
                          }
                          const fD = "section",
                            nD = "sort",
                            qD = "filters",
                            ID = "q",
                            cD = "banned",
                            CD = "popular",
                            ZD = "strict";

                          function VD(DD) {
                            var JD, FD, sD;
                            const xD = DD.get(fD),
                              dD = (null !== (JD = DD.get(qD)) && void 0 !== JD ? JD : ZD).split(","),
                              uD = DD.get(cD);
                            return {
                              section: "favourites" === xD || "mine" === xD ? xD : "explore",
                              sort: null !== (FD = kD.C.find((JD => JD === DD.get(nD)))) && void 0 !== FD ? FD : CD,
                              withFeatures: hD.filter((DD => dD.includes(DD) && !dD.includes(`-${DD}`))),
                              withoutFeatures: hD.filter((DD => dD.includes(`-${DD}`))),
                              searchQuery: (null === (sD = DD.get(ID)) || void 0 === sD ? void 0 : sD.slice(0, kD.Q)) || null,
                              pageNumber: (0, UD.g)(DD.get(UD.c)),
                              banned: "only" === uD ? "with" : "include" === uD ? null : "without"
                            }
                          }

                          function bD(DD, JD) {
                            var FD;
                            const kD = KD(JD);
                            (0, UD.j)(DD, fD, "explore" === JD.section ? null : JD.section), (0, UD.j)(DD, nD, JD.sort === CD ? null : JD.sort), (0, UD.j)(DD, qD, kD === ZD ? null : kD), (0, UD.j)(DD, ID, JD.searchQuery), (0, UD.j)(DD, cD, null !== (FD = LD(JD.banned)) && void 0 !== FD ? FD : null), (0, UD.l)(DD, JD.pageNumber)
                          }

                          function TD(DD) {
                            const JD = new URLSearchParams;
                            return bD(JD, {
                              section: "explore",
                              sort: CD,
                              withFeatures: "strict" === DD ? [DD] : [DD, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${xD}?${JD.toString()}`
                          }

                          function iD(DD) {
                            return KD(DD) === ZD
                          }

                          function mD(DD) {
                            return null !== DD.searchQuery || "with" === DD.banned || KD(DD) !== ZD
                          }

                          function KD(DD) {
                            return hD.flatMap((JD => {
                              const FD = GD(DD, JD);
                              return "with" === FD ? [JD] : "without" === FD ? [`-${JD}`] : []
                            })).join(",")
                          }
                          const ED = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            YD = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function MD(DD) {
                            return Math.round(100 * Math.max(0, 1 - 1 / DD))
                          }

                          function ND(DD, JD, FD, sD) {
                            const UD = [];
                            DD.isBanned && UD.push({
                              tone: "warning",
                              text: sD("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: xD
                            } = DD;
                            if (null === DD.brokenError || xD && !xD.error || UD.push({
                                tone: "warning",
                                text: sD("shaderPackListing:ownerBroken"),
                                detail: DD.brokenError
                              }), null !== xD && void 0 !== xD && xD.error) UD.push({
                              tone: "warning",
                              text: sD(JD ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, kD.m)(xD.error) ? null : xD.error
                            });
                            else if (xD) {
                              const DD = null === xD.renderNotBefore ? 0 : xD.renderNotBefore - FD,
                                kD = String(Math.ceil(DD / 6e4)),
                                dD = sD(JD ? DD > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : DD > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: kD
                                });
                              UD.push({
                                tone: "info",
                                text: dD,
                                detail: null
                              })
                            }
                            return DD.listed || UD.push({
                              tone: "info",
                              text: sD("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), UD
                          }

                          function aD(DD) {
                            return Math.max(1, Math.round(DD / 1024))
                          }

                          function RD(DD, JD, FD) {
                            return DD instanceof sD.c && DD.errorMessageForUser ? DD.errorMessageForUser : JD(FD)
                          }
                        }, 7613: (DD, JD, FD) => {
                          FD.d(JD, {
                            d: () => zD,
                            g: () => jD
                          });
                          var kD = FD(7616),
                            sD = FD(18);
                          const UD = .25,
                            xD = .85,
                            dD = .02,
                            uD = .01;

                          function pD(DD, JD, FD, kD, sD, UD, dD) {
                            const {
                              waveform: uD,
                              pitchHz: pD,
                              attackMs: zD,
                              releaseMs: jD,
                              lowpassHz: tD
                            } = FD, eD = sD + kD.durationMs / 1e3, yD = pD * 2 ** (kD.semitones / 12), hD = DD.createOscillator();
                            hD.type = uD, hD.frequency.setValueAtTime(yD, sD), hD.frequency.exponentialRampToValueAtTime(yD * 2 ** (kD.glideSemitones / 12), eD);
                            const rD = sD + Math.min(zD, kD.durationMs) / 1e3,
                              GD = DD.createGain();
                            GD.gain.setValueAtTime(0, sD), GD.gain.linearRampToValueAtTime(UD, rD), GD.gain.linearRampToValueAtTime(UD * xD, Math.max(rD, eD - jD / 1e3)), GD.gain.linearRampToValueAtTime(0, eD);
                            const BD = [hD];
                            if (null !== tD) {
                              const JD = DD.createBiquadFilter();
                              JD.type = "lowpass", JD.frequency.value = tD, BD.push(JD)
                            }
                            BD.push(GD, JD);
                            for (let xD = 1; xD < BD.length; xD++) BD[xD - 1].connect(BD[xD]);
                            return hD.onended = () => {
                              for (const DD of BD.slice(0, -1)) DD.disconnect();
                              dD()
                            }, hD.start(sD), hD.stop(eD), hD
                          }

                          function zD(DD, JD, FD, kD, sD, xD) {
                            if (0 === kD.length) return xD(), () => {};
                            const zD = UD * FD.volume * sD,
                              jD = DD.createGain();
                            jD.connect(JD);
                            const tD = DD.currentTime + dD,
                              eD = new Set;
                            for (const UD of kD) {
                              const JD = pD(DD, jD, FD, UD, tD + UD.atMs / 1e3, zD * UD.level, (() => {
                                eD.delete(JD), 0 === eD.size && (jD.disconnect(), xD())
                              }));
                              eD.add(JD)
                            }
                            return () => {
                              const JD = DD.currentTime;
                              jD.gain.setTargetAtTime(0, JD, uD);
                              for (const DD of eD) try {
                                DD.stop(JD + 5 * uD)
                              } catch {}
                            }
                          }

                          function jD(DD, JD) {
                            var FD;
                            const UD = kD.Howler.ctx,
                              xD = kD.Howler.masterGain;
                            if (!UD || !xD || !sD.e.get("soundOnFromAd")) return () => {};
                            const dD = kD.Howler;
                            return null === (FD = dD._autoResume) || void 0 === FD || FD.call(dD), zD(UD, xD, DD, JD, sD.e.get("soundVolume"), (() => {
                              var DD;
                              null === (DD = dD._autoSuspend) || void 0 === DD || DD.call(dD)
                            }))
                          }
                        }, 7571: (DD, JD, FD) => {
                          FD.d(JD, {
                            d: () => dD,
                            e: () => sD,
                            f: () => uD,
                            h: () => xD,
                            l: () => UD
                          });
                          var kD = FD(2024);
                          const sD = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            UD = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            xD = `${kD.k} lists every page of the Bloxd Code API docs.`;

                          function dD(DD, JD) {
                            return `${DD.url}${encodeURIComponent(JD.toWellFormed())}`
                          }

                          function uD(DD) {
                            const JD = dD(sD, DD);
                            return JD.length <= 3e4 ? {
                              url: JD,
                              sendsPrompt: !0
                            } : {
                              url: new URL(sD.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7616: (DD, JD, FD) => {
                          FD.r(JD), FD.d(JD, {
                            Howl: () => sD.Howl,
                            Howler: () => sD.Howler,
                            howlerOutput: () => uD,
                            howlerResumed: () => qD,
                            musicOutput: () => SD,
                            readyAudioContext: () => cD,
                            resumeHowler: () => nD,
                            whenAudioOutput: () => rD
                          });
                          var kD, sD = FD(7620),
                            UD = FD(6184),
                            xD = FD(6942);
                          const dD = sD.Howler,
                            uD = dD;

                          function pD() {
                            var DD, JD;
                            if (dD.ctx || !dD.usingWebAudio || "undefined" === typeof AudioContext || !(0, xD.l)()) return;
                            const FD = navigator.audioSession;
                            let kD;
                            "auto" === (null === FD || void 0 === FD ? void 0 : FD.type) && (FD.type = "ambient");
                            try {
                              kD = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const sD = kD.createGain();
                            sD.gain.setValueAtTime(dD._muted ? 0 : null !== (DD = dD._volume) && void 0 !== DD ? DD : 1, kD.currentTime), sD.connect(kD.destination), dD.ctx = kD, dD.masterGain = sD, null === (JD = dD._setup) || void 0 === JD || JD.call(dD)
                          }
                          dD._mobileUnloaded = !0;
                          const zD = dD.volume.bind(sD.Howler);
                          dD.volume = function() {
                            return pD(), zD(...arguments)
                          };
                          const jD = dD.mute.bind(sD.Howler);
                          dD.mute = DD => (pD(), jD(DD));
                          const tD = sD.Howl.prototype,
                            eD = tD.init;
                          tD.init = function(DD) {
                            return pD(), eD.call(this, DD)
                          };
                          let yD = [];
                          const hD = dD._setup;

                          function rD(DD) {
                            dD.ctx && dD.masterGain ? DD() : yD.push(DD)
                          }

                          function GD() {
                            for (; dD._html5AudioPool.length < dD.html5PoolSize;) {
                              const DD = new Audio;
                              DD._unlocked = !0, dD._releaseHtml5Audio(DD)
                            }
                            for (const JD of dD._howls)
                              if (!JD._webAudio)
                                for (const FD of JD._getSoundIds()) {
                                  var DD;
                                  const kD = null === (DD = JD._soundById(FD)) || void 0 === DD ? void 0 : DD._node;
                                  kD && !kD._unlocked && (kD._unlocked = !0, kD.load())
                                }
                          }
                          dD._setup = function() {
                            if (null === hD || void 0 === hD || hD.call(this), dD.ctx && dD.masterGain && yD.length > 0) {
                              const JD = yD;
                              yD = [];
                              for (const FD of JD) try {
                                FD()
                              } catch (DD) {
                                console.error("Audio output waiter failed", DD)
                              }
                            }
                          }, (0, xD.l)() && (dD._unlockAudio = () => {
                            const DD = dD.ctx;
                            if (dD._audioUnlocked || !DD) return;
                            dD.autoUnlock = !1;
                            const JD = DD.createBuffer(1, 1, 22050);
                            dD._scratchBuffer = JD;
                            const FD = new AbortController;
                            let kD = "afterPaint";
                            const sD = () => {
                                var kD;
                                if (dD._audioUnlocked) return;
                                null === (kD = dD._autoResume) || void 0 === kD || kD.call(dD);
                                const sD = DD.createBufferSource();
                                sD.buffer = JD, sD.connect(DD.destination), sD.start(0), DD.resume().catch((() => {})), sD.onended = () => {
                                  sD.disconnect(0), dD._audioUnlocked = !0, FD.abort();
                                  for (const DD of dD._howls) DD._emit("unlock")
                                }
                              },
                              uD = () => {
                                GD(), sD()
                              },
                              pD = JD => {
                                if (GD(), "inTap" === kD) {
                                  if ("running" === DD.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sD()
                                } else "afterPaint" === kD && (kD = "queued", (0, UD.d)(JD.timeStamp, (() => {
                                  kD = "inTap", sD()
                                })))
                              };
                            for (const UD of ["touchstart", "touchend"]) document.addEventListener(UD, uD, {
                              capture: !0,
                              signal: FD.signal
                            });
                            for (const UD of xD.b) document.addEventListener(UD, pD, {
                              capture: !0,
                              signal: FD.signal
                            })
                          });
                          let BD = 0;
                          const LD = null === (kD = dD._autoSuspend) || void 0 === kD ? void 0 : kD.bind(sD.Howler);

                          function SD() {
                            cD();
                            const {
                              ctx: DD,
                              masterGain: JD
                            } = dD;
                            return DD && JD ? {
                              ctx: DD,
                              destination: JD,
                              holdAwake: DD => {
                                var JD, FD;
                                (BD += DD ? 1 : -1, DD) ? null === (JD = dD._autoResume) || void 0 === JD || JD.call(dD): null === (FD = dD._autoSuspend) || void 0 === FD || FD.call(dD)
                              },
                              sleep: () => {
                                var JD;
                                if (BD > 0 || "suspending" === dD.state || "running" !== DD.state) return;
                                fD(), null === (JD = dD._autoSuspend) || void 0 === JD || JD.call(dD);
                                const FD = dD._suspendTimer;
                                if (null === FD || void 0 === FD) return;
                                clearTimeout(FD), dD._suspendTimer = null, dD.state = "suspending";
                                const kD = () => {
                                  var DD, JD;
                                  (dD.state = "suspended", dD._resumeAfterSuspend) && (delete dD._resumeAfterSuspend, null === (DD = dD._autoResume) || void 0 === DD || DD.call(dD), null === (JD = dD._autoSuspend) || void 0 === JD || JD.call(dD))
                                };
                                DD.suspend().then(kD, kD)
                              },
                              wake: nD
                            } : null
                          }

                          function fD() {
                            dD._suspendTimer && (clearTimeout(dD._suspendTimer), dD._suspendTimer = null)
                          }

                          function nD() {
                            const DD = dD.ctx;
                            if (DD && "running" !== DD.state) {
                              if ("suspending" === dD.state) return dD._resumeAfterSuspend = !0, void DD.resume().catch((() => {}));
                              fD(), DD.resume().then(ID, (() => {}))
                            }
                          }

                          function qD() {
                            "suspending" !== dD.state ? ID() : dD._resumeAfterSuspend = !0
                          }

                          function ID() {
                            var DD;
                            dD.state = "running";
                            for (const JD of dD._howls) JD._emit("resume");
                            null === (DD = dD._autoSuspend) || void 0 === DD || DD.call(dD)
                          }

                          function cD() {
                            var DD;
                            (dD.volume(), dD.ctx && dD.autoUnlock) && (null === (DD = dD._unlockAudio) || void 0 === DD || DD.call(dD))
                          }
                          LD && (dD._autoSuspend = () => BD > 0 ? sD.Howler : LD()), Promise.all([FD.e(247), FD.e(246)]).then((() => FD(12608))).catch((DD => {
                            console.error("Button click sound failed to load", DD)
                          }))
                        }, 7532: (DD, JD, FD) => {
                          FD.d(JD, {
                            C: () => VD,
                            E: () => BD,
                            F: () => xD,
                            I: () => dD,
                            M: () => cD,
                            e: () => ID,
                            h: () => SD,
                            j: () => TD,
                            k: () => bD,
                            n: () => GD,
                            o: () => nD,
                            p: () => LD,
                            t: () => fD,
                            x: () => CD,
                            y: () => ZD
                          });
                          var kD = FD(7537);
                          const sD = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let UD = sD;

                          function xD(DD) {
                            UD = null !== DD && void 0 !== DD ? DD : sD
                          }

                          function dD() {
                            return UD
                          }
                          const uD = new Set,
                            pD = new Set;
                          let zD = -1;
                          const jD = new Set,
                            tD = new Set;
                          let eD = 0,
                            yD = 0;
                          const hD = new Set,
                            rD = new Set;

                          function GD(DD) {
                            return uD.add(DD), () => {
                              uD.delete(DD)
                            }
                          }

                          function BD(DD, JD) {
                            for (const kD of uD) try {
                              kD(DD)
                            } catch (FD) {
                              JD(FD)
                            }
                          }

                          function LD(DD) {
                            return pD.add(DD), () => {
                              pD.delete(DD)
                            }
                          }

                          function SD(DD, JD) {
                            const FD = zD < 0 ? 0 : DD - zD;
                            zD = DD;
                            for (const sD of pD) try {
                              sD(FD)
                            } catch (kD) {
                              JD(kD)
                            }
                          }

                          function fD(DD) {
                            return jD.add(DD), () => {
                              jD.delete(DD)
                            }
                          }

                          function nD(DD) {
                            return tD.add(DD), () => {
                              tD.delete(DD)
                            }
                          }
                          let qD = 0;

                          function ID(DD) {
                            qD += DD
                          }

                          function cD() {
                            const DD = qD;
                            return qD = 0, DD
                          }

                          function CD(DD) {
                            return hD.add(DD), () => {
                              hD.delete(DD)
                            }
                          }

                          function ZD(DD) {
                            return rD.add(DD), () => {
                              rD.delete(DD)
                            }
                          }

                          function VD() {
                            eD = 0, yD = 0, zD = -1
                          }

                          function bD(DD, JD) {
                            if ("paced" === DD) return yD += JD, null;
                            if ("drawn" !== DD && "skipped" !== DD) return null;
                            const FD = JD + yD;
                            return yD = 0, FD
                          }

                          function TD(DD, JD, FD, sD) {
                            const UD = (0, kD.h)(JD),
                              xD = DD > 0 ? performance.now() : 0;
                            for (let kD = 0; kD < DD; kD++)
                              for (const DD of hD) try {
                                DD()
                              } catch (dD) {
                                sD(dD)
                              }
                            if (DD > 0 && ID(performance.now() - xD), null !== FD) {
                              for (const DD of jD) try {
                                DD(FD)
                              } catch (dD) {
                                sD(dD)
                              }
                              eD += FD
                            }
                            if ("drawn" === JD) {
                              const DD = eD;
                              eD = 0;
                              for (const JD of tD) try {
                                JD(DD)
                              } catch (dD) {
                                sD(dD)
                              }
                            }
                            for (const kD of rD) try {
                              kD(DD, UD)
                            } catch (dD) {
                              sD(dD)
                            }
                          }
                        }, 7553: (DD, JD, FD) => {
                          FD.d(JD, {
                            e: () => uD,
                            h: () => UD,
                            k: () => dD
                          });
                          var kD = FD(4121),
                            sD = FD(7559);

                          function UD(DD) {
                            let {
                              action: JD,
                              flags: FD
                            } = DD;
                            return "mid-fire" === JD && 0 !== (FD & kD.b.AltLeftClick)
                          }
                          const xD = new Set;

                          function dD(DD) {
                            return xD.add(DD), () => {
                              xD.delete(DD)
                            }
                          }

                          function uD(DD) {
                            const JD = sD.e[255 & DD];
                            if (void 0 === JD) return;
                            const FD = DD >>> 8 & 255,
                              UD = {
                                action: JD,
                                down: 0 !== (FD & kD.b.Down),
                                flags: FD,
                                press: DD >>> 16
                              };
                            for (const kD of xD) kD(UD)
                          }
                        }, 7559: (DD, JD, FD) => {
                          FD.d(JD, {
                            e: () => sD,
                            f: () => UD,
                            g: () => xD,
                            j: () => kD,
                            k: () => dD
                          });
                          const kD = {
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
                            sD = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            UD = {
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
                            xD = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            dD = [16]
                        }, 7563: (DD, JD, FD) => {
                          FD.d(JD, {
                            b: () => dD,
                            d: () => xD,
                            h: () => pD
                          });
                          var kD = FD(4121),
                            sD = FD(4129);
                          const UD = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function xD(DD) {
                            return DD instanceof HTMLElement && (!!(DD.isContentEditable || DD instanceof HTMLTextAreaElement || DD instanceof HTMLSelectElement) || DD instanceof HTMLInputElement && !UD.has(DD.type))
                          }

                          function dD(DD) {
                            let JD = null;
                            const FD = FD => {
                                const sD = xD(FD);
                                sD !== JD && (JD = sD, DD(kD.j.UiCapture, kD.w.Keyboard, 0, 0, sD ? kD.w.Keyboard : 0))
                              },
                              sD = DD => {
                                FD(DD.target)
                              },
                              UD = DD => {
                                FD(DD.relatedTarget)
                              },
                              dD = () => {
                                FD(document.activeElement)
                              },
                              uD = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", sD, uD), document.addEventListener("focusout", UD, uD), document.addEventListener("keydown", dD, uD), FD(document.activeElement), () => {
                              document.removeEventListener("focusin", sD, uD), document.removeEventListener("focusout", UD, uD), document.removeEventListener("keydown", dD, uD)
                            }
                          }
                          const uD = new Map;

                          function pD(DD, JD) {
                            var FD;
                            let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            uD.set(kD, (null !== (FD = uD.get(kD)) && void 0 !== FD ? FD : 0) & ~DD | JD & DD);
                            let UD = 0;
                            for (const sD of uD.values()) UD |= sD;
                            return (0, sD.v)(DD, UD & DD)
                          }
                        }, 7502: (DD, JD, FD) => {
                          FD.d(JD, {
                            c: () => kD,
                            f: () => xD,
                            g: () => rD,
                            h: () => hD,
                            k: () => dD,
                            o: () => sD,
                            r: () => UD,
                            t: () => yD,
                            u: () => eD,
                            v: () => tD
                          });
                          const kD = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function sD(DD) {
                            try {
                              return decodeURIComponent(DD.slice(1))
                            } catch {
                              return DD.slice(1)
                            }
                          }

                          function UD(DD) {
                            return DD.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const xD = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${kD.source}`, "g");

                          function dD(DD, JD) {
                            return 2 === DD.length ? JD.replace(/^ (.*) $/, "$1") : JD
                          }

                          function uD(DD) {
                            return "" === DD.trim()
                          }

                          function pD(DD) {
                            const JD = [];
                            for (const FD of DD.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) JD.length > 0 && JD[JD.length - 1].endsWith("\\") ? JD[JD.length - 1] += `|${FD}` : JD.push(FD);
                            return JD.map((DD => DD.trim().replaceAll("\\|", "|")))
                          }
                          const zD = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function jD(DD) {
                            const JD = [],
                              FD = [{
                                indent: -1,
                                items: JD
                              }];
                            let kD = null;
                            for (const sD of DD) {
                              const DD = sD.match(zD);
                              if (!DD) {
                                kD && (kD.text += ` ${sD.trim()}`);
                                continue
                              }
                              const JD = DD[1].replace(/\t/g, "  ").length;
                              for (; JD <= FD[FD.length - 1].indent;) FD.pop();
                              kD = {
                                text: DD[3].trim(),
                                children: []
                              }, FD[FD.length - 1].items.push(kD), FD.push({
                                indent: JD,
                                items: kD.children
                              })
                            }
                            return JD
                          }

                          function tD(DD) {
                            const JD = DD.replace(/\r\n/g, "\n").split("\n"),
                              FD = [];
                            let kD = 0;
                            for (; kD < JD.length;) {
                              const DD = JD[kD];
                              if (uD(DD)) {
                                kD++;
                                continue
                              }
                              const sD = DD.match(/^\s*```\s*(\w*)\s*$/);
                              if (sD) {
                                const DD = [];
                                for (kD++; kD < JD.length && !/^\s*```\s*$/.test(JD[kD]);) DD.push(JD[kD]), kD++;
                                kD++, FD.push({
                                  kind: "code",
                                  lang: sD[1] || "text",
                                  code: DD.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const xD = DD.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (xD) {
                                const DD = xD[2].trim();
                                FD.push({
                                  kind: "heading",
                                  level: xD[1].length,
                                  text: DD,
                                  anchor: UD(DD)
                                }), kD++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(DD)) {
                                FD.push({
                                  kind: "rule"
                                }), kD++;
                                continue
                              }
                              if (DD.trim().startsWith("|") && kD + 1 < JD.length && /^\s*\|[\s:|-]+\|\s*$/.test(JD[kD + 1])) {
                                const sD = pD(DD),
                                  UD = [];
                                for (kD += 2; kD < JD.length && JD[kD].trim().startsWith("|");) UD.push(pD(JD[kD])), kD++;
                                FD.push({
                                  kind: "table",
                                  header: sD,
                                  rows: UD
                                });
                                continue
                              }
                              if (DD.startsWith(">")) {
                                const DD = [];
                                for (; kD < JD.length && JD[kD].startsWith(">");) DD.push(JD[kD].replace(/^>\s?/, "")), kD++;
                                FD.push({
                                  kind: "quote",
                                  blocks: tD(DD.join("\n"))
                                });
                                continue
                              }
                              if (zD.test(DD)) {
                                const sD = [],
                                  UD = /^\s*\d+\./.test(DD);
                                for (; kD < JD.length && !uD(JD[kD]) && (zD.test(JD[kD]) || /^\s+\S/.test(JD[kD]));) sD.push(JD[kD]), kD++;
                                FD.push({
                                  kind: "list",
                                  ordered: UD,
                                  items: jD(sD)
                                });
                                continue
                              }
                              const dD = [];
                              for (; kD < JD.length && !uD(JD[kD]) && !/^\s*```/.test(JD[kD]) && !/^#{1,6}\s/.test(JD[kD]) && !JD[kD].startsWith(">") && !zD.test(JD[kD]) && (!JD[kD].trim().startsWith("|") || 0 !== dD.length);) dD.push(JD[kD].trim()), kD++;
                              0 === dD.length && (dD.push(JD[kD].trim()), kD++), FD.push({
                                kind: "paragraph",
                                text: dD.join(" ")
                              })
                            }
                            return FD
                          }

                          function eD(DD) {
                            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const FD = tD(DD);
                            let kD = "";
                            const sD = [],
                              UD = [],
                              xD = new Map;
                            for (const pD of FD) {
                              if ("heading" === pD.kind) {
                                var dD;
                                const DD = (null !== (dD = xD.get(pD.anchor)) && void 0 !== dD ? dD : 0) + 1;
                                xD.set(pD.anchor, DD), DD > 1 && (pD.anchor = `${pD.anchor}-${DD}`)
                              }
                              if ("heading" === pD.kind && 1 === pD.level && !kD) {
                                kD = pD.text;
                                continue
                              }
                              if ("heading" === pD.kind && pD.level <= JD) {
                                UD.push({
                                  heading: pD,
                                  blocks: []
                                });
                                continue
                              }
                              const DD = UD.at(-1);
                              DD ? DD.blocks.push(pD) : sD.push(pD)
                            }
                            const uD = DD => {
                              for (;
                                "rule" === (null === (JD = DD.at(-1)) || void 0 === JD ? void 0 : JD.kind);) {
                                var JD;
                                DD.pop()
                              }
                            };
                            uD(sD);
                            for (const pD of UD) uD(pD.blocks);
                            return {
                              title: kD,
                              intro: sD,
                              sections: UD
                            }
                          }

                          function yD(DD) {
                            return [{
                              heading: null,
                              blocks: DD.intro
                            }, ...DD.sections.map((DD => ({
                              heading: DD.heading,
                              blocks: DD.blocks
                            })))]
                          }

                          function hD(DD) {
                            return DD.flatMap((DD => "code" === DD.kind ? [DD] : "quote" === DD.kind ? hD(DD.blocks) : []))
                          }

                          function rD(DD) {
                            switch (DD.kind) {
                              case "heading":
                              case "paragraph":
                                return DD.text;
                              case "code":
                                return DD.code;
                              case "table":
                                return [DD.header, ...DD.rows].map((DD => DD.join(" "))).join(" ");
                              case "list": {
                                const JD = DD => DD.map((DD => `${DD.text} ${JD(DD.children)}`)).join(" ");
                                return JD(DD.items)
                              }
                              case "quote":
                                return DD.blocks.map(rD).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 7627: (DD, JD, FD) => {
                          function kD(DD) {
                            return {
                              notAfter: DD
                            }
                          }
                          FD.d(JD, {
                            d: () => uD,
                            g: () => pD,
                            k: () => dD,
                            n: () => kD,
                            q: () => sD,
                            t: () => UD,
                            w: () => xD,
                            y: () => zD,
                            z: () => jD
                          });
                          const sD = kD("\\w$."),
                            UD = kD("\\w.,");

                          function xD(DD) {
                            return JD => uD(JD, DD)
                          }

                          function dD(DD) {
                            return JD => !DD.test(JD.input.slice(0, JD.index))
                          }

                          function uD(DD, JD) {
                            return DD.index > 0 && new RegExp(`[${JD}]`).test(DD.input[DD.index - 1])
                          }

                          function pD(DD, JD, FD) {
                            return function(DD) {
                              return void 0 !== DD && "function" !== typeof DD
                            }(FD) ? function(DD, JD, FD) {
                              const kD = JD.flags.replace(/[gy]/g, ""),
                                sD = new RegExp(`[^${FD}](?:${JD.source})`, `${kD}g`),
                                UD = [],
                                xD = FD => {
                                  const kD = FD.index + FD[0].length;
                                  return ("" === FD[0] ? tD(DD, JD, kD) : kD) - 1
                                },
                                dD = new RegExp(`(?:${JD.source})`, `${kD}y`).exec(DD);
                              if (dD) {
                                if (UD.push(dD), !JD.global) return UD;
                                sD.lastIndex = xD(dD)
                              }
                              for (let uD = sD.exec(DD); uD; uD = sD.exec(DD)) {
                                const FD = tD(DD, JD, uD.index) - uD.index;
                                if (uD[0] = uD[0].slice(FD), uD.index += FD, UD.push(uD), !JD.global) break;
                                sD.lastIndex = xD(uD)
                              }
                              return UD
                            }(DD, JD, FD.notAfter) : function(DD, JD, FD) {
                              const kD = new RegExp(JD.source, `${JD.flags.replace(/[gy]/g,"")}g`),
                                sD = [];
                              for (let UD = kD.exec(DD); UD; UD = kD.exec(DD))
                                if (!FD || FD(UD)) {
                                  if (sD.push(UD), !JD.global) break;
                                  "" === UD[0] && (kD.lastIndex = tD(DD, JD, kD.lastIndex))
                                } else kD.lastIndex = tD(DD, JD, UD.index);
                              return sD
                            }(DD, JD, FD)
                          }

                          function zD(DD, JD, FD, kD) {
                            let sD = "",
                              UD = 0;
                            for (const xD of pD(DD, JD, FD)) sD += DD.slice(UD, xD.index) + kD(xD), UD = xD.index + xD[0].length;
                            return sD + DD.slice(UD)
                          }

                          function jD(DD, JD, FD) {
                            const kD = [];
                            let sD = 0;
                            for (const UD of pD(DD, JD, FD)) kD.push(DD.slice(sD, UD.index)), sD = UD.index + UD[0].length;
                            return [...kD, DD.slice(sD)]
                          }

                          function tD(DD, JD, FD) {
                            var kD;
                            return FD + (JD.unicode && (null !== (kD = DD.codePointAt(FD)) && void 0 !== kD ? kD : 0) > 65535 ? 2 : 1)
                          }
                        }, 7637: (DD, JD, FD) => {
                          FD.d(JD, {
                            C: () => UD,
                            G: () => dD,
                            I: () => xD,
                            M: () => kD,
                            O: () => tD,
                            Q: () => zD,
                            S: () => fD,
                            W: () => jD,
                            X: () => pD,
                            c: () => hD,
                            f: () => GD,
                            j: () => rD,
                            k: () => eD,
                            m: () => SD,
                            n: () => yD,
                            q: () => qD,
                            t: () => uD,
                            w: () => sD,
                            z: () => nD
                          });
                          const kD = ["forest", "desert", "water", "night", "cave"];
                          const sD = {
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
                            UD = ["popular", "updated", "newest"],
                            xD = 3,
                            dD = 32,
                            uD = 300;

                          function pD(DD, JD) {
                            return DD.slice(0, JD).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const zD = 64,
                            jD = 512,
                            tD = 18e5;

                          function eD(DD) {
                            const JD = DD,
                              FD = null === JD || void 0 === JD ? void 0 : JD.files;
                            return "number" === typeof(null === JD || void 0 === JD ? void 0 : JD.apiVersion) && "string" === typeof JD.name && (null === JD.author || "string" === typeof JD.author) && (void 0 === JD.keepCircleShadows || "boolean" === typeof JD.keepCircleShadows) && "object" === typeof FD && null !== FD && Object.values(FD).every((DD => "string" === typeof DD))
                          }

                          function yD(DD, JD) {
                            return {
                              apiVersion: JD.apiVersion,
                              name: DD.name,
                              author: DD.ownerName,
                              description: DD.description || null,
                              keepCircleShadows: !0 === JD.keepCircleShadows
                            }
                          }
                          const hD = "Bloxdhub",
                            rD = "https://bloxdhub.com/shaders";

                          function GD(DD) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
                          }
                          const BD = "Screenshot generation failed.",
                            LD = "Its screenshots couldn't be generated:";

                          function SD(DD) {
                            var JD;
                            return DD === BD || null !== (JD = null === DD || void 0 === DD ? void 0 : DD.startsWith(LD)) && void 0 !== JD && JD
                          }

                          function fD(DD, JD) {
                            return `shaderPacks/${DD}/${JD}.json`
                          }

                          function nD(DD, JD, FD, kD) {
                            return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
                          }

                          function qD(DD, JD, FD, kD) {
                            return `${DD}/${function(DD,JD,FD){return`shaderPacks/baseline/${DD}/${JD}-${FD}.webp`}(JD,FD,kD)}`
                          }
                        }, 7582: (DD, JD, FD) => {
                          FD.d(JD, {
                            b: () => kD
                          });
                          const kD = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 7483: DD => {
                          DD.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 7493: DD => {
                          DD.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 7488: DD => {
                          DD.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const DD in modules) Object.freeze(modules[DD]);