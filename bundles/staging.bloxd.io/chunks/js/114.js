export const id = 114;
export const ids = [114, 134];
export const modules = {
    7878: (UU, jU, eU) => {
        eU.r(jU), eU.d(jU, {
          default: () => wK
        });
        var nU = eU(70),
          FU = eU(1406),
          OU = eU.n(FU),
          pU = eU(2046),
          KU = eU(2051),
          TU = eU(15),
          wU = eU(91),
          qU = eU(7881),
          uU = eU(7893),
          AU = eU(7898),
          lU = eU(5479),
          JU = eU(1435);
        const WU = "/textures/docs/icons";

        function aU(UU) {
          let {
            name: jU,
            isTinted: eU,
            className: nU,
            style: FU
          } = UU;
          const pU = `${WU}/${jU}.png`;
          return eU ? (0, JU.jsxs)("span", {
            className: OU()("DocsPixelIcon", "Tinted", nU),
            "aria-hidden": "true",
            style: FU,
            children: [(0, JU.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${pU}")`,
                WebkitMaskImage: `url("${pU}")`
              }
            }), (0, JU.jsx)("img", {
              src: pU,
              alt: ""
            })]
          }) : (0, JU.jsx)("img", {
            className: OU()("DocsPixelIcon", nU),
            src: pU,
            alt: "",
            "aria-hidden": "true",
            style: FU
          })
        }
        const zU = 1500;

        function fU() {
          const [UU, jU] = (0, nU.useState)(null);
          (0, nU.useEffect)((() => {
            if (null === UU) return;
            const eU = setTimeout((() => {
              jU(null)
            }), zU);
            return () => {
              clearTimeout(eU)
            }
          }), [UU]);
          return [UU, UU => {
            (0, lU.i)(UU).then((() => {
              jU({
                text: UU,
                failed: !1
              })
            }), (eU => {
              console.error("Could not copy to the clipboard", eU), jU({
                text: UU,
                failed: !0
              })
            }))
          }]
        }

        function tU(UU) {
          let {
            text: jU,
            label: eU,
            className: nU
          } = UU;
          const [FU, pU] = fU(), KU = !1 === (null === FU || void 0 === FU ? void 0 : FU.failed);
          return (0, JU.jsxs)("button", {
            type: "button",
            className: OU()("DocsCopyButton", nU, {
              Copied: KU
            }),
            title: "Copy to clipboard",
            "aria-label": eU ? void 0 : `Copy ${jU}`,
            onClick: UU => {
              UU.stopPropagation(), pU(jU)
            },
            children: [(0, JU.jsx)(aU, {
              name: KU ? "check" : "copy"
            }), eU && (0, JU.jsx)("span", {
              children: KU ? "Copied" : null !== FU && void 0 !== FU && FU.failed ? "Copy failed" : eU
            })]
          })
        }
        const HU = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          DU = new RegExp(`(?:${HU}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function RU(UU, jU) {
          let eU = "",
            nU = 0;
          for (; nU < UU.length;) {
            var FU;
            const OU = null !== (FU = UU[nU - 1]) && void 0 !== FU ? FU : " ",
              pU = !/[\w`#.]/.test(OU) ? LU(UU, nU, jU) : 0;
            pU > 0 ? (eU += `\`${UU.slice(nU,nU+pU)}\``, nU += pU) : (eU += UU[nU], nU++)
          }
          return eU
        }

        function LU(UU, jU, eU) {
          var nU;
          const FU = UU.slice(jU),
            OU = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(FU);
          if (OU) return OU[0].length;
          const pU = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(FU);
          if (pU) return pU[0].length;
          DU.lastIndex = 0;
          const KU = DU.exec(FU);
          if (KU) return KU[0].length + cU(FU, KU[0].length);
          const TU = /^!?([A-Za-z_]\w*)/.exec(FU);
          if (!TU) return 0;
          const wU = TU[1],
            qU = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(wU);
          let uU = TU[0].length;
          if ((qU || /^[a-z]/.test(wU)) && "*" === FU[uU] && !/\w/.test(null !== (nU = FU[uU + 1]) && void 0 !== nU ? nU : "")) return uU + 1;
          const AU = /^<[\w<>, ]*>/.exec(FU.slice(uU)),
            lU = uU + (AU && eU.has(wU) ? AU[0].length : 0),
            JU = cU(FU, lU);
          if (JU > 0 && (qU || eU.has(wU))) uU = lU + JU;
          else if (!qU && ! function(UU, jU) {
              return jU.has(UU) && !SU.has(UU) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(UU)
            }(wU, eU)) return 0;
          const WU = /^(?:\.[A-Za-z_]\w*)+/.exec(FU.slice(uU));
          return uU + (WU ? WU[0].length : 0)
        }
        const SU = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function cU(UU, jU) {
          if ("(" !== UU[jU]) return 0;
          let eU = 0;
          for (let nU = jU; nU < UU.length; nU++)
            if ("(" === UU[nU]) eU++;
            else if (")" === UU[nU] && (eU--, 0 === eU)) return nU - jU + 1;
          return 0
        }

        function NU(UU, jU) {
          const eU = [];
          let nU = [],
            FU = [],
            OU = !1;
          const pU = () => {
              nU.length > 0 && (eU.push(RU(nU.join(" "), jU)), nU = [])
            },
            KU = () => {
              FU.length > 0 && (eU.push(FU.map((UU => `- ${RU(UU,jU)}`)).join("\n")), FU = []), OU = !1
            };
          for (const TU of UU) {
            const UU = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(TU);
            "" === TU.trim() ? (pU(), KU()) : TU.startsWith("- ") ? (pU(), FU.push(TU.slice(2))) : UU ? (pU(), FU.push(`**${UU[1]}**: ${UU[2]}`)) : /^\s/.test(TU) && FU.length > 0 ? FU[FU.length - 1] += ` ${TU.trim()}` : OU ? FU.push(TU) : /^\w+:$/.test(TU) && 0 === nU.length ? (KU(), nU.push(TU), pU(), OU = !0) : (KU(), nU.push(TU))
          }
          return pU(), KU(), eU.join("\n\n")
        }
        qU.e.registerLanguage("javascript", uU.d), qU.e.registerLanguage("typescript", AU.d), qU.e.registerLanguage("wgsl", (function(UU) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [UU.C_LINE_COMMENT_MODE, UU.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${HU}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const XU = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          oU = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          EU = 24;

        function BU(UU) {
          let {
            code: jU,
            lang: eU,
            compact: FU = !1
          } = UU;
          const pU = (0, nU.useMemo)((() => function(UU, jU) {
              const eU = XU[jU];
              return eU ? qU.e.highlight(UU, {
                language: eU
              }).value : UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(jU, eU)), [jU, eU]),
            KU = jU.split("\n").length,
            TU = !FU && KU > EU + 6,
            [wU, uU] = (0, nU.useState)(!1),
            AU = XU[eU];
          return (0, JU.jsxs)("div", {
            className: OU()("DocsCodeBlock", {
              Compact: FU,
              Collapsed: TU && !wU
            }),
            children: [!FU && (0, JU.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, JU.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: AU ? oU[AU] : "Text"
              }), (0, JU.jsx)(tU, {
                text: jU,
                label: "Copy"
              })]
            }), (0, JU.jsx)("pre", {
              children: (0, JU.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: pU
                }
              })
            }), TU && (0, JU.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": wU,
              onClick: () => {
                uU(!wU)
              },
              children: [(0, JU.jsx)(aU, {
                name: wU ? "chevron-up" : "chevron-down"
              }), wU ? "Show less" : `Show all ${KU} lines`]
            })]
          })
        }
        var ZU = eU(7924);
        var rU = eU(7900);
        const YU = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function IU(UU) {
          const jU = new Map;
          let eU, nU = [],
            FU = !1;
          const OU = () => {
            eU && jU.set(eU.name, eU.lines.join("\n").trimEnd())
          };
          for (const pU of UU.split("\n")) {
            const UU = pU.match(YU);
            FU || pU.startsWith("/*") ? (FU || (OU(), eU = void 0), nU.push(pU), FU = !pU.includes("*/")) : UU ? (OU(), eU = {
              name: UU[1],
              lines: [...nU, pU]
            }, nU = []) : eU && (pU.startsWith(" ") || pU.startsWith("\t") || /^[}\])|]/.test(pU)) ? eU.lines.push(pU) : eU && "" !== pU.trim() && (OU(), eU = void 0)
          }
          return OU(), jU
        }
        var GU = eU(7914),
          hU = eU(7917),
          VU = eU(7922);
        const yU = "# Block Textures\n\nThe 1018 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          iU = "bloxdTextureId",
          gU = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let QU = null;

        function CU() {
          return QU ??= function(UU) {
            var jU, eU;
            const nU = UU.replace(/\r\n/g, "\n").split("\n"),
              FU = nU.findIndex((UU => UU.startsWith("|")));
            if (-1 === FU) throw new Error("BLOCK_TEXTURES.md has no table");
            const OU = nU.slice(0, FU),
              pU = null === (jU = /^# (.+)$/.exec(null !== (eU = OU[0]) && void 0 !== eU ? eU : "")) || void 0 === jU ? void 0 : jU[1];
            if (!pU) throw new Error("BLOCK_TEXTURES.md has no title");
            const KU = nU.slice(FU + 2).filter((UU => UU.startsWith("|"))).map((UU => {
              var jU;
              const eU = gU.exec(UU);
              if (!eU) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${UU}`);
              return {
                name: eU[1],
                file: eU[2],
                frames: null !== (jU = eU[3]) && void 0 !== jU ? jU : eU[4] ? `to ${eU[4]}` : null,
                blocks: eU[5]
              }
            }));
            return {
              title: pU,
              intro: OU.slice(1).join("\n").trim(),
              textures: KU
            }
          }(yU), QU
        }

        function mU() {
          return CU().textures
        }

        function kU(UU) {
          return `texture-${UU.slice(iU.length)}`
        }
        const sU = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function bU(UU) {
          return /^fn\b/.test(UU) ? "tu" : /^struct\b/.test(UU) ? "struct" : "const"
        }
        const MU = /^fn (bloxd\w+)\(/;

        function xU(UU) {
          return UU.replace(/^\/\/ ?/, "")
        }

        function vU(UU) {
          const jU = UU.replace(/\r\n/g, "\n").split("\n"),
            eU = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let nU = [],
            FU = null,
            OU = null,
            pU = -2,
            KU = 0;
          const TU = (UU, jU, KU, TU, wU) => {
            const qU = eU.declarations.at(-1);
            var uU;
            "tu" !== UU || null !== FU || 0 !== nU.length || "tu" !== (null === qU || void 0 === qU ? void 0 : qU.kind) || !qU.names.includes(jU) && pU !== TU - 1 || qU.condition !== OU ? (eU.declarations.push({
              kind: UU,
              names: [jU],
              doc: null !== (uU = FU) && void 0 !== uU ? uU : [],
              notes: nU,
              code: KU,
              condition: OU
            }), nU = []) : (qU.code.push(...pU === TU - 1 ? [] : [""], ...KU), qU.names.includes(jU) || qU.names.push(jU));
            FU = null, pU = wU
          };
          for (; KU < jU.length;) {
            const UU = jU[KU];
            if (UU.startsWith("//")) {
              var wU;
              const UU = KU,
                OU = [];
              for (; KU < jU.length && jU[KU].startsWith("//");) OU.push(xU(jU[KU])), KU++;
              if (OU.every((UU => MU.test(UU)))) {
                OU.forEach(((jU, eU) => {
                  TU("hook", MU.exec(jU)[1], [jU], UU + eU, UU + eU)
                }));
                continue
              }
              const pU = null !== (wU = jU[KU]) && void 0 !== wU ? wU : "";
              "" === pU.trim() || pU.startsWith("#") ? 0 === eU.declarations.length && 0 === nU.length && "" === pU.trim() ? eU.intro.push(OU) : nU.push(OU) : FU = OU;
              continue
            }
            if ("" === UU.trim()) {
              KU++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(UU)) {
              OU = UU.trim(), KU++;
              continue
            }
            if ("#endif" === UU.trim()) {
              OU = null, KU++;
              continue
            }
            const pU = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(UU);
            if (pU) {
              var qU;
              FU = pU[2] ? [pU[2]] : null !== (qU = FU) && void 0 !== qU ? qU : [], TU("define", pU[1], [`#define ${pU[1]}`], KU, KU), KU++;
              continue
            }
            const uU = sU.exec(UU);
            if (!uU) throw new Error(`Unexpected line ${KU+1} of a kit .wgsl file: ${UU}`);
            const AU = KU,
              lU = [UU],
              JU = !UU.endsWith("{");
            if (!JU)
              do {
                if (KU++, KU >= jU.length) throw new Error(`${uU[1]}, from line ${AU+1}, never closes`);
                lU.push(jU[KU])
              } while ("}" !== jU[KU]);
            const WU = JU ? [UU.replace(/\s*\{ \.\.\. \}$/, "")] : lU;
            TU(bU(UU), uU[1], WU, AU, KU), KU++
          }
          return eU.endNotes = nU, eU
        }

        function PU(UU) {
          const jU = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? UU.doc.map((UU => `// ${UU}`)) : [], ...UU.code];
          return (UU.condition ? [UU.condition, ...jU, "#endif"] : jU).join("\n")
        }

        function dU(UU) {
          var jU, eU, nU;
          const [FU, ...OU] = UU.split(/^(?=## )/m);
          return {
            title: null !== (jU = null === (eU = /^# (.+)$/m.exec(FU)) || void 0 === eU || null === (nU = eU[1]) || void 0 === nU ? void 0 : nU.trim()) && void 0 !== jU ? jU : "",
            intro: FU.replace(/^# .+\n/m, "").trim(),
            groups: OU.map((UU => {
              var jU;
              const eU = UU.indexOf("\n"),
                nU = UU.slice(3, -1 === eU ? void 0 : eU).trim();
              let FU = -1 === eU ? "" : UU.slice(eU + 1);
              const OU = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(FU);
              return OU && (FU = FU.slice(OU[0].length)), {
                heading: nU,
                from: OU ? null !== (jU = OU[1]) && void 0 !== jU ? jU : "end" : null,
                prose: FU.trim()
              }
            }))
          }
        }

        function Uj(UU) {
          var jU;
          const {
            guide: eU,
            declarations: nU,
            functionNames: FU
          } = UU, OU = UU => UU.map((UU => NU(UU, FU))), pU = new Map;
          let KU = -1;
          for (const AU of eU.groups) {
            if (null === AU.from || "end" === AU.from) continue;
            const UU = nU.findIndex((UU => UU.names.includes(AU.from)));
            if (-1 === UU) throw new Error(`"${eU.title}" starts its group "${AU.heading}" at ${AU.from}, which it doesn't show`);
            if (UU <= KU) throw new Error(`"${eU.title}"'s group "${AU.heading}" starts before the group above it`);
            pU.set(AU.heading, UU), KU = UU
          }
          if (nU.length > 0 && (0 === pU.size || 0 !== Math.min(...pU.values()))) throw new Error(`"${eU.title}" has no group for ${nU[0].names[0]}`);
          const TU = [...pU.values()].sort(((UU, jU) => UU - jU)),
            wU = [];
          for (const AU of eU.groups) {
            const jU = [`## ${AU.heading}`];
            var qU;
            if ("end" === AU.from) jU.push(...OU(null !== (qU = UU.endNotes) && void 0 !== qU ? qU : []));
            const eU = pU.get(AU.heading),
              FU = [];
            if (void 0 !== eU) {
              const pU = TU.find((UU => UU > eU));
              nU.slice(eU, pU).forEach(((eU, nU) => {
                var pU, KU;
                0 === nU && jU.push(...OU(eU.notes), ...OU(null !== (pU = null === (KU = UU.groupNotes) || void 0 === KU ? void 0 : KU.call(UU, eU)) && void 0 !== pU ? pU : []));
                FU.push(jj(eU, 0 === nU ? [] : eU.notes, UU))
              }))
            }
            jU.push(AU.prose, ...FU), wU.push(jU.filter(Boolean).join("\n\n"))
          }
          const uU = [eU.intro, ...OU(null !== (jU = UU.intro) && void 0 !== jU ? jU : [])];
          return [`# ${eU.title}`, uU.filter(Boolean).join("\n\n"), ...wU].join("\n\n") + "\n"
        }

        function jj(UU, jU, eU) {
          var nU, FU;
          const OU = null !== (nU = null === (FU = eU.source) || void 0 === FU ? void 0 : FU.call(eU, UU)) && void 0 !== nU ? nU : PU(UU),
            pU = [UU.doc, ...jU].filter((UU => UU.length > 0)).map((UU => NU(UU, eU.functionNames)));
          return [`### ${UU.names.join(", ")}`, `\`\`\`wgsl\n${OU}\n\`\`\``, ...pU].join("\n\n")
        }
        const ej = new WeakMap;

        function nj(UU) {
          let jU = ej.get(UU);
          if (!jU) {
            jU = {
              intro: [],
              cards: []
            };
            for (const eU of UU.blocks) "heading" === eU.kind && 3 === eU.level ? jU.cards.push({
              heading: eU,
              blocks: []
            }) : jU.cards.length > 0 ? jU.cards[jU.cards.length - 1].blocks.push(eU) : jU.intro.push(eU);
            ej.set(UU, jU)
          }
          return jU
        }

        function Fj(UU, jU, eU) {
          return UU.toLowerCase().includes(eU) || jU.some((UU => (0, ZU.j)(UU).toLowerCase().includes(eU)))
        }

        function Oj(UU, jU) {
          const {
            cards: eU
          } = nj(UU);
          return !jU || UU.heading.text.toLowerCase().includes(jU) ? eU : eU.filter((UU => Fj(UU.heading.text, UU.blocks, jU)))
        }
        const pj = "shaders",
          Kj = "shaders";
        let Tj = null;

        function wj() {
          return Tj ??= {
            api: vU(GU),
            wgsl: vU(hU),
            defaultPack: vU(VU)
          }, Tj
        }

        function qj() {
          const {
            api: UU,
            wgsl: jU
          } = wj();
          return new Set([...UU.declarations, ...jU.declarations].filter((UU => "tu" === UU.kind || "hook" === UU.kind)).flatMap((UU => UU.names)))
        }
        const uj = {
            define: 0,
            const: 1,
            struct: 2
          },
          Aj = [{
            id: pj,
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
            build: UU => {
              const {
                api: jU,
                defaultPack: eU
              } = wj(), [nU, ...FU] = jU.declarations.filter((UU => "hook" === UU.kind)), OU = new Map(eU.declarations.map((UU => [UU.names[0], UU])));
              return Uj({
                guide: dU(UU),
                intro: nU.notes,
                declarations: [{
                  ...nU,
                  notes: []
                }, ...FU],
                functionNames: qj(),
                source: UU => {
                  const jU = OU.get(UU.names[0]);
                  return jU ? PU(jU, !0) : PU(UU)
                },
                groupNotes: UU => {
                  const jU = OU.get(UU.names[0]);
                  return jU && jU.notes.length > 0 ? [jU.notes[jU.notes.length - 1]] : []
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
            build: UU => {
              const {
                api: jU
              } = wj();
              return Uj({
                guide: dU(UU),
                declarations: jU.declarations.filter((UU => "tu" === UU.kind)),
                intro: jU.intro,
                functionNames: qj()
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
            build: UU => {
              const {
                api: jU
              } = wj(), eU = jU.declarations.filter((UU => void 0 !== uj[UU.kind])).sort(((UU, jU) => uj[UU.kind] - uj[jU.kind]));
              return Uj({
                guide: dU(UU),
                declarations: eU,
                functionNames: qj()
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
            build: UU => {
              const {
                wgsl: jU
              } = wj();
              return Uj({
                guide: dU(UU),
                declarations: jU.declarations,
                intro: jU.intro,
                endNotes: jU.endNotes,
                functionNames: qj()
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
                title: UU,
                intro: jU,
                textures: eU
              } = CU(), nU = new Map;
              for (const OU of eU) {
                var FU;
                const UU = OU.name.charAt(iU.length).toUpperCase();
                nU.set(UU, [...null !== (FU = nU.get(UU)) && void 0 !== FU ? FU : [], OU])
              }
              return [`# ${UU}`, jU, ...[...nU].map((UU => {
                let [jU, eU] = UU;
                return [`## ${jU}`, "| Name | File | Blocks |\n|---|---|---|\n" + eU.map((UU => {
                  const jU = UU.frames ? ` (${UU.frames})` : "";
                  return `| \`${UU.name}\` | \`${UU.file}\`${jU} | ${UU.blocks} |`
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
          lj = Object.fromEntries(Aj.flatMap((UU => UU.file ? [
            [UU.file, UU.id]
          ] : []))),
          Jj = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function Wj(UU) {
          return "methods" === UU || "callbacks" === UU || "settings" === UU
        }
        const aj = {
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
              setterSnippet: (UU, jU) => `api.setClientOption(playerId, "${UU}", ${jU})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (UU, jU) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${UU}", ${jU})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (UU, jU) => `api.setMobSetting(mobId, "${UU}", ${jU})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (UU, jU) => `api.setVehicleSetting(vehicleId, "${UU}", ${jU})`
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
          zj = {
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
            },
            "Monetise your game": {
              icon: "tag",
              summary: "Earn money from your game with products for SuperGems and memberships for MemberCores.",
              badge: "Beta"
            }
          };

        function fj(UU) {
          return UU.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function tj(UU) {
          let jU = !1;
          return UU.split("\n").map((UU => (UU.startsWith("```") && (jU = !jU), !jU && /^#{3,} /.test(UU) ? UU.slice(1) : UU))).join("\n")
        }

        function Hj(UU, jU, eU) {
          const nU = eU.trimStart(),
            FU = nU.search(/\n\s*\n/);
          if (-1 === FU) throw new Error(`The "${UU}" How-To has a ${jU} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: jU,
            note: nU.slice(0, FU).replace(/\s*\n\s*/g, " ")
          }, nU.slice(FU).trimStart()]
        }

        function Dj(UU) {
          return "readme" === UU ? "getting-started" : fj(UU)
        }
        const Rj = "## Glossary of Referenced Types";
        const Lj = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...rU.b.flatMap((UU => {
            const jU = {
              id: UU.id,
              slug: Dj(UU.id),
              section: "codeApi",
              title: UU.title,
              markdown: UU.content,
              ...aj[UU.id]
            };
            if ("readme" === UU.id) return function(UU) {
              const jU = UU.markdown.indexOf(Rj),
                eU = UU.markdown.indexOf("\n```", jU),
                nU = UU.markdown.indexOf("\n```", eU + 1);
              if (-1 === jU || -1 === eU || -1 === nU) throw new Error(`Getting started has no "${Rj}" section with a code block`);
              const FU = UU.markdown.slice(jU + 31, eU).trim(),
                OU = [...IU(UU.markdown.slice(UU.markdown.indexOf("\n", eU + 1) + 1, nU))].map((UU => {
                  let [jU, eU] = UU;
                  return `## ${jU}\n\n\`\`\`ts\n${eU}\n\`\`\`\n`
                })),
                pU = UU.markdown.slice(UU.markdown.indexOf("\n", nU + 1) + 1);
              return [{
                ...UU,
                markdown: `${UU.markdown.slice(0,jU)}${pU}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${FU}\n\n${OU.join("\n")}`
              }]
            }(jU);
            if ("howTo" === UU.id) {
              const {
                parent: UU,
                guides: eU
              } = function(UU) {
                const [jU, ...eU] = UU.markdown.split(/^(?=## )/m), nU = [jU], FU = [];
                for (const pU of eU) {
                  var OU;
                  const jU = pU.indexOf("\n"),
                    eU = pU.slice(3, jU).trim(),
                    KU = pU.slice(jU + 1);
                  if (!KU.includes("```")) {
                    nU.push(pU);
                    continue
                  }
                  const {
                    badge: TU,
                    ...wU
                  } = null !== (OU = zj[eU]) && void 0 !== OU ? OU : {
                    icon: "lightbulb",
                    summary: `How to use ${eU.toLowerCase()} in World Code.`
                  }, [qU, uU] = TU ? Hj(eU, TU, KU) : [void 0, KU];
                  FU.push({
                    section: UU.section,
                    id: `${UU.id}${eU.split(/[^A-Za-z0-9]+/).map((UU=>UU.charAt(0).toUpperCase()+UU.slice(1))).join("")}`,
                    slug: `${UU.slug}-${fj(eU)}`,
                    title: eU,
                    layout: "article",
                    sourceAnchor: (0, ZU.s)(eU),
                    markdown: `# ${eU}\n\n${tj(uU)}`,
                    badge: qU,
                    ...wU
                  })
                }
                return {
                  parent: {
                    ...UU,
                    markdown: nU.join(""),
                    childPageIds: FU.map((UU => UU.id))
                  },
                  guides: FU
                }
              }(jU);
              return [UU, ...eU]
            }
            return [jU]
          })), ... function() {
            const UU = Aj.map((UU => {
              var jU, eU;
              let {
                id: nU,
                file: FU,
                path: OU,
                source: pU,
                build: KU,
                ...TU
              } = UU;
              const wU = function(UU) {
                  return UU.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((UU, jU, eU) => {
                    var nU;
                    const FU = null !== (nU = lj[jU]) && void 0 !== nU ? nU : Jj[jU];
                    if (!FU) throw new Error(`A link to ${jU}, which isn't a docs page`);
                    return `](#${FU}${eU?`-${eU}`:""})`
                  }))
                }(null !== pU && void 0 !== pU ? pU : ""),
                qU = function(UU) {
                  return UU.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${lj["BLOCK_TEXTURES.md"]})`)
                }(KU ? KU(wU) : wU),
                uU = null === (jU = /^# (.+)$/m.exec(qU)) || void 0 === jU || null === (eU = jU[1]) || void 0 === eU ? void 0 : eU.trim();
              if (!uU) throw new Error(`The shader docs page ${nU} has no # title`);
              return {
                id: nU,
                slug: OU ? `${Kj}/${OU}` : Kj,
                title: uU,
                markdown: qU,
                section: "shaders",
                ...TU
              }
            }));
            return UU[0].cardPageIds = UU.slice(1).map((UU => UU.id)), UU
          }()],
          Sj = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...Lj.filter((UU => void 0 !== UU.sourceAnchor)).map((UU => UU.id))]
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
            pageIds: Lj.filter((UU => "shaders" === UU.section)).map((UU => UU.id))
          }];

        function cj(UU) {
          return Lj.find((jU => jU.id === UU))
        }
        const Nj = new Map;

        function Xj(UU) {
          let jU = Nj.get(UU.id);
          return jU || (jU = (0, ZU.x)(UU.markdown, "changelog" === UU.layout ? 3 : 2), Nj.set(UU.id, jU)), jU
        }

        function oj(UU, jU) {
          return Xj(UU).sections.some((UU => UU.heading.anchor === jU || UU.blocks.some((UU => "heading" === UU.kind && UU.anchor === jU))))
        }

        function Ej(UU) {
          const [jU, ...eU] = UU.replace(/^#/, "").split("-"), nU = Lj.find((UU => UU.id === jU));
          if (!nU) return null;
          const FU = eU.length > 0 ? (0, ZU.s)(eU.join("-")) : "";
          for (const pU of null !== (OU = nU.childPageIds) && void 0 !== OU ? OU : []) {
            var OU;
            const UU = cj(pU);
            if (UU.sourceAnchor === FU) return {
              page: UU,
              anchor: ""
            };
            if (oj(UU, FU)) return {
              page: UU,
              anchor: FU
            }
          }
          return {
            page: nU,
            anchor: FU
          }
        }
        const Bj = {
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

        function Zj(UU, jU) {
          let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const nU = jU.slug ? `${UU}/${jU.slug}` : UU;
          return eU ? `${nU}#${eU}` : nU
        }
        var rj = eU(7931);
        const Yj = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Ij = new Set(["GameApi", "Console", "_TypeOf"]),
          Gj = 4;

        function hj(UU) {
          let jU = UU.length;
          for (; jU > 0 && "" === UU[jU - 1].trim();) jU--;
          return UU.slice(0, jU)
        }

        function Vj(UU) {
          var jU;
          const eU = hj(UU);
          if (null === (jU = eU.at(-1)) || void 0 === jU || !jU.trimEnd().endsWith("*/")) return {
            lines: eU,
            doc: ""
          };
          const nU = eU.findLastIndex((UU => UU.startsWith("/**")));
          return -1 === nU ? {
            lines: eU,
            doc: ""
          } : {
            lines: hj(eU.slice(0, nU)),
            doc: eU.slice(nU).join("\n")
          }
        }

        function yj(UU) {
          var jU;
          const eU = UU.split("\n"),
            nU = eU.flatMap(((UU, jU) => Yj.test(UU) ? [jU] : []));
          let FU = Vj(eU.slice(0, null !== (jU = nU[0]) && void 0 !== jU ? jU : eU.length)).doc;
          return nU.map(((UU, jU) => {
            var OU;
            const pU = Vj(eU.slice(UU, null !== (OU = nU[jU + 1]) && void 0 !== OU ? OU : eU.length)),
              KU = {
                name: eU[UU].match(Yj)[1],
                doc: FU,
                lines: pU.lines
              };
            return FU = pU.doc, KU
          }))
        }

        function ij(UU) {
          var jU;
          const eU = UU.match(/^readonly \[([\s\S]*)\]$/);
          return eU ? null !== (jU = eU[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== jU ? jU : [] : null
        }

        function gj(UU) {
          if (!UU.startsWith("{") || !UU.endsWith("}")) return null;
          const jU = {
              keys: [],
              values: []
            },
            eU = UU => {
              const eU = UU.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              eU && (jU.keys.push(eU[1].startsWith('"') ? eU[1] : `"${eU[1]}"`), jU.values.push(eU[2].trim()))
            };
          let nU = 0,
            FU = "";
          for (const OU of UU.slice(1, -1)) "{[(".includes(OU) ? nU++ : "}])".includes(OU) && nU--, ";" === OU && 0 === nU ? (eU(FU), FU = "") : FU += OU;
          return eU(FU), jU
        }

        function Qj(UU) {
          return UU.length > Gj ? `\n\t| ${UU.join("\n\t| ")}` : UU.join(" | ")
        }

        function Cj(UU, jU) {
          const eU = function(UU, jU) {
            return UU.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((UU, eU) => {
              var nU;
              const FU = null === (nU = jU.get(eU)) || void 0 === nU ? void 0 : nU.object;
              return FU ? Qj(FU.values) : UU
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((UU, eU) => {
              var nU, FU;
              const OU = null === (nU = jU.get(eU)) || void 0 === nU || null === (FU = nU.object) || void 0 === FU ? void 0 : FU.values.map(ij);
              return null !== OU && void 0 !== OU && OU.every((UU => null !== UU)) ? Qj([...new Set(OU.flat())]) : UU
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((UU, eU) => {
              var nU;
              const FU = null === (nU = jU.get(eU)) || void 0 === nU ? void 0 : nU.members;
              return FU ? Qj(FU) : UU
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((UU, eU) => {
              var nU;
              const FU = null === (nU = jU.get(eU)) || void 0 === nU ? void 0 : nU.object;
              return FU ? Qj(FU.keys) : UU
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((UU, eU) => {
              var nU, FU;
              return null !== (nU = null === (FU = jU.get(eU)) || void 0 === FU ? void 0 : FU.text) && void 0 !== nU ? nU : UU
            }))
          }(UU.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), jU);
          return [UU.doc, eU].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function mj(UU) {
          const jU = yj(UU),
            eU = function(UU) {
              const jU = new Map,
                eU = UU.find((UU => "_TypeOf" === UU.name));
              let nU = null;
              const FU = () => {
                if (nU) {
                  const UU = nU.lines.join("\n");
                  jU.set(nU.name, {
                    text: UU,
                    members: ij(UU),
                    object: gj(UU)
                  })
                }
              };
              for (const OU of eU.lines.slice(1, -1)) {
                const UU = OU.match(/^\t([\w$]+): (.+)$/);
                UU ? (FU(), nU = {
                  name: UU[1],
                  lines: [UU[2]]
                }) : nU && nU.lines.push(OU.replace(/^\t/, ""))
              }
              return FU(), jU
            }(jU),
            nU = new Map;
          for (const FU of jU) Ij.has(FU.name) || nU.has(FU.name) || nU.set(FU.name, Cj(FU, eU));
          return nU
        }
        let kj, sj, bj;

        function Mj() {
          return sj ??= function(UU) {
            const jU = yj(UU).find((UU => "GameApi" === UU.name)),
              eU = new Map,
              nU = jU.lines;
            for (let OU = 0; OU < nU.length; OU++) {
              var FU;
              if (!nU[OU].trimStart().startsWith("/**")) continue;
              const UU = OU;
              for (; OU < nU.length && !nU[OU].includes("*/");) OU++;
              const jU = null === (FU = nU[OU + 1]) || void 0 === FU ? void 0 : FU.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!jU) continue;
              let pU = null;
              const KU = [];
              let TU = "description",
                wU = !1;
              for (const eU of nU.slice(UU, OU + 1).join("\n").split("\n").map((UU => UU.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const UU = eU.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                UU ? (pU = UU[1].trim(), TU = "deprecation") : eU.startsWith("@") ? (TU = "otherTag", wU = !0) : "" === eU.trim() ? wU || (TU = "description", KU.push(eU)) : "deprecation" !== TU || /^[A-Z]/.test(eU.trim()) ? "otherTag" !== TU && (TU = "description", KU.push(eU)) : pU = `${pU} ${eU.trim()}`.trim()
              }
              eU.set(jU[1], {
                deprecation: pU,
                description: KU.join("\n").trim()
              })
            }
            return eU
          }(rj.default), sj
        }

        function xj() {
          if (!bj) {
            bj = new Map;
            for (const UU of Lj) {
              const jU = (0, ZU.t)(Xj(UU)).flatMap((UU => UU.blocks));
              for (const UU of (0, ZU.k)(jU))
                if ("ts" === UU.lang || "typescript" === UU.lang)
                  for (const [jU, eU] of IU(UU.code)) bj.set(jU, eU)
            }
            for (const [UU, jU] of(kj ??= mj(rj.default), kj)) bj.has(UU) || bj.set(UU, jU)
          }
          return bj
        }
        const vj = {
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
          Pj = new Map;

        function dj() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            jU = Pj.get(UU);
          if (!jU) {
            jU = new Map;
            const eU = (UU, eU) => {
              jU.has(UU) || jU.set(UU, eU)
            };
            for (const jU of Lj)
              if (jU.section === UU)
                for (const UU of Xj(jU).sections)
                  if (Wj(jU.layout)) eU(UU.heading.text, {
                    pageId: jU.id,
                    anchor: UU.heading.anchor
                  });
                  else if ("wgsl" === jU.layout)
              for (const nU of nj(UU).cards)
                for (const UU of nU.heading.text.split(", ")) eU(UU, {
                  pageId: jU.id,
                  anchor: nU.heading.anchor
                });
            Pj.set(UU, jU)
          }
          return jU
        }

        function Ue(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const eU = "shaders" === jU ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            nU = UU.trim().match(eU);
          return nU ? dj(jU).get(nU[1]) : void 0
        }
        var je = eU(1650);
        const ee = (0, nU.createContext)("/docs"),
          ne = (0, nU.createContext)("codeApi"),
          Fe = (0, nU.createContext)(null),
          Oe = (0, nU.createContext)(!1),
          pe = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function Ke(UU) {
          const jU = UU.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return jU ? jU[1] : null
        }

        function Te(UU) {
          let {
            colour: jU
          } = UU;
          return (0, JU.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: jU
            },
            "aria-hidden": "true"
          })
        }

        function we(UU) {
          const jU = [];
          let eU = 0;
          for (const nU of UU.matchAll(pe)) jU.push(UU.slice(eU, nU.index), (0, JU.jsx)(Te, {
            colour: nU[0]
          }), nU[0]), eU = nU.index + nU[0].length;
          return jU.push(UU.slice(eU)), jU
        }

        function qe(UU) {
          let {
            href: jU,
            children: eU
          } = UU;
          const FU = (0, nU.useContext)(ee);
          if (jU.startsWith("#")) {
            const UU = Ej(jU);
            if (UU) return (0, JU.jsx)(pU.d, {
              to: Zj(FU, UU.page, UU.anchor),
              children: (0, JU.jsx)(Oe.Provider, {
                value: !0,
                children: eU
              })
            })
          }
          return (0, JU.jsx)("a", {
            href: jU,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, JU.jsx)(Oe.Provider, {
              value: !0,
              children: eU
            })
          })
        }

        function ue(UU) {
          let {
            code: jU
          } = UU;
          const eU = (0, nU.useContext)(ee),
            FU = (0, nU.useContext)(ne);
          if ((0, nU.useContext)(Oe)) return (0, JU.jsx)("code", {
            className: "DocsInlineCode",
            children: jU
          });
          if ("codeApi" === FU && xj().has(jU)) return (0, JU.jsx)(We, {
            type: jU
          });
          const OU = Ue(jU, FU);
          if (OU) return (0, JU.jsx)(pU.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Zj(eU, cj(OU.pageId), OU.anchor),
            children: jU
          });
          const KU = Ke(jU);
          return (0, JU.jsxs)("code", {
            className: "DocsInlineCode",
            children: [KU && (0, JU.jsx)(Te, {
              colour: KU
            }), jU]
          })
        }

        function Ae(UU) {
          let {
            text: jU
          } = UU;
          const eU = [];
          let FU = 0;
          for (const nU of jU.matchAll(ZU.f)) {
            nU.index > FU && eU.push(...we(jU.slice(FU, nU.index)));
            const [, UU, OU, pU, KU, TU] = nU;
            UU ? eU.push((0, JU.jsx)(ue, {
              code: (0, ZU.n)(UU, OU)
            })) : pU ? eU.push((0, JU.jsx)("strong", {
              children: (0, JU.jsx)(Ae, {
                text: pU
              })
            })) : eU.push((0, JU.jsx)(qe, {
              href: TU,
              children: (0, JU.jsx)(Ae, {
                text: KU
              })
            })), FU = nU.index + nU[0].length
          }
          return FU < jU.length && eU.push(...we(jU.slice(FU))), (0, JU.jsx)(JU.Fragment, {
            children: eU.map(((UU, jU) => (0, JU.jsx)(nU.Fragment, {
              children: UU
            }, jU)))
          })
        }
        const le = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Je = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function We(UU) {
          let {
            type: jU
          } = UU;
          const eU = xj(),
            FU = [];
          for (const nU of jU.trim().matchAll(le)) {
            const [UU, jU, OU, pU, KU] = nU;
            jU ? FU.push((0, JU.jsx)("span", {
              className: "DocsTypeString",
              children: UU
            })) : OU && eU.has(OU) ? FU.push((0, JU.jsx)(te, {
              name: OU,
              definition: eU.get(OU)
            })) : OU ? FU.push((0, JU.jsx)("span", {
              className: Je.has(OU) ? "DocsTypeKeyword" : "DocsTypeName",
              children: UU
            })) : pU ? FU.push((0, JU.jsx)("span", {
              className: "DocsTypeNumber",
              children: UU
            })) : KU ? FU.push(" ") : FU.push((0, JU.jsx)("span", {
              className: "DocsTypePunctuation",
              children: UU
            }))
          }
          return (0, JU.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: FU.map(((UU, jU) => (0, JU.jsx)(nU.Fragment, {
              children: UU
            }, jU)))
          })
        }
        const ae = 480,
          ze = 6;
        let fe = 0;

        function te(UU) {
          let {
            name: jU,
            definition: eU
          } = UU;
          const FU = (0, nU.useContext)(ee),
            OU = vj[jU],
            KU = (0, nU.useRef)(null),
            TU = (0, nU.useRef)(null),
            qU = (0, nU.useRef)(null),
            [uU, AU] = (0, nU.useState)(!1),
            [lU, WU] = (0, nU.useState)(null),
            zU = (0, nU.useRef)(),
            fU = (0, nU.useContext)(Fe),
            [tU] = (0, nU.useState)((() => "DocsTypePopover-" + fe++)),
            HU = () => {
              clearTimeout(zU.current), AU(!0)
            },
            DU = () => {
              clearTimeout(zU.current), zU.current = setTimeout((() => {
                AU(!1)
              }), 120)
            };
          return (0, nU.useEffect)((() => {
            if (!uU) return;
            const UU = UU => {
              if ("Escape" === UU.key) {
                var jU, eU;
                if (null !== (jU = TU.current) && void 0 !== jU && jU.contains(document.activeElement)) null === (eU = KU.current) || void 0 === eU || eU.focus();
                AU(!1)
              }
            };
            return document.addEventListener("keydown", UU), () => {
              document.removeEventListener("keydown", UU)
            }
          }), [uU]), (0, nU.useEffect)((() => () => {
            clearTimeout(zU.current)
          }), []), (0, nU.useLayoutEffect)((() => {
            if (!uU || !KU.current || !TU.current) return void WU(null);
            const UU = KU.current.getBoundingClientRect(),
              jU = TU.current.offsetHeight,
              eU = Math.min(ae, window.innerWidth - 32),
              nU = Math.min(Math.max(16, UU.left), window.innerWidth - eU - 16),
              FU = UU.bottom + ze + jU < window.innerHeight;
            WU({
              left: nU,
              top: FU ? UU.bottom + ze : Math.max(16, UU.top - ze - jU)
            })
          }), [uU]), (0, JU.jsxs)(JU.Fragment, {
            children: [(0, JU.jsx)("button", {
              type: "button",
              ref: KU,
              className: "DocsTypeLink",
              "aria-expanded": uU,
              "aria-describedby": uU ? tU : void 0,
              onMouseEnter: HU,
              onMouseLeave: DU,
              onFocus: HU,
              onBlur: DU,
              onKeyDown: UU => {
                "Tab" === UU.key && !UU.shiftKey && qU.current && (UU.preventDefault(), qU.current.focus())
              },
              onClick: HU,
              children: jU
            }), uU && (0, wU.createPortal)((0, JU.jsxs)("span", {
              ref: TU,
              id: tU,
              className: "DocsTypePopover",
              role: "tooltip",
              style: lU ? {
                left: lU.left,
                top: lU.top,
                maxWidth: ae
              } : {
                visibility: "hidden"
              },
              onMouseEnter: HU,
              onMouseLeave: DU,
              onFocus: HU,
              onBlur: DU,
              children: [(0, JU.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, JU.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: jU
                }), OU && (0, JU.jsxs)(pU.d, {
                  ref: qU,
                  className: "DocsTypePopoverLink",
                  to: Zj(FU, cj(OU)),
                  onClick: () => {
                    AU(!1)
                  },
                  onKeyDown: UU => {
                    if ("Tab" === UU.key) {
                      var jU;
                      if (UU.preventDefault(), UU.shiftKey || !KU.current || ! function(UU, jU) {
                          const eU = [...document.querySelectorAll(je.d)],
                            nU = eU.slice(eU.indexOf(UU) + 1).find((UU => UU.getClientRects().length > 0 && !(null !== jU && void 0 !== jU && jU.contains(UU))));
                          return null === nU || void 0 === nU || nU.focus(), void 0 !== nU
                        }(KU.current, TU.current)) null === (jU = KU.current) || void 0 === jU || jU.focus();
                      UU.shiftKey || AU(!1)
                    }
                  },
                  children: [cj(OU).title, (0, JU.jsx)(aU, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, JU.jsx)(BU, {
                lang: "ts",
                code: eU,
                compact: !0
              })]
            }), null !== fU && void 0 !== fU ? fU : document.body)]
          })
        }

        function He(UU) {
          let {
            label: jU,
            isTitle: eU = !1
          } = UU;
          return (0, JU.jsx)("span", {
            className: OU()("DocsBadge", {
              Title: eU
            }),
            children: jU
          })
        }
        var De = eU(938),
          Re = eU(7936),
          Le = eU(7940),
          Se = eU(7942);
        const ce = {
          progressBar: {
            dj: 30,
            Ue: .075,
            je: 5,
            ee: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            ne: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Oe: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            pe: !0,
            scale: 3,
            rotation: 15,
            Ke: !1
          },
          gravityBar: {
            dj: 30,
            qe: .25,
            ue: 3,
            Ae: .8,
            gravity: 1,
            Je: 1.5,
            ae: 8,
            ze: 4,
            ee: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            te: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            De: 5,
            Re: 1200,
            Le: .15,
            Se: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var Ne = eU(460),
          Xe = eU(2664);

        function oe(UU) {
          return UU.startsWith("fa-")
        }
        const Ee = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          Be = {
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

        function Ze(UU) {
          return "string" === typeof UU ? "text" : "entityName" in UU || "translationKey" in UU ? "other" : (0, Ne.Eb)(UU) ? "progressBar" : (0, Ne.Bb)(UU) ? "keyBinding" : "icon" in UU ? "icon" : "str" in UU && "string" === typeof UU.str ? "text" : "other"
        }
        const re = [{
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
          Ye = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...re],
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
                options: Xe.j
              },
              isRequired: !0
            }, ...re],
            other: []
          };

        function Ie(UU) {
          return "string" === typeof UU ? {
            str: UU
          } : UU
        }

        function Ge(UU, jU) {
          let eU = Ie(UU);
          for (const nU of jU) eU = eU && "object" === typeof eU ? eU[nU] : void 0;
          return eU
        }

        function he(UU, jU, eU) {
          const nU = (UU, FU) => {
            var OU;
            const pU = jU[FU],
              KU = {
                ...UU
              };
            if (FU === jU.length - 1) return void 0 === eU ? delete KU[pU] : KU[pU] = eU, KU;
            const TU = nU(null !== (OU = UU[pU]) && void 0 !== OU ? OU : {}, FU + 1);
            return 0 === Object.keys(TU).length ? delete KU[pU] : KU[pU] = TU, KU
          };
          return function(UU) {
            const jU = Object.keys(UU);
            return "string" === typeof UU.str && 1 === jU.length ? UU.str : UU
          }(nU(Ie(UU), 0))
        }

        function Ve(UU, jU) {
          const eU = Ze(UU),
            nU = Ye[eU].find((UU => UU.path.join(".") === jU.join("."))),
            FU = null !== nU && void 0 !== nU && nU.isRequired && "other" !== eU ? Ge(Be[eU], jU) : void 0;
          return he(UU, jU, FU)
        }

        function ye(UU) {
          switch (Ze(UU)) {
            case "text":
              return String(Ge(UU, ["str"]));
            case "icon":
              return String(Ge(UU, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(Ge(UU,["progress"])))}%`;
            case "keyBinding":
              return String(Ge(UU, ["action"]));
            case "other":
              return JSON.stringify(UU)
          }
        }
        const ie = /^[A-Za-z_$][\w$]*$/;

        function ge(UU) {
          if (Array.isArray(UU)) return `[${UU.map(ge).join(", ")}]`;
          if (UU && "object" === typeof UU) {
            const jU = Object.entries(UU).map((UU => {
              let [jU, eU] = UU;
              return `${ie.test(jU)?jU:JSON.stringify(jU)}: ${ge(eU)}`
            }));
            return 0 === jU.length ? "{}" : `{ ${jU.join(", ")} }`
          }
          return JSON.stringify(UU)
        }

        function Qe(UU) {
          const jU = UU.map(ge),
            eU = `[${jU.join(", ")}]`;
          return eU.length <= 60 ? eU : `[\n${jU.map((UU=>`    ${UU},`)).join("\n")}\n]`
        }
        const Ce = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function me(UU) {
          let jU = "";
          for (let FU = 0; FU < UU.length; FU++) {
            const OU = UU[FU];
            if ("\\" === OU) {
              var eU;
              const nU = null !== (eU = UU[FU + 1]) && void 0 !== eU ? eU : "";
              jU += "'" === nU ? "'" : OU + nU, FU++
            } else if ('"' === OU) jU += '\\"';
            else {
              var nU;
              jU += null !== (nU = Ce[OU]) && void 0 !== nU ? nU : OU
            }
          }
          return `"${jU}"`
        }

        function ke(UU) {
          if ("string" === typeof UU) return !0;
          if (!UU || "object" !== typeof UU || Array.isArray(UU)) return !1;
          const jU = UU;
          return "ProgressBar" === jU.type ? "number" === typeof jU.progress : "StyledKeyBinding" === jU.type ? Xe.j.includes(jU.action) : "string" === typeof jU.icon || "string" === typeof jU.str || "string" === typeof jU.entityName || "string" === typeof jU.translationKey
        }

        function se(UU) {
          let jU;
          try {
            jU = function(UU) {
              let jU = "",
                eU = "",
                nU = 0;
              const FU = () => {
                jU += eU.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), eU = ""
              };
              for (; nU < UU.length;) {
                const OU = UU.slice(nU).search(/["'`]|\/\//);
                if (-1 === OU) {
                  eU += UU.slice(nU);
                  break
                }
                eU += UU.slice(nU, nU + OU);
                const pU = nU + OU,
                  KU = UU[pU];
                if ("/" === KU) {
                  const jU = UU.indexOf("\n", pU);
                  nU = -1 === jU ? UU.length : jU;
                  continue
                }
                if (FU(), "`" === KU) throw new Error("Use quotes rather than template strings.");
                let TU = pU + 1;
                for (; TU < UU.length && UU[TU] !== KU;) TU += "\\" === UU[TU] ? 2 : 1;
                if (TU >= UU.length) throw new Error("A string is missing its closing quote.");
                const wU = UU.slice(pU + 1, TU);
                jU += me(wU), nU = TU + 1
              }
              return FU(), JSON.parse(jU)
            }(UU.trim())
          } catch (nU) {
            return {
              parts: null,
              error: nU instanceof SyntaxError ? "This isn't a valid array yet." : nU.message
            }
          }
          if (!Array.isArray(jU)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const eU = jU.findIndex((UU => !ke(UU)));
          return -1 !== eU ? {
            parts: null,
            error: `Part ${eU+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: jU,
            error: null
          }
        }
        const be = 1 / De.g.clientTicksPerSecond,
          Me = 700,
          xe = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          ve = {
            progressBar: ce.progressBar.ne,
            timedClick: ce.timedClick.icon,
            gravityBar: ce.gravityBar.icon,
            precisionBar: ce.precisionBar.icon,
            rhythmClick: ce.rhythmClick.icon
          };

        function Pe(UU) {
          let {
            type: jU
          } = UU;
          const [eU, FU] = (0, nU.useState)("ready"), [pU, KU] = (0, nU.useState)(1), [TU, wU] = (0, nU.useState)(!0), qU = (0, nU.useRef)(null), uU = (0, nU.useRef)(null), AU = (0, nU.useRef)(null), lU = (0, nU.useRef)(new Set), WU = (0, nU.useRef)(!1), zU = ve[jU], fU = (0, nU.useMemo)((() => ({
            getState: () => {
              var UU, jU;
              return null !== (UU = null === (jU = AU.current) || void 0 === jU ? void 0 : jU.getState()) && void 0 !== UU ? UU : xe
            },
            onFrame: UU => (lU.current.add(UU), () => {
              lU.current.delete(UU)
            })
          })), []);
          (0, nU.useEffect)((() => {
            const UU = qU.current,
              jU = uU.current;
            if (!UU || !jU) return;
            const eU = new ResizeObserver((() => {
              KU(UU.clientWidth / Math.max(1, jU.offsetWidth))
            }));
            return eU.observe(UU), () => {
              eU.disconnect()
            }
          }), []), (0, nU.useEffect)((() => {
            var UU;
            if ("playing" !== eU) return;
            let nU = !1;
            const OU = new Se.g[jU](ce[jU], (UU => {
              nU = !0, wU(!1), FU(UU ? "succeeded" : "failed")
            }), (() => {}));
            AU.current = OU;
            let pU = 0,
              KU = performance.now(),
              TU = requestAnimationFrame((function UU(jU) {
                for (pU += Math.min(.25, (jU - KU) / 1e3), KU = jU; pU >= be && !nU;) pU -= be, OU.handleTick(be);
                for (const eU of lU.current) eU();
                nU || (TU = requestAnimationFrame(UU))
              }));
            return null === (UU = qU.current) || void 0 === UU || UU.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(TU), OU.tearDown(), AU.current = null, WU.current = !1
            }
          }), [eU, jU]), (0, nU.useEffect)((() => {
            if (TU) return;
            const UU = setTimeout((() => {
              wU(!0)
            }), Me);
            return () => {
              clearTimeout(UU)
            }
          }), [TU]);
          const tU = UU => {
            var jU;
            "playing" === eU && WU.current !== UU && (WU.current = UU, null === (jU = AU.current) || void 0 === jU || jU.handleMouseInput(UU))
          };
          return (0, JU.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, JU.jsxs)("div", {
              ref: qU,
              className: OU()("DocsQteStage", {
                Playing: "playing" === eU
              }),
              tabIndex: "playing" === eU ? 0 : -1,
              role: "playing" === eU ? "button" : void 0,
              "aria-label": "playing" === eU ? `${jU} quick time event: click or press Space` : void 0,
              onPointerDown: UU => {
                0 === UU.button && tU(!0)
              },
              onPointerUp: () => {
                tU(!1)
              },
              onPointerLeave: () => {
                tU(!1)
              },
              onPointerCancel: () => {
                tU(!1)
              },
              onKeyDown: UU => {
                "playing" !== eU || " " !== UU.key && "Enter" !== UU.key || (UU.preventDefault(), tU(!0))
              },
              onKeyUp: UU => {
                "playing" !== eU || " " !== UU.key && "Enter" !== UU.key || tU(!1)
              },
              children: [(0, JU.jsx)("div", {
                ref: uU,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${pU})`
                },
                children: "playing" === eU && (0, JU.jsx)(Le.e.Provider, {
                  value: fU,
                  children: (0, JU.jsx)(Re.b, {
                    qte: {
                      type: jU,
                      parameters: ce[jU]
                    }
                  })
                })
              }), "playing" !== eU && (0, JU.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== eU && (0, JU.jsxs)("div", {
                  className: OU()("DocsQteResult", "succeeded" === eU ? "Succeeded" : "Failed"),
                  children: [(0, JU.jsx)(aU, {
                    name: "succeeded" === eU ? "check" : "cross",
                    isTinted: !0
                  }), (0, JU.jsx)("span", {
                    children: "succeeded" === eU ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, JU.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !TU,
                  onClick: () => {
                    FU("playing")
                  },
                  children: [(0, JU.jsx)(aU, {
                    name: "ready" === eU ? "play" : "replay"
                  }), (0, JU.jsx)("span", {
                    children: "ready" === eU ? `Try ${jU}` : "Play again"
                  })]
                })]
              })]
            }), zU && !oe(zU) && (0, JU.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, JU.jsx)("code", {
                children: zU
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function de(UU) {
          let {
            level: jU,
            text: eU,
            anchor: nU,
            className: FU
          } = UU;
          const pU = `h${Math.min(jU,6)}`;
          return (0, JU.jsxs)(pU, {
                id: nU,
                className: OU()("DocsHeading", FU),
                children: [(0, JU.jsx)(Ae, {
                      text: eU
                    }), (0, JU.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${nU}`,
                        "aria-label": `Link to ${eU.replace(/`/g,"")}`,children:"#"})]})}function Un(UU){let{items:jU,ordered:eU}=UU;const nU=eU?"ol":"ul";return(0,JU.jsx)(nU,{className:"DocsList",children:jU.map(((UU,jU)=>(0,JU.jsxs)("li",{children:[(0,JU.jsx)(Ae,{text:UU.text}),UU.children.length>0&&(0,JU.jsx)(Un,{items:UU.children,ordered:eU})]},jU)))})}function jn(UU){const jU=UU[0],eU="paragraph"===(null===jU||void 0===jU?void 0:jU.kind)?jU.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(eU)?"warning":/^\*\*(tip|prefer)/.test(eU)?"tip":"note"}function en(UU){let{block:jU}=UU;switch(jU.kind){case"heading":return(0,JU.jsx)(de,{level:jU.level,text:jU.text,anchor:jU.anchor});case"paragraph":return(0,JU.jsx)("p",{children:(0,JU.jsx)(Ae,{text:jU.text})});case"code":{const UU="ts"===jU.lang?function(UU){const jU=UU.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return jU&&Object.hasOwn(ce,jU[1])?jU[1]:null}(jU.code):null;return(0,JU.jsxs)(JU.Fragment,{children:[(0,JU.jsx)(BU,{code:jU.code,lang:jU.lang}),UU&&(0,JU.jsx)(Pe,{type:UU})]})}case"table":return(0,JU.jsx)("div",{className:"DocsTableScroll",children:(0,JU.jsxs)("table",{className:"DocsTable",children:[(0,JU.jsx)("thead",{children:(0,JU.jsx)("tr",{children:jU.header.map(((UU,jU)=>(0,JU.jsx)("th",{children:(0,JU.jsx)(Ae,{text:UU})},jU)))})}),(0,JU.jsx)("tbody",{children:jU.rows.map(((UU,jU)=>(0,JU.jsx)("tr",{children:UU.map(((UU,jU)=>(0,JU.jsx)("td",{children:(0,JU.jsx)(Ae,{text:UU})},jU)))},jU)))})]})});case"list":return(0,JU.jsx)(Un,{items:jU.items,ordered:jU.ordered});case"quote":return(0,JU.jsx)("aside",{className:OU()("DocsCallout",jn(jU.blocks)),children:(0,JU.jsx)(nn,{blocks:jU.blocks})});case"image":return(0,JU.jsx)("img",{className:"DocsImage",src:jU.src,alt:jU.alt,loading:"lazy"});case"rule":return(0,JU.jsx)("hr",{className:"DocsRule"})}}function nn(UU){let{blocks:jU}=UU;return(0,JU.jsx)(JU.Fragment,{children:jU.map(((UU,jU)=>(0,JU.jsx)(en,{block:UU},jU)))})}var Fn=eU(7903),On=eU(7909);function pn(UU){return"blocks"===UU||"items"===UU}const Kn=new Map;function Tn(UU){let jU=Kn.get(UU);return jU||(jU=function(UU){const jU={entries:[],legend:[],notes:[],examples:[]};let eU=!1;for(const OU of UU.split(/\r?\n/).slice(1)){if(OU.startsWith("#")){const UU=OU.replace(/^# ?/,""),nU=UU.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);nU?jU.legend.push({code:nU[1],meaning:nU[2],usage:nU[3].trim()}):/^Examples:/.test(UU.trim())?eU=!0:eU&&UU.trim()?jU.examples.push(UU.trim()):UU.trim()&&!/^\s/.test(UU)&&jU.notes.push(UU.trim());continue}const UU=OU.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var nU,FU;UU&&jU.entries.push({name:UU[1],variants:null!==(nU=null===(FU=UU[2])||void 0===FU?void 0:FU.split(","))&&void 0!==nU?nU:[]})}return jU}("blocks"===UU?Fn:On),Kn.set(UU,jU)),jU}function wn(UU){let{className:jU,value:eU,placeholder:nU,label:FU,onChange:OU,count:pU,children:KU}=UU;return(0,JU.jsxs)("div",{className:jU,children:[(0,JU.jsx)(aU,{name:"magnifying-glass"}),(0,JU.jsx)("input",{type:"search",value:eU,placeholder:nU,"aria-label":FU,onChange:UU=>{OU(UU.target.value)}}),KU,pU&&(0,JU.jsxs)("span",{className:"DocsFilterCount",children:[pU.visible," of ",pU.total]})]})}var qn=eU(1899);function un(UU){const jU=UU.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return jU?jU[2]:null}function An(UU){return"paragraph"===UU.kind&&""===UU.text.trim()}function Jn(UU){const jU={name:UU.heading.text,description:[],params:[],returns:null};let eU="description";for(const FU of UU.blocks)if(!An(FU))if("heading"===FU.kind&&/^Parameters:?$/.test(FU.text))eU="params";else if("heading"===FU.kind&&/^Returns:?$/.test(FU.text))eU="returns",jU.returns={type:"",description:[]};else if("params"!==eU||"table"!==FU.kind){if("returns"===eU&&"paragraph"===FU.kind&&""===jU.returns.type){const UU=un(FU.text);if(null!==UU){jU.returns.type=UU.replaceAll("\\|","|");continue}}"returns"===eU?jU.returns.description.push(FU):jU.description.push(FU)}else for(const[UU,eU,OU]of FU.rows){var nU;jU.params.push({name:UU,type:null!==(nU=un(eU))&&void 0!==nU?nU:eU,description:null!==OU&&void 0!==OU?OU:""})}return jU}const Wn=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function an(UU){return UU.filter((UU=>!An(UU)))}const zn=/^[\w][\w .'&!:()-]*$/,fn=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function tn(UU){var jU;if("code"===UU.kind&&"text"===UU.lang){const jU=UU.code.split("\n").map((UU=>UU.trim())).filter(Boolean);return jU.length>0&&jU.every((UU=>zn.test(UU)))?jU.map((UU=>({name:UU}))):null}return"paragraph"===UU.kind&&fn.test(UU.text.trim())?[...UU.text.matchAll(/`([ ^ `]+)` / g)].flatMap((UU => UU[1].split(/,\s*/).map((UU => ({
                              name: UU.trim()
                            }))))): "table" === UU.kind && null !== (jU = UU.header[0]) && void 0 !== jU && jU.startsWith("Song") ? UU.rows.map((UU => {
                              let [jU, eU] = UU;
                              return {
                                name: jU.replace(/`/g, ""),
                                caption: eU
                              }
                            })) : null
                          }

                          function Hn(UU) {
                            const jU = [];
                            for (const eU of UU) {
                              const UU = tn(eU),
                                nU = jU.at(-1),
                                FU = "table" === eU.kind;
                              UU ? "names" === (null === nU || void 0 === nU ? void 0 : nU.kind) && nU.isSongs === FU ? nU.names.push(...UU) : jU.push({
                                kind: "names",
                                names: UU,
                                isSongs: FU
                              }) : jU.push({
                                kind: "block",
                                block: eU
                              })
                            }
                            return jU
                          }
                          const Dn = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Rn(UU, jU) {
                            return `${Dn[UU]}-${(0,ZU.s)(jU)}`
                          }
                          const Ln = new WeakMap;

                          function Sn(UU, jU, eU) {
                            let nU = Ln.get(jU);
                            if (!nU) {
                              nU = new Map;
                              const eU = new Set;
                              for (const FU of (0, ZU.t)(jU)) {
                                const jU = Hn(an(FU.blocks)).map((jU => {
                                  if ("block" === jU.kind) return jU;
                                  return {
                                    kind: "names",
                                    names: jU.names.map((jU => {
                                      var nU, OU;
                                      const pU = Rn(UU, jU.name);
                                      let KU = pU;
                                      for (let UU = 2; eU.has(KU); UU++) KU = `${pU}-${UU}`;
                                      return eU.add(KU), {
                                        ...jU,
                                        anchor: KU,
                                        heading: null !== (nU = null === (OU = FU.heading) || void 0 === OU ? void 0 : OU.text) && void 0 !== nU ? nU : ""
                                      }
                                    })),
                                    isSongs: jU.isSongs
                                  }
                                }));
                                nU.set(FU.blocks, jU)
                              }
                              Ln.set(jU, nU)
                            }
                            const FU = nU.get(eU);
                            if (!FU) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return FU
                          }
                          const cn = "/textures/docs/skinPreviews",
                            Nn = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Xn = eU(3986),
                            En = eU(4005);

                          function Bn(UU) {
                            return Object.hasOwn(Xn.f, UU) ? Xn.f[UU] : null
                          }
                          const Zn = {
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
                            blendMode: En.h.Standard
                          };

                          function rn(UU, jU, eU) {
                            return jU + (eU - jU) * UU()
                          }

                          function Yn(UU, jU, eU) {
                            return UU + (jU - UU) * eU
                          }

                          function In(UU) {
                            return UU.length > 0 && "timeFraction" in UU[0]
                          }

                          function Gn(UU, jU) {
                            if (0 === UU.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!In(UU.colorGradients)) {
                              const eU = UU.colorGradients,
                                {
                                  color: nU
                                } = eU[Math.floor(jU() * eU.length) % eU.length];
                              return [{
                                at: 0,
                                colour: [nU[0] / 255, nU[1] / 255, nU[2] / 255, 1]
                              }]
                            }
                            return [...UU.colorGradients].sort(((UU, jU) => UU.timeFraction - jU.timeFraction)).map((UU => {
                              var eU, nU, FU;
                              const OU = UU.minColor,
                                pU = null !== (eU = UU.maxColor) && void 0 !== eU ? eU : OU,
                                KU = jU(),
                                TU = [Yn(OU[0], pU[0], KU) / 255, Yn(OU[1], pU[1], KU) / 255, Yn(OU[2], pU[2], KU) / 255, Yn(null !== (nU = OU[3]) && void 0 !== nU ? nU : 1, null !== (FU = pU[3]) && void 0 !== FU ? FU : 1, KU)];
                              return {
                                at: UU.timeFraction,
                                colour: TU
                              }
                            }))
                          }

                          function hn(UU, jU, eU, nU) {
                            const FU = rn(nU, UU.minEmitPower, UU.maxEmitPower),
                              OU = jU => rn(nU, Math.min(UU.dir1[jU], UU.dir2[jU]), Math.max(UU.dir1[jU], UU.dir2[jU])) * FU,
                              pU = [...UU.velocityGradients].sort(((UU, jU) => UU.timeFraction - jU.timeFraction)).map((UU => ({
                                at: UU.timeFraction,
                                factor: rn(nU, UU.factor, UU.factor2)
                              })));
                            return {
                              pos: [rn(nU, jU[0], eU[0]), rn(nU, jU[1], eU[1]), rn(nU, jU[2], eU[2])],
                              dir: [OU(0), OU(1), OU(2)],
                              age: 0,
                              life: rn(nU, UU.minLifeTime, UU.maxLifeTime),
                              size: rn(nU, UU.minSize, UU.maxSize),
                              colours: Gn(UU, nU),
                              velocityFactors: pU
                            }
                          }

                          function Vn(UU, jU, eU, nU) {
                            if (jU < UU[0].at) return eU(Math.min(1, UU.length - 1));
                            for (let FU = 0; FU < UU.length - 1; FU++)
                              if (jU <= UU[FU + 1].at) {
                                const OU = UU[FU + 1].at - UU[FU].at;
                                return nU(eU(FU), eU(FU + 1), OU > 0 ? (jU - UU[FU].at) / OU : 1)
                              } return eU(UU.length - 1)
                          }

                          function yn(UU) {
                            return Vn(UU.colours, UU.age / UU.life, (jU => UU.colours[jU].colour), ((UU, jU, eU) => [Yn(UU[0], jU[0], eU), Yn(UU[1], jU[1], eU), Yn(UU[2], jU[2], eU), Yn(UU[3], jU[3], eU)]))
                          }

                          function gn(UU, jU, eU) {
                            if (UU.age += eU, UU.age >= UU.life) return !1;
                            const nU = function(UU) {
                              return 0 === UU.velocityFactors.length ? 1 : Vn(UU.velocityFactors, UU.age / UU.life, (jU => UU.velocityFactors[jU].factor), Yn)
                            }(UU) * eU;
                            for (let OU = 0; OU < 3; OU++) {
                              var FU;
                              UU.pos[OU] += UU.dir[OU] * nU, UU.dir[OU] += (null !== (FU = jU[OU]) && void 0 !== FU ? FU : 0) * eU
                            }
                            return !0
                          }

                          function Qn(UU) {
                            return String(Math.round(1e6 * UU) / 1e6)
                          }

                          function Cn(UU) {
                            return `[${UU.map(Qn).join(", ")}]`
                          }

                          function mn(UU, jU) {
                            const eU = `${jU}    `;
                            return `[\n${(In(UU)?UU.map((UU=>{const jU=[`${eU}    timeFraction: ${Qn(UU.timeFraction)},`,`${eU}    minColor: ${Cn(UU.minColor)},`];return UU.maxColor&&jU.push(`${eU}    maxColor: ${Cn(UU.maxColor)},`),`${eU}{\n${jU.join("\n")}\n${eU}},`})):UU.map((UU=>`
                            $ {
                              eU
                            } {
                              color: $ {
                                Cn(UU.color)
                              }
                            }, `))).join("\n")}\n${jU}]`
                          }
                          const kn = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            sn = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const bn = .6;

                          function Mn(UU, jU) {
                            return `${jU?"song":"sound"}:${UU}`
                          }
                          let xn = {
                              track: null,
                              volume: bn
                            },
                            vn = null,
                            Pn = 0,
                            dn = 0;
                          const UF = new Set;

                          function jF(UU) {
                            xn = {
                              ...xn,
                              ...UU
                            }, UF.forEach((UU => {
                              UU()
                            }))
                          }

                          function eF(UU) {
                            xn.track && jF({
                              track: {
                                ...xn.track,
                                ...UU
                              }
                            })
                          }

                          function nF(UU) {
                            const [jU, eU] = (0, nU.useState)((() => UU(xn))), FU = (0, nU.useRef)(UU);
                            return FU.current = UU, (0, nU.useEffect)((() => {
                              const UU = () => {
                                eU((() => FU.current(xn)))
                              };
                              return UF.add(UU), UU(), () => {
                                UF.delete(UU)
                              }
                            }), []), jU
                          }

                          function FF() {
                            Pn++;
                            const UU = vn;
                            vn = null, null === UU || void 0 === UU || UU.stop()
                          }

                          function OF(UU, jU) {
                            let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            FF();
                            const FU = Pn,
                              {
                                track: OU
                              } = xn,
                              pU = OU && OU.name === UU && OU.isSong === jU ? OU.duration : 0;
                            dn = nU, jF({
                              track: {
                                name: UU,
                                isSong: jU,
                                status: "loading",
                                duration: pU
                              }
                            }), Promise.all([eU.e(262), eU.e(339)]).then((() => eU(43071))).then((eU => {
                              let {
                                playDocsSound: OU
                              } = eU;
                              FU === Pn && (vn = OU(UU, jU, xn.volume, nU, {
                                onPlay: UU => {
                                  FU === Pn && eF({
                                    status: "playing",
                                    duration: UU
                                  })
                                },
                                onEnd: UU => {
                                  var jU, eU;
                                  FU === Pn && (vn = null, UU ? jF({
                                    track: null
                                  }) : (dn = null !== (jU = null === (eU = xn.track) || void 0 === eU ? void 0 : eU.duration) && void 0 !== jU ? jU : 0, eF({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((jU => {
                              console.error(`Could not play docs sound ${UU}`, jU), FU === Pn && jF({
                                track: null
                              })
                            }))
                          }

                          function pF() {
                            const {
                              track: UU
                            } = xn;
                            if (!UU) return;
                            if ("playing" === UU.status && vn) return dn = vn.jR(), vn.pause(), void eF({
                              status: "paused"
                            });
                            if ("loading" === UU.status) return FF(), void eF({
                              status: "paused"
                            });
                            if (vn) return void vn.resume();
                            const jU = UU.duration > 0 && dn >= UU.duration - .05;
                            OF(UU.name, UU.isSong, jU ? 0 : dn)
                          }

                          function KF() {
                            var UU;
                            return vn && "playing" === (null === (UU = xn.track) || void 0 === UU ? void 0 : UU.status) ? vn.jR() : dn
                          }

                          function TF(UU) {
                            var jU;
                            null === (jU = vn) || void 0 === jU || jU.setVolume(UU), jF({
                              volume: UU
                            })
                          }

                          function wF() {
                            FF(), dn = 0, jF({
                              track: null
                            })
                          }
                          var qF = eU(7990);
                          const uF = (0, nU.createContext)(null),
                            AF = 24,
                            lF = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function JF(UU, jU) {
                            const eU = "skins" === UU ? function(UU, jU) {
                              const eU = Nn.find((jU => UU.startsWith(jU.heading)));
                              return eU ? function(UU, jU) {
                                return `${UU}-${jU}`
                              }(eU.prefix, jU) : null
                            }(jU.heading, jU.name) : null;
                            return null === eU ? null : `${cn}/${eU}.webp`
                          }

                          function WF(UU) {
                            let {
                              kind: jU,
                              entry: eU,
                              assets: FU,
                              renderedUrl: pU
                            } = UU;
                            const {
                              name: KU
                            } = eU, [TU, wU] = (0, nU.useState)(!1);
                            if ("icons" === jU && oe(KU)) return (0, JU.jsx)(qn.c, {
                              className: "DocsTileIcon",
                              name: KU
                            });
                            let qU = null;
                            var uU;
                            if ("icons" === jU) qU = null !== (uU = null === FU || void 0 === FU ? void 0 : FU.getIngameIconUrl(KU)) && void 0 !== uU ? uU : null;
                            else if ("particles" === jU) {
                              var AU, lU, WU;
                              qU = null !== (AU = null === FU || void 0 === FU ? void 0 : FU.getParticleTextureUrl(null !== (lU = null === (WU = Bn(KU)) || void 0 === WU ? void 0 : WU.texture) && void 0 !== lU ? lU : KU)) && void 0 !== AU ? AU : null
                            } else "skins" === jU && (qU = null !== pU && void 0 !== pU ? pU : lF.test(KU) ? `/textures/charSkins/previews/${KU}_preview.png` : null);
                            return !qU || TU ? (0, JU.jsx)(aU, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === jU ? "person" : "image"
                            }) : (0, JU.jsx)("img", {
                              className: OU()("DocsTileImage", {
                                Pixelated: "skins" !== jU
                              }),
                              src: qU,
                              srcSet: qU === pU ? `${qU} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${qU}`), wU(!0)
                              }
                            })
                          }

                          function aF(UU) {
                            let {
                              entry: jU,
                              isSong: eU
                            } = UU;
                            const nU = nF((UU => {
                                let {
                                  track: nU
                                } = UU;
                                return (null === nU || void 0 === nU ? void 0 : nU.name) === jU.name && nU.isSong === eU ? nU.status : null
                              })),
                              FU = null !== nU && "paused" !== nU;
                            return (0, JU.jsxs)("button", {
                              type: "button",
                              id: jU.anchor,
                              className: OU()("DocsSoundTile", {
                                Playing: FU
                              }),
                              "data-docs-track": Mn(jU.name, eU),
                              "aria-label": FU ? `Pause ${jU.name}` : `Play ${jU.name}`,
                              onClick: () => {
                                null !== nU ? pF() : OF(jU.name, eU)
                              },
                              children: [(0, JU.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, JU.jsx)(aU, {
                                  name: FU ? "pause" : "play"
                                })
                              }), (0, JU.jsx)("code", {
                                className: "DocsSoundName",
                                children: jU.name
                              }), jU.caption && (0, JU.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: jU.caption
                              })]
                            })
                          }

                          function zF(UU) {
                            let {
                              kind: jU,
                              names: eU,
                              isSongs: FU
                            } = UU;
                            const pU = (0, qF.d)(),
                              [KU, TU] = fU(),
                              wU = !1 === (null === KU || void 0 === KU ? void 0 : KU.failed) ? KU.text : null,
                              qU = (0, nU.useContext)(uF),
                              [uU, AU] = (0, nU.useState)(""),
                              lU = uU.trim().toLowerCase(),
                              WU = lU ? eU.filter((UU => UU.name.toLowerCase().includes(lU))) : eU;
                            return (0, JU.jsxs)("div", {
                              className: "DocsGallery",
                              children: [eU.length > AF && (0, JU.jsx)(wn, {
                                className: "DocsGalleryFilter",
                                value: uU,
                                placeholder: `Filter ${eU.length} names\u2026`,
                                label: "Filter names",
                                onChange: AU,
                                count: lU ? {
                                  visible: WU.length,
                                  total: eU.length
                                } : null
                              }), (0, JU.jsx)("div", {
                                className: OU()("DocsGalleryGrid", `Kind-${jU}`, {
                                  Songs: FU
                                }),
                                children: WU.map((UU => {
                                  if ("sounds" === jU) return (0, JU.jsx)(aF, {
                                    entry: UU,
                                    isSong: FU
                                  }, UU.anchor);
                                  if (qU && "particles" === jU && Bn(UU.name)) return (0, JU.jsxs)("button", {
                                    type: "button",
                                    id: UU.anchor,
                                    className: OU()("DocsTile Previewable", {
                                      Copied: wU === UU.name
                                    }),
                                    title: `Play "${UU.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      qU(UU.name), TU(UU.name)
                                    },
                                    children: [(0, JU.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, JU.jsx)(WF, {
                                        kind: jU,
                                        entry: UU,
                                        assets: pU,
                                        renderedUrl: null
                                      }), (0, JU.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, JU.jsx)(aU, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, JU.jsx)("span", {
                                      className: "DocsTileName",
                                      children: wU === UU.name ? "Copied!" : UU.name
                                    })]
                                  }, UU.anchor);
                                  const eU = JF(jU, UU);
                                  return (0, JU.jsxs)("button", {
                                    type: "button",
                                    id: UU.anchor,
                                    className: OU()("DocsTile", {
                                      Copied: wU === UU.name
                                    }),
                                    title: `Copy "${UU.name}"`,
                                    onClick: () => {
                                      TU(UU.name)
                                    },
                                    children: [(0, JU.jsx)("span", {
                                      className: OU()("DocsTilePreview", {
                                        Rendered: null !== eU
                                      }),
                                      children: (0, JU.jsx)(WF, {
                                        kind: jU,
                                        entry: UU,
                                        assets: pU,
                                        renderedUrl: eU
                                      })
                                    }), (0, JU.jsx)("span", {
                                      className: "DocsTileName",
                                      children: wU === UU.name ? "Copied!" : UU.name
                                    })]
                                  }, UU.anchor)
                                }))
                              })]
                            })
                          }

                          function fF(UU) {
                            let {
                              kind: jU,
                              content: eU,
                              blocks: nU
                            } = UU;
                            return (0, JU.jsx)(JU.Fragment, {
                              children: Sn(jU, eU, nU).map(((UU, eU) => "block" === UU.kind ? (0, JU.jsx)(en, {
                                block: UU.block
                              }, eU) : (0, JU.jsx)(zF, {
                                kind: jU,
                                names: UU.names,
                                isSongs: UU.isSongs
                              }, eU)))
                            })
                          }
                          const tF = [{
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

                          function HF(UU) {
                            let {
                              cards: jU = tF,
                              label: eU = "Start here"
                            } = UU;
                            const FU = (0, nU.useContext)(ee);
                            return (0, JU.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": eU,
                              children: jU.map((UU => {
                                let {
                                  pageId: jU,
                                  countNoun: eU
                                } = UU;
                                const nU = cj(jU);
                                return (0, JU.jsxs)(pU.d, {
                                  to: Zj(FU, nU),
                                  className: "DocsLandingCard",
                                  children: [(0, JU.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, JU.jsx)(aU, {
                                      name: nU.icon
                                    })
                                  }), (0, JU.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [nU.title, nU.badge && (0, JU.jsx)(He, {
                                      label: nU.badge.label
                                    })]
                                  }), (0, JU.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: nU.summary
                                  }), eU && (0, JU.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Xj(nU).sections.length, " ", eU]
                                  })]
                                }, jU)
                              }))
                            })
                          }

                          function DF(UU, jU, eU) {
                            const FU = (0, KU.u)(),
                              [OU, pU] = (0, nU.useState)(""),
                              [TU, wU] = (0, nU.useState)(null),
                              qU = (0, nU.useRef)(null);
                            return (0, nU.useEffect)((() => {
                              const nU = (0, ZU.p)(FU.hash),
                                OU = UU.find((UU => jU(UU) === nU));
                              if (void 0 !== OU) qU.current = OU, pU(OU), null === eU || void 0 === eU || eU(), wU(OU);
                              else if (null !== qU.current) {
                                const UU = qU.current;
                                qU.current = null, pU((jU => jU === UU ? "" : jU)), wU(null)
                              }
                            }), [UU, jU, eU, FU.hash, FU.key]), (0, nU.useEffect)((() => {
                              var UU;
                              null !== TU && (null === (UU = document.getElementById(jU(TU))) || void 0 === UU || UU.scrollIntoView({
                                block: "center"
                              }))
                            }), [jU, TU]), {
                              filter: OU,
                              setFilter: pU,
                              targetName: TU
                            }
                          }
                          const RF = 240;

                          function LF(UU) {
                            let {
                              faces: jU
                            } = UU;
                            return (0, JU.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, JU.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${jU.top}")`
                                }
                              }), (0, JU.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${jU.left}")`
                                }
                              }), (0, JU.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${jU.right}")`
                                }
                              })]
                            })
                          }

                          function SF(UU) {
                            let {
                              src: jU
                            } = UU;
                            const [eU, FU] = (0, nU.useState)(!1);
                            return eU ? null : (0, JU.jsx)("img", {
                              src: jU,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${jU}`), FU(!0)
                              }
                            })
                          }

                          function cF(UU) {
                            let {
                              kind: jU
                            } = UU;
                            const eU = Tn(jU),
                              FU = (0, qF.d)(),
                              [pU, KU] = (0, nU.useState)(null),
                              [TU, wU] = (0, nU.useState)(RF),
                              qU = (0, nU.useMemo)((() => eU.entries.map((UU => UU.name))), [eU]),
                              uU = (0, nU.useCallback)((UU => Rn(jU, UU)), [jU]),
                              AU = (0, nU.useCallback)((() => {
                                KU(null)
                              }), []),
                              {
                                filter: lU,
                                setFilter: WU,
                                targetName: zU
                              } = DF(qU, uU, AU),
                              fU = lU.trim().toLowerCase(),
                              HU = eU.entries.filter((UU => (!fU || UU.name.toLowerCase().includes(fU)) && (!pU || UU.variants.includes(pU))));
                            return (0, JU.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [eU.notes.length > 0 && (0, JU.jsx)("div", {
                                className: "DocsProse",
                                children: eU.notes.map((UU => (0, JU.jsx)("p", {
                                  children: UU
                                }, UU)))
                              }), eU.legend.length > 0 && (0, JU.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, JU.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, JU.jsx)("thead", {
                                    children: (0, JU.jsxs)("tr", {
                                      children: [(0, JU.jsx)("th", {
                                        children: "Code"
                                      }), (0, JU.jsx)("th", {
                                        children: "Variant"
                                      }), (0, JU.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, JU.jsx)("tbody", {
                                    children: eU.legend.map((UU => (0, JU.jsxs)("tr", {
                                      children: [(0, JU.jsx)("td", {
                                        children: (0, JU.jsx)("button", {
                                          type: "button",
                                          className: OU()("DocsVariantChip", {
                                            Active: pU === UU.code
                                          }),
                                          "aria-pressed": pU === UU.code,
                                          title: `Show only ${jU} with ${UU.meaning} variants`,
                                          onClick: () => {
                                            KU(pU === UU.code ? null : UU.code)
                                          },
                                          children: UU.code
                                        })
                                      }), (0, JU.jsx)("td", {
                                        children: UU.meaning
                                      }), (0, JU.jsx)("td", {
                                        children: (0, JU.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: UU.usage
                                        })
                                      })]
                                    }, UU.code)))
                                  })]
                                })
                              }), eU.examples.length > 0 && (0, JU.jsx)(BU, {
                                lang: "text",
                                code: eU.examples.join("\n")
                              }), (0, JU.jsx)(wn, {
                                className: "DocsFilterBar",
                                value: lU,
                                placeholder: `Search ${eU.entries.length} ${jU}\u2026`,
                                label: `Search ${jU}`,
                                onChange: UU => {
                                  WU(UU), wU(RF)
                                },
                                count: fU || pU ? {
                                  visible: HU.length,
                                  total: eU.entries.length
                                } : null,
                                children: pU && (0, JU.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    KU(null)
                                  },
                                  children: [pU, " ", (0, JU.jsx)(aU, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, JU.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: HU.slice(0, TU).map((UU => {
                                  const eU = "blocks" === jU ? null === FU || void 0 === FU ? void 0 : FU.getBlockFaces(UU.name) : null,
                                    nU = FU && !eU ? FU.getItemTextureUrl(UU.name) : null;
                                  return (0, JU.jsxs)("div", {
                                    id: Rn(jU, UU.name),
                                    className: OU()("DocsCatalogueTile", {
                                      Linked: UU.name === zU
                                    }),
                                    children: [(0, JU.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [eU && (0, JU.jsx)(LF, {
                                        faces: eU
                                      }), nU && (0, JU.jsx)(SF, {
                                        src: nU
                                      })]
                                    }), (0, JU.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: UU.name
                                    }), UU.variants.length > 0 && (0, JU.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: UU.variants.map((UU => (0, JU.jsx)("span", {
                                        children: UU
                                      }, UU)))
                                    }), (0, JU.jsx)(tU, {
                                      text: UU.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, UU.name)
                                }))
                              }), HU.length > TU && (0, JU.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  wU(HU.length)
                                },
                                children: ["Show all ", HU.length]
                              }), 0 === HU.length && (0, JU.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", jU, " match."]
                              })]
                            })
                          }
                          var NF = eU(2140),
                            XF = eU(817);
                          const oF = .95 * NF.e;

                          function EF(UU) {
                            return /^\s*```/.test(UU)
                          }

                          function BF(UU, jU) {
                            const eU = [
                              []
                            ];
                            let nU = !1;
                            for (const FU of UU.split("\n")) !nU && jU(FU) && eU.at(-1).length > 0 && eU.push([]), EF(FU) && (nU = !nU), eU.at(-1).push(FU);
                            return eU.map((UU => UU.join("\n").trim())).filter(Boolean)
                          }

                          function ZF(UU, jU) {
                            const eU = `${"#".repeat(jU)} `,
                              nU = [];
                            let FU = !1;
                            for (const OU of UU.split("\n")) EF(OU) ? FU = !FU : !FU && OU.startsWith(eU) && nU.push(OU.slice(eU.length).trim());
                            return nU
                          }

                          function rF(UU) {
                            const jU = UU.markdown.replace(/^\s*# .*\n/, "").trim();
                            return UU.badge ? `${UU.badge.note}\n\n${jU}` : jU
                          }

                          function YF(UU) {
                            return UU.badge ? `${UU.title} (${UU.badge.label})` : UU.title
                          }
                          class IF {
                            constructor(UU, jU) {
                              this.origin = jU, this.pages = void 0, this.partPaths = new Map;
                              const eU = UU.map((UU => {
                                const jU = jU => this.resolveLinks(UU, jU).length,
                                  eU = function(UU, jU) {
                                    const eU = UU.map((UU => jU(UU.markdown) + 2)),
                                      nU = eU.reduce(((UU, jU) => UU + jU), 0),
                                      FU = nU / Math.ceil(nU / oF),
                                      OU = [];
                                    let pU = 0;
                                    return UU.forEach(((UU, jU) => {
                                      const nU = eU[jU];
                                      (0 === OU.length || pU + nU > oF || pU + nU / 2 > FU) && (OU.push([]), pU = 0), OU.at(-1).push(UU), pU += nU
                                    })), OU
                                  }(function(UU, jU) {
                                    return BF(UU, (UU => UU.startsWith("## "))).flatMap((UU => {
                                      var eU;
                                      const nU = null !== (eU = ZF(UU, 2)[0]) && void 0 !== eU ? eU : "";
                                      if (jU(UU) <= oF) return [{
                                        markdown: UU,
                                        section: nU
                                      }];
                                      let FU = !1,
                                        OU = "";
                                      return BF(UU, (UU => {
                                        const jU = FU && "" !== UU.trim();
                                        return FU = "" === UU.trim(), jU
                                      })).map((UU => {
                                        var jU;
                                        const eU = ZF(UU, 3),
                                          FU = UU.startsWith("### ") ? eU[0] : OU;
                                        return OU = null !== (jU = eU.at(-1)) && void 0 !== jU ? jU : OU, {
                                          markdown: UU,
                                          section: nU || FU
                                        }
                                      }))
                                    }))
                                  }(rF(UU), jU), jU);
                                return {
                                  page: UU,
                                  groups: eU.length > 1 ? eU : []
                                }
                              }));
                              for (const {
                                  page: nU,
                                  groups: FU
                                }
                                of eU) FU.forEach(((UU, jU) => {
                                const eU = (0, NF.x)(nU.slug, jU);
                                for (const FU of UU.flatMap((UU => [...ZF(UU.markdown, 2), ...ZF(UU.markdown, 3)]))) {
                                  const UU = `${nU.id}#${(0,ZU.s)(FU)}`;
                                  this.partPaths.has(UU) || this.partPaths.set(UU, eU)
                                }
                              }));
                              this.pages = eU.map((UU => {
                                let {
                                  page: jU,
                                  groups: eU
                                } = UU;
                                return {
                                  page: jU,
                                  path: (0, NF.u)(jU.slug),
                                  markdown: `# ${YF(jU)}\n\n${this.resolveLinks(jU,rF(jU))}\n`,
                                  parts: eU.map(((UU, nU) => this.renderPart(jU, UU, nU, eU.length)))
                                }
                              }))
                            }
                            url(UU) {
                              return `${this.origin}${UU}`
                            }
                            getPage(UU) {
                              return this.pages.find((jU => jU.page.id === UU))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((UU => (UU.parts.length > 0 ? UU.parts : [{
                                path: UU.path,
                                label: "",
                                markdown: UU.markdown
                              }]).filter((UU => UU.markdown.length > NF.e))))
                            }
                            markdownUrl(UU, jU) {
                              const eU = jU && this.partPaths.get(`${UU.id}#${jU}`) || (0, NF.u)(UU.slug);
                              return this.url(jU ? `${eU}#${jU}` : eU)
                            }
                            resolveLinks(UU, jU) {
                              return jU.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((jU, eU) => {
                                var nU;
                                if (eU.startsWith("/")) return `](${this.url(eU)})`;
                                const FU = null !== (nU = Ej(eU)) && void 0 !== nU ? nU : this.samePageTarget(UU, eU);
                                return FU ? `](${this.markdownUrl(FU.page,FU.anchor)})` : jU
                              }))
                            }
                            samePageTarget(UU, jU) {
                              const eU = (0, ZU.s)(jU.slice(1));
                              return oj(UU, eU) ? {
                                page: UU,
                                anchor: eU
                              } : null
                            }
                            renderPart(UU, jU, eU, nU) {
                              const FU = function(UU) {
                                  const jU = UU.map((UU => UU.section)).filter(Boolean);
                                  if (0 === jU.length) return "";
                                  const eU = jU[0],
                                    nU = jU.at(-1);
                                  return eU === nU ? eU : `${eU} to ${nU}`
                                }(jU),
                                OU = jU.map((UU => UU.markdown)).join("\n\n"),
                                pU = FU ? `It covers ${FU}. ` : "",
                                KU = `Part ${eU+1} of ${nU} of [${YF(UU)}](${this.url((0,NF.u)(UU.slug))}). ${pU}[llms.txt](${this.url(NF.k)}) lists every part.`;
                              return {
                                path: (0, NF.x)(UU.slug, eU),
                                label: FU,
                                markdown: `# ${YF(UU)}, part ${eU+1} of ${nU}\n\n${KU}\n\n${this.resolveLinks(UU,OU)}\n`
                              }
                            }
                            llmsTxt(UU) {
                              const jU = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${GF(NF.e)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const eU of Sj) {
                                jU.push("", `## ${eU.title}`, "");
                                for (const UU of eU.pageIds) {
                                  const eU = this.getPage(UU),
                                    {
                                      page: nU,
                                      parts: FU
                                    } = eU,
                                    OU = `About ${GF(eU.markdown.length)} tokens${FU.length>0?`, in ${FU.length} parts:`:"."}`;
                                  jU.push(`- [${YF(nU)}](${this.url(eU.path)}): ${nU.summary} ${OU}`), FU.forEach(((UU, eU) => {
                                    jU.push(`  - [Part ${eU+1}${UU.label?`: ${UU.label}`:""}](${this.url(UU.path)})`)
                                  }))
                                }
                              }
                              return jU.push("", "## Optional", "", `- [Every page in one file](${this.url(NF.i)}): About ${GF(UU.length)} tokens, for a model with a large context window.`, ""), jU.join("\n")
                            }
                            llmsFullTxt() {
                              return Sj.flatMap((UU => UU.pageIds.map((UU => this.getPage(UU).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const UU = this.llmsFullTxt(),
                                jU = this.llmsTxt(UU),
                                eU = new Map([
                                  [NF.q, jU],
                                  [NF.k, jU],
                                  [NF.i, UU]
                                ]);
                              for (const nU of this.pages) {
                                eU.set(nU.path, nU.markdown);
                                for (const UU of nU.parts) eU.set(UU.path, UU.markdown)
                              }
                              return eU
                            }
                          }

                          function GF(UU) {
                            return `${Math.max(1,Math.round(UU/4e3))}K`
                          }
                          let hF = null;

                          function VF() {
                            return hF ??= new IF(Lj, XF.c), hF
                          }
                          var yF = eU(7998);
                          const iF = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: yF.m
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: pj,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${NF.l} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function gF(UU, jU) {
                            const eU = new Set;
                            return Sj.flatMap((nU => {
                              if (nU.section === UU) return [{
                                key: nU.title,
                                title: nU.title,
                                links: nU.pageIds.map((UU => ({
                                  pageId: UU
                                })))
                              }];
                              const FU = iF[nU.section];
                              return eU.has(nU.section) || jU && !FU.inStudio ? [] : (eU.add(nU.section), [{
                                key: nU.section,
                                title: FU.groupTitle,
                                links: [{
                                  pageId: FU.landingPageId,
                                  label: FU.linkTitle
                                }]
                              }])
                            }))
                          }
                          const QF = [yF.i, yF.q];

                          function CF(UU) {
                            return VF().getPage(UU.id).parts.length > 0 ? `Read ${NF.l}, then the parts of ${iF[UU.section].promptOwner} ${UU.title} page it lists, so I can ask questions about it.` : `Read ${XF.c}${(0,NF.u)(UU.slug)} so I can ask questions about it. ${iF[UU.section].promptIndex}`
                          }

                          function mF(UU) {
                            let {
                              page: jU
                            } = UU;
                            const [eU, nU] = fU();
                            return (0, JU.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, JU.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  nU(VF().getPage(jU.id).markdown)
                                },
                                children: [(0, JU.jsx)(aU, {
                                  name: !1 === (null === eU || void 0 === eU ? void 0 : eU.failed) ? "check" : "copy"
                                }), (0, JU.jsx)("span", {
                                  children: eU ? eU.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), QF.map((UU => (0, JU.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, yF.e)(UU, CF(jU)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, JU.jsx)(aU, {
                                  name: "external-link"
                                }), (0, JU.jsxs)("span", {
                                  children: ["Open in ", UU.name]
                                })]
                              }, UU.name)))]
                            })
                          }
                          var kF = eU(8004);

                          function sF(UU) {
                            let {
                              label: jU,
                              min: eU,
                              max: nU,
                              step: FU,
                              low: OU,
                              high: pU,
                              onChange: KU
                            } = UU;
                            return (0, JU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, JU.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, JU.jsx)("span", {
                                  children: jU
                                }), (0, JU.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: OU === pU ? OU : `${OU}\u2013${pU}`
                                })]
                              }), (0, JU.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, JU.jsx)("input", {
                                  type: "range",
                                  min: eU,
                                  max: nU,
                                  step: FU,
                                  value: Math.min(nU, OU),
                                  "aria-label": `Minimum ${jU.toLowerCase()}`,
                                  onChange: UU => {
                                    const jU = Number(UU.target.value);
                                    KU(jU, Math.max(jU, pU))
                                  }
                                }), (0, JU.jsx)("input", {
                                  type: "range",
                                  min: eU,
                                  max: nU,
                                  step: FU,
                                  value: Math.min(nU, pU),
                                  "aria-label": `Maximum ${jU.toLowerCase()}`,
                                  onChange: UU => {
                                    const jU = Number(UU.target.value);
                                    KU(Math.min(jU, OU), jU)
                                  }
                                })]
                              })]
                            })
                          }

                          function bF(UU) {
                            let {
                              label: jU,
                              min: eU,
                              max: nU,
                              step: FU,
                              value: OU,
                              onChange: pU,
                              format: KU = String
                            } = UU;
                            return (0, JU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, JU.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, JU.jsx)("span", {
                                  children: jU
                                }), (0, JU.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: KU(OU)
                                })]
                              }), (0, JU.jsx)("input", {
                                type: "range",
                                min: eU,
                                max: nU,
                                step: FU,
                                value: Math.min(nU, Math.max(eU, OU)),
                                "aria-label": jU,
                                onChange: UU => {
                                  pU(Number(UU.target.value))
                                }
                              })]
                            })
                          }

                          function MF(UU) {
                            let {
                              opts: jU,
                              onChange: eU
                            } = UU;
                            const nU = jU.colorGradients;
                            if (!In(nU)) return (0, JU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, JU.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, JU.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, JU.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: nU.map(((UU, jU) => (0, JU.jsx)("input", {
                                  type: "color",
                                  value: (0, kF.d)(UU.color),
                                  "aria-label": `Colour ${jU+1}`,
                                  onChange: UU => {
                                    const FU = [...nU];
                                    FU[jU] = {
                                      color: (0, kF.b)(UU.target.value)
                                    }, eU(FU)
                                  }
                                }, jU)))
                              })]
                            });
                            const FU = (UU, jU) => {
                              const FU = [...nU];
                              FU[UU] = jU, eU(FU)
                            };
                            return (0, JU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, JU.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, JU.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, JU.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), nU.map(((UU, jU) => {
                                var eU;
                                const nU = null !== (eU = UU.maxColor) && void 0 !== eU ? eU : UU.minColor;
                                return (0, JU.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, JU.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * UU.timeFraction), "%"]
                                  }), (0, JU.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,kF.d)(UU.minColor)}, ${(0,kF.d)(nU)})`
                                    }
                                  }), (0, JU.jsx)("input", {
                                    type: "color",
                                    value: (0, kF.d)(UU.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*UU.timeFraction)}%`,
                                    onChange: eU => {
                                      FU(jU, {
                                        ...UU,
                                        minColor: [...(0, kF.b)(eU.target.value), UU.minColor[3]]
                                      })
                                    }
                                  }), (0, JU.jsx)("input", {
                                    type: "color",
                                    value: (0, kF.d)(nU),
                                    "aria-label": `Maximum colour at ${Math.round(100*UU.timeFraction)}%`,
                                    onChange: eU => {
                                      FU(jU, {
                                        ...UU,
                                        maxColor: [...(0, kF.b)(eU.target.value), nU[3]]
                                      })
                                    }
                                  })]
                                }, jU)
                              }))]
                            })
                          }
                          const xF = [-.5, -.5, -.5],
                            vF = [.5, .5, .5],
                            PF = [0, 1, 2, 3, 4, 5, 6, 7].map((UU => [1 & UU ? vF[0] : xF[0], 2 & UU ? vF[1] : xF[1], 4 & UU ? vF[2] : xF[2]]));class dF {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(UU, jU, eU, nU) {
                              const FU = Math.round(31 * jU),
                                OU = Math.round(31 * eU),
                                pU = Math.round(31 * nU),
                                KU = `${FU}|${OU}|${pU}`;
                              let TU = this.tints.get(UU);
                              (!TU || TU.size > 2e3) && (TU = new Map, this.tints.set(UU, TU));
                              let wU = TU.get(KU);
                              if (wU) return wU;
                              wU = document.createElement("canvas"), wU.width = UU.naturalWidth || 16, wU.height = UU.naturalHeight || 16;
                              const qU = wU.getContext("2d");
                              return qU ? (qU.imageSmoothingEnabled = !1, qU.drawImage(UU, 0, 0, wU.width, wU.height), qU.globalCompositeOperation = "multiply", qU.fillStyle = `rgb(${FU/31*255}, ${OU/31*255}, ${pU/31*255})`, qU.fillRect(0, 0, wU.width, wU.height), qU.globalCompositeOperation = "destination-in", qU.drawImage(UU, 0, 0, wU.width, wU.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), TU.set(KU, wU), wU
                            }
                          }

                          function UO(UU) {
                            let {
                              opts: jU,
                              textureUrl: eU,
                              burst: FU,
                              paused: OU
                            } = UU;
                            const pU = (0, nU.useRef)(null),
                              KU = (0, nU.useRef)(jU);
                            KU.current = jU;
                            const TU = (0, nU.useRef)(OU);
                            TU.current = OU;
                            const wU = (0, nU.useRef)(null),
                              qU = (0, nU.useRef)(null),
                              uU = (0, nU.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(UU) {
                                let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const eU = [-.5, -.5, -.5],
                                  nU = [.5, .5, .5];
                                let FU = .5;
                                for (let OU = 0; OU < 40; OU++) {
                                  const OU = hn(UU, eU, nU, jU),
                                    pU = Math.max(OU.life / 30, .001);
                                  for (; gn(OU, UU.gravity, pU);) FU = Math.max(FU, Math.hypot(OU.pos[0], OU.pos[1], OU.pos[2]) + OU.size / 2)
                                }
                                return FU
                              }(jU)))), [jU]),
                              AU = (0, nU.useRef)(uU);
                            return AU.current = uU, (0, nU.useEffect)((() => {
                              if (wU.current = null, !eU) return;
                              const UU = new Image;
                              let jU = !1;
                              return UU.onload = () => {
                                jU || (wU.current = UU)
                              }, UU.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${eU}`)
                              }, UU.src = eU, () => {
                                jU = !0
                              }
                            }), [eU]), (0, nU.useEffect)((() => {
                              var UU;
                              null === (UU = qU.current) || void 0 === UU || UU.call(qU)
                            }), [jU, FU]), (0, nU.useEffect)((() => {
                              const UU = pU.current,
                                jU = null === UU || void 0 === UU ? void 0 : UU.getContext("2d");
                              if (!UU || !jU) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const eU = new dF;
                              let nU = [],
                                FU = 0,
                                OU = -.7,
                                uU = AU.current,
                                lU = performance.now(),
                                JU = 0,
                                WU = !0,
                                aU = null;
                              const zU = () => {
                                const UU = KU.current,
                                  jU = Math.min(400, Math.max(0, Math.ceil(UU.manualEmitCount)));
                                nU = [];
                                for (let eU = 0; eU < jU; eU++) nU.push(hn(UU, xF, vF, Math.random));
                                FU = 0
                              };
                              qU.current = zU, zU();
                              const fU = pU => {
                                JU = requestAnimationFrame(fU);
                                const qU = Math.min(.05, (pU - lU) / 1e3);
                                if (lU = pU, !WU) return;
                                const tU = window.devicePixelRatio || 1,
                                  HU = Math.round(UU.clientWidth * tU),
                                  DU = Math.round(UU.clientHeight * tU);
                                if (0 === HU || 0 === DU) return;
                                UU.width === HU && UU.height === DU || (UU.width = HU, UU.height = DU);
                                const RU = KU.current;
                                null === aU && (OU += .18 * qU), uU += (AU.current - uU) * Math.min(1, 4 * qU);
                                const LU = .6 * qU;
                                nU = nU.filter((UU => gn(UU, RU.gravity, LU))), 0 !== nU.length || TU.current || (FU += qU, FU > .6 && zU());
                                const SU = function(UU, jU, eU, nU) {
                                  const FU = 3.2 * nU,
                                    OU = .44 * Math.min(UU, jU) * FU / nU,
                                    pU = Math.cos(eU),
                                    KU = Math.sin(eU),
                                    TU = Math.cos(.42),
                                    wU = Math.sin(.42);
                                  return (eU, nU, qU) => {
                                    const uU = eU * KU + qU * pU,
                                      AU = FU - (nU * wU + uU * TU);
                                    if (AU < .05) return null;
                                    const lU = OU / AU;
                                    return {
                                      x: UU / 2 + (eU * pU - qU * KU) * lU,
                                      y: jU / 2 - (nU * TU - uU * wU) * lU,
                                      scale: lU,
                                      depth: AU
                                    }
                                  }
                                }(HU, DU, OU, uU);
                                ! function(UU, jU, eU, nU, FU) {
                                  const OU = UU.createLinearGradient(0, 0, 0, eU);
                                  OU.addColorStop(0, "#23262d"), OU.addColorStop(1, "#16181c"), UU.globalCompositeOperation = "source-over", UU.globalAlpha = 1, UU.fillStyle = OU, UU.fillRect(0, 0, jU, eU);
                                  const pU = (jU, eU) => {
                                      const FU = nU(jU[0], jU[1], jU[2]),
                                        OU = nU(eU[0], eU[1], eU[2]);
                                      FU && OU && (UU.beginPath(), UU.moveTo(FU.x, FU.y), UU.lineTo(OU.x, OU.y), UU.stroke())
                                    },
                                    KU = Math.ceil(FU) + 1,
                                    TU = xF[1];
                                  UU.lineWidth = 1, UU.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let wU = -KU; wU <= KU; wU++) pU([wU + .5, TU, .5 - KU], [wU + .5, TU, KU + .5]), pU([.5 - KU, TU, wU + .5], [KU + .5, TU, wU + .5]);
                                  UU.strokeStyle = "rgba(255, 255, 255, 0.28)", UU.setLineDash([4, 4]);
                                  for (const wU of PF)
                                    for (const UU of PF) {
                                      const jU = [0, 1, 2].filter((jU => wU[jU] !== UU[jU]));
                                      1 === jU.length && wU[jU[0]] < UU[jU[0]] && pU(wU, UU)
                                    }
                                  UU.setLineDash([])
                                }(jU, HU, DU, SU, uU);
                                const cU = wU.current,
                                  NU = nU.map((UU => ({
                                    particle: UU,
                                    at: SU(UU.pos[0], UU.pos[1], UU.pos[2])
                                  }))).filter((UU => null !== UU.at)).sort(((UU, jU) => jU.at.depth - UU.at.depth));
                                jU.imageSmoothingEnabled = !1;
                                for (const UU of function(UU) {
                                    switch (UU) {
                                      case En.h.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case En.h.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case En.h.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case En.h.MultiplyAdd:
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
                                  }(RU.blendMode)) {
                                  jU.globalCompositeOperation = UU.operation;
                                  for (const {
                                      particle: nU,
                                      at: FU
                                    }
                                    of NU) {
                                    const [OU, pU, KU, TU] = yn(nU), wU = Math.max(1, nU.size * FU.scale);
                                    jU.globalAlpha = UU.usesAlpha ? Math.min(1, Math.max(0, TU)) : 1, cU ? jU.drawImage(eU.get(cU, OU, pU, KU), FU.x - wU / 2, FU.y - wU / 2, wU, wU) : (jU.fillStyle = `rgb(${255*OU}, ${255*pU}, ${255*KU})`, jU.fillRect(FU.x - wU / 2, FU.y - wU / 2, wU, wU))
                                  }
                                }
                                jU.globalCompositeOperation = "source-over", jU.globalAlpha = 1
                              };
                              JU = requestAnimationFrame(fU);
                              const tU = new IntersectionObserver((UU => {
                                let [jU] = UU;
                                WU = jU.isIntersecting
                              }));
                              tU.observe(UU);
                              const HU = jU => {
                                  aU = jU.clientX, UU.setPointerCapture(jU.pointerId)
                                },
                                DU = UU => {
                                  null !== aU && (OU += .01 * (UU.clientX - aU), aU = UU.clientX)
                                },
                                RU = () => {
                                  aU = null
                                };
                              return UU.addEventListener("pointerdown", HU), UU.addEventListener("pointermove", DU), UU.addEventListener("pointerup", RU), UU.addEventListener("pointercancel", RU), () => {
                                cancelAnimationFrame(JU), tU.disconnect(), qU.current = null, UU.removeEventListener("pointerdown", HU), UU.removeEventListener("pointermove", DU), UU.removeEventListener("pointerup", RU), UU.removeEventListener("pointercancel", RU)
                              }
                            }), []), (0, JU.jsx)("canvas", {
                              ref: pU,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${jU.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const jO = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            eO = [{
                              mode: En.h.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: En.h.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: En.h.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: En.h.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: En.h.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            nO = (0, nU.forwardRef)((function(UU, jU) {
                              var eU, FU;
                              let {
                                textures: pU
                              } = UU;
                              const KU = (0, qF.d)(),
                                TU = (0, nU.useRef)(null),
                                [wU, qU] = (0, nU.useState)(Zn),
                                [uU, AU] = (0, nU.useState)("example"),
                                [lU, WU] = (0, nU.useState)(0),
                                [zU, fU] = (0, nU.useState)(!1),
                                HU = UU => {
                                  const jU = "example" === UU ? Zn : Bn(UU);
                                  jU && (qU(jU), AU(UU))
                                };
                              (0, nU.useImperativeHandle)(jU, (() => ({
                                preview: UU => {
                                  var jU;
                                  HU(UU), null === (jU = TU.current) || void 0 === jU || jU.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const DU = UU => {
                                  qU({
                                    ...wU,
                                    ...UU
                                  }), AU(null)
                                },
                                RU = function(UU, jU) {
                                  if (null !== jU) return `${kn}    presetId: "${jU}",\n${sn}\n})`;
                                  const eU = UU.velocityGradients.map((UU => `        {\n            timeFraction: ${Qn(UU.timeFraction)},\n            factor: ${Qn(UU.factor)},\n            factor2: ${Qn(UU.factor2)},\n        },`)),
                                    nU = [`    dir1: ${Cn(UU.dir1)},`, `    dir2: ${Cn(UU.dir2)},`, sn, `    texture: "${UU.texture}",`, `    minLifeTime: ${Qn(UU.minLifeTime)},`, `    maxLifeTime: ${Qn(UU.maxLifeTime)},`, `    minEmitPower: ${Qn(UU.minEmitPower)},`, `    maxEmitPower: ${Qn(UU.maxEmitPower)},`, `    minSize: ${Qn(UU.minSize)},`, `    maxSize: ${Qn(UU.maxSize)},`, `    manualEmitCount: ${Qn(UU.manualEmitCount)},`, `    gravity: ${Cn(UU.gravity)},`, `    colorGradients: ${mn(UU.colorGradients,"    ")},`, `    velocityGradients: ${eU.length>0?`[\n${eU.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Qn(UU.blendMode)},`];
                                  return void 0 !== UU.hideDist && nU.push(`    hideDist: ${Qn(UU.hideDist)},`), `${kn}${nU.join("\n")}\n})`
                                }(wU, null === uU || "example" === uU ? null : uU),
                                LU = pU.includes(wU.texture) ? pU : [...pU, wU.texture];
                              return (0, JU.jsxs)("section", {
                                ref: TU,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, JU.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, JU.jsxs)("div", {
                                    children: [(0, JU.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, JU.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, JU.jsx)(tU, {
                                    text: RU,
                                    label: "Copy code"
                                  })]
                                }), (0, JU.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, JU.jsx)("button", {
                                    type: "button",
                                    className: OU()("DocsVariantChip", {
                                      Active: "example" === uU
                                    }),
                                    onClick: () => {
                                      HU("example")
                                    },
                                    children: "Example"
                                  }), jO.filter((UU => null !== Bn(UU))).map((UU => (0, JU.jsx)("button", {
                                    type: "button",
                                    className: OU()("DocsVariantChip", {
                                      Active: uU === UU
                                    }),
                                    onClick: () => {
                                      HU(UU)
                                    },
                                    children: UU
                                  }, UU))), (0, JU.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== uU && void 0 !== uU ? uU : "custom",
                                    "aria-label": "Preset",
                                    onChange: UU => {
                                      HU(UU.target.value)
                                    },
                                    children: [(0, JU.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === uU && (0, JU.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Xn.d.map((UU => (0, JU.jsx)("option", {
                                      value: UU,
                                      children: UU
                                    }, UU)))]
                                  })]
                                }), (0, JU.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, JU.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, JU.jsx)(UO, {
                                      opts: wU,
                                      textureUrl: null !== (eU = null === KU || void 0 === KU ? void 0 : KU.getParticleTextureUrl(wU.texture)) && void 0 !== eU ? eU : null,
                                      burst: lU,
                                      paused: zU
                                    }), (0, JU.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, JU.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          WU(lU + 1)
                                        },
                                        children: [(0, JU.jsx)(aU, {
                                          name: "replay"
                                        }), (0, JU.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, JU.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": zU,
                                        onClick: () => {
                                          fU(!zU)
                                        },
                                        children: [(0, JU.jsx)(aU, {
                                          name: zU ? "play" : "pause"
                                        }), (0, JU.jsx)("span", {
                                          children: zU ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, JU.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, JU.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, JU.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, JU.jsx)("span", {
                                          children: "Texture"
                                        }), (0, JU.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: wU.texture
                                        })]
                                      }), (0, JU.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: LU.map((UU => {
                                          var jU;
                                          const eU = null !== (jU = null === KU || void 0 === KU ? void 0 : KU.getParticleTextureUrl(UU)) && void 0 !== jU ? jU : null;
                                          return (0, JU.jsx)("button", {
                                            type: "button",
                                            className: OU()("DocsParticleTexture", {
                                              Active: wU.texture === UU
                                            }),
                                            title: UU,
                                            "aria-label": UU,
                                            "aria-pressed": wU.texture === UU,
                                            onClick: () => {
                                              DU({
                                                texture: UU
                                              })
                                            },
                                            children: eU ? (0, JU.jsx)("img", {
                                              src: eU,
                                              alt: ""
                                            }) : (0, JU.jsx)(aU, {
                                              name: "image"
                                            })
                                          }, UU)
                                        }))
                                      })]
                                    }), (0, JU.jsx)(bF, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: wU.manualEmitCount,
                                      onChange: UU => {
                                        DU({
                                          manualEmitCount: UU
                                        })
                                      }
                                    }), (0, JU.jsx)(sF, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: wU.minLifeTime,
                                      high: wU.maxLifeTime,
                                      onChange: (UU, jU) => {
                                        DU({
                                          minLifeTime: UU,
                                          maxLifeTime: jU
                                        })
                                      }
                                    }), (0, JU.jsx)(sF, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: wU.minEmitPower,
                                      high: wU.maxEmitPower,
                                      onChange: (UU, jU) => {
                                        DU({
                                          minEmitPower: UU,
                                          maxEmitPower: jU
                                        })
                                      }
                                    }), (0, JU.jsx)(sF, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: wU.minSize,
                                      high: wU.maxSize,
                                      onChange: (UU, jU) => {
                                        DU({
                                          minSize: UU,
                                          maxSize: jU
                                        })
                                      }
                                    }), (0, JU.jsx)(bF, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (FU = wU.gravity[1]) && void 0 !== FU ? FU : 0,
                                      onChange: UU => {
                                        var jU, eU;
                                        DU({
                                          gravity: [null !== (jU = wU.gravity[0]) && void 0 !== jU ? jU : 0, UU, null !== (eU = wU.gravity[2]) && void 0 !== eU ? eU : 0]
                                        })
                                      }
                                    }), (0, JU.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, JU.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, JU.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, JU.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: wU.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: UU => {
                                          DU({
                                            blendMode: Number(UU.target.value)
                                          })
                                        },
                                        children: eO.map((UU => {
                                          let {
                                            mode: jU,
                                            label: eU
                                          } = UU;
                                          return (0, JU.jsx)("option", {
                                            value: jU,
                                            children: eU
                                          }, jU)
                                        }))
                                      })]
                                    }), (0, JU.jsx)(MF, {
                                      opts: wU,
                                      onChange: UU => {
                                        DU({
                                          colorGradients: UU
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, JU.jsx)(BU, {
                                  code: RU,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var FO = eU(8010),
                            OO = eU(2648);

                          function pO(UU, jU) {
                            return UU ? FO.c.includes(jU) ? UU.getIngameIconUrl(jU) : UU.getItemIconUrl(jU) : null
                          }

                          function KO(UU) {
                            var jU, eU, nU;
                            let {
                              part: FU,
                              assets: pU
                            } = UU;
                            const KU = pO(pU, FU.icon),
                              TU = null !== (jU = null === (eU = FU.style) || void 0 === eU ? void 0 : eU.fontSize) && void 0 !== jU ? jU : "1.8em",
                              wU = (0, Ne.kc)(FU.style);
                            return (0, JU.jsxs)("span", {
                              className: OU()("DocsBloxdTextIcon", {
                                Missing: !KU
                              }),
                              style: {
                                width: TU,
                                height: TU,
                                opacity: null === (nU = FU.style) || void 0 === nU ? void 0 : nU.opacity
                              },
                              title: KU ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [KU && wU && (0, JU.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: wU,
                                  maskImage: `url("${KU}")`,
                                  WebkitMaskImage: `url("${KU}")`
                                }
                              }), KU ? (0, JU.jsx)("img", {
                                src: KU,
                                alt: "",
                                className: OU()({
                                  Tinted: wU
                                })
                              }) : (0, JU.jsx)(aU, {
                                name: "image"
                              })]
                            })
                          }

                          function TO(UU) {
                            let {
                              parts: jU,
                              className: eU
                            } = UU;
                            const nU = (0, qF.d)(),
                              FU = [];
                            let pU = [];
                            const KU = UU => {
                              pU.length > 0 && (FU.push((0, JU.jsx)(OO.c, {
                                text: pU
                              }, `run-${UU}`)), pU = [])
                            };
                            return jU.forEach(((UU, jU) => {
                              "icon" !== Ze(UU) || oe(UU.icon) ? pU.push(UU) : (KU(jU), FU.push((0, JU.jsx)(KO, {
                                part: UU,
                                assets: nU
                              }, `icon-${jU}`)))
                            })), KU(jU.length), (0, JU.jsx)("div", {
                              className: OU()("DocsStyledTextPreview", eU),
                              children: FU
                            })
                          }
                          const wO = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let qO = null;

                          function uO(UU) {
                            if (qO ??= document.createElement("canvas").getContext("2d"), !qO) return "#000000";
                            qO.fillStyle = "#000000", qO.fillStyle = UU;
                            const jU = qO.fillStyle;
                            return jU.startsWith("#") ? jU : "#000000"
                          }

                          function AO(UU) {
                            let {
                              value: jU,
                              label: eU,
                              onChange: nU
                            } = UU;
                            return (0, JU.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, JU.jsx)("input", {
                                type: "color",
                                value: uO(jU),
                                "aria-label": `${eU} picker`,
                                onChange: UU => {
                                  nU(UU.target.value)
                                }
                              }), (0, JU.jsx)("input", {
                                type: "text",
                                value: jU,
                                placeholder: "#ffb914 or gold",
                                "aria-label": eU,
                                spellCheck: !1,
                                onChange: UU => {
                                  nU(UU.target.value)
                                }
                              })]
                            })
                          }

                          function lO(UU) {
                            let {
                              value: jU,
                              fontAwesomeIcons: eU,
                              onChange: FU
                            } = UU;
                            const pU = (0, qF.d)(),
                              [KU, TU] = (0, nU.useState)(oe(jU) ? "fontAwesome" : "bloxd"),
                              [wU, qU] = (0, nU.useState)(""),
                              uU = wU.trim().toLowerCase(),
                              AU = "bloxd" === KU ? FO.c : eU,
                              lU = uU ? AU.filter((UU => UU.toLowerCase().includes(uU))) : AU;
                            return (0, JU.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, JU.jsx)("input", {
                                type: "text",
                                value: jU,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: UU => {
                                  FU(UU.target.value)
                                }
                              }), (0, JU.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, JU.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((UU => (0, JU.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": KU === UU,
                                    className: OU()("DocsVariantChip", {
                                      Active: KU === UU
                                    }),
                                    onClick: () => {
                                      TU(UU)
                                    },
                                    children: "bloxd" === UU ? `Bloxd icons (${FO.c.length})` : `Font Awesome (${eU.length})`
                                  }, UU))), (0, JU.jsx)("input", {
                                    type: "search",
                                    value: wU,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: UU => {
                                      qU(UU.target.value)
                                    }
                                  })
                                ]
                              }), (0, JU.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [lU.map((UU => {
                                  const eU = "bloxd" === KU ? pO(pU, UU) : null;
                                  return (0, JU.jsx)("button", {
                                    type: "button",
                                    title: UU,
                                    "aria-label": UU,
                                    "aria-pressed": UU === jU,
                                    className: OU()("DocsIconPickerOption", {
                                      Active: UU === jU
                                    }),
                                    onClick: () => {
                                      FU(UU)
                                    },
                                    children: "fontAwesome" === KU ? (0, JU.jsx)(qn.c, {
                                      name: UU
                                    }) : eU ? (0, JU.jsx)("img", {
                                      src: eU,
                                      alt: ""
                                    }) : (0, JU.jsx)(aU, {
                                      name: "image"
                                    })
                                  }, UU)
                                })), 0 === lU.length && (0, JU.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", wU, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function JO(UU) {
                            let {
                              property: jU,
                              value: eU,
                              fontAwesomeIcons: nU,
                              onChange: FU
                            } = UU;
                            const {
                              field: OU,
                              label: pU
                            } = jU, KU = UU => "" !== UU || jU.isRequired ? UU : void 0;
                            switch (OU.kind) {
                              case "text":
                                return OU.multiline ? (0, JU.jsx)("textarea", {
                                  value: String(null !== eU && void 0 !== eU ? eU : ""),
                                  rows: 2,
                                  "aria-label": pU,
                                  onChange: UU => {
                                    FU(UU.target.value)
                                  }
                                }) : (0, JU.jsx)("input", {
                                  type: "text",
                                  value: String(null !== eU && void 0 !== eU ? eU : ""),
                                  "aria-label": pU,
                                  onChange: UU => {
                                    FU(KU(UU.target.value))
                                  }
                                });
                              case "size":
                                return (0, JU.jsx)("input", {
                                  type: "text",
                                  value: String(null !== eU && void 0 !== eU ? eU : ""),
                                  placeholder: jU.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": pU,
                                  spellCheck: !1,
                                  onChange: UU => {
                                    FU(KU(UU.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, JU.jsx)(AO, {
                                  value: String(null !== eU && void 0 !== eU ? eU : ""),
                                  label: pU,
                                  onChange: UU => {
                                    FU(KU(UU))
                                  }
                                });
                              case "colours": {
                                const UU = Array.isArray(eU) ? eU : [],
                                  jU = UU => {
                                    FU(UU.length > 0 ? UU : void 0)
                                  };
                                return (0, JU.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [UU.map(((eU, nU) => (0, JU.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, JU.jsx)(AO, {
                                      value: eU,
                                      label: `${pU} ${nU+1}`,
                                      onChange: eU => {
                                        jU(UU.map(((UU, jU) => jU === nU ? eU : UU)))
                                      }
                                    }), (0, JU.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${nU+1}`,
                                      onClick: () => {
                                        jU(UU.filter(((UU, jU) => jU !== nU)))
                                      },
                                      children: (0, JU.jsx)(aU, {
                                        name: "cross"
                                      })
                                    })]
                                  }, nU))), (0, JU.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var eU;
                                      jU([...UU, null !== (eU = UU.at(-1)) && void 0 !== eU ? eU : "#ffffff"])
                                    },
                                    children: [(0, JU.jsx)(aU, {
                                      name: "plus"
                                    }), 0 === UU.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var TU;
                                const UU = "number" === typeof eU ? eU : Number(null !== (TU = jU.defaultText) && void 0 !== TU ? TU : 0);
                                return (0, JU.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, JU.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: UU,
                                    "aria-label": pU,
                                    onChange: UU => {
                                      FU(Number(UU.target.value))
                                    }
                                  }), (0, JU.jsx)("output", {
                                    children: UU.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, JU.jsxs)("select", {
                                  value: String(null !== eU && void 0 !== eU ? eU : ""),
                                  "aria-label": pU,
                                  onChange: UU => {
                                    FU(KU(UU.target.value))
                                  },
                                  children: [!jU.isRequired && (0, JU.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", jU.defaultText, ")"]
                                  }), OU.options.map((UU => (0, JU.jsx)("option", {
                                    value: UU,
                                    children: UU
                                  }, UU)))]
                                });
                              case "icon":
                                return (0, JU.jsx)(lO, {
                                  value: String(null !== eU && void 0 !== eU ? eU : ""),
                                  fontAwesomeIcons: nU,
                                  onChange: FU
                                })
                            }
                          }

                          function WO(UU) {
                            let jU;
                            try {
                              jU = JSON.parse(UU)
                            } catch (eU) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${eU.message}`
                              }
                            }
                            return ke(jU) ? {
                              part: jU,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function aO(UU) {
                            let {
                              parts: jU,
                              index: eU,
                              fontAwesomeIcons: FU,
                              onChange: OU,
                              rY: pU,
                              onClose: KU
                            } = UU;
                            const TU = (0, nU.useContext)(Fe),
                              qU = (0, nU.useRef)(null),
                              uU = jU[eU],
                              AU = Ze(uU),
                              [lU, WU] = (0, nU.useState)((() => JSON.stringify(uU, null, 2))),
                              zU = (0, nU.useMemo)((() => "other" === AU ? WO(lU).error : null), [AU, lU]);
                            (0, nU.useEffect)((() => {
                              var UU;
                              null === (UU = qU.current) || void 0 === UU || UU.focus()
                            }), []);
                            const fU = (0, JU.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: UU => {
                                UU.target === UU.currentTarget && KU()
                              },
                              children: (0, JU.jsxs)("div", {
                                ref: qU,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${eU+1}: ${Ee[AU]}`,
                                tabIndex: -1,
                                onKeyDown: UU => {
                                  "Escape" === UU.key ? (UU.stopPropagation(), KU()) : "Tab" === UU.key && qU.current && function(UU, jU) {
                                    const eU = Array.from(UU.querySelectorAll(je.d)),
                                      nU = eU[0],
                                      FU = eU.at(-1);
                                    if (!nU || !FU) return;
                                    const OU = document.activeElement;
                                    !jU.shiftKey || OU !== nU && OU !== UU ? jU.shiftKey || OU !== FU || (jU.preventDefault(), nU.focus()) : (jU.preventDefault(), FU.focus())
                                  }(qU.current, UU)
                                },
                                children: [(0, JU.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, JU.jsxs)("div", {
                                    children: [(0, JU.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", eU + 1]
                                    }), (0, JU.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Ee[AU]
                                    })]
                                  }), (0, JU.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: KU,
                                    children: (0, JU.jsx)(aU, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, JU.jsx)(TO, {
                                  parts: jU,
                                  className: "DocsTextDialogPreview"
                                }), (0, JU.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === AU ? (0, JU.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, JU.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, JU.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: lU,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: UU => {
                                        WU(UU.target.value);
                                        const jU = WO(UU.target.value);
                                        null !== jU.part && OU(jU.part)
                                      }
                                    }), zU && (0, JU.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: zU
                                    })]
                                  }) : Ye[AU].map((UU => {
                                    const jU = Ge(uU, UU.path),
                                      eU = UU.isRequired ? JSON.stringify(Ve(uU, UU.path)) === JSON.stringify(uU) : void 0 === jU;
                                    return (0, JU.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, JU.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, JU.jsx)("span", {
                                          children: UU.label
                                        }), (0, JU.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: eU,
                                          "aria-label": `Reset ${UU.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            OU(Ve(uU, UU.path))
                                          },
                                          children: [(0, JU.jsx)(aU, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, JU.jsx)(JO, {
                                        property: UU,
                                        value: jU,
                                        fontAwesomeIcons: FU,
                                        onChange: jU => {
                                          OU(he(uU, UU.path, jU))
                                        }
                                      }), !UU.isRequired && (0, JU.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", UU.defaultText]
                                      })]
                                    }, UU.path.join("."))
                                  }))
                                }), (0, JU.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, JU.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: pU,
                                    children: [(0, JU.jsx)(aU, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, JU.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: KU,
                                    children: "Done"
                                  })]
                                }), (0, JU.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: wO.map((UU => (0, JU.jsx)("option", {
                                    value: UU
                                  }, UU)))
                                })]
                              })
                            });
                            return TU ? (0, wU.createPortal)(fU, TU) : fU
                          }
                          const zO = [{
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
                            fO = Object.keys(Be);

                          function tO(UU) {
                            let {
                              fontAwesomeIcons: jU
                            } = UU;
                            const [eU, FU] = (0, nU.useState)(zO[0].parts), [pU, KU] = (0, nU.useState)((() => Qe(zO[0].parts))), [TU, wU] = (0, nU.useState)(null), [qU, uU] = (0, nU.useState)(!1), [AU, lU] = (0, nU.useState)(null), [WU, zU] = (0, nU.useState)(!1), [fU, tU] = (0, nU.useState)(null), HU = (0, nU.useRef)(null), DU = Qe(eU);
                            (0, nU.useLayoutEffect)((() => {
                              var UU;
                              if (!fU) return;
                              const jU = UU => {
                                  var jU;
                                  return null === (jU = HU.current) || void 0 === jU ? void 0 : jU.querySelector(`[data-focus-key="${UU}"]`)
                                },
                                eU = jU(fU.key);
                              null === (UU = eU && !eU.disabled ? eU : jU(fU.fallback)) || void 0 === UU || UU.focus(), tU(null)
                            }), [fU]);
                            const RU = UU => {
                                FU(UU), KU(Qe(UU)), wU(null)
                              },
                              LU = UU => {
                                RU(eU.filter(((jU, eU) => eU !== UU))), tU({
                                  key: `edit-${Math.min(UU,eU.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              SU = (UU, jU) => {
                                const nU = [...eU],
                                  [FU] = nU.splice(UU, 1);
                                nU.splice(UU + jU, 0, FU), RU(nU);
                                tU({
                                  key: `${jU<0?"up":"down"}-${UU+jU}`,
                                  fallback: `edit-${UU+jU}`
                                })
                              };
                            return (0, JU.jsxs)("section", {
                              ref: HU,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, JU.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, JU.jsxs)("div", {
                                  children: [(0, JU.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, JU.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, JU.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: zO.map((UU => (0, JU.jsx)("button", {
                                  type: "button",
                                  className: OU()("DocsVariantChip", {
                                    Active: DU === Qe(UU.parts)
                                  }),
                                  onClick: () => {
                                    RU(UU.parts)
                                  },
                                  children: UU.label
                                }, UU.label)))
                              }), (0, JU.jsx)(TO, {
                                parts: eU,
                                className: "DocsTextEditorPreview"
                              }), (0, JU.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, JU.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, JU.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, JU.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [eU.map(((UU, jU) => {
                                      const nU = Ze(UU);
                                      return (0, JU.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, JU.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${jU}`,
                                          "aria-label": `Edit part ${jU+1}, ${Ee[nU]}`,
                                          onClick: () => {
                                            lU(jU)
                                          },
                                          children: [(0, JU.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Ee[nU]
                                          }), (0, JU.jsx)(TO, {
                                            parts: [UU],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== nU && (0, JU.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: ye(UU)
                                          })]
                                        }), (0, JU.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, JU.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${jU+1} up`,
                                            "data-focus-key": `up-${jU}`,
                                            disabled: 0 === jU,
                                            onClick: () => {
                                              SU(jU, -1)
                                            },
                                            children: (0, JU.jsx)(aU, {
                                              name: "chevron-up"
                                            })
                                          }), (0, JU.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${jU+1} down`,
                                            "data-focus-key": `down-${jU}`,
                                            disabled: jU === eU.length - 1,
                                            onClick: () => {
                                              SU(jU, 1)
                                            },
                                            children: (0, JU.jsx)(aU, {
                                              name: "chevron-down"
                                            })
                                          }), (0, JU.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${jU+1}`,
                                            onClick: () => {
                                              LU(jU)
                                            },
                                            children: (0, JU.jsx)(aU, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, jU)
                                    })), 0 === eU.length && (0, JU.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, JU.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: UU => {
                                      "Escape" === UU.key && WU && (UU.stopPropagation(), zU(!1), tU({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, JU.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": WU,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        zU(!WU)
                                      },
                                      children: [(0, JU.jsx)(aU, {
                                        name: "plus"
                                      }), "Add a part", (0, JU.jsx)(aU, {
                                        name: WU ? "chevron-up" : "chevron-down"
                                      })]
                                    }), WU && (0, JU.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: fO.map((UU => (0, JU.jsx)("li", {
                                        children: (0, JU.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (UU => {
                                              RU([...eU, Be[UU]]), zU(!1), lU(eU.length)
                                            })(UU)
                                          },
                                          children: Ee[UU]
                                        })
                                      }, UU)))
                                    })]
                                  })]
                                }), (0, JU.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, JU.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, JU.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": qU,
                                      onClick: () => {
                                        uU(!qU)
                                      },
                                      children: [(0, JU.jsx)(aU, {
                                        name: qU ? "check" : "pencil"
                                      }), qU ? "Done" : "Edit"]
                                    })]
                                  }), qU ? (0, JU.jsxs)(JU.Fragment, {
                                    children: [(0, JU.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: pU,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: UU => {
                                        KU(UU.target.value);
                                        const jU = se(UU.target.value);
                                        wU(jU.error), jU.parts && FU(jU.parts)
                                      }
                                    }), TU && (0, JU.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: TU
                                    })]
                                  }) : (0, JU.jsx)(BU, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${DU})`
                                  })]
                                })]
                              }), null !== AU && AU < eU.length && (0, JU.jsx)(aO, {
                                parts: eU,
                                index: AU,
                                fontAwesomeIcons: jU,
                                onChange: UU => {
                                  ((UU, jU) => {
                                    RU(eU.map(((eU, nU) => nU === UU ? jU : eU)))
                                  })(AU, UU)
                                },
                                rY: () => {
                                  LU(AU), lU(null)
                                },
                                onClose: () => {
                                  lU(null), tU({
                                    key: `edit-${AU}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var HO = eU(8038),
                            DO = eU(8014),
                            RO = eU(8029),
                            LO = eU(8047),
                            SO = eU(6948);
                          const cO = 40,
                            NO = 800,
                            XO = 150,
                            oO = 8e3,
                            EO = 2e3;

                          function BO(UU, jU) {
                            return 12 * Math.log2(jU / UU)
                          }

                          function ZO(UU, jU) {
                            return Math.round(UU * 2 ** (jU / 12) * 10) / 10
                          }

                          function rO(UU) {
                            return `${UU} ms`
                          }

                          function YO(UU) {
                            return `${UU} st`
                          }
                          const IO = [{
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

                          function GO(UU) {
                            let {
                              synth: jU,
                              onChange: eU
                            } = UU;
                            const nU = (0, HO.m)(jU);
                            return (0, JU.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, JU.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, JU.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, JU.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, JU.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, JU.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, JU.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: HO.h.map((UU => (0, JU.jsx)("button", {
                                      type: "button",
                                      className: OU()("DocsVariantChip", {
                                        Active: jU.waveform === UU
                                      }),
                                      "aria-pressed": jU.waveform === UU,
                                      onClick: () => {
                                        eU({
                                          waveform: UU
                                        })
                                      },
                                      children: UU
                                    }, UU)))
                                  })]
                                }), (0, JU.jsx)(bF, {
                                  label: "Pitch",
                                  min: 0,
                                  max: BO(cO, NO),
                                  step: .1,
                                  value: BO(cO, jU.pitchHz),
                                  format: () => `${jU.pitchHz} Hz`,
                                  onChange: UU => {
                                    eU({
                                      pitchHz: ZO(cO, UU)
                                    })
                                  }
                                }), (0, JU.jsx)(bF, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: jU.syllableMs,
                                  format: rO,
                                  onChange: UU => {
                                    eU({
                                      syllableMs: UU
                                    })
                                  }
                                }), (0, JU.jsx)(bF, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: jU.volume,
                                  onChange: UU => {
                                    eU({
                                      volume: UU
                                    })
                                  }
                                })]
                              }), (0, JU.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, JU.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, JU.jsx)(bF, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: jU.durationMs,
                                  format: rO,
                                  onChange: UU => {
                                    eU({
                                      durationMs: UU
                                    })
                                  }
                                }), (0, JU.jsx)(bF, {
                                  label: "Fade in",
                                  min: 0,
                                  max: nU.durationMs,
                                  step: 1,
                                  value: nU.attackMs,
                                  format: rO,
                                  onChange: UU => {
                                    eU({
                                      attackMs: UU
                                    })
                                  }
                                }), (0, JU.jsx)(bF, {
                                  label: "Fade out",
                                  min: 0,
                                  max: nU.durationMs - nU.attackMs,
                                  step: 1,
                                  value: nU.releaseMs,
                                  format: rO,
                                  onChange: UU => {
                                    eU({
                                      releaseMs: UU
                                    })
                                  }
                                }), (0, JU.jsx)(bF, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: jU.glideSemitones,
                                  format: YO,
                                  onChange: UU => {
                                    eU({
                                      glideSemitones: UU
                                    })
                                  }
                                }), (0, JU.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, JU.jsx)(SO.d, {
                                    checked: null !== jU.lowpassHz,
                                    onChange: UU => {
                                      eU({
                                        lowpassHz: UU.target.checked ? EO : null
                                      })
                                    }
                                  }), (0, JU.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== jU.lowpassHz && (0, JU.jsx)(bF, {
                                  label: "Filter",
                                  min: 0,
                                  max: BO(XO, oO),
                                  step: .1,
                                  value: BO(XO, jU.lowpassHz),
                                  format: () => `${jU.lowpassHz} Hz`,
                                  onChange: UU => {
                                    eU({
                                      lowpassHz: ZO(XO, UU)
                                    })
                                  }
                                })]
                              }), (0, JU.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, JU.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), IO.map((UU => {
                                  let {
                                    key: nU,
                                    label: FU,
                                    max: OU
                                  } = UU;
                                  return (0, JU.jsx)(bF, {
                                    label: FU,
                                    min: 0,
                                    max: OU,
                                    step: .1,
                                    value: jU.intonation[nU],
                                    format: YO,
                                    onChange: UU => {
                                      eU({
                                        intonation: {
                                          ...jU.intonation,
                                          [nU]: UU
                                        }
                                      })
                                    }
                                  }, nU)
                                }))]
                              })]
                            })
                          }
                          const hO = Object.keys(HO.j),
                            VO = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function yO(UU) {
                            var jU;
                            const eU = JSON.stringify((0, HO.m)(UU));
                            return null !== (jU = hO.find((UU => JSON.stringify((0, HO.m)(HO.j[UU])) === eU))) && void 0 !== jU ? jU : null
                          }

                          function iO(UU) {
                            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof UU || null === UU) return JSON.stringify(UU);
                            return `{\n${Object.entries(UU).map((UU=>{let[eU,nU]=UU;return`${jU}    ${eU}: ${iO(nU,`${jU}    `)},`})).join("\n")}\n${jU}}`
                          }

                          function gO(UU, jU, eU) {
                            const nU = yO(UU),
                              FU = [`    line: ${JSON.stringify(jU)},`];
                            return eU && FU.push(`    speakerName: ${JSON.stringify(eU)},`), FU.push("    voice,"), `const voice = ${nU?JSON.stringify(nU):iO((0,HO.m)(UU))}\n\napi.setClientOption(playerId, "dialogue", {\n${FU.join("\n")}\n})`
                          }
                          const QO = 400,
                            CO = 90;
                          let mO = null;

                          function kO(UU, jU, eU) {
                            return mO ??= new AudioContext, mO.resume(), (0, LO.e)(mO, mO.destination, UU, jU, eU, (() => {}))
                          }

                          function sO() {
                            const [UU, jU] = (0, nU.useState)(HO.j.regular), [eU, FU] = (0, nU.useState)(VO[0]), [pU, KU] = (0, nU.useState)("Innkeeper"), [TU, wU] = (0, nU.useState)(0), qU = nF((UU => UU.volume)), uU = (0, nU.useRef)(null), AU = (0, nU.useRef)(0), lU = (0, nU.useRef)(0), WU = () => {
                              var UU;
                              null === (UU = uU.current) || void 0 === UU || UU.call(uU), uU.current = null
                            };
                            (0, nU.useEffect)((() => () => {
                              var UU;
                              null === (UU = uU.current) || void 0 === UU || UU.call(uU), window.clearTimeout(AU.current)
                            }), []);
                            const zU = (0, nU.useMemo)((() => ({
                                line: eU,
                                speakerName: pU || void 0,
                                voice: UU
                              })), [eU, pU, UU]),
                              fU = (0, nU.useRef)(zU);
                            fU.current = zU;
                            const HU = yO(UU),
                              DU = UU => {
                                window.clearTimeout(AU.current), WU();
                                const {
                                  plan: jU,
                                  synth: eU
                                } = (0, RO.f)(UU);
                                eU && (uU.current = kO(eU, jU.blips, qU)), wU((UU => UU + 1))
                              },
                              RU = gO(UU, eU, pU);
                            return (0, JU.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, JU.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, JU.jsxs)("div", {
                                  children: [(0, JU.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, JU.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, JU.jsx)(tU, {
                                  text: RU,
                                  label: "Copy code"
                                })]
                              }), (0, JU.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [hO.map((UU => (0, JU.jsx)("button", {
                                  type: "button",
                                  className: OU()("DocsVariantChip", {
                                    Active: HU === UU
                                  }),
                                  "aria-pressed": HU === UU,
                                  onClick: () => {
                                    (UU => {
                                      const eU = HO.j[UU];
                                      jU(eU), DU({
                                        ...zU,
                                        voice: eU
                                      })
                                    })(UU)
                                  },
                                  children: UU
                                }, UU))), !HU && (0, JU.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, JU.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, JU.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, JU.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, JU.jsx)(DO.c, {
                                      display: zU
                                    }, TU)
                                  }), (0, JU.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: UU => {
                                      UU.preventDefault(), DU(zU)
                                    },
                                    children: [(0, JU.jsx)("input", {
                                      value: eU,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: UU => {
                                        FU(UU.target.value)
                                      }
                                    }), (0, JU.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, JU.jsx)(aU, {
                                        name: "play"
                                      }), (0, JU.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, JU.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: VO.map((UU => (0, JU.jsx)("button", {
                                      type: "button",
                                      className: OU()("DocsVariantChip", {
                                        Active: eU === UU
                                      }),
                                      onClick: () => {
                                        var jU;
                                        FU(jU = UU), DU({
                                          ...zU,
                                          line: jU
                                        })
                                      },
                                      children: UU
                                    }, UU)))
                                  }), (0, JU.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, JU.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, JU.jsx)("input", {
                                      value: pU,
                                      placeholder: "No name",
                                      onChange: UU => {
                                        KU(UU.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, JU.jsx)(GO, {
                                  synth: UU,
                                  onChange: eU => {
                                    const nU = {
                                      ...UU,
                                      ...eU
                                    };
                                    jU(nU);
                                    const FU = {
                                        ...zU,
                                        voice: nU
                                      },
                                      OU = performance.now();
                                    if (OU - lU.current >= CO) {
                                      lU.current = OU, WU();
                                      const UU = (0, RO.f)(FU).plan.blips[0];
                                      UU && (uU.current = kO((0, HO.m)(nU), [{
                                        ...UU,
                                        atMs: 0
                                      }], qU))
                                    }
                                    window.clearTimeout(AU.current), AU.current = window.setTimeout((() => {
                                      DU(fU.current)
                                    }), QO)
                                  }
                                })]
                              }), (0, JU.jsx)(BU, {
                                code: RU,
                                lang: "ts"
                              })]
                            })
                          }
                          var bO = eU(8063);
                          const MO = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            xO = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            vO = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${xO}`, "g"), bO.m],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, bO.m]
                            ];

                          function PO(UU) {
                            return `${UU.pageId}#${UU.anchor}`
                          }
                          let dO, Up, jp;

                          function ep(UU) {
                            const jU = (0, ZU.j)(UU),
                              eU = new Set;
                            for (const [, , nU] of jU.matchAll(ZU.d)) {
                              const UU = nU.startsWith("#") ? Ej(nU) : null,
                                jU = UU ? PO({
                                  pageId: UU.page.id,
                                  anchor: UU.anchor
                                }) : null;
                              null !== jU && (dO || (dO = new Set(Lj.flatMap((UU => Wj(UU.layout) ? Xj(UU).sections.map((jU => PO({
                                pageId: UU.id,
                                anchor: jU.heading.anchor
                              }))) : [])))), dO).has(jU) && eU.add(jU)
                            }
                            for (const [, , nU] of jU.matchAll(MO)) {
                              const UU = Ue(nU);
                              UU && eU.add(PO(UU))
                            }
                            return eU
                          }

                          function np(UU, jU) {
                            const eU = new Set,
                              nU = function(UU) {
                                return UU.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(UU);
                            for (const [, FU] of nU.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) eU.add(FU);
                            for (const [FU, OU] of vO)
                              for (const [, UU] of(0, bO.g)(nU, FU, OU)) jU.has(UU) && eU.add(UU);
                            return eU
                          }

                          function Fp(UU, jU, eU, nU) {
                            const FU = UU.get(jU);
                            FU ? !nU && FU.some((UU => UU.pageId === eU.pageId)) || FU.push(eU) : UU.set(jU, [eU])
                          }
                          const Op = /^[A-Za-z_$][\w$]*$/;

                          function pp(UU) {
                            return Op.test(UU.name) ? UU.name : "options"
                          }

                          function Kp(UU, jU) {
                            const eU = UU.params.map(pp).join(", ");
                            return jU ? `${UU.name} = (${eU}) => {\n\t\n}` : `api.${UU.name}(${eU})`
                          }

                          function Tp(UU) {
                            let {
                              method: jU,
                              isCallback: eU
                            } = UU;
                            return (0, JU.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, JU.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [eU ? (0, JU.jsxs)(JU.Fragment, {
                                  children: [(0, JU.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: jU.name
                                  }), (0, JU.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, JU.jsxs)(JU.Fragment, {
                                  children: [(0, JU.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, JU.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: jU.name
                                  }), (0, JU.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), jU.params.map(((UU, eU) => (0, JU.jsxs)(nU.Fragment, {
                                  children: [eU > 0 && (0, JU.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, JU.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${jU.name}-${pp(UU)}`,
                                    children: UU.name
                                  })]
                                }, UU.name))), (0, JU.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: eU ? ") => " : ")"
                                }), eU && !jU.returns && (0, JU.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), jU.returns && jU.returns.type && (0, JU.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!eU && (0, JU.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, JU.jsx)(We, {
                                  type: jU.returns.type
                                })]
                              })]
                            })
                          }

                          function wp(UU) {
                            let {
                              title: jU,
                              references: eU
                            } = UU;
                            const FU = (0, nU.useContext)(ee);
                            return (0, JU.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, JU.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: jU
                              }), eU.map((UU => (0, JU.jsx)(pU.d, {
                                to: Zj(FU, cj(UU.pageId), UU.anchor),
                                children: UU.label
                              }, `${UU.pageId}#${UU.anchor}`)))]
                            })
                          }

                          function qp(UU) {
                            var jU, eU;
                            let {
                              pageId: nU,
                              anchor: FU
                            } = UU;
                            const OU = PO({
                                pageId: nU,
                                anchor: FU
                              }),
                              pU = null !== (jU = function() {
                                if (!jp) {
                                  jp = new Map;
                                  const nU = new Set(Lj.filter((UU => "callbacks" === UU.layout)).flatMap((UU => Xj(UU).sections.map((UU => UU.heading.text)))));
                                  for (const FU of Lj)
                                    if (("article" === FU.layout || "snippets" === FU.layout) && "codeApi" === FU.section)
                                      for (const OU of (0, ZU.t)(Xj(FU)))
                                        for (const {
                                            code: pU
                                          }
                                          of(0, ZU.k)(OU.blocks))
                                          for (const KU of np(pU, nU)) {
                                            const nU = dj().get(KU);
                                            if (nU) {
                                              var UU, jU, eU;
                                              const pU = {
                                                pageId: FU.id,
                                                anchor: null !== (UU = null === (jU = OU.heading) || void 0 === jU ? void 0 : jU.anchor) && void 0 !== UU ? UU : "",
                                                label: null !== (eU = FU.navTitle) && void 0 !== eU ? eU : FU.title
                                              };
                                              Fp(jp, PO(nU), pU, !1)
                                            }
                                          }
                                }
                                return jp
                              }().get(OU)) && void 0 !== jU ? jU : [],
                              KU = null !== (eU = function() {
                                if (!Up) {
                                  Up = new Map;
                                  const UU = cj("changelog");
                                  for (const jU of Xj(UU).sections) {
                                    const eU = new Set(jU.blocks.flatMap((UU => [...ep(UU)])));
                                    for (const nU of eU) {
                                      const eU = {
                                        pageId: UU.id,
                                        anchor: jU.heading.anchor,
                                        label: jU.heading.text
                                      };
                                      Fp(Up, nU, eU, !0)
                                    }
                                  }
                                }
                                return Up
                              }().get(OU)) && void 0 !== eU ? eU : [];
                            return 0 === pU.length && 0 === KU.length ? null : (0, JU.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [pU.length > 0 && (0, JU.jsx)(wp, {
                                title: "Used in",
                                references: pU
                              }), KU.length > 0 && (0, JU.jsx)(wp, {
                                title: "Changelog",
                                references: KU
                              })]
                            })
                          }

                          function Ap(UU) {
                            let {
                              method: jU,
                              pageId: eU,
                              anchor: nU,
                              isCallback: FU
                            } = UU;
                            const OU = FU ? void 0 : Mj().get(jU.name),
                              pU = jU.description.length > 0 || null === OU || void 0 === OU || !OU.description ? jU.description : (0, ZU.z)(OU.description);
                            return (0, JU.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, JU.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, JU.jsx)(de, {
                                  level: 2,
                                  text: jU.name,
                                  anchor: nU,
                                  className: "DocsCardTitle"
                                }), (0, JU.jsx)(tU, {
                                  text: Kp(jU, FU),
                                  label: FU ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, JU.jsx)(Tp, {
                                method: jU,
                                isCallback: FU
                              }), OU && null !== OU.deprecation && (0, JU.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, JU.jsx)("strong", {
                                  children: "Deprecated"
                                }), OU.deprecation && (0, JU.jsxs)(JU.Fragment, {
                                  children: [": ", (0, JU.jsx)(Ae, {
                                    text: (KU = OU.deprecation, (0, bO.r)(KU, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, bO.k)("`\\w"), (UU => {
                                      let [jU] = UU;
                                      return dj().has(jU) ? `\`${jU}\`` : jU
                                    })))
                                  })]
                                })]
                              }), pU.length > 0 && (0, JU.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, JU.jsx)(nn, {
                                  blocks: pU
                                })
                              }), jU.params.length > 0 && (0, JU.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, JU.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, JU.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: jU.params.map((UU => (0, JU.jsxs)("div", {
                                    id: `${jU.name}-${pp(UU)}`,
                                    className: "DocsParam",
                                    children: [(0, JU.jsxs)("dt", {
                                      children: [(0, JU.jsx)("code", {
                                        className: "DocsParamName",
                                        children: UU.name
                                      }), (0, JU.jsx)(We, {
                                        type: UU.type
                                      })]
                                    }), UU.description && (0, JU.jsx)("dd", {
                                      children: (0, JU.jsx)(Ae, {
                                        text: UU.description
                                      })
                                    })]
                                  }, UU.name)))
                                })]
                              }), jU.returns && (jU.returns.type || jU.returns.description.length > 0) && (0, JU.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, JU.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, JU.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [jU.returns.type && (0, JU.jsx)(We, {
                                    type: jU.returns.type
                                  }), jU.returns.description.length > 0 && (0, JU.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, JU.jsx)(nn, {
                                      blocks: jU.returns.description
                                    })
                                  })]
                                })]
                              }), (0, JU.jsx)(qp, {
                                pageId: eU,
                                anchor: nU
                              })]
                            });
                            var KU
                          }

                          function lp(UU) {
                            var jU;
                            return null !== UU.defaultValue && "undefined" !== UU.defaultValue ? UU.defaultValue : null !== (jU = UU.example) && void 0 !== jU ? jU : "value"
                          }

                          function Jp(UU) {
                            let {
                              setting: jU,
                              pageId: eU,
                              anchor: nU,
                              setterSnippet: FU
                            } = UU;
                            const OU = null === jU.defaultValue ? null : Ke(jU.defaultValue);
                            return (0, JU.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, JU.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, JU.jsx)(de, {
                                  level: 2,
                                  text: jU.name,
                                  anchor: nU,
                                  className: "DocsCardTitle"
                                }), (0, JU.jsx)(tU, {
                                  text: FU(jU.name, lp(jU)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, JU.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, JU.jsxs)("div", {
                                  children: [(0, JU.jsx)("dt", {
                                    children: "Type"
                                  }), (0, JU.jsx)("dd", {
                                    children: (0, JU.jsx)(We, {
                                      type: jU.type
                                    })
                                  })]
                                }), null !== jU.defaultValue && (0, JU.jsxs)("div", {
                                  children: [(0, JU.jsx)("dt", {
                                    children: "Default"
                                  }), (0, JU.jsx)("dd", {
                                    children: (0, JU.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [OU && (0, JU.jsx)(Te, {
                                        colour: OU
                                      }), jU.defaultValue]
                                    })
                                  })]
                                }), null !== jU.example && (0, JU.jsxs)("div", {
                                  children: [(0, JU.jsx)("dt", {
                                    children: "Example"
                                  }), (0, JU.jsx)("dd", {
                                    children: (0, JU.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: jU.example
                                    })
                                  })]
                                })]
                              }), jU.description.length > 0 && (0, JU.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, JU.jsx)(nn, {
                                  blocks: jU.description
                                })
                              }), (0, JU.jsx)(qp, {
                                pageId: eU,
                                anchor: nU
                              })]
                            })
                          }

                          function Wp(UU) {
                            let {
                              section: jU
                            } = UU;
                            return (0, JU.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, JU.jsx)(de, {
                                level: 2,
                                text: jU.heading.text,
                                anchor: jU.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, JU.jsx)("div", {
                                className: "DocsProse",
                                children: (0, JU.jsx)(nn, {
                                  blocks: jU.blocks
                                })
                              })]
                            })
                          }

                          function ap(UU) {
                            let {
                              section: jU
                            } = UU;
                            return (0, JU.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, JU.jsx)(de, {
                                level: jU.heading.level,
                                text: jU.heading.text,
                                anchor: jU.heading.anchor
                              }), (0, JU.jsx)(nn, {
                                blocks: jU.blocks
                              })]
                            })
                          }
                          var zp = eU(2440);

                          function fp(UU) {
                            let {
                              action: jU,
                              detail: eU
                            } = UU;
                            return (0, JU.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [jU, (0, JU.jsx)("span", {
                                className: "DocsActionDetail",
                                children: eU
                              })]
                            })
                          }

                          function tp(UU) {
                            let {
                              label: jU,
                              fileName: eU,
                              detail: nU,
                              blob: FU
                            } = UU;
                            return (0, JU.jsx)(fp, {
                              action: (0, JU.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, zp.e)(FU(), eU)
                                },
                                "aria-label": `Download ${eU}`,
                                children: [(0, JU.jsx)(aU, {
                                  name: "layers"
                                }), (0, JU.jsx)("span", {
                                  children: jU
                                })]
                              }),
                              detail: (0, JU.jsxs)(JU.Fragment, {
                                children: [(0, JU.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: eU
                                }), nU && (0, JU.jsx)("span", {
                                  children: nU
                                })]
                              })
                            })
                          }

                          function Hp(UU) {
                            let {
                              title: jU,
                              downloads: eU
                            } = UU;
                            return (0, JU.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, JU.jsx)(de, {
                                level: 2,
                                text: jU,
                                anchor: (0, ZU.s)(jU)
                              }), eU.map((UU => (0, JU.jsx)(tp, {
                                label: UU.name,
                                fileName: UU.fileName,
                                detail: UU.detail,
                                blob: UU.blob
                              }, UU.fileName)))]
                            })
                          }

                          function Dp() {
                            const [UU, jU] = (0, nU.useState)(null), [FU, OU] = (0, nU.useState)(!1);
                            return (0, nU.useEffect)((() => {
                              let UU = !1;
                              return eU.e(173).then((() => eU(43084))).then((eU => {
                                const nU = eU.getShaderKitDownloads();
                                UU || jU(nU)
                              })).catch((jU => {
                                console.error("Could not load the shader pack downloads", jU), UU || OU(!0)
                              })), () => {
                                UU = !0
                              }
                            }), []), FU ? (0, JU.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : UU ? (0, JU.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, JU.jsx)(Hp, {
                                title: "Packs",
                                downloads: UU.packs
                              }), (0, JU.jsx)(Hp, {
                                title: "Presets",
                                downloads: UU.presets
                              }), (0, JU.jsx)(Hp, {
                                title: "API files",
                                downloads: UU.apiFiles
                              })]
                            }) : (0, JU.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var Rp = eU(8070);

                          function Lp() {
                            return (0, JU.jsx)(fp, {
                              action: (0, JU.jsxs)(pU.d, {
                                className: "DocsActionButton",
                                to: Rp.T,
                                children: [(0, JU.jsx)(aU, {
                                  name: "sparkle"
                                }), (0, JU.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function Sp() {
                            const UU = mU(),
                              jU = (0, qF.d)(),
                              [eU, FU] = (0, nU.useState)(RF),
                              pU = (0, nU.useMemo)((() => UU.map((UU => UU.name))), [UU]),
                              {
                                filter: KU,
                                setFilter: TU,
                                targetName: wU
                              } = DF(pU, kU),
                              qU = KU.trim().toLowerCase(),
                              uU = (0, nU.useMemo)((() => qU ? UU.filter((UU => [UU.name, UU.file, UU.blocks].some((UU => UU.toLowerCase().includes(qU))))) : UU), [UU, qU]);
                            return (0, JU.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, JU.jsx)(tp, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([yU], {
                                  type: "text/markdown"
                                })
                              }), (0, JU.jsx)(wn, {
                                className: "DocsFilterBar",
                                value: KU,
                                placeholder: `Search ${UU.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: UU => {
                                  TU(UU), FU(RF)
                                },
                                count: qU ? {
                                  visible: uU.length,
                                  total: UU.length
                                } : null
                              }), (0, JU.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: uU.slice(0, eU).map((UU => {
                                  var eU;
                                  const nU = null !== (eU = null === jU || void 0 === jU ? void 0 : jU.getBlockTextureUrl(UU.file)) && void 0 !== eU ? eU : null;
                                  return (0, JU.jsxs)("div", {
                                    id: kU(UU.name),
                                    className: OU()("DocsCatalogueTile", {
                                      Linked: UU.name === wU
                                    }),
                                    children: [(0, JU.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: nU && (0, JU.jsx)(SF, {
                                        src: nU
                                      })
                                    }), (0, JU.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: UU.name,
                                      children: [(0, JU.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: iU
                                      }), UU.name.slice(iU.length)]
                                    }), (0, JU.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [UU.file, UU.frames && ` (${UU.frames})`]
                                    }), UU.blocks && (0, JU.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: UU.blocks
                                    }), (0, JU.jsx)(tU, {
                                      text: UU.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, UU.name)
                                }))
                              }), uU.length > eU && (0, JU.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  FU(uU.length)
                                },
                                children: ["Show all ", uU.length]
                              }), 0 === uU.length && (0, JU.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function cp(UU) {
                            let {
                              section: jU,
                              query: eU
                            } = UU;
                            const {
                              intro: nU
                            } = nj(jU);
                            return (0, JU.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, JU.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, JU.jsx)(de, {
                                  level: jU.heading.level,
                                  text: jU.heading.text,
                                  anchor: jU.heading.anchor
                                }), (!eU || Fj("", nU, eU)) && (0, JU.jsx)(nn, {
                                  blocks: nU
                                })]
                              }), Oj(jU, eU).map((UU => (0, JU.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, JU.jsx)(de, {
                                  level: 3,
                                  text: UU.heading.text,
                                  anchor: UU.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, JU.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, JU.jsx)(nn, {
                                    blocks: UU.blocks
                                  })
                                })]
                              }, UU.heading.anchor)))]
                            })
                          }
                          const Np = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function Xp(UU) {
                            var jU, eU;
                            return null !== (jU = null === (eU = UU.cardKind) || void 0 === eU ? void 0 : eU.many) && void 0 !== jU ? jU : Np[UU.layout]
                          }

                          function op(UU, jU, eU) {
                            return "wgsl" !== UU.layout ? jU.length : jU.reduce(((UU, jU) => UU + Oj(jU, eU).length), 0)
                          }

                          function Ep(UU) {
                            let {
                              page: jU,
                              section: eU,
                              query: nU
                            } = UU;
                            if ("wgsl" === jU.layout) return (0, JU.jsx)(cp, {
                              section: eU,
                              query: nU
                            });
                            if ("methods" === jU.layout || "callbacks" === jU.layout) return (0, JU.jsx)(Ap, {
                              method: Jn(eU),
                              pageId: jU.id,
                              anchor: eU.heading.anchor,
                              isCallback: "callbacks" === jU.layout
                            });
                            if ("settings" === jU.layout) {
                              const UU = function(UU) {
                                const jU = {
                                  name: UU.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const nU of UU.blocks) {
                                  var eU;
                                  if (An(nU)) continue;
                                  const UU = "paragraph" === nU.kind ? nU.text.match(Wn) : null;
                                  if (!UU) {
                                    jU.description.push(nU);
                                    continue
                                  }
                                  const FU = null !== (eU = un(UU[2])) && void 0 !== eU ? eU : UU[2];
                                  "Type" === UU[1] ? jU.type = FU : "Default" === UU[1] ? jU.defaultValue = FU : "" !== FU && (jU.example = FU)
                                }
                                return jU.type ? jU : null
                              }(eU);
                              if (UU) return (0, JU.jsx)(Jp, {
                                setting: UU,
                                pageId: jU.id,
                                anchor: eU.heading.anchor,
                                setterSnippet: jU.setterSnippet
                              })
                            }
                            return "snippets" === jU.layout ? (0, JU.jsx)(Wp, {
                              section: eU
                            }) : "changelog" === jU.layout ? (0, JU.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, JU.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, JU.jsx)(de, {
                                  level: 2,
                                  text: eU.heading.text,
                                  anchor: eU.heading.anchor
                                })
                              }), (0, JU.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, JU.jsx)(nn, {
                                  blocks: an(eU.blocks)
                                })
                              })]
                            }) : jU.gallery ? (0, JU.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, JU.jsx)(de, {
                                level: eU.heading.level,
                                text: eU.heading.text,
                                anchor: eU.heading.anchor
                              }), (0, JU.jsx)(fF, {
                                kind: jU.gallery,
                                content: Xj(jU),
                                blocks: eU.blocks
                              })]
                            }) : (0, JU.jsx)(ap, {
                              section: eU
                            })
                          }

                          function Bp(UU) {
                            var jU, eU, FU;
                            let {
                              page: OU,
                              onTocChange: pU
                            } = UU;
                            const KU = Xj(OU),
                              [TU, wU] = (0, nU.useState)(""),
                              qU = "article" !== OU.layout,
                              uU = pn(OU.gallery) ? OU.gallery : null,
                              AU = null !== uU,
                              lU = TU.trim().toLowerCase(),
                              WU = (0, nU.useRef)(null),
                              aU = (0, nU.useCallback)((UU => {
                                var jU;
                                null === (jU = WU.current) || void 0 === jU || jU.preview(UU)
                              }), []),
                              zU = (0, nU.useMemo)((() => {
                                if (!OU.hasParticlePlayground) return [];
                                const UU = Hn(KU.intro).find((UU => "names" === UU.kind && !UU.names.some((UU => null !== Bn(UU.name)))));
                                return "names" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.names.map((UU => UU.name)) : []
                              }), [OU, KU]),
                              fU = (0, nU.useMemo)((() => {
                                if (!OU.hasTextPlayground) return [];
                                const UU = KU.sections.flatMap((UU => UU.blocks.flatMap((UU => {
                                  var jU;
                                  return (null !== (jU = tn(UU)) && void 0 !== jU ? jU : []).flatMap((UU => oe(UU.name) ? [UU.name] : []))
                                }))));
                                return [...new Set(UU)]
                              }), [OU, KU]),
                              tU = (0, nU.useMemo)((() => lU ? KU.sections.filter((UU => Fj(UU.heading.text, UU.blocks, lU))) : KU.sections), [KU, lU]),
                              HU = (0, nU.useMemo)((() => function(UU, jU) {
                                let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return UU.hasTextureCatalogue ? [] : "wgsl" === UU.layout ? jU.flatMap((UU => {
                                  const jU = Oj(UU, eU).map((UU => ({
                                    anchor: UU.heading.anchor,
                                    text: UU.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: UU.heading.anchor,
                                    text: UU.heading.text,
                                    level: 2
                                  }, ...jU]
                                })) : "article" !== UU.layout ? jU.map((UU => ({
                                  anchor: UU.heading.anchor,
                                  text: UU.heading.text,
                                  level: 2
                                }))) : jU.flatMap((UU => {
                                  const jU = UU.blocks.flatMap((UU => "heading" === UU.kind && 3 === UU.level ? [{
                                    anchor: UU.anchor,
                                    text: UU.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: UU.heading.anchor,
                                    text: UU.heading.text,
                                    level: 2
                                  }, ...jU]
                                }))
                              }(OU, tU, lU)), [OU, tU, lU]),
                              DU = op(OU, KU.sections, ""),
                              RU = null !== (jU = OU.childPageIds) && void 0 !== jU ? jU : OU.cardPageIds;
                            return (0, nU.useEffect)((() => {
                              pU(HU)
                            }), [HU, pU]), (0, JU.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, JU.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, JU.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [KU.title || OU.title, OU.badge && (0, JU.jsx)(He, {
                                    label: OU.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, JU.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (eU = null === (FU = OU.badge) || void 0 === FU ? void 0 : FU.note) && void 0 !== eU ? eU : OU.summary
                                }), (0, JU.jsx)(mF, {
                                  page: OU
                                }), qU && (0, JU.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, JU.jsxs)("span", {
                                    children: [(0, JU.jsx)("strong", {
                                      children: DU
                                    }), " ", Xp(OU)]
                                  })
                                })]
                              }), "" === OU.slug && (0, JU.jsx)(HF, {}), uU && (0, JU.jsx)(cF, {
                                kind: uU
                              }, uU), OU.hasParticlePlayground && (0, JU.jsx)(nO, {
                                ref: WU,
                                textures: zU
                              }), !AU && KU.intro.length > 0 && (0, JU.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: OU.gallery ? (0, JU.jsx)(uF.Provider, {
                                  value: OU.hasParticlePlayground ? aU : null,
                                  children: (0, JU.jsx)(fF, {
                                    kind: OU.gallery,
                                    content: KU,
                                    blocks: KU.intro
                                  })
                                }) : (0, JU.jsx)(nn, {
                                  blocks: an(KU.intro)
                                })
                              }), OU.hasShaderPackBrowse && (0, JU.jsx)(Lp, {}), OU.hasTextPlayground && (0, JU.jsx)(tO, {
                                fontAwesomeIcons: fU
                              }), OU.hasVoicePlayground && (0, JU.jsx)(sO, {}), RU && (0, JU.jsx)(HF, {
                                cards: RU.map((UU => ({
                                  pageId: UU
                                }))),
                                label: OU.title
                              }), OU.hasTextureCatalogue && (0, JU.jsx)(Sp, {}), OU.hasShaderDownloads && (0, JU.jsx)(Dp, {}), qU && (0, JU.jsx)(wn, {
                                className: "DocsFilterBar",
                                value: TU,
                                placeholder: `Filter ${DU} ${Xp(OU)}\u2026`,
                                label: `Filter ${Xp(OU)}`,
                                onChange: wU,
                                count: lU ? {
                                  visible: op(OU, tU, lU),
                                  total: DU
                                } : null
                              }), !AU && !OU.hasTextureCatalogue && (0, JU.jsxs)("div", {
                                className: `DocsSections Layout-${OU.layout}`,
                                children: [tU.map((UU => (0, JU.jsx)(Ep, {
                                  page: OU,
                                  section: UU,
                                  query: lU
                                }, UU.heading.anchor))), lU && 0 === tU.length && (0, JU.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", Xp(OU), " match \u201c", TU, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const Zp = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function rp(UU) {
                            let {
                              entry: jU,
                              isActive: eU,
                              onNavigate: nU,
                              label: FU,
                              children: pU
                            } = UU;
                            return (0, JU.jsx)("a", {
                              href: `#${jU.anchor}`,
                              "aria-label": FU,
                              className: OU()(`Level${jU.level}`, {
                                Active: eU
                              }),
                              "aria-current": eU ? "location" : void 0,
                              onClick: UU => {
                                UU.preventDefault(), nU(jU.anchor)
                              },
                              children: pU
                            })
                          }

                          function Yp(UU) {
                            let {
                              toc: jU,
                              activeAnchor: eU,
                              onNavigate: FU
                            } = UU;
                            const pU = Math.max(0, jU.findIndex((UU => UU.anchor === eU))),
                              KU = (0, nU.useRef)(null),
                              TU = (0, nU.useRef)(!1);
                            (0, nU.useEffect)((() => {
                              var UU, eU;
                              const nU = null === (UU = KU.current) || void 0 === UU ? void 0 : UU.closest(".DocsToc"),
                                FU = null === (eU = KU.current) || void 0 === eU ? void 0 : eU.querySelector(".DocsTimelineNotch.Active");
                              if (!nU || !FU) return;
                              let OU = 0;
                              if (pU === jU.length - 1) OU = nU.scrollHeight;
                              else if (pU > 0) {
                                const UU = nU.getBoundingClientRect(),
                                  jU = FU.getBoundingClientRect();
                                OU = nU.scrollTop + jU.top + jU.height / 2 - (UU.top + nU.clientHeight / 2)
                              }
                              nU.scrollTo({
                                top: OU,
                                behavior: TU.current ? "smooth" : "auto"
                              }), TU.current = !0
                            }), [pU, jU.length]);
                            const wU = [];
                            return jU.forEach(((UU, jU) => {
                              var eU, nU, FU;
                              const OU = function(UU) {
                                  const jU = UU.trim().match(Zp);
                                  return jU ? {
                                    day: jU[1],
                                    month: `${jU[2]} ${jU[3]}`
                                  } : null
                                }(UU.text),
                                pU = null !== (eU = null === OU || void 0 === OU ? void 0 : OU.month) && void 0 !== eU ? eU : null;
                              null !== pU && (null === (nU = wU.at(-1)) || void 0 === nU ? void 0 : nU.month) === pU || wU.push({
                                month: pU,
                                entries: []
                              }), wU.at(-1).entries.push({
                                entry: UU,
                                day: null !== (FU = null === OU || void 0 === OU ? void 0 : OU.day) && void 0 !== FU ? FU : null,
                                index: jU
                              })
                            })), (0, JU.jsx)("ol", {
                              ref: KU,
                              className: "DocsTimeline",
                              children: wU.map((UU => {
                                let {
                                  month: jU,
                                  entries: eU
                                } = UU;
                                return (0, JU.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [jU && (0, JU.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: jU
                                  }), (0, JU.jsx)("ol", {
                                    children: eU.map((UU => {
                                      let {
                                        entry: jU,
                                        day: eU,
                                        index: nU
                                      } = UU;
                                      return (0, JU.jsx)("li", {
                                        className: OU()("DocsTimelineNotch", {
                                          Passed: nU < pU,
                                          Active: nU === pU
                                        }),
                                        children: (0, JU.jsx)(rp, {
                                          entry: jU,
                                          isActive: nU === pU,
                                          onNavigate: FU,
                                          label: jU.text,
                                          children: (0, JU.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== eU && void 0 !== eU ? eU : jU.text
                                          })
                                        })
                                      }, jU.anchor)
                                    }))
                                  })]
                                }, eU[0].entry.anchor)
                              }))
                            })
                          }

                          function Ip(UU) {
                            let {
                              isChangelog: jU,
                              toc: eU,
                              activeAnchor: nU,
                              onNavigate: FU
                            } = UU;
                            return 0 === eU.length ? null : (0, JU.jsxs)(JU.Fragment, {
                              children: [(0, JU.jsx)("div", {
                                className: "DocsTocTitle",
                                children: jU ? "Updates" : "On this page"
                              }), jU ? (0, JU.jsx)(Yp, {
                                toc: eU,
                                activeAnchor: nU,
                                onNavigate: FU
                              }) : (0, JU.jsx)("ul", {
                                children: eU.map((UU => (0, JU.jsx)("li", {
                                  children: (0, JU.jsx)(rp, {
                                    entry: UU,
                                    isActive: UU.anchor === nU,
                                    onNavigate: FU,
                                    children: UU.text.replace(/`/g, "")
                                  })
                                }, UU.anchor)))
                              })]
                            })
                          }
                          const Gp = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            hp = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Vp = 20,
                            yp = 10,
                            ip = 40,
                            gp = 120,
                            Qp = new Map;

                          function Cp(UU) {
                            if (UU.hasTextureCatalogue) return mU().map((jU => ({
                              page: UU,
                              anchor: kU(jU.name),
                              title: jU.name,
                              kind: "Texture",
                              text: jU.blocks,
                              listedUnder: UU.title
                            })));
                            const jU = UU.gallery;
                            if (!jU) return [];
                            if (pn(jU)) return function(UU) {
                              return Tn(UU).entries.map((UU => UU.name))
                            }(jU).map((eU => ({
                              page: UU,
                              anchor: Rn(jU, eU),
                              title: eU,
                              kind: hp[jU],
                              text: "",
                              listedUnder: UU.title
                            })));
                            const eU = Xj(UU);
                            return (0, ZU.t)(eU).flatMap((nU => {
                              const FU = nU.heading ? `${UU.title} \u203a ${nU.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : UU.title;
                              return Sn(jU, eU, nU.blocks).flatMap((eU => "names" !== eU.kind ? [] : eU.names.map((nU => {
                                const OU = eU.isSongs ? "Song" : hp[jU];
                                return {
                                  page: UU,
                                  anchor: nU.anchor,
                                  title: nU.name,
                                  kind: OU,
                                  text: "",
                                  listedUnder: FU
                                }
                              }))))
                            }))
                          }

                          function mp(UU) {
                            return UU.filter((UU => "paragraph" === UU.kind)).map(ZU.j).join(" ").replace(/[`*]/g, "")
                          }

                          function kp(UU) {
                            return Xj(UU).sections.flatMap((jU => nj(jU).cards.map((jU => {
                              var eU, nU;
                              return {
                                page: UU,
                                anchor: jU.heading.anchor,
                                title: jU.heading.text,
                                kind: null !== (eU = null === (nU = UU.cardKind) || void 0 === nU ? void 0 : nU.one) && void 0 !== eU ? eU : "Section",
                                text: mp(jU.blocks)
                              }
                            }))))
                          }

                          function sp(UU, jU, eU) {
                            const nU = UU.title.toLowerCase();
                            let FU = 0;
                            if (nU === jU) FU = 100;
                            else if (nU.startsWith(jU)) FU = 80;
                            else if (nU.includes(jU)) FU = 60;
                            else if (eU.every((UU => nU.includes(UU)))) FU = 45;
                            else {
                              if (!UU.text.toLowerCase().includes(jU)) return 0;
                              FU = 20
                            }
                            return FU - Math.min(nU.length / 10, 9) + ("Page" === UU.kind ? 8 : "Method" === UU.kind ? 3 : 0) - (UU.listedUnder ? Vp : 0)
                          }

                          function bp(UU, jU) {
                            const eU = UU.toLowerCase().indexOf(jU),
                              nU = Math.max(0, eU - gp / 3);
                            return `${nU>0?"\u2026":""}${UU.slice(nU,nU+gp)}${nU+gp<UU.length?"\u2026":""}`
                          }

                          function Mp(UU) {
                            let {
                              text: jU,
                              query: eU
                            } = UU;
                            const nU = eU ? jU.toLowerCase().indexOf(eU) : -1;
                            return -1 === nU ? (0, JU.jsx)(JU.Fragment, {
                              children: jU
                            }) : (0, JU.jsxs)(JU.Fragment, {
                              children: [jU.slice(0, nU), (0, JU.jsx)("mark", {
                                children: jU.slice(nU, nU + eU.length)
                              }), jU.slice(nU + eU.length)]
                            })
                          }

                          function xp(UU) {
                            let {
                              basePath: jU,
                              section: eU,
                              onClose: FU
                            } = UU;
                            const pU = (0, KU.v)(),
                              [TU, wU] = (0, nU.useState)(""),
                              [qU, uU] = (0, nU.useState)(0),
                              AU = (0, nU.useRef)(null),
                              lU = (0, nU.useRef)(null),
                              WU = TU.trim().toLowerCase(),
                              zU = (0, nU.useMemo)((() => {
                                const UU = function(UU) {
                                  let jU = Qp.get(UU);
                                  jU || (jU = Lj.filter((jU => jU.section === UU)).flatMap((UU => {
                                    const jU = Xj(UU),
                                      eU = {
                                        page: UU,
                                        anchor: "",
                                        title: UU.title,
                                        kind: "Page",
                                        text: UU.summary
                                      };
                                    if (UU.hasTextureCatalogue) return [eU, ...Cp(UU)];
                                    if ("wgsl" === UU.layout) return [eU, ...jU.sections.map((jU => ({
                                      page: UU,
                                      anchor: jU.heading.anchor,
                                      title: jU.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...kp(UU)];
                                    const nU = jU.sections.flatMap((jU => {
                                      const eU = {
                                          page: UU,
                                          anchor: jU.heading.anchor,
                                          title: jU.heading.text.replace(/`/g, ""),
                                          kind: Gp[UU.layout],
                                          text: mp(jU.blocks)
                                        },
                                        nU = jU.blocks.flatMap((jU => "article" === UU.layout && "heading" === jU.kind && 3 === jU.level ? [{
                                          page: UU,
                                          anchor: jU.anchor,
                                          title: jU.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: eU.title
                                        }] : []));
                                      return [eU, ...nU]
                                    }));
                                    return [eU, ...nU, ...Cp(UU)]
                                  })), Qp.set(UU, jU));
                                  return jU
                                }(eU);
                                if (!WU) return UU.filter((UU => "Page" === UU.kind));
                                const jU = WU.split(/\s+/);
                                let nU = 0;
                                return UU.map((UU => ({
                                  entry: UU,
                                  score: sp(UU, WU, jU)
                                }))).filter((UU => UU.score > 0)).sort(((UU, jU) => jU.score - UU.score)).filter((UU => !UU.entry.listedUnder || (nU++, nU <= yp))).slice(0, ip).map((UU => UU.entry))
                              }), [WU, eU]);
                            (0, nU.useEffect)((() => {
                              uU(0)
                            }), [WU]), (0, nU.useEffect)((() => {
                              const UU = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === UU || void 0 === UU || UU.focus()
                              }
                            }), []), (0, nU.useEffect)((() => {
                              var UU, jU;
                              null === (UU = AU.current) || void 0 === UU || null === (jU = UU.querySelector(".Active")) || void 0 === jU || jU.scrollIntoView({
                                block: "nearest"
                              })
                            }), [qU]);
                            const fU = UU => {
                              pU(Zj(jU, UU.page, UU.anchor)), FU()
                            };
                            return (0, JU.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: UU => {
                                UU.target === UU.currentTarget && FU()
                              },
                              children: (0, JU.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: UU => {
                                  UU.target !== lU.current && UU.preventDefault()
                                },
                                onKeyDown: UU => {
                                  if ("Escape" === UU.key) FU();
                                  else if ("Tab" === UU.key) {
                                    var jU;
                                    UU.preventDefault(), null === (jU = lU.current) || void 0 === jU || jU.focus()
                                  }
                                },
                                children: [(0, JU.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, JU.jsx)(aU, {
                                    name: "magnifying-glass"
                                  }), (0, JU.jsx)("input", {
                                    ref: lU,
                                    autoFocus: !0,
                                    value: TU,
                                    placeholder: iF[eU].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": zU.length > 0 ? `DocsSearchResult-${qU}` : void 0,
                                    onChange: UU => {
                                      wU(UU.target.value)
                                    },
                                    onKeyDown: UU => {
                                      if ("ArrowDown" === UU.key || "ArrowUp" === UU.key) {
                                        UU.preventDefault();
                                        const jU = "ArrowDown" === UU.key ? 1 : -1;
                                        uU((qU + jU + zU.length) % Math.max(zU.length, 1))
                                      } else "Enter" === UU.key && zU[qU] && fU(zU[qU])
                                    }
                                  }), (0, JU.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, JU.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: AU,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!WU && (0, JU.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), zU.map(((UU, jU) => {
                                    var eU;
                                    return (0, JU.jsxs)("li", {
                                      id: `DocsSearchResult-${jU}`,
                                      role: "option",
                                      "aria-selected": jU === qU,
                                      className: OU()("DocsSearchResult", {
                                        Active: jU === qU
                                      }),
                                      onMouseMove: () => {
                                        uU(jU)
                                      },
                                      onClick: () => {
                                        fU(UU)
                                      },
                                      children: [(0, JU.jsx)(aU, {
                                        name: UU.page.icon
                                      }), (0, JU.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, JU.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, JU.jsx)(Mp, {
                                            text: UU.title,
                                            query: WU
                                          }), "Page" === UU.kind && UU.page.badge && (0, JU.jsx)(He, {
                                            label: UU.page.badge.label
                                          })]
                                        }), UU.text && (0, JU.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, JU.jsx)(Mp, {
                                            text: bp(UU.text, WU),
                                            query: WU
                                          })
                                        })]
                                      }), (0, JU.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === UU.kind ? "Page" : null !== (eU = UU.listedUnder) && void 0 !== eU ? eU : `${UU.kind} \xb7 ${UU.page.title}`
                                      })]
                                    }, `${UU.page.id}#${UU.anchor}`)
                                  })), WU && 0 === zU.length && (0, JU.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", TU, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function vp(UU, jU) {
                            if (jU < 10) return `${UU.toFixed(1)}s`;
                            const eU = Math.floor(UU);
                            return `${Math.floor(eU/60)}:${String(eU%60).padStart(2,"0")}`
                          }

                          function Pp() {
                            const UU = nF((UU => UU.track)),
                              jU = nF((UU => UU.volume)),
                              [eU, FU] = (0, nU.useState)(0),
                              pU = (0, nU.useRef)(bn);
                            if ((0, nU.useEffect)((() => {
                                if (!UU) return;
                                if (FU(KF()), "playing" !== UU.status) return;
                                let jU = 0;
                                const eU = () => {
                                  FU(KF()), jU = requestAnimationFrame(eU)
                                };
                                return jU = requestAnimationFrame(eU), () => {
                                  cancelAnimationFrame(jU)
                                }
                              }), [UU]), !UU) return null;
                            const KU = "paused" !== UU.status,
                              TU = Math.min(eU, UU.duration);
                            return (0, JU.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, JU.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, JU.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": KU ? `Pause ${UU.name}` : `Play ${UU.name}`,
                                  onClick: pF,
                                  children: (0, JU.jsx)(aU, {
                                    name: KU ? "pause" : "play"
                                  })
                                }), (0, JU.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, JU.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, JU.jsx)("code", {
                                      children: UU.name
                                    }), (0, JU.jsx)("span", {
                                      children: UU.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, JU.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, JU.jsx)("span", {
                                      children: vp(TU, UU.duration)
                                    }), (0, JU.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: UU.duration || 1,
                                      step: .01,
                                      value: TU,
                                      disabled: 0 === UU.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${vp(TU,UU.duration)} of ${vp(UU.duration,UU.duration)}`,
                                      onChange: UU => {
                                        const jU = Number(UU.target.value);
                                        ! function(UU) {
                                          var jU;
                                          dn = UU, null === (jU = vn) || void 0 === jU || jU.seek(UU)
                                        }(jU), FU(jU)
                                      }
                                    }), (0, JU.jsx)("span", {
                                      children: UU.duration > 0 ? vp(UU.duration, UU.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, JU.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, JU.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === jU ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === jU ? TF(pU.current) : (pU.current = jU, TF(0))
                                    },
                                    children: (0, JU.jsx)(aU, {
                                      name: "volume",
                                      className: OU()({
                                        Muted: 0 === jU
                                      })
                                    })
                                  }), (0, JU.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: jU,
                                    "aria-label": "Volume",
                                    onChange: UU => {
                                      TF(Number(UU.target.value))
                                    }
                                  })]
                                }), (0, JU.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var jU;
                                    null === (jU = document.querySelector(`[data-docs-track="${CSS.escape(Mn(UU.name,UU.isSong))}"]`)) || void 0 === jU || jU.focus(), wF()
                                  },
                                  children: (0, JU.jsx)(aU, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var dp = eU(32);
                          const UK = "docsTheme",
                            jK = window.matchMedia("(prefers-color-scheme: light)");

                          function eK(UU) {
                            let {
                              theme: jU,
                              onChange: eU
                            } = UU;
                            const nU = "dark" === jU ? "light" : "dark";
                            return (0, JU.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${nU} theme`,
                              title: `Switch to ${nU} theme`,
                              onClick: () => {
                                eU(nU)
                              },
                              children: (0, JU.jsx)(aU, {
                                name: "dark" === jU ? "moon" : "sun"
                              })
                            })
                          }
                          const nK = "https://github.com/Bloxdy/code-api",
                            FK = "https://discord.gg/playbloxd",
                            OK = 180,
                            pK = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function KK(UU) {
                            let {
                              basePath: jU,
                              activePage: eU,
                              embedded: nU,
                              onNavigate: FU
                            } = UU;
                            return (0, JU.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: gF(eU.section, nU).map((UU => (0, JU.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, JU.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: UU.title
                                }), UU.links.map((UU => {
                                  var nU;
                                  let {
                                    pageId: KU,
                                    label: TU
                                  } = UU;
                                  const wU = cj(KU);
                                  return (0, JU.jsxs)(pU.d, {
                                    to: Zj(jU, wU),
                                    className: OU()("DocsNavLink", {
                                      Active: wU.id === eU.id
                                    }),
                                    "aria-current": wU.id === eU.id ? "page" : void 0,
                                    onClick: FU,
                                    children: [(0, JU.jsx)(aU, {
                                      name: wU.icon
                                    }), (0, JU.jsxs)("span", {
                                      children: [null !== (nU = null !== TU && void 0 !== TU ? TU : wU.navTitle) && void 0 !== nU ? nU : wU.title, wU.badge && (0, JU.jsx)(He, {
                                        label: wU.badge.label
                                      })]
                                    })]
                                  }, wU.id)
                                }))]
                              }, UU.key)))
                            })
                          }

                          function TK(UU) {
                            let {
                              basePath: jU,
                              page: eU
                            } = UU;
                            const nU = (FU = eU.section, Sj.filter((UU => UU.section === FU)).flatMap((UU => UU.pageIds)));
                            var FU;
                            const OU = nU.indexOf(eU.id),
                              KU = OU > 0 ? cj(nU[OU - 1]) : null,
                              TU = OU < nU.length - 1 ? cj(nU[OU + 1]) : null;
                            return (0, JU.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [KU ? (0, JU.jsxs)(pU.d, {
                                className: "DocsPagerLink Previous",
                                to: Zj(jU, KU),
                                children: [(0, JU.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, JU.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: KU.title
                                })]
                              }) : (0, JU.jsx)("span", {}), TU && (0, JU.jsxs)(pU.d, {
                                className: "DocsPagerLink Next",
                                to: Zj(jU, TU),
                                children: [(0, JU.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, JU.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: TU.title
                                })]
                              })]
                            })
                          }

                          function wK(UU) {
                            let {
                              basePath: jU,
                              embedded: eU = !1
                            } = UU;
                            const {
                              pageSlug: FU = "",
                              subPageSlug: wU
                            } = (0, KU.A)(), qU = (0, KU.u)(), uU = (0, KU.v)(), AU = (lU = wU ? `${FU}/${wU}` : FU, Lj.find((UU => UU.slug === lU)));
                            var lU;
                            const [WU, zU] = function() {
                              const [UU, jU] = (0, nU.useState)((() => {
                                const UU = dp.g.getItem(UK);
                                return "dark" === UU || "light" === UU ? UU : null
                              })), [eU, FU] = (0, nU.useState)(jK.matches ? "light" : "dark");
                              return (0, nU.useEffect)((() => {
                                const UU = () => {
                                  FU(jK.matches ? "light" : "dark")
                                };
                                return jK.addEventListener("change", UU), () => {
                                  jK.removeEventListener("change", UU)
                                }
                              }), []), [null !== UU && void 0 !== UU ? UU : eU, UU => {
                                dp.g.setItem(UK, UU), jU(UU)
                              }]
                            }(), [fU, tU] = (0, nU.useState)(null), [HU, DU] = (0, nU.useState)(!1), [RU, LU] = (0, nU.useState)(!1), [SU, cU] = (0, nU.useState)([]), NU = function(UU, jU) {
                              const [eU, FU] = (0, nU.useState)("");
                              return (0, nU.useEffect)((() => {
                                if (!jU) return;
                                let eU = 0;
                                const nU = () => {
                                    var nU, OU;
                                    eU = 0;
                                    const pU = jU.getBoundingClientRect().top + OK;
                                    let KU = null !== (nU = null === (OU = UU[0]) || void 0 === OU ? void 0 : OU.anchor) && void 0 !== nU ? nU : "";
                                    for (const jU of UU) {
                                      const UU = document.getElementById(jU.anchor);
                                      UU && UU.getBoundingClientRect().top <= pU && (KU = jU.anchor)
                                    }
                                    jU.scrollTop + jU.clientHeight >= jU.scrollHeight - 2 && jU.scrollTop > 0 && UU.length > 0 && (KU = UU[UU.length - 1].anchor), FU(KU)
                                  },
                                  OU = () => {
                                    eU || (eU = requestAnimationFrame(nU))
                                  };
                                return nU(), jU.addEventListener("scroll", OU, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(eU), jU.removeEventListener("scroll", OU)
                                }
                              }), [UU, jU]), eU
                            }(SU, fU), XU = "" === FU && qU.hash ? function(UU) {
                              const jU = (0, ZU.p)(UU);
                              if (oj(cj("welcome"), jU)) return null;
                              const eU = Object.hasOwn(Bj, jU) ? Bj[jU] : null;
                              if (eU) return {
                                page: cj(eU.pageId),
                                anchor: eU.anchor
                              };
                              const nU = cj("readme");
                              return oj(nU, jU) ? {
                                page: nU,
                                anchor: jU
                              } : Ej(`#${jU}`)
                            }(qU.hash) : null;
                            (0, nU.useEffect)((() => (TU.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              TU.e.set({
                                musicOnFromPage: !0
                              }), wF()
                            })), []), (0, nU.useEffect)((() => {
                              const UU = UU => {
                                const jU = UU.target;
                                if (jU.closest(".DocsTextDialog")) return;
                                const eU = jU.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(jU.tagName);
                                "k" === UU.key && (UU.metaKey || UU.ctrlKey) || "/" === UU.key && !eU ? (UU.preventDefault(), LU(!0)) : "Escape" === UU.key && DU(!1)
                              };
                              return window.addEventListener("keydown", UU), () => {
                                window.removeEventListener("keydown", UU)
                              }
                            }), []);
                            const oU = (0, nU.useRef)(null);
                            (0, nU.useLayoutEffect)((() => {
                              var UU, jU;
                              if (!fU) return;
                              const eU = oU.current === qU.pathname;
                              oU.current = qU.pathname;
                              const nU = (0, ZU.p)(qU.hash),
                                FU = nU ? document.getElementById(nU) : null;
                              if (null === (UU = fU.querySelector(".DocsTargeted")) || void 0 === UU || UU.classList.remove("DocsTargeted"), null === FU || void 0 === FU || null === (jU = FU.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === jU || jU.classList.add("DocsTargeted"), FU) {
                                var OU;
                                const UU = FU.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (OU = FU.closest(".DocsChangelogEntry")) && void 0 !== OU ? OU : FU).scrollIntoView({
                                  block: UU ? "center" : "start",
                                  behavior: eU ? "smooth" : "auto"
                                })
                              } else eU || fU.scrollTo({
                                top: 0
                              })
                            }), [fU, qU.pathname, qU.hash, qU.key]);
                            const EU = (0, nU.useCallback)((() => {
                                DU(!1)
                              }), []),
                              BU = (0, nU.useCallback)((UU => {
                                uU({
                                  hash: UU
                                })
                              }), [uU]);
                            if (XU) return (0, JU.jsx)(KU.c, {
                              replace: !0,
                              to: Zj(jU, XU.page, XU.anchor)
                            });
                            if (!AU) return (0, JU.jsx)(KU.c, {
                              replace: !0,
                              to: jU
                            });
                            const rU = eU ? "div" : "main",
                              YU = iF[AU.section];
                            return (0, JU.jsx)(ee.Provider, {
                              value: jU,
                              children: (0, JU.jsx)(Fe.Provider, {
                                value: fU,
                                children: (0, JU.jsxs)("div", {
                                  ref: tU,
                                  className: OU()("DocsSite", {
                                    Embedded: eU,
                                    NavOpen: HU
                                  }),
                                  "data-theme": WU,
                                  children: [(0, JU.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, JU.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": HU ? "Close menu" : "Open menu",
                                      "aria-expanded": HU,
                                      onClick: () => {
                                        DU(!HU)
                                      },
                                      children: (0, JU.jsx)(aU, {
                                        name: HU ? "cross" : "menu"
                                      })
                                    }), (0, JU.jsxs)(pU.d, {
                                      to: Zj(jU, cj(YU.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, JU.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, JU.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, JU.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: YU.name
                                      })]
                                    }), (0, JU.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        LU(!0)
                                      },
                                      children: [(0, JU.jsx)(aU, {
                                        name: "magnifying-glass"
                                      }), (0, JU.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, JU.jsxs)("kbd", {
                                        children: [pK ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, JU.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, JU.jsxs)("a", {
                                        href: FK,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, JU.jsx)(aU, {
                                          name: "discord"
                                        }), (0, JU.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === AU.section && (0, JU.jsxs)("a", {
                                        href: nK,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, JU.jsx)(aU, {
                                          name: "external-link"
                                        }), (0, JU.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !eU && (0, JU.jsxs)(pU.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, JU.jsx)(aU, {
                                          name: "play"
                                        }), (0, JU.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, JU.jsx)(eK, {
                                        theme: WU,
                                        onChange: zU
                                      })]
                                    })]
                                  }), (0, JU.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, JU.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, JU.jsx)(KK, {
                                        basePath: jU,
                                        activePage: AU,
                                        embedded: eU,
                                        onNavigate: EU
                                      })
                                    }), (0, JU.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: EU
                                    }), (0, JU.jsxs)(rU, {
                                      className: "DocsMain",
                                      children: [(0, JU.jsx)(ne.Provider, {
                                        value: AU.section,
                                        children: (0, JU.jsx)(Bp, {
                                          page: AU,
                                          onTocChange: cU
                                        }, AU.id)
                                      }), (0, JU.jsx)(TK, {
                                        basePath: jU,
                                        page: AU
                                      })]
                                    }), (0, JU.jsx)("aside", {
                                      className: OU()("DocsToc", {
                                        Timeline: "changelog" === AU.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, JU.jsx)(Ip, {
                                        isChangelog: "changelog" === AU.layout,
                                        toc: SU,
                                        activeAnchor: NU,
                                        onNavigate: BU
                                      })
                                    })]
                                  }), (0, JU.jsx)(Pp, {}), RU && (0, JU.jsx)(xp, {
                                    basePath: jU,
                                    section: AU.section,
                                    onClose: () => {
                                      LU(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 8070: (UU, jU, eU) => {
                          eU.d(jU, {
                            A: () => WU,
                            C: () => fU,
                            F: () => oU,
                            H: () => uU,
                            J: () => BU,
                            N: () => aU,
                            Q: () => yU,
                            S: () => hU,
                            T: () => pU,
                            U: () => VU,
                            X: () => wU,
                            _: () => KU,
                            ab: () => IU,
                            c: () => TU,
                            cb: () => GU,
                            e: () => tU,
                            gb: () => HU,
                            h: () => NU,
                            ib: () => EU,
                            k: () => zU,
                            n: () => lU,
                            o: () => AU,
                            q: () => ZU,
                            r: () => JU,
                            v: () => rU,
                            z: () => iU
                          });
                          var nU = eU(8079),
                            FU = eU(769),
                            OU = eU(7179);
                          const pU = "/shader-packs",
                            KU = `${pU}/publish`,
                            TU = "/docs/shaders";

                          function wU(UU) {
                            return `${pU}/${encodeURIComponent(UU)}`
                          }
                          let qU = null;

                          function uU(UU) {
                            qU = UU
                          }

                          function AU() {
                            return qU
                          }

                          function lU() {
                            qU = null
                          }

                          function JU(UU) {
                            return UU.playerHasRank("developer") || UU.playerHasRank("admin")
                          }
                          const WU = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            aU = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function zU(UU, jU) {
                            return UU.withFeatures.includes(jU) ? "with" : UU.withoutFeatures.includes(jU) ? "without" : null
                          }

                          function fU(UU) {
                            return null === UU ? "with" : "with" === UU ? "without" : null
                          }

                          function tU(UU) {
                            return "with" === UU ? "only" : null === UU ? "include" : void 0
                          }

                          function HU(UU, jU) {
                            const eU = zU(UU, jU),
                              nU = UU => UU.filter((UU => UU !== jU));
                            return {
                              withFeatures: null === eU ? [...UU.withFeatures, jU] : nU(UU.withFeatures),
                              withoutFeatures: "with" === eU ? [...UU.withoutFeatures, jU] : nU(UU.withoutFeatures)
                            }
                          }
                          const DU = "section",
                            RU = "sort",
                            LU = "filters",
                            SU = "q",
                            cU = "banned",
                            NU = "popular",
                            XU = "strict";

                          function oU(UU) {
                            var jU, eU, FU;
                            const pU = UU.get(DU),
                              KU = (null !== (jU = UU.get(LU)) && void 0 !== jU ? jU : XU).split(","),
                              TU = UU.get(cU);
                            return {
                              section: "favourites" === pU || "mine" === pU ? pU : "explore",
                              sort: null !== (eU = nU.w.find((jU => jU === UU.get(RU)))) && void 0 !== eU ? eU : NU,
                              withFeatures: WU.filter((UU => KU.includes(UU) && !KU.includes(`-${UU}`))),
                              withoutFeatures: WU.filter((UU => KU.includes(`-${UU}`))),
                              searchQuery: (null === (FU = UU.get(SU)) || void 0 === FU ? void 0 : FU.slice(0, nU.K)) || null,
                              pageNumber: (0, OU.f)(UU.get(OU.c)),
                              banned: "only" === TU ? "with" : "include" === TU ? null : "without"
                            }
                          }

                          function EU(UU, jU) {
                            var eU;
                            const nU = YU(jU);
                            (0, OU.j)(UU, DU, "explore" === jU.section ? null : jU.section), (0, OU.j)(UU, RU, jU.sort === NU ? null : jU.sort), (0, OU.j)(UU, LU, nU === XU ? null : nU), (0, OU.j)(UU, SU, jU.searchQuery), (0, OU.j)(UU, cU, null !== (eU = tU(jU.banned)) && void 0 !== eU ? eU : null), (0, OU.n)(UU, jU.pageNumber)
                          }

                          function BU(UU) {
                            const jU = new URLSearchParams;
                            return EU(jU, {
                              section: "explore",
                              sort: NU,
                              withFeatures: "strict" === UU ? [UU] : [UU, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${pU}?${jU.toString()}`
                          }

                          function ZU(UU) {
                            return YU(UU) === XU
                          }

                          function rU(UU) {
                            return null !== UU.searchQuery || "with" === UU.banned || YU(UU) !== XU
                          }

                          function YU(UU) {
                            return WU.flatMap((jU => {
                              const eU = zU(UU, jU);
                              return "with" === eU ? [jU] : "without" === eU ? [`-${jU}`] : []
                            })).join(",")
                          }
                          const IU = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            GU = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function hU(UU) {
                            return Math.round(100 * Math.max(0, 1 - 1 / UU))
                          }

                          function VU(UU, jU, eU, FU) {
                            const OU = [];
                            UU.isBanned && OU.push({
                              tone: "warning",
                              text: FU("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: pU
                            } = UU;
                            if (null === UU.brokenError || pU && !pU.error || OU.push({
                                tone: "warning",
                                text: FU("shaderPackListing:ownerBroken"),
                                detail: UU.brokenError
                              }), null !== pU && void 0 !== pU && pU.error) OU.push({
                              tone: "warning",
                              text: FU(jU ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, nU.i)(pU.error) ? null : pU.error
                            });
                            else if (pU) {
                              const UU = null === pU.renderNotBefore ? 0 : pU.renderNotBefore - eU,
                                nU = String(Math.ceil(UU / 6e4)),
                                KU = FU(jU ? UU > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : UU > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: nU
                                });
                              OU.push({
                                tone: "info",
                                text: KU,
                                detail: null
                              })
                            }
                            return UU.listed || OU.push({
                              tone: "info",
                              text: FU("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), OU
                          }

                          function yU(UU) {
                            return Math.max(1, Math.round(UU / 1024))
                          }

                          function iU(UU, jU, eU) {
                            return UU instanceof FU.e && UU.errorMessageForUser ? UU.errorMessageForUser : jU(eU)
                          }
                        }, 7990: (UU, jU, eU) => {
                          eU.d(jU, {
                            d: () => OU
                          });
                          var nU = eU(70);
                          let FU = null;

                          function OU() {
                            const [UU, jU] = (0, nU.useState)(null);
                            return (0, nU.useEffect)((() => {
                              let UU = !1;
                              return FU ??= Promise.all([eU.e(104), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(178), eU.e(40), eU.e(181)]).then((() => eU(43080))), FU.then((eU => {
                                UU || jU(eU)
                              }), (UU => {
                                console.error("Could not load the default textures", UU), FU = null
                              })), () => {
                                UU = !0
                              }
                            }), []), UU
                          }
                        }, 8047: (UU, jU, eU) => {
                          eU.d(jU, {
                            e: () => qU,
                            f: () => uU
                          });
                          var nU = eU(8051),
                            FU = eU(15);
                          const OU = .25,
                            pU = .85,
                            KU = .02,
                            TU = .01;

                          function wU(UU, jU, eU, nU, FU, OU, KU) {
                            const {
                              waveform: TU,
                              pitchHz: wU,
                              attackMs: qU,
                              releaseMs: uU,
                              lowpassHz: AU
                            } = eU, lU = FU + nU.durationMs / 1e3, JU = wU * 2 ** (nU.semitones / 12), WU = UU.createOscillator();
                            WU.type = TU, WU.frequency.setValueAtTime(JU, FU), WU.frequency.exponentialRampToValueAtTime(JU * 2 ** (nU.glideSemitones / 12), lU);
                            const aU = FU + Math.min(qU, nU.durationMs) / 1e3,
                              zU = UU.createGain();
                            zU.gain.setValueAtTime(0, FU), zU.gain.linearRampToValueAtTime(OU, aU), zU.gain.linearRampToValueAtTime(OU * pU, Math.max(aU, lU - uU / 1e3)), zU.gain.linearRampToValueAtTime(0, lU);
                            const fU = [WU];
                            if (null !== AU) {
                              const jU = UU.createBiquadFilter();
                              jU.type = "lowpass", jU.frequency.value = AU, fU.push(jU)
                            }
                            fU.push(zU, jU);
                            for (let pU = 1; pU < fU.length; pU++) fU[pU - 1].connect(fU[pU]);
                            return WU.onended = () => {
                              for (const UU of fU.slice(0, -1)) UU.disconnect();
                              KU()
                            }, WU.start(FU), WU.stop(lU), WU
                          }

                          function qU(UU, jU, eU, nU, FU, pU) {
                            if (0 === nU.length) return pU(), () => {};
                            const qU = OU * eU.volume * FU,
                              uU = UU.createGain();
                            uU.connect(jU);
                            const AU = UU.currentTime + KU,
                              lU = new Set;
                            for (const OU of nU) {
                              const jU = wU(UU, uU, eU, OU, AU + OU.atMs / 1e3, qU * OU.level, (() => {
                                lU.delete(jU), 0 === lU.size && (uU.disconnect(), pU())
                              }));
                              lU.add(jU)
                            }
                            return () => {
                              const jU = UU.currentTime;
                              uU.gain.setTargetAtTime(0, jU, TU);
                              for (const UU of lU) try {
                                UU.stop(jU + 5 * TU)
                              } catch {}
                            }
                          }

                          function uU(UU, jU) {
                            var eU;
                            const OU = nU.Howler.ctx,
                              pU = nU.Howler.masterGain;
                            if (!OU || !pU || !FU.e.get("soundOnFromAd")) return () => {};
                            const KU = nU.Howler;
                            return null === (eU = KU._autoResume) || void 0 === eU || eU.call(KU), qU(OU, pU, UU, jU, FU.e.get("soundVolume"), (() => {
                              var UU;
                              null === (UU = KU._autoSuspend) || void 0 === UU || UU.call(KU)
                            }))
                          }
                        }, 7998: (UU, jU, eU) => {
                          eU.d(jU, {
                            e: () => KU,
                            i: () => FU,
                            j: () => TU,
                            m: () => pU,
                            q: () => OU
                          });
                          var nU = eU(2140);
                          const FU = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            OU = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            pU = `${nU.l} lists every page of the Bloxd Code API docs.`;

                          function KU(UU, jU) {
                            return `${UU.url}${encodeURIComponent(jU.toWellFormed())}`
                          }

                          function TU(UU) {
                            const jU = KU(FU, UU);
                            return jU.length <= 3e4 ? {
                              url: jU,
                              sendsPrompt: !0
                            } : {
                              url: new URL(FU.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 8051: (UU, jU, eU) => {
                          eU.r(jU), eU.d(jU, {
                            Howl: () => FU.Howl,
                            Howler: () => FU.Howler,
                            howlerOutput: () => TU,
                            howlerResumed: () => LU,
                            musicOutput: () => HU,
                            readyAudioContext: () => cU,
                            resumeHowler: () => RU,
                            whenAudioOutput: () => aU
                          });
                          var nU, FU = eU(8058),
                            OU = eU(2207),
                            pU = eU(7371);
                          const KU = FU.Howler,
                            TU = KU;

                          function wU() {
                            var UU, jU;
                            if (KU.ctx || !KU.usingWebAudio || "undefined" === typeof AudioContext || !(0, pU.o)()) return;
                            const eU = navigator.audioSession;
                            let nU;
                            "auto" === (null === eU || void 0 === eU ? void 0 : eU.type) && (eU.type = "ambient");
                            try {
                              nU = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const FU = nU.createGain();
                            FU.gain.setValueAtTime(KU._muted ? 0 : null !== (UU = KU._volume) && void 0 !== UU ? UU : 1, nU.currentTime), FU.connect(nU.destination), KU.ctx = nU, KU.masterGain = FU, null === (jU = KU._setup) || void 0 === jU || jU.call(KU)
                          }
                          KU._mobileUnloaded = !0;
                          const qU = KU.volume.bind(FU.Howler);
                          KU.volume = function() {
                            return wU(), qU(...arguments)
                          };
                          const uU = KU.mute.bind(FU.Howler);
                          KU.mute = UU => (wU(), uU(UU));
                          const AU = FU.Howl.prototype,
                            lU = AU.init;
                          AU.init = function(UU) {
                            return wU(), lU.call(this, UU)
                          };
                          let JU = [];
                          const WU = KU._setup;

                          function aU(UU) {
                            KU.ctx && KU.masterGain ? UU() : JU.push(UU)
                          }

                          function zU() {
                            for (; KU._html5AudioPool.length < KU.html5PoolSize;) {
                              const UU = new Audio;
                              UU._unlocked = !0, KU._releaseHtml5Audio(UU)
                            }
                            for (const jU of KU._howls)
                              if (!jU._webAudio)
                                for (const eU of jU._getSoundIds()) {
                                  var UU;
                                  const nU = null === (UU = jU._soundById(eU)) || void 0 === UU ? void 0 : UU._node;
                                  nU && !nU._unlocked && (nU._unlocked = !0, nU.load())
                                }
                          }
                          KU._setup = function() {
                            if (null === WU || void 0 === WU || WU.call(this), KU.ctx && KU.masterGain && JU.length > 0) {
                              const jU = JU;
                              JU = [];
                              for (const eU of jU) try {
                                eU()
                              } catch (UU) {
                                console.error("Audio output waiter failed", UU)
                              }
                            }
                          }, (0, pU.o)() && (KU._unlockAudio = () => {
                            const UU = KU.ctx;
                            if (KU._audioUnlocked || !UU) return;
                            KU.autoUnlock = !1;
                            const jU = UU.createBuffer(1, 1, 22050);
                            KU._scratchBuffer = jU;
                            const eU = new AbortController;
                            let nU = "afterPaint";
                            const FU = () => {
                                var nU;
                                if (KU._audioUnlocked) return;
                                null === (nU = KU._autoResume) || void 0 === nU || nU.call(KU);
                                const FU = UU.createBufferSource();
                                FU.buffer = jU, FU.connect(UU.destination), FU.start(0), UU.resume().catch((() => {})), FU.onended = () => {
                                  FU.disconnect(0), KU._audioUnlocked = !0, eU.abort();
                                  for (const UU of KU._howls) UU._emit("unlock")
                                }
                              },
                              TU = () => {
                                zU(), FU()
                              },
                              wU = jU => {
                                if (zU(), "inTap" === nU) {
                                  if ("running" === UU.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), FU()
                                } else "afterPaint" === nU && (nU = "queued", (0, OU.e)(jU.timeStamp, (() => {
                                  nU = "inTap", FU()
                                })))
                              };
                            for (const OU of ["touchstart", "touchend"]) document.addEventListener(OU, TU, {
                              capture: !0,
                              signal: eU.signal
                            });
                            for (const OU of pU.e) document.addEventListener(OU, wU, {
                              capture: !0,
                              signal: eU.signal
                            })
                          });
                          let fU = 0;
                          const tU = null === (nU = KU._autoSuspend) || void 0 === nU ? void 0 : nU.bind(FU.Howler);

                          function HU() {
                            cU();
                            const {
                              ctx: UU,
                              masterGain: jU
                            } = KU;
                            return UU && jU ? {
                              ctx: UU,
                              destination: jU,
                              holdAwake: UU => {
                                var jU, eU;
                                (fU += UU ? 1 : -1, UU) ? null === (jU = KU._autoResume) || void 0 === jU || jU.call(KU): null === (eU = KU._autoSuspend) || void 0 === eU || eU.call(KU)
                              },
                              sleep: () => {
                                var jU;
                                if (fU > 0 || "suspending" === KU.state || "running" !== UU.state) return;
                                DU(), null === (jU = KU._autoSuspend) || void 0 === jU || jU.call(KU);
                                const eU = KU._suspendTimer;
                                if (null === eU || void 0 === eU) return;
                                clearTimeout(eU), KU._suspendTimer = null, KU.state = "suspending";
                                const nU = () => {
                                  var UU, jU;
                                  (KU.state = "suspended", KU._resumeAfterSuspend) && (delete KU._resumeAfterSuspend, null === (UU = KU._autoResume) || void 0 === UU || UU.call(KU), null === (jU = KU._autoSuspend) || void 0 === jU || jU.call(KU))
                                };
                                UU.suspend().then(nU, nU)
                              },
                              wake: RU
                            } : null
                          }

                          function DU() {
                            KU._suspendTimer && (clearTimeout(KU._suspendTimer), KU._suspendTimer = null)
                          }

                          function RU() {
                            const UU = KU.ctx;
                            if (UU && "running" !== UU.state) {
                              if ("suspending" === KU.state) return KU._resumeAfterSuspend = !0, void UU.resume().catch((() => {}));
                              DU(), UU.resume().then(SU, (() => {}))
                            }
                          }

                          function LU() {
                            "suspending" !== KU.state ? SU() : KU._resumeAfterSuspend = !0
                          }

                          function SU() {
                            var UU;
                            KU.state = "running";
                            for (const jU of KU._howls) jU._emit("resume");
                            null === (UU = KU._autoSuspend) || void 0 === UU || UU.call(KU)
                          }

                          function cU() {
                            var UU;
                            (KU.volume(), KU.ctx && KU.autoUnlock) && (null === (UU = KU._unlockAudio) || void 0 === UU || UU.call(KU))
                          }
                          tU && (KU._autoSuspend = () => fU > 0 ? FU.Howler : tU()), Promise.all([eU.e(262), eU.e(261)]).then((() => eU(13536))).catch((UU => {
                            console.error("Button click sound failed to load", UU)
                          }))
                        }, 7950: (UU, jU, eU) => {
                          eU.d(jU, {
                            D: () => oU,
                            E: () => fU,
                            F: () => pU,
                            J: () => KU,
                            K: () => cU,
                            c: () => SU,
                            e: () => HU,
                            h: () => BU,
                            k: () => EU,
                            o: () => zU,
                            s: () => RU,
                            u: () => tU,
                            v: () => DU,
                            x: () => NU,
                            z: () => XU
                          });
                          var nU = eU(7955);
                          const FU = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let OU = FU;

                          function pU(UU) {
                            OU = null !== UU && void 0 !== UU ? UU : FU
                          }

                          function KU() {
                            return OU
                          }
                          const TU = new Set,
                            wU = new Set;
                          let qU = -1;
                          const uU = new Set,
                            AU = new Set;
                          let lU = 0,
                            JU = 0;
                          const WU = new Set,
                            aU = new Set;

                          function zU(UU) {
                            return TU.add(UU), () => {
                              TU.delete(UU)
                            }
                          }

                          function fU(UU, jU) {
                            for (const nU of TU) try {
                              nU(UU)
                            } catch (eU) {
                              jU(eU)
                            }
                          }

                          function tU(UU) {
                            return wU.add(UU), () => {
                              wU.delete(UU)
                            }
                          }

                          function HU(UU, jU) {
                            const eU = qU < 0 ? 0 : UU - qU;
                            qU = UU;
                            for (const FU of wU) try {
                              FU(eU)
                            } catch (nU) {
                              jU(nU)
                            }
                          }

                          function DU(UU) {
                            return uU.add(UU), () => {
                              uU.delete(UU)
                            }
                          }

                          function RU(UU) {
                            return AU.add(UU), () => {
                              AU.delete(UU)
                            }
                          }
                          let LU = 0;

                          function SU(UU) {
                            LU += UU
                          }

                          function cU() {
                            const UU = LU;
                            return LU = 0, UU
                          }

                          function NU(UU) {
                            return WU.add(UU), () => {
                              WU.delete(UU)
                            }
                          }

                          function XU(UU) {
                            return aU.add(UU), () => {
                              aU.delete(UU)
                            }
                          }

                          function oU() {
                            lU = 0, JU = 0, qU = -1
                          }

                          function EU(UU, jU) {
                            if ("paced" === UU) return JU += jU, null;
                            if ("drawn" !== UU && "skipped" !== UU) return null;
                            const eU = jU + JU;
                            return JU = 0, eU
                          }

                          function BU(UU, jU, eU, FU) {
                            const OU = (0, nU.i)(jU),
                              pU = UU > 0 ? performance.now() : 0;
                            for (let nU = 0; nU < UU; nU++)
                              for (const UU of WU) try {
                                UU()
                              } catch (KU) {
                                FU(KU)
                              }
                            if (UU > 0 && SU(performance.now() - pU), null !== eU) {
                              for (const UU of uU) try {
                                UU(eU)
                              } catch (KU) {
                                FU(KU)
                              }
                              lU += eU
                            }
                            if ("drawn" === jU) {
                              const UU = lU;
                              lU = 0;
                              for (const jU of AU) try {
                                jU(UU)
                              } catch (KU) {
                                FU(KU)
                              }
                            }
                            for (const nU of aU) try {
                              nU(UU, OU)
                            } catch (KU) {
                              FU(KU)
                            }
                          }
                        }, 7974: (UU, jU, eU) => {
                          eU.d(jU, {
                            e: () => TU,
                            g: () => OU,
                            h: () => KU
                          });
                          var nU = eU(4301),
                            FU = eU(7981);

                          function OU(UU) {
                            let {
                              action: jU,
                              flags: eU
                            } = UU;
                            return "mid-fire" === jU && 0 !== (eU & nU.d.AltLeftClick)
                          }
                          const pU = new Set;

                          function KU(UU) {
                            return pU.add(UU), () => {
                              pU.delete(UU)
                            }
                          }

                          function TU(UU) {
                            const jU = FU.d[255 & UU];
                            if (void 0 === jU) return;
                            const eU = UU >>> 8 & 255,
                              OU = {
                                action: jU,
                                down: 0 !== (eU & nU.d.Down),
                                flags: eU,
                                press: UU >>> 16
                              };
                            for (const nU of pU) nU(OU)
                          }
                        }, 7981: (UU, jU, eU) => {
                          eU.d(jU, {
                            d: () => FU,
                            g: () => OU,
                            i: () => pU,
                            m: () => nU,
                            q: () => KU
                          });
                          const nU = {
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
                            FU = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            OU = {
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
                            pU = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            KU = [16]
                        }, 7849: (UU, jU, eU) => {
                          eU.d(jU, {
                            c: () => KU,
                            f: () => pU,
                            g: () => wU
                          });
                          var nU = eU(4301),
                            FU = eU(4307);
                          const OU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function pU(UU) {
                            return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !OU.has(UU.type))
                          }

                          function KU(UU) {
                            let jU = null;
                            const eU = eU => {
                                const FU = pU(eU);
                                FU !== jU && (jU = FU, UU(nU.j.UiCapture, nU.x.Keyboard, 0, 0, FU ? nU.x.Keyboard : 0))
                              },
                              FU = UU => {
                                eU(UU.target)
                              },
                              OU = UU => {
                                eU(UU.relatedTarget)
                              },
                              KU = () => {
                                eU(document.activeElement)
                              },
                              TU = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", FU, TU), document.addEventListener("focusout", OU, TU), document.addEventListener("keydown", KU, TU), eU(document.activeElement), () => {
                              document.removeEventListener("focusin", FU, TU), document.removeEventListener("focusout", OU, TU), document.removeEventListener("keydown", KU, TU)
                            }
                          }
                          const TU = new Map;

                          function wU(UU, jU) {
                            var eU;
                            let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            TU.set(nU, (null !== (eU = TU.get(nU)) && void 0 !== eU ? eU : 0) & ~UU | jU & UU);
                            let OU = 0;
                            for (const FU of TU.values()) OU |= FU;
                            return (0, FU.s)(UU, OU & UU)
                          }
                        }, 8063: (UU, jU, eU) => {
                          function nU(UU) {
                            return {
                              notAfter: UU
                            }
                          }
                          eU.d(jU, {
                            e: () => TU,
                            g: () => wU,
                            h: () => KU,
                            k: () => nU,
                            m: () => FU,
                            o: () => OU,
                            p: () => pU,
                            r: () => qU,
                            s: () => uU
                          });
                          const FU = nU("\\w$."),
                            OU = nU("\\w.,");

                          function pU(UU) {
                            return jU => TU(jU, UU)
                          }

                          function KU(UU) {
                            return jU => !UU.test(jU.input.slice(0, jU.index))
                          }

                          function TU(UU, jU) {
                            return UU.index > 0 && new RegExp(`[${jU}]`).test(UU.input[UU.index - 1])
                          }

                          function wU(UU, jU, eU) {
                            return function(UU) {
                              return void 0 !== UU && "function" !== typeof UU
                            }(eU) ? function(UU, jU, eU) {
                              const nU = jU.flags.replace(/[gy]/g, ""),
                                FU = new RegExp(`[^${eU}](?:${jU.source})`, `${nU}g`),
                                OU = [],
                                pU = eU => {
                                  const nU = eU.index + eU[0].length;
                                  return ("" === eU[0] ? AU(UU, jU, nU) : nU) - 1
                                },
                                KU = new RegExp(`(?:${jU.source})`, `${nU}y`).exec(UU);
                              if (KU) {
                                if (OU.push(KU), !jU.global) return OU;
                                FU.lastIndex = pU(KU)
                              }
                              for (let TU = FU.exec(UU); TU; TU = FU.exec(UU)) {
                                const eU = AU(UU, jU, TU.index) - TU.index;
                                if (TU[0] = TU[0].slice(eU), TU.index += eU, OU.push(TU), !jU.global) break;
                                FU.lastIndex = pU(TU)
                              }
                              return OU
                            }(UU, jU, eU.notAfter) : function(UU, jU, eU) {
                              const nU = new RegExp(jU.source, `${jU.flags.replace(/[gy]/g,"")}g`),
                                FU = [];
                              for (let OU = nU.exec(UU); OU; OU = nU.exec(UU))
                                if (!eU || eU(OU)) {
                                  if (FU.push(OU), !jU.global) break;
                                  "" === OU[0] && (nU.lastIndex = AU(UU, jU, nU.lastIndex))
                                } else nU.lastIndex = AU(UU, jU, OU.index);
                              return FU
                            }(UU, jU, eU)
                          }

                          function qU(UU, jU, eU, nU) {
                            let FU = "",
                              OU = 0;
                            for (const pU of wU(UU, jU, eU)) FU += UU.slice(OU, pU.index) + nU(pU), OU = pU.index + pU[0].length;
                            return FU + UU.slice(OU)
                          }

                          function uU(UU, jU, eU) {
                            const nU = [];
                            let FU = 0;
                            for (const OU of wU(UU, jU, eU)) nU.push(UU.slice(FU, OU.index)), FU = OU.index + OU[0].length;
                            return [...nU, UU.slice(FU)]
                          }

                          function AU(UU, jU, eU) {
                            var nU;
                            return eU + (jU.unicode && (null !== (nU = UU.codePointAt(eU)) && void 0 !== nU ? nU : 0) > 65535 ? 2 : 1)
                          }
                        }, 8079: (UU, jU, eU) => {
                          eU.d(jU, {
                            A: () => pU,
                            D: () => nU,
                            G: () => AU,
                            K: () => qU,
                            L: () => DU,
                            O: () => uU,
                            S: () => wU,
                            b: () => WU,
                            d: () => zU,
                            e: () => aU,
                            f: () => lU,
                            i: () => HU,
                            k: () => JU,
                            n: () => LU,
                            p: () => TU,
                            s: () => FU,
                            u: () => RU,
                            w: () => OU,
                            x: () => KU
                          });
                          const nU = ["forest", "desert", "water", "night", "cave"];
                          const FU = {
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
                            OU = ["popular", "updated", "newest"],
                            pU = 3,
                            KU = 32,
                            TU = 300;

                          function wU(UU, jU) {
                            return UU.slice(0, jU).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const qU = 64,
                            uU = 512,
                            AU = 18e5;

                          function lU(UU) {
                            const jU = UU,
                              eU = null === jU || void 0 === jU ? void 0 : jU.files;
                            return "number" === typeof(null === jU || void 0 === jU ? void 0 : jU.apiVersion) && "string" === typeof jU.name && (null === jU.author || "string" === typeof jU.author) && (void 0 === jU.keepCircleShadows || "boolean" === typeof jU.keepCircleShadows) && "object" === typeof eU && null !== eU && Object.values(eU).every((UU => "string" === typeof UU))
                          }

                          function JU(UU, jU) {
                            return {
                              apiVersion: jU.apiVersion,
                              name: UU.name,
                              author: UU.ownerName,
                              description: UU.description || null,
                              keepCircleShadows: !0 === jU.keepCircleShadows
                            }
                          }
                          const WU = "Bloxdhub",
                            aU = "https://bloxdhub.com/shaders";

                          function zU(UU) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
                          }
                          const fU = "Screenshot generation failed.",
                            tU = "Its screenshots couldn't be generated:";

                          function HU(UU) {
                            var jU;
                            return UU === fU || null !== (jU = null === UU || void 0 === UU ? void 0 : UU.startsWith(tU)) && void 0 !== jU && jU
                          }

                          function DU(UU, jU) {
                            return `shaderPacks/${UU}/${jU}.json`
                          }

                          function RU(UU, jU, eU, nU) {
                            return null === jU.renderId ? LU(UU, jU.baselineVersion, eU, nU) : `${UU}/${function(UU,jU,eU,nU){return`shaderPacks/${UU}/${jU}/${eU}-${nU}.webp`}(jU.packId,jU.renderId,eU,nU)}`
                          }

                          function LU(UU, jU, eU, nU) {
                            return `${UU}/${function(UU,jU,eU){return`shaderPacks/baseline/${UU}/${jU}-${eU}.webp`}(jU,eU,nU)}`
                          }
                        }, 8010: (UU, jU, eU) => {
                          eU.d(jU, {
                            c: () => nU
                          });
                          const nU = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 7914: UU => {
                          UU.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 7922: UU => {
                          UU.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 7917: UU => {
                          UU.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const UU in modules) Object.freeze(modules[UU]);