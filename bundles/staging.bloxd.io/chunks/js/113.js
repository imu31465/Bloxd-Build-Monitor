export const id = 113;
export const ids = [113, 132];
export const modules = {
    7684: (ww, Pw, Uw) => {
        Uw.r(Pw), Uw.d(Pw, {
          default: () => Dp
        });
        var Fw = Uw(76),
          Dw = Uw(1390),
          uw = Uw.n(Dw),
          jw = Uw(2021),
          pw = Uw(2030),
          ow = Uw(18),
          Lw = Uw(97),
          Kw = Uw(7688),
          tw = Uw(7698),
          ew = Uw(7701),
          Qw = Uw(5363),
          hw = Uw(1428);
        const Ew = "/textures/docs/icons";

        function Zw(ww) {
          let {
            name: Pw,
            isTinted: Uw,
            className: Fw,
            style: Dw
          } = ww;
          const jw = `${Ew}/${Pw}.png`;
          return Uw ? (0, hw.jsxs)("span", {
            className: uw()("DocsPixelIcon", "Tinted", Fw),
            "aria-hidden": "true",
            style: Dw,
            children: [(0, hw.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${jw}")`,
                WebkitMaskImage: `url("${jw}")`
              }
            }), (0, hw.jsx)("img", {
              src: jw,
              alt: ""
            })]
          }) : (0, hw.jsx)("img", {
            className: uw()("DocsPixelIcon", Fw),
            src: jw,
            alt: "",
            "aria-hidden": "true",
            style: Dw
          })
        }
        const gw = 1500;

        function Ww() {
          const [ww, Pw] = (0, Fw.useState)(null);
          (0, Fw.useEffect)((() => {
            if (null === ww) return;
            const Uw = setTimeout((() => {
              Pw(null)
            }), gw);
            return () => {
              clearTimeout(Uw)
            }
          }), [ww]);
          return [ww, ww => {
            (0, Qw.g)(ww).then((() => {
              Pw({
                text: ww,
                failed: !1
              })
            }), (Uw => {
              console.error("Could not copy to the clipboard", Uw), Pw({
                text: ww,
                failed: !0
              })
            }))
          }]
        }

        function nw(ww) {
          let {
            text: Pw,
            label: Uw,
            className: Fw
          } = ww;
          const [Dw, jw] = Ww(), pw = !1 === (null === Dw || void 0 === Dw ? void 0 : Dw.failed);
          return (0, hw.jsxs)("button", {
            type: "button",
            className: uw()("DocsCopyButton", Fw, {
              Copied: pw
            }),
            title: "Copy to clipboard",
            "aria-label": Uw ? void 0 : `Copy ${Pw}`,
            onClick: ww => {
              ww.stopPropagation(), jw(Pw)
            },
            children: [(0, hw.jsx)(Zw, {
              name: pw ? "check" : "copy"
            }), Uw && (0, hw.jsx)("span", {
              children: pw ? "Copied" : null !== Dw && void 0 !== Dw && Dw.failed ? "Copy failed" : Uw
            })]
          })
        }
        const sw = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          aw = new RegExp(`(?:${sw}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function Aw(ww, Pw) {
          let Uw = "",
            Fw = 0;
          for (; Fw < ww.length;) {
            var Dw;
            const uw = null !== (Dw = ww[Fw - 1]) && void 0 !== Dw ? Dw : " ",
              jw = !/[\w`#.]/.test(uw) ? lw(ww, Fw, Pw) : 0;
            jw > 0 ? (Uw += `\`${ww.slice(Fw,Fw+jw)}\``, Fw += jw) : (Uw += ww[Fw], Fw++)
          }
          return Uw
        }

        function lw(ww, Pw, Uw) {
          var Fw;
          const Dw = ww.slice(Pw),
            uw = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(Dw);
          if (uw) return uw[0].length;
          const jw = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(Dw);
          if (jw) return jw[0].length;
          aw.lastIndex = 0;
          const pw = aw.exec(Dw);
          if (pw) return pw[0].length + Hw(Dw, pw[0].length);
          const ow = /^!?([A-Za-z_]\w*)/.exec(Dw);
          if (!ow) return 0;
          const Lw = ow[1],
            Kw = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(Lw);
          let tw = ow[0].length;
          if ((Kw || /^[a-z]/.test(Lw)) && "*" === Dw[tw] && !/\w/.test(null !== (Fw = Dw[tw + 1]) && void 0 !== Fw ? Fw : "")) return tw + 1;
          const ew = /^<[\w<>, ]*>/.exec(Dw.slice(tw)),
            Qw = tw + (ew && Uw.has(Lw) ? ew[0].length : 0),
            hw = Hw(Dw, Qw);
          if (hw > 0 && (Kw || Uw.has(Lw))) tw = Qw + hw;
          else if (!Kw && ! function(ww, Pw) {
              return Pw.has(ww) && !dw.has(ww) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(ww)
            }(Lw, Uw)) return 0;
          const Ew = /^(?:\.[A-Za-z_]\w*)+/.exec(Dw.slice(tw));
          return tw + (Ew ? Ew[0].length : 0)
        }
        const dw = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function Hw(ww, Pw) {
          if ("(" !== ww[Pw]) return 0;
          let Uw = 0;
          for (let Fw = Pw; Fw < ww.length; Fw++)
            if ("(" === ww[Fw]) Uw++;
            else if (")" === ww[Fw] && (Uw--, 0 === Uw)) return Fw - Pw + 1;
          return 0
        }

        function qw(ww, Pw) {
          const Uw = [];
          let Fw = [],
            Dw = [],
            uw = !1;
          const jw = () => {
              Fw.length > 0 && (Uw.push(Aw(Fw.join(" "), Pw)), Fw = [])
            },
            pw = () => {
              Dw.length > 0 && (Uw.push(Dw.map((ww => `- ${Aw(ww,Pw)}`)).join("\n")), Dw = []), uw = !1
            };
          for (const ow of ww) {
            const ww = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(ow);
            "" === ow.trim() ? (jw(), pw()) : ow.startsWith("- ") ? (jw(), Dw.push(ow.slice(2))) : ww ? (jw(), Dw.push(`**${ww[1]}**: ${ww[2]}`)) : /^\s/.test(ow) && Dw.length > 0 ? Dw[Dw.length - 1] += ` ${ow.trim()}` : uw ? Dw.push(ow) : /^\w+:$/.test(ow) && 0 === Fw.length ? (pw(), Fw.push(ow), jw(), uw = !0) : (pw(), Fw.push(ow))
          }
          return jw(), pw(), Uw.join("\n\n")
        }
        Kw.d.registerLanguage("javascript", tw.b), Kw.d.registerLanguage("typescript", ew.e), Kw.d.registerLanguage("wgsl", (function(ww) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [ww.C_LINE_COMMENT_MODE, ww.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${sw}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const Mw = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          mw = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          fw = 24;

        function Bw(ww) {
          let {
            code: Pw,
            lang: Uw,
            compact: Dw = !1
          } = ww;
          const jw = (0, Fw.useMemo)((() => function(ww, Pw) {
              const Uw = Mw[Pw];
              return Uw ? Kw.d.highlight(ww, {
                language: Uw
              }).value : ww.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Pw, Uw)), [Pw, Uw]),
            pw = Pw.split("\n").length,
            ow = !Dw && pw > fw + 6,
            [Lw, tw] = (0, Fw.useState)(!1),
            ew = Mw[Uw];
          return (0, hw.jsxs)("div", {
            className: uw()("DocsCodeBlock", {
              Compact: Dw,
              Collapsed: ow && !Lw
            }),
            children: [!Dw && (0, hw.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, hw.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: ew ? mw[ew] : "Text"
              }), (0, hw.jsx)(nw, {
                text: Pw,
                label: "Copy"
              })]
            }), (0, hw.jsx)("pre", {
              children: (0, hw.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: jw
                }
              })
            }), ow && (0, hw.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": Lw,
              onClick: () => {
                tw(!Lw)
              },
              children: [(0, hw.jsx)(Zw, {
                name: Lw ? "chevron-up" : "chevron-down"
              }), Lw ? "Show less" : `Show all ${pw} lines`]
            })]
          })
        }
        var zw = Uw(7736);
        var Yw = Uw(7704);
        const Sw = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function iw(ww) {
          const Pw = new Map;
          let Uw, Fw = [],
            Dw = !1;
          const uw = () => {
            Uw && Pw.set(Uw.name, Uw.lines.join("\n").trimEnd())
          };
          for (const jw of ww.split("\n")) {
            const ww = jw.match(Sw);
            Dw || jw.startsWith("/*") ? (Dw || (uw(), Uw = void 0), Fw.push(jw), Dw = !jw.includes("*/")) : ww ? (uw(), Uw = {
              name: ww[1],
              lines: [...Fw, jw]
            }, Fw = []) : Uw && (jw.startsWith(" ") || jw.startsWith("\t") || /^[}\])|]/.test(jw)) ? Uw.lines.push(jw) : Uw && "" !== jw.trim() && (uw(), Uw = void 0)
          }
          return uw(), Pw
        }
        var kw = Uw(7725),
          xw = Uw(7727),
          Gw = Uw(7732);
        const vw = "# Block Textures\n\nThe 1018 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          Cw = "bloxdTextureId",
          yw = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let Rw = null;

        function Ow() {
          return Rw ??= function(ww) {
            var Pw, Uw;
            const Fw = ww.replace(/\r\n/g, "\n").split("\n"),
              Dw = Fw.findIndex((ww => ww.startsWith("|")));
            if (-1 === Dw) throw new Error("BLOCK_TEXTURES.md has no table");
            const uw = Fw.slice(0, Dw),
              jw = null === (Pw = /^# (.+)$/.exec(null !== (Uw = uw[0]) && void 0 !== Uw ? Uw : "")) || void 0 === Pw ? void 0 : Pw[1];
            if (!jw) throw new Error("BLOCK_TEXTURES.md has no title");
            const pw = Fw.slice(Dw + 2).filter((ww => ww.startsWith("|"))).map((ww => {
              var Pw;
              const Uw = yw.exec(ww);
              if (!Uw) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${ww}`);
              return {
                name: Uw[1],
                file: Uw[2],
                frames: null !== (Pw = Uw[3]) && void 0 !== Pw ? Pw : Uw[4] ? `to ${Uw[4]}` : null,
                blocks: Uw[5]
              }
            }));
            return {
              title: jw,
              intro: uw.slice(1).join("\n").trim(),
              textures: pw
            }
          }(vw), Rw
        }

        function Tw() {
          return Ow().textures
        }

        function Jw(ww) {
          return `texture-${ww.slice(Cw.length)}`
        }
        const Vw = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function rw(ww) {
          return /^fn\b/.test(ww) ? "gt" : /^struct\b/.test(ww) ? "struct" : "const"
        }
        const Iw = /^fn (bloxd\w+)\(/;

        function Xw(ww) {
          return ww.replace(/^\/\/ ?/, "")
        }

        function Nw(ww) {
          const Pw = ww.replace(/\r\n/g, "\n").split("\n"),
            Uw = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let Fw = [],
            Dw = null,
            uw = null,
            jw = -2,
            pw = 0;
          const ow = (ww, Pw, pw, ow, Lw) => {
            const Kw = Uw.declarations.at(-1);
            var tw;
            "gt" !== ww || null !== Dw || 0 !== Fw.length || "gt" !== (null === Kw || void 0 === Kw ? void 0 : Kw.kind) || !Kw.names.includes(Pw) && jw !== ow - 1 || Kw.condition !== uw ? (Uw.declarations.push({
              kind: ww,
              names: [Pw],
              doc: null !== (tw = Dw) && void 0 !== tw ? tw : [],
              notes: Fw,
              code: pw,
              condition: uw
            }), Fw = []) : (Kw.code.push(...jw === ow - 1 ? [] : [""], ...pw), Kw.names.includes(Pw) || Kw.names.push(Pw));
            Dw = null, jw = Lw
          };
          for (; pw < Pw.length;) {
            const ww = Pw[pw];
            if (ww.startsWith("//")) {
              var Lw;
              const ww = pw,
                uw = [];
              for (; pw < Pw.length && Pw[pw].startsWith("//");) uw.push(Xw(Pw[pw])), pw++;
              if (uw.every((ww => Iw.test(ww)))) {
                uw.forEach(((Pw, Uw) => {
                  ow("hook", Iw.exec(Pw)[1], [Pw], ww + Uw, ww + Uw)
                }));
                continue
              }
              const jw = null !== (Lw = Pw[pw]) && void 0 !== Lw ? Lw : "";
              "" === jw.trim() || jw.startsWith("#") ? 0 === Uw.declarations.length && 0 === Fw.length && "" === jw.trim() ? Uw.intro.push(uw) : Fw.push(uw) : Dw = uw;
              continue
            }
            if ("" === ww.trim()) {
              pw++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(ww)) {
              uw = ww.trim(), pw++;
              continue
            }
            if ("#endif" === ww.trim()) {
              uw = null, pw++;
              continue
            }
            const jw = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(ww);
            if (jw) {
              var Kw;
              Dw = jw[2] ? [jw[2]] : null !== (Kw = Dw) && void 0 !== Kw ? Kw : [], ow("define", jw[1], [`#define ${jw[1]}`], pw, pw), pw++;
              continue
            }
            const tw = Vw.exec(ww);
            if (!tw) throw new Error(`Unexpected line ${pw+1} of a kit .wgsl file: ${ww}`);
            const ew = pw,
              Qw = [ww],
              hw = !ww.endsWith("{");
            if (!hw)
              do {
                if (pw++, pw >= Pw.length) throw new Error(`${tw[1]}, from line ${ew+1}, never closes`);
                Qw.push(Pw[pw])
              } while ("}" !== Pw[pw]);
            const Ew = hw ? [ww.replace(/\s*\{ \.\.\. \}$/, "")] : Qw;
            ow(rw(ww), tw[1], Ew, ew, pw), pw++
          }
          return Uw.endNotes = Fw, Uw
        }

        function bw(ww) {
          const Pw = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ww.doc.map((ww => `// ${ww}`)) : [], ...ww.code];
          return (ww.condition ? [ww.condition, ...Pw, "#endif"] : Pw).join("\n")
        }

        function wP(ww) {
          var Pw, Uw, Fw;
          const [Dw, ...uw] = ww.split(/^(?=## )/m);
          return {
            title: null !== (Pw = null === (Uw = /^# (.+)$/m.exec(Dw)) || void 0 === Uw || null === (Fw = Uw[1]) || void 0 === Fw ? void 0 : Fw.trim()) && void 0 !== Pw ? Pw : "",
            intro: Dw.replace(/^# .+\n/m, "").trim(),
            groups: uw.map((ww => {
              var Pw;
              const Uw = ww.indexOf("\n"),
                Fw = ww.slice(3, -1 === Uw ? void 0 : Uw).trim();
              let Dw = -1 === Uw ? "" : ww.slice(Uw + 1);
              const uw = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(Dw);
              return uw && (Dw = Dw.slice(uw[0].length)), {
                heading: Fw,
                from: uw ? null !== (Pw = uw[1]) && void 0 !== Pw ? Pw : "end" : null,
                prose: Dw.trim()
              }
            }))
          }
        }

        function PP(ww) {
          var Pw;
          const {
            guide: Uw,
            declarations: Fw,
            functionNames: Dw
          } = ww, uw = ww => ww.map((ww => qw(ww, Dw))), jw = new Map;
          let pw = -1;
          for (const ew of Uw.groups) {
            if (null === ew.from || "end" === ew.from) continue;
            const ww = Fw.findIndex((ww => ww.names.includes(ew.from)));
            if (-1 === ww) throw new Error(`"${Uw.title}" starts its group "${ew.heading}" at ${ew.from}, which it doesn't show`);
            if (ww <= pw) throw new Error(`"${Uw.title}"'s group "${ew.heading}" starts before the group above it`);
            jw.set(ew.heading, ww), pw = ww
          }
          if (Fw.length > 0 && (0 === jw.size || 0 !== Math.min(...jw.values()))) throw new Error(`"${Uw.title}" has no group for ${Fw[0].names[0]}`);
          const ow = [...jw.values()].sort(((ww, Pw) => ww - Pw)),
            Lw = [];
          for (const ew of Uw.groups) {
            const Pw = [`## ${ew.heading}`];
            var Kw;
            if ("end" === ew.from) Pw.push(...uw(null !== (Kw = ww.endNotes) && void 0 !== Kw ? Kw : []));
            const Uw = jw.get(ew.heading),
              Dw = [];
            if (void 0 !== Uw) {
              const jw = ow.find((ww => ww > Uw));
              Fw.slice(Uw, jw).forEach(((Uw, Fw) => {
                var jw, pw;
                0 === Fw && Pw.push(...uw(Uw.notes), ...uw(null !== (jw = null === (pw = ww.groupNotes) || void 0 === pw ? void 0 : pw.call(ww, Uw)) && void 0 !== jw ? jw : []));
                Dw.push(UP(Uw, 0 === Fw ? [] : Uw.notes, ww))
              }))
            }
            Pw.push(ew.prose, ...Dw), Lw.push(Pw.filter(Boolean).join("\n\n"))
          }
          const tw = [Uw.intro, ...uw(null !== (Pw = ww.intro) && void 0 !== Pw ? Pw : [])];
          return [`# ${Uw.title}`, tw.filter(Boolean).join("\n\n"), ...Lw].join("\n\n") + "\n"
        }

        function UP(ww, Pw, Uw) {
          var Fw, Dw;
          const uw = null !== (Fw = null === (Dw = Uw.source) || void 0 === Dw ? void 0 : Dw.call(Uw, ww)) && void 0 !== Fw ? Fw : bw(ww),
            jw = [ww.doc, ...Pw].filter((ww => ww.length > 0)).map((ww => qw(ww, Uw.functionNames)));
          return [`### ${ww.names.join(", ")}`, `\`\`\`wgsl\n${uw}\n\`\`\``, ...jw].join("\n\n")
        }
        const FP = new WeakMap;

        function DP(ww) {
          let Pw = FP.get(ww);
          if (!Pw) {
            Pw = {
              intro: [],
              cards: []
            };
            for (const Uw of ww.blocks) "heading" === Uw.kind && 3 === Uw.level ? Pw.cards.push({
              heading: Uw,
              blocks: []
            }) : Pw.cards.length > 0 ? Pw.cards[Pw.cards.length - 1].blocks.push(Uw) : Pw.intro.push(Uw);
            FP.set(ww, Pw)
          }
          return Pw
        }

        function uP(ww, Pw, Uw) {
          return ww.toLowerCase().includes(Uw) || Pw.some((ww => (0, zw.j)(ww).toLowerCase().includes(Uw)))
        }

        function jP(ww, Pw) {
          const {
            cards: Uw
          } = DP(ww);
          return !Pw || ww.heading.text.toLowerCase().includes(Pw) ? Uw : Uw.filter((ww => uP(ww.heading.text, ww.blocks, Pw)))
        }
        const pP = "shaders",
          oP = "shaders";
        let LP = null;

        function KP() {
          return LP ??= {
            api: Nw(kw),
            wgsl: Nw(xw),
            defaultPack: Nw(Gw)
          }, LP
        }

        function tP() {
          const {
            api: ww,
            wgsl: Pw
          } = KP();
          return new Set([...ww.declarations, ...Pw.declarations].filter((ww => "gt" === ww.kind || "hook" === ww.kind)).flatMap((ww => ww.names)))
        }
        const eP = {
            define: 0,
            const: 1,
            struct: 2
          },
          QP = [{
            id: pP,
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
            build: ww => {
              const {
                api: Pw,
                defaultPack: Uw
              } = KP(), [Fw, ...Dw] = Pw.declarations.filter((ww => "hook" === ww.kind)), uw = new Map(Uw.declarations.map((ww => [ww.names[0], ww])));
              return PP({
                guide: wP(ww),
                intro: Fw.notes,
                declarations: [{
                  ...Fw,
                  notes: []
                }, ...Dw],
                functionNames: tP(),
                source: ww => {
                  const Pw = uw.get(ww.names[0]);
                  return Pw ? bw(Pw, !0) : bw(ww)
                },
                groupNotes: ww => {
                  const Pw = uw.get(ww.names[0]);
                  return Pw && Pw.notes.length > 0 ? [Pw.notes[Pw.notes.length - 1]] : []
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
            build: ww => {
              const {
                api: Pw
              } = KP();
              return PP({
                guide: wP(ww),
                declarations: Pw.declarations.filter((ww => "gt" === ww.kind)),
                intro: Pw.intro,
                functionNames: tP()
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
            build: ww => {
              const {
                api: Pw
              } = KP(), Uw = Pw.declarations.filter((ww => void 0 !== eP[ww.kind])).sort(((ww, Pw) => eP[ww.kind] - eP[Pw.kind]));
              return PP({
                guide: wP(ww),
                declarations: Uw,
                functionNames: tP()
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
            build: ww => {
              const {
                wgsl: Pw
              } = KP();
              return PP({
                guide: wP(ww),
                declarations: Pw.declarations,
                intro: Pw.intro,
                endNotes: Pw.endNotes,
                functionNames: tP()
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
                title: ww,
                intro: Pw,
                textures: Uw
              } = Ow(), Fw = new Map;
              for (const uw of Uw) {
                var Dw;
                const ww = uw.name.charAt(Cw.length).toUpperCase();
                Fw.set(ww, [...null !== (Dw = Fw.get(ww)) && void 0 !== Dw ? Dw : [], uw])
              }
              return [`# ${ww}`, Pw, ...[...Fw].map((ww => {
                let [Pw, Uw] = ww;
                return [`## ${Pw}`, "| Name | File | Blocks |\n|---|---|---|\n" + Uw.map((ww => {
                  const Pw = ww.frames ? ` (${ww.frames})` : "";
                  return `| \`${ww.name}\` | \`${ww.file}\`${Pw} | ${ww.blocks} |`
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
          hP = Object.fromEntries(QP.flatMap((ww => ww.file ? [
            [ww.file, ww.id]
          ] : []))),
          EP = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function ZP(ww) {
          return "methods" === ww || "callbacks" === ww || "settings" === ww
        }
        const gP = {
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
              setterSnippet: (ww, Pw) => `api.setClientOption(playerId, "${ww}", ${Pw})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (ww, Pw) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${ww}", ${Pw})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (ww, Pw) => `api.setMobSetting(mobId, "${ww}", ${Pw})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (ww, Pw) => `api.setVehicleSetting(vehicleId, "${ww}", ${Pw})`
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
          WP = {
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

        function nP(ww) {
          return ww.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function sP(ww) {
          let Pw = !1;
          return ww.split("\n").map((ww => (ww.startsWith("```") && (Pw = !Pw), !Pw && /^#{3,} /.test(ww) ? ww.slice(1) : ww))).join("\n")
        }

        function aP(ww) {
          return "readme" === ww ? "getting-started" : nP(ww)
        }
        const AP = "## Glossary of Referenced Types";
        const lP = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...Yw.d.flatMap((ww => {
            const Pw = {
              id: ww.id,
              slug: aP(ww.id),
              section: "codeApi",
              title: ww.title,
              markdown: ww.content,
              ...gP[ww.id]
            };
            if ("readme" === ww.id) return function(ww) {
              const Pw = ww.markdown.indexOf(AP),
                Uw = ww.markdown.indexOf("\n```", Pw),
                Fw = ww.markdown.indexOf("\n```", Uw + 1);
              if (-1 === Pw || -1 === Uw || -1 === Fw) throw new Error(`Getting started has no "${AP}" section with a code block`);
              const Dw = ww.markdown.slice(Pw + 31, Uw).trim(),
                uw = [...iw(ww.markdown.slice(ww.markdown.indexOf("\n", Uw + 1) + 1, Fw))].map((ww => {
                  let [Pw, Uw] = ww;
                  return `## ${Pw}\n\n\`\`\`ts\n${Uw}\n\`\`\`\n`
                })),
                jw = ww.markdown.slice(ww.markdown.indexOf("\n", Fw + 1) + 1);
              return [{
                ...ww,
                markdown: `${ww.markdown.slice(0,Pw)}${jw}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Dw}\n\n${uw.join("\n")}`
              }]
            }(Pw);
            if ("howTo" === ww.id) {
              const {
                parent: ww,
                guides: Uw
              } = function(ww) {
                const [Pw, ...Uw] = ww.markdown.split(/^(?=## )/m), Fw = [Pw], Dw = [];
                for (const jw of Uw) {
                  var uw;
                  const Pw = jw.indexOf("\n"),
                    Uw = jw.slice(3, Pw).trim(),
                    pw = jw.slice(Pw + 1);
                  if (!pw.includes("```")) {
                    Fw.push(jw);
                    continue
                  }
                  const ow = null !== (uw = WP[Uw]) && void 0 !== uw ? uw : {
                    icon: "lightbulb",
                    summary: `How to use ${Uw.toLowerCase()} in World Code.`
                  };
                  Dw.push({
                    section: ww.section,
                    id: `${ww.id}${Uw.split(/[^A-Za-z0-9]+/).map((ww=>ww.charAt(0).toUpperCase()+ww.slice(1))).join("")}`,
                    slug: `${ww.slug}-${nP(Uw)}`,
                    title: Uw,
                    layout: "article",
                    sourceAnchor: (0, zw.q)(Uw),
                    markdown: `# ${Uw}\n\n${sP(pw)}`,
                    ...ow
                  })
                }
                return {
                  parent: {
                    ...ww,
                    markdown: Fw.join(""),
                    childPageIds: Dw.map((ww => ww.id))
                  },
                  guides: Dw
                }
              }(Pw);
              return [ww, ...Uw]
            }
            return [Pw]
          })), ... function() {
            const ww = QP.map((ww => {
              var Pw, Uw;
              let {
                id: Fw,
                file: Dw,
                path: uw,
                source: jw,
                build: pw,
                ...ow
              } = ww;
              const Lw = function(ww) {
                  return ww.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((ww, Pw, Uw) => {
                    var Fw;
                    const Dw = null !== (Fw = hP[Pw]) && void 0 !== Fw ? Fw : EP[Pw];
                    if (!Dw) throw new Error(`A link to ${Pw}, which isn't a docs page`);
                    return `](#${Dw}${Uw?`-${Uw}`:""})`
                  }))
                }(null !== jw && void 0 !== jw ? jw : ""),
                Kw = function(ww) {
                  return ww.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${hP["BLOCK_TEXTURES.md"]})`)
                }(pw ? pw(Lw) : Lw),
                tw = null === (Pw = /^# (.+)$/m.exec(Kw)) || void 0 === Pw || null === (Uw = Pw[1]) || void 0 === Uw ? void 0 : Uw.trim();
              if (!tw) throw new Error(`The shader docs page ${Fw} has no # title`);
              return {
                id: Fw,
                slug: uw ? `${oP}/${uw}` : oP,
                title: tw,
                markdown: Kw,
                section: "shaders",
                ...ow
              }
            }));
            return ww[0].cardPageIds = ww.slice(1).map((ww => ww.id)), ww
          }()],
          dP = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...lP.filter((ww => void 0 !== ww.sourceAnchor)).map((ww => ww.id))]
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
            pageIds: lP.filter((ww => "shaders" === ww.section)).map((ww => ww.id))
          }];

        function HP(ww) {
          return lP.find((Pw => Pw.id === ww))
        }
        const qP = new Map;

        function MP(ww) {
          let Pw = qP.get(ww.id);
          return Pw || (Pw = (0, zw.v)(ww.markdown, "changelog" === ww.layout ? 3 : 2), qP.set(ww.id, Pw)), Pw
        }

        function mP(ww, Pw) {
          return MP(ww).sections.some((ww => ww.heading.anchor === Pw || ww.blocks.some((ww => "heading" === ww.kind && ww.anchor === Pw))))
        }

        function fP(ww) {
          const [Pw, ...Uw] = ww.replace(/^#/, "").split("-"), Fw = lP.find((ww => ww.id === Pw));
          if (!Fw) return null;
          const Dw = Uw.length > 0 ? (0, zw.q)(Uw.join("-")) : "";
          for (const jw of null !== (uw = Fw.childPageIds) && void 0 !== uw ? uw : []) {
            var uw;
            const ww = HP(jw);
            if (ww.sourceAnchor === Dw) return {
              page: ww,
              anchor: ""
            };
            if (mP(ww, Dw)) return {
              page: ww,
              anchor: Dw
            }
          }
          return {
            page: Fw,
            anchor: Dw
          }
        }
        const BP = {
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

        function zP(ww, Pw) {
          let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Fw = Pw.slug ? `${ww}/${Pw.slug}` : ww;
          return Uw ? `${Fw}#${Uw}` : Fw
        }
        var YP = Uw(7743);
        const SP = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          iP = new Set(["GameApi", "Console", "_TypeOf"]),
          kP = 4;

        function xP(ww) {
          let Pw = ww.length;
          for (; Pw > 0 && "" === ww[Pw - 1].trim();) Pw--;
          return ww.slice(0, Pw)
        }

        function GP(ww) {
          var Pw;
          const Uw = xP(ww);
          if (null === (Pw = Uw.at(-1)) || void 0 === Pw || !Pw.trimEnd().endsWith("*/")) return {
            lines: Uw,
            doc: ""
          };
          const Fw = Uw.findLastIndex((ww => ww.startsWith("/**")));
          return -1 === Fw ? {
            lines: Uw,
            doc: ""
          } : {
            lines: xP(Uw.slice(0, Fw)),
            doc: Uw.slice(Fw).join("\n")
          }
        }

        function vP(ww) {
          var Pw;
          const Uw = ww.split("\n"),
            Fw = Uw.flatMap(((ww, Pw) => SP.test(ww) ? [Pw] : []));
          let Dw = GP(Uw.slice(0, null !== (Pw = Fw[0]) && void 0 !== Pw ? Pw : Uw.length)).doc;
          return Fw.map(((ww, Pw) => {
            var uw;
            const jw = GP(Uw.slice(ww, null !== (uw = Fw[Pw + 1]) && void 0 !== uw ? uw : Uw.length)),
              pw = {
                name: Uw[ww].match(SP)[1],
                doc: Dw,
                lines: jw.lines
              };
            return Dw = jw.doc, pw
          }))
        }

        function CP(ww) {
          var Pw;
          const Uw = ww.match(/^readonly \[([\s\S]*)\]$/);
          return Uw ? null !== (Pw = Uw[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Pw ? Pw : [] : null
        }

        function yP(ww) {
          if (!ww.startsWith("{") || !ww.endsWith("}")) return null;
          const Pw = {
              keys: [],
              values: []
            },
            Uw = ww => {
              const Uw = ww.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Uw && (Pw.keys.push(Uw[1].startsWith('"') ? Uw[1] : `"${Uw[1]}"`), Pw.values.push(Uw[2].trim()))
            };
          let Fw = 0,
            Dw = "";
          for (const uw of ww.slice(1, -1)) "{[(".includes(uw) ? Fw++ : "}])".includes(uw) && Fw--, ";" === uw && 0 === Fw ? (Uw(Dw), Dw = "") : Dw += uw;
          return Uw(Dw), Pw
        }

        function RP(ww) {
          return ww.length > kP ? `\n\t| ${ww.join("\n\t| ")}` : ww.join(" | ")
        }

        function OP(ww, Pw) {
          const Uw = function(ww, Pw) {
            return ww.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ww, Uw) => {
              var Fw;
              const Dw = null === (Fw = Pw.get(Uw)) || void 0 === Fw ? void 0 : Fw.object;
              return Dw ? RP(Dw.values) : ww
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ww, Uw) => {
              var Fw, Dw;
              const uw = null === (Fw = Pw.get(Uw)) || void 0 === Fw || null === (Dw = Fw.object) || void 0 === Dw ? void 0 : Dw.values.map(CP);
              return null !== uw && void 0 !== uw && uw.every((ww => null !== ww)) ? RP([...new Set(uw.flat())]) : ww
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ww, Uw) => {
              var Fw;
              const Dw = null === (Fw = Pw.get(Uw)) || void 0 === Fw ? void 0 : Fw.members;
              return Dw ? RP(Dw) : ww
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((ww, Uw) => {
              var Fw;
              const Dw = null === (Fw = Pw.get(Uw)) || void 0 === Fw ? void 0 : Fw.object;
              return Dw ? RP(Dw.keys) : ww
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((ww, Uw) => {
              var Fw, Dw;
              return null !== (Fw = null === (Dw = Pw.get(Uw)) || void 0 === Dw ? void 0 : Dw.text) && void 0 !== Fw ? Fw : ww
            }))
          }(ww.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Pw);
          return [ww.doc, Uw].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function cP(ww) {
          const Pw = vP(ww),
            Uw = function(ww) {
              const Pw = new Map,
                Uw = ww.find((ww => "_TypeOf" === ww.name));
              let Fw = null;
              const Dw = () => {
                if (Fw) {
                  const ww = Fw.lines.join("\n");
                  Pw.set(Fw.name, {
                    text: ww,
                    members: CP(ww),
                    object: yP(ww)
                  })
                }
              };
              for (const uw of Uw.lines.slice(1, -1)) {
                const ww = uw.match(/^\t([\w$]+): (.+)$/);
                ww ? (Dw(), Fw = {
                  name: ww[1],
                  lines: [ww[2]]
                }) : Fw && Fw.lines.push(uw.replace(/^\t/, ""))
              }
              return Dw(), Pw
            }(Pw),
            Fw = new Map;
          for (const Dw of Pw) iP.has(Dw.name) || Fw.has(Dw.name) || Fw.set(Dw.name, OP(Dw, Uw));
          return Fw
        }
        let TP, JP, VP;

        function rP() {
          return JP ??= function(ww) {
            const Pw = vP(ww).find((ww => "GameApi" === ww.name)),
              Uw = new Map,
              Fw = Pw.lines;
            for (let uw = 0; uw < Fw.length; uw++) {
              var Dw;
              if (!Fw[uw].trimStart().startsWith("/**")) continue;
              const ww = uw;
              for (; uw < Fw.length && !Fw[uw].includes("*/");) uw++;
              const Pw = null === (Dw = Fw[uw + 1]) || void 0 === Dw ? void 0 : Dw.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Pw) continue;
              let jw = null;
              const pw = [];
              let ow = "description",
                Lw = !1;
              for (const Uw of Fw.slice(ww, uw + 1).join("\n").split("\n").map((ww => ww.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const ww = Uw.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                ww ? (jw = ww[1].trim(), ow = "deprecation") : Uw.startsWith("@") ? (ow = "otherTag", Lw = !0) : "" === Uw.trim() ? Lw || (ow = "description", pw.push(Uw)) : "deprecation" !== ow || /^[A-Z]/.test(Uw.trim()) ? "otherTag" !== ow && (ow = "description", pw.push(Uw)) : jw = `${jw} ${Uw.trim()}`.trim()
              }
              Uw.set(Pw[1], {
                deprecation: jw,
                description: pw.join("\n").trim()
              })
            }
            return Uw
          }(YP.default), JP
        }

        function IP() {
          if (!VP) {
            VP = new Map;
            for (const ww of lP) {
              const Pw = (0, zw.t)(MP(ww)).flatMap((ww => ww.blocks));
              for (const ww of (0, zw.l)(Pw))
                if ("ts" === ww.lang || "typescript" === ww.lang)
                  for (const [Pw, Uw] of iw(ww.code)) VP.set(Pw, Uw)
            }
            for (const [ww, Pw] of(TP ??= cP(YP.default), TP)) VP.has(ww) || VP.set(ww, Pw)
          }
          return VP
        }
        const XP = {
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
          NP = new Map;

        function bP() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            Pw = NP.get(ww);
          if (!Pw) {
            Pw = new Map;
            const Uw = (ww, Uw) => {
              Pw.has(ww) || Pw.set(ww, Uw)
            };
            for (const Pw of lP)
              if (Pw.section === ww)
                for (const ww of MP(Pw).sections)
                  if (ZP(Pw.layout)) Uw(ww.heading.text, {
                    pageId: Pw.id,
                    anchor: ww.heading.anchor
                  });
                  else if ("wgsl" === Pw.layout)
              for (const Fw of DP(ww).cards)
                for (const ww of Fw.heading.text.split(", ")) Uw(ww, {
                  pageId: Pw.id,
                  anchor: Fw.heading.anchor
                });
            NP.set(ww, Pw)
          }
          return Pw
        }

        function wU(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const Uw = "shaders" === Pw ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            Fw = ww.trim().match(Uw);
          return Fw ? bP(Pw).get(Fw[1]) : void 0
        }
        var PU = Uw(1621);
        const UU = (0, Fw.createContext)("/docs"),
          FU = (0, Fw.createContext)("codeApi"),
          DU = (0, Fw.createContext)(null),
          uU = (0, Fw.createContext)(!1),
          jU = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function pU(ww) {
          const Pw = ww.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Pw ? Pw[1] : null
        }

        function oU(ww) {
          let {
            colour: Pw
          } = ww;
          return (0, hw.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Pw
            },
            "aria-hidden": "true"
          })
        }

        function LU(ww) {
          const Pw = [];
          let Uw = 0;
          for (const Fw of ww.matchAll(jU)) Pw.push(ww.slice(Uw, Fw.index), (0, hw.jsx)(oU, {
            colour: Fw[0]
          }), Fw[0]), Uw = Fw.index + Fw[0].length;
          return Pw.push(ww.slice(Uw)), Pw
        }

        function KU(ww) {
          let {
            href: Pw,
            children: Uw
          } = ww;
          const Dw = (0, Fw.useContext)(UU);
          if (Pw.startsWith("#")) {
            const ww = fP(Pw);
            if (ww) return (0, hw.jsx)(jw.e, {
              to: zP(Dw, ww.page, ww.anchor),
              children: (0, hw.jsx)(uU.Provider, {
                value: !0,
                children: Uw
              })
            })
          }
          return (0, hw.jsx)("a", {
            href: Pw,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, hw.jsx)(uU.Provider, {
              value: !0,
              children: Uw
            })
          })
        }

        function tU(ww) {
          let {
            code: Pw
          } = ww;
          const Uw = (0, Fw.useContext)(UU),
            Dw = (0, Fw.useContext)(FU);
          if ((0, Fw.useContext)(uU)) return (0, hw.jsx)("code", {
            className: "DocsInlineCode",
            children: Pw
          });
          if ("codeApi" === Dw && IP().has(Pw)) return (0, hw.jsx)(EU, {
            type: Pw
          });
          const uw = wU(Pw, Dw);
          if (uw) return (0, hw.jsx)(jw.e, {
            className: "DocsInlineCode DocsSymbolLink",
            to: zP(Uw, HP(uw.pageId), uw.anchor),
            children: Pw
          });
          const pw = pU(Pw);
          return (0, hw.jsxs)("code", {
            className: "DocsInlineCode",
            children: [pw && (0, hw.jsx)(oU, {
              colour: pw
            }), Pw]
          })
        }

        function eU(ww) {
          let {
            text: Pw
          } = ww;
          const Uw = [];
          let Dw = 0;
          for (const Fw of Pw.matchAll(zw.g)) {
            Fw.index > Dw && Uw.push(...LU(Pw.slice(Dw, Fw.index)));
            const [, ww, uw, jw, pw, ow] = Fw;
            ww ? Uw.push((0, hw.jsx)(tU, {
              code: (0, zw.m)(ww, uw)
            })) : jw ? Uw.push((0, hw.jsx)("strong", {
              children: (0, hw.jsx)(eU, {
                text: jw
              })
            })) : Uw.push((0, hw.jsx)(KU, {
              href: ow,
              children: (0, hw.jsx)(eU, {
                text: pw
              })
            })), Dw = Fw.index + Fw[0].length
          }
          return Dw < Pw.length && Uw.push(...LU(Pw.slice(Dw))), (0, hw.jsx)(hw.Fragment, {
            children: Uw.map(((ww, Pw) => (0, hw.jsx)(Fw.Fragment, {
              children: ww
            }, Pw)))
          })
        }
        const QU = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          hU = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function EU(ww) {
          let {
            type: Pw
          } = ww;
          const Uw = IP(),
            Dw = [];
          for (const Fw of Pw.trim().matchAll(QU)) {
            const [ww, Pw, uw, jw, pw] = Fw;
            Pw ? Dw.push((0, hw.jsx)("span", {
              className: "DocsTypeString",
              children: ww
            })) : uw && Uw.has(uw) ? Dw.push((0, hw.jsx)(nU, {
              name: uw,
              definition: Uw.get(uw)
            })) : uw ? Dw.push((0, hw.jsx)("span", {
              className: hU.has(uw) ? "DocsTypeKeyword" : "DocsTypeName",
              children: ww
            })) : jw ? Dw.push((0, hw.jsx)("span", {
              className: "DocsTypeNumber",
              children: ww
            })) : pw ? Dw.push(" ") : Dw.push((0, hw.jsx)("span", {
              className: "DocsTypePunctuation",
              children: ww
            }))
          }
          return (0, hw.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Dw.map(((ww, Pw) => (0, hw.jsx)(Fw.Fragment, {
              children: ww
            }, Pw)))
          })
        }
        const ZU = 480,
          gU = 6;
        let WU = 0;

        function nU(ww) {
          let {
            name: Pw,
            definition: Uw
          } = ww;
          const Dw = (0, Fw.useContext)(UU),
            uw = XP[Pw],
            pw = (0, Fw.useRef)(null),
            ow = (0, Fw.useRef)(null),
            Kw = (0, Fw.useRef)(null),
            [tw, ew] = (0, Fw.useState)(!1),
            [Qw, Ew] = (0, Fw.useState)(null),
            gw = (0, Fw.useRef)(),
            Ww = (0, Fw.useContext)(DU),
            [nw] = (0, Fw.useState)((() => "DocsTypePopover-" + WU++)),
            sw = () => {
              clearTimeout(gw.current), ew(!0)
            },
            aw = () => {
              clearTimeout(gw.current), gw.current = setTimeout((() => {
                ew(!1)
              }), 120)
            };
          return (0, Fw.useEffect)((() => {
            if (!tw) return;
            const ww = ww => {
              if ("Escape" === ww.key) {
                var Pw, Uw;
                if (null !== (Pw = ow.current) && void 0 !== Pw && Pw.contains(document.activeElement)) null === (Uw = pw.current) || void 0 === Uw || Uw.focus();
                ew(!1)
              }
            };
            return document.addEventListener("keydown", ww), () => {
              document.removeEventListener("keydown", ww)
            }
          }), [tw]), (0, Fw.useEffect)((() => () => {
            clearTimeout(gw.current)
          }), []), (0, Fw.useLayoutEffect)((() => {
            if (!tw || !pw.current || !ow.current) return void Ew(null);
            const ww = pw.current.getBoundingClientRect(),
              Pw = ow.current.offsetHeight,
              Uw = Math.min(ZU, window.innerWidth - 32),
              Fw = Math.min(Math.max(16, ww.left), window.innerWidth - Uw - 16),
              Dw = ww.bottom + gU + Pw < window.innerHeight;
            Ew({
              left: Fw,
              top: Dw ? ww.bottom + gU : Math.max(16, ww.top - gU - Pw)
            })
          }), [tw]), (0, hw.jsxs)(hw.Fragment, {
            children: [(0, hw.jsx)("button", {
              type: "button",
              ref: pw,
              className: "DocsTypeLink",
              "aria-expanded": tw,
              "aria-describedby": tw ? nw : void 0,
              onMouseEnter: sw,
              onMouseLeave: aw,
              onFocus: sw,
              onBlur: aw,
              onKeyDown: ww => {
                "Tab" === ww.key && !ww.shiftKey && Kw.current && (ww.preventDefault(), Kw.current.focus())
              },
              onClick: sw,
              children: Pw
            }), tw && (0, Lw.createPortal)((0, hw.jsxs)("span", {
              ref: ow,
              id: nw,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Qw ? {
                left: Qw.left,
                top: Qw.top,
                maxWidth: ZU
              } : {
                visibility: "hidden"
              },
              onMouseEnter: sw,
              onMouseLeave: aw,
              onFocus: sw,
              onBlur: aw,
              children: [(0, hw.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, hw.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Pw
                }), uw && (0, hw.jsxs)(jw.e, {
                  ref: Kw,
                  className: "DocsTypePopoverLink",
                  to: zP(Dw, HP(uw)),
                  onClick: () => {
                    ew(!1)
                  },
                  onKeyDown: ww => {
                    if ("Tab" === ww.key) {
                      var Pw;
                      if (ww.preventDefault(), ww.shiftKey || !pw.current || ! function(ww, Pw) {
                          const Uw = [...document.querySelectorAll(PU.e)],
                            Fw = Uw.slice(Uw.indexOf(ww) + 1).find((ww => ww.getClientRects().length > 0 && !(null !== Pw && void 0 !== Pw && Pw.contains(ww))));
                          return null === Fw || void 0 === Fw || Fw.focus(), void 0 !== Fw
                        }(pw.current, ow.current)) null === (Pw = pw.current) || void 0 === Pw || Pw.focus();
                      ww.shiftKey || ew(!1)
                    }
                  },
                  children: [HP(uw).title, (0, hw.jsx)(Zw, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, hw.jsx)(Bw, {
                lang: "ts",
                code: Uw,
                compact: !0
              })]
            }), null !== Ww && void 0 !== Ww ? Ww : document.body)]
          })
        }
        var sU = Uw(958),
          aU = Uw(7745),
          AU = Uw(7748),
          lU = Uw(7755);
        const dU = {
          progressBar: {
            VU: 30,
            rU: .075,
            IU: 5,
            XU: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            NU: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            wF: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            PF: !0,
            scale: 3,
            rotation: 15,
            UF: !1
          },
          gravityBar: {
            VU: 30,
            DF: .25,
            uF: 3,
            jF: .8,
            gravity: 1,
            pF: 1.5,
            oF: 8,
            LF: 4,
            XU: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            tF: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            QF: 5,
            hF: 1200,
            EF: .15,
            ZF: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var HU = Uw(459),
          qU = Uw(2605);

        function MU(ww) {
          return ww.startsWith("fa-")
        }
        const mU = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          fU = {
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

        function BU(ww) {
          return "string" === typeof ww ? "text" : "entityName" in ww || "translationKey" in ww ? "other" : (0, HU.Ib)(ww) ? "progressBar" : (0, HU.Gb)(ww) ? "keyBinding" : "icon" in ww ? "icon" : "str" in ww && "string" === typeof ww.str ? "text" : "other"
        }
        const zU = [{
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
          YU = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...zU],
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
                options: qU.m
              },
              isRequired: !0
            }, ...zU],
            other: []
          };

        function SU(ww) {
          return "string" === typeof ww ? {
            str: ww
          } : ww
        }

        function iU(ww, Pw) {
          let Uw = SU(ww);
          for (const Fw of Pw) Uw = Uw && "object" === typeof Uw ? Uw[Fw] : void 0;
          return Uw
        }

        function kU(ww, Pw, Uw) {
          const Fw = (ww, Dw) => {
            var uw;
            const jw = Pw[Dw],
              pw = {
                ...ww
              };
            if (Dw === Pw.length - 1) return void 0 === Uw ? delete pw[jw] : pw[jw] = Uw, pw;
            const ow = Fw(null !== (uw = ww[jw]) && void 0 !== uw ? uw : {}, Dw + 1);
            return 0 === Object.keys(ow).length ? delete pw[jw] : pw[jw] = ow, pw
          };
          return function(ww) {
            const Pw = Object.keys(ww);
            return "string" === typeof ww.str && 1 === Pw.length ? ww.str : ww
          }(Fw(SU(ww), 0))
        }

        function xU(ww, Pw) {
          const Uw = BU(ww),
            Fw = YU[Uw].find((ww => ww.path.join(".") === Pw.join("."))),
            Dw = null !== Fw && void 0 !== Fw && Fw.isRequired && "other" !== Uw ? iU(fU[Uw], Pw) : void 0;
          return kU(ww, Pw, Dw)
        }

        function GU(ww) {
          switch (BU(ww)) {
            case "text":
              return String(iU(ww, ["str"]));
            case "icon":
              return String(iU(ww, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(iU(ww,["progress"])))}%`;
            case "keyBinding":
              return String(iU(ww, ["action"]));
            case "other":
              return JSON.stringify(ww)
          }
        }
        const vU = /^[A-Za-z_$][\w$]*$/;

        function CU(ww) {
          if (Array.isArray(ww)) return `[${ww.map(CU).join(", ")}]`;
          if (ww && "object" === typeof ww) {
            const Pw = Object.entries(ww).map((ww => {
              let [Pw, Uw] = ww;
              return `${vU.test(Pw)?Pw:JSON.stringify(Pw)}: ${CU(Uw)}`
            }));
            return 0 === Pw.length ? "{}" : `{ ${Pw.join(", ")} }`
          }
          return JSON.stringify(ww)
        }

        function yU(ww) {
          const Pw = ww.map(CU),
            Uw = `[${Pw.join(", ")}]`;
          return Uw.length <= 60 ? Uw : `[\n${Pw.map((ww=>`    ${ww},`)).join("\n")}\n]`
        }
        const RU = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function OU(ww) {
          let Pw = "";
          for (let Dw = 0; Dw < ww.length; Dw++) {
            const uw = ww[Dw];
            if ("\\" === uw) {
              var Uw;
              const Fw = null !== (Uw = ww[Dw + 1]) && void 0 !== Uw ? Uw : "";
              Pw += "'" === Fw ? "'" : uw + Fw, Dw++
            } else if ('"' === uw) Pw += '\\"';
            else {
              var Fw;
              Pw += null !== (Fw = RU[uw]) && void 0 !== Fw ? Fw : uw
            }
          }
          return `"${Pw}"`
        }

        function cU(ww) {
          if ("string" === typeof ww) return !0;
          if (!ww || "object" !== typeof ww || Array.isArray(ww)) return !1;
          const Pw = ww;
          return "ProgressBar" === Pw.type ? "number" === typeof Pw.progress : "StyledKeyBinding" === Pw.type ? qU.m.includes(Pw.action) : "string" === typeof Pw.icon || "string" === typeof Pw.str || "string" === typeof Pw.entityName || "string" === typeof Pw.translationKey
        }

        function TU(ww) {
          let Pw;
          try {
            Pw = function(ww) {
              let Pw = "",
                Uw = "",
                Fw = 0;
              const Dw = () => {
                Pw += Uw.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Uw = ""
              };
              for (; Fw < ww.length;) {
                const uw = ww.slice(Fw).search(/["'`]|\/\//);
                if (-1 === uw) {
                  Uw += ww.slice(Fw);
                  break
                }
                Uw += ww.slice(Fw, Fw + uw);
                const jw = Fw + uw,
                  pw = ww[jw];
                if ("/" === pw) {
                  const Pw = ww.indexOf("\n", jw);
                  Fw = -1 === Pw ? ww.length : Pw;
                  continue
                }
                if (Dw(), "`" === pw) throw new Error("Use quotes rather than template strings.");
                let ow = jw + 1;
                for (; ow < ww.length && ww[ow] !== pw;) ow += "\\" === ww[ow] ? 2 : 1;
                if (ow >= ww.length) throw new Error("A string is missing its closing quote.");
                const Lw = ww.slice(jw + 1, ow);
                Pw += OU(Lw), Fw = ow + 1
              }
              return Dw(), JSON.parse(Pw)
            }(ww.trim())
          } catch (Fw) {
            return {
              parts: null,
              error: Fw instanceof SyntaxError ? "This isn't a valid array yet." : Fw.message
            }
          }
          if (!Array.isArray(Pw)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Uw = Pw.findIndex((ww => !cU(ww)));
          return -1 !== Uw ? {
            parts: null,
            error: `Part ${Uw+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Pw,
            error: null
          }
        }
        const JU = 1 / sU.h.clientTicksPerSecond,
          VU = 700,
          rU = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          IU = {
            progressBar: dU.progressBar.NU,
            timedClick: dU.timedClick.icon,
            gravityBar: dU.gravityBar.icon,
            precisionBar: dU.precisionBar.icon,
            rhythmClick: dU.rhythmClick.icon
          };

        function XU(ww) {
          let {
            type: Pw
          } = ww;
          const [Uw, Dw] = (0, Fw.useState)("ready"), [jw, pw] = (0, Fw.useState)(1), [ow, Lw] = (0, Fw.useState)(!0), Kw = (0, Fw.useRef)(null), tw = (0, Fw.useRef)(null), ew = (0, Fw.useRef)(null), Qw = (0, Fw.useRef)(new Set), Ew = (0, Fw.useRef)(!1), gw = IU[Pw], Ww = (0, Fw.useMemo)((() => ({
            getState: () => {
              var ww, Pw;
              return null !== (ww = null === (Pw = ew.current) || void 0 === Pw ? void 0 : Pw.getState()) && void 0 !== ww ? ww : rU
            },
            onFrame: ww => (Qw.current.add(ww), () => {
              Qw.current.delete(ww)
            })
          })), []);
          (0, Fw.useEffect)((() => {
            const ww = Kw.current,
              Pw = tw.current;
            if (!ww || !Pw) return;
            const Uw = new ResizeObserver((() => {
              pw(ww.clientWidth / Math.max(1, Pw.offsetWidth))
            }));
            return Uw.observe(ww), () => {
              Uw.disconnect()
            }
          }), []), (0, Fw.useEffect)((() => {
            var ww;
            if ("playing" !== Uw) return;
            let Fw = !1;
            const uw = new lU.d[Pw](dU[Pw], (ww => {
              Fw = !0, Lw(!1), Dw(ww ? "succeeded" : "failed")
            }), (() => {}));
            ew.current = uw;
            let jw = 0,
              pw = performance.now(),
              ow = requestAnimationFrame((function ww(Pw) {
                for (jw += Math.min(.25, (Pw - pw) / 1e3), pw = Pw; jw >= JU && !Fw;) jw -= JU, uw.handleTick(JU);
                for (const Uw of Qw.current) Uw();
                Fw || (ow = requestAnimationFrame(ww))
              }));
            return null === (ww = Kw.current) || void 0 === ww || ww.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(ow), uw.tearDown(), ew.current = null, Ew.current = !1
            }
          }), [Uw, Pw]), (0, Fw.useEffect)((() => {
            if (ow) return;
            const ww = setTimeout((() => {
              Lw(!0)
            }), VU);
            return () => {
              clearTimeout(ww)
            }
          }), [ow]);
          const nw = ww => {
            var Pw;
            "playing" === Uw && Ew.current !== ww && (Ew.current = ww, null === (Pw = ew.current) || void 0 === Pw || Pw.handleMouseInput(ww))
          };
          return (0, hw.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, hw.jsxs)("div", {
              ref: Kw,
              className: uw()("DocsQteStage", {
                Playing: "playing" === Uw
              }),
              tabIndex: "playing" === Uw ? 0 : -1,
              role: "playing" === Uw ? "button" : void 0,
              "aria-label": "playing" === Uw ? `${Pw} quick time event: click or press Space` : void 0,
              onPointerDown: ww => {
                0 === ww.button && nw(!0)
              },
              onPointerUp: () => {
                nw(!1)
              },
              onPointerLeave: () => {
                nw(!1)
              },
              onPointerCancel: () => {
                nw(!1)
              },
              onKeyDown: ww => {
                "playing" !== Uw || " " !== ww.key && "Enter" !== ww.key || (ww.preventDefault(), nw(!0))
              },
              onKeyUp: ww => {
                "playing" !== Uw || " " !== ww.key && "Enter" !== ww.key || nw(!1)
              },
              children: [(0, hw.jsx)("div", {
                ref: tw,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${jw})`
                },
                children: "playing" === Uw && (0, hw.jsx)(AU.d.Provider, {
                  value: Ww,
                  children: (0, hw.jsx)(aU.d, {
                    qte: {
                      type: Pw,
                      parameters: dU[Pw]
                    }
                  })
                })
              }), "playing" !== Uw && (0, hw.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Uw && (0, hw.jsxs)("div", {
                  className: uw()("DocsQteResult", "succeeded" === Uw ? "Succeeded" : "Failed"),
                  children: [(0, hw.jsx)(Zw, {
                    name: "succeeded" === Uw ? "check" : "cross",
                    isTinted: !0
                  }), (0, hw.jsx)("span", {
                    children: "succeeded" === Uw ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, hw.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !ow,
                  onClick: () => {
                    Dw("playing")
                  },
                  children: [(0, hw.jsx)(Zw, {
                    name: "ready" === Uw ? "play" : "replay"
                  }), (0, hw.jsx)("span", {
                    children: "ready" === Uw ? `Try ${Pw}` : "Play again"
                  })]
                })]
              })]
            }), gw && !MU(gw) && (0, hw.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, hw.jsx)("code", {
                children: gw
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function NU(ww) {
          let {
            level: Pw,
            text: Uw,
            anchor: Fw,
            className: Dw
          } = ww;
          const jw = `h${Math.min(Pw,6)}`;
          return (0, hw.jsxs)(jw, {
                id: Fw,
                className: uw()("DocsHeading", Dw),
                children: [(0, hw.jsx)(eU, {
                      text: Uw
                    }), (0, hw.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${Fw}`,
                        "aria-label": `Link to ${Uw.replace(/`/g,"")}`,children:"#"})]})}function bU(ww){let{items:Pw,ordered:Uw}=ww;const Fw=Uw?"ol":"ul";return(0,hw.jsx)(Fw,{className:"DocsList",children:Pw.map(((ww,Pw)=>(0,hw.jsxs)("li",{children:[(0,hw.jsx)(eU,{text:ww.text}),ww.children.length>0&&(0,hw.jsx)(bU,{items:ww.children,ordered:Uw})]},Pw)))})}function wF(ww){const Pw=ww[0],Uw="paragraph"===(null===Pw||void 0===Pw?void 0:Pw.kind)?Pw.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Uw)?"warning":/^\*\*(tip|prefer)/.test(Uw)?"tip":"note"}function PF(ww){let{block:Pw}=ww;switch(Pw.kind){case"heading":return(0,hw.jsx)(NU,{level:Pw.level,text:Pw.text,anchor:Pw.anchor});case"paragraph":return(0,hw.jsx)("p",{children:(0,hw.jsx)(eU,{text:Pw.text})});case"code":{const ww="ts"===Pw.lang?function(ww){const Pw=ww.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Pw&&Object.hasOwn(dU,Pw[1])?Pw[1]:null}(Pw.code):null;return(0,hw.jsxs)(hw.Fragment,{children:[(0,hw.jsx)(Bw,{code:Pw.code,lang:Pw.lang}),ww&&(0,hw.jsx)(XU,{type:ww})]})}case"table":return(0,hw.jsx)("div",{className:"DocsTableScroll",children:(0,hw.jsxs)("table",{className:"DocsTable",children:[(0,hw.jsx)("thead",{children:(0,hw.jsx)("tr",{children:Pw.header.map(((ww,Pw)=>(0,hw.jsx)("th",{children:(0,hw.jsx)(eU,{text:ww})},Pw)))})}),(0,hw.jsx)("tbody",{children:Pw.rows.map(((ww,Pw)=>(0,hw.jsx)("tr",{children:ww.map(((ww,Pw)=>(0,hw.jsx)("td",{children:(0,hw.jsx)(eU,{text:ww})},Pw)))},Pw)))})]})});case"list":return(0,hw.jsx)(bU,{items:Pw.items,ordered:Pw.ordered});case"quote":return(0,hw.jsx)("aside",{className:uw()("DocsCallout",wF(Pw.blocks)),children:(0,hw.jsx)(UF,{blocks:Pw.blocks})});case"rule":return(0,hw.jsx)("hr",{className:"DocsRule"})}}function UF(ww){let{blocks:Pw}=ww;return(0,hw.jsx)(hw.Fragment,{children:Pw.map(((ww,Pw)=>(0,hw.jsx)(PF,{block:ww},Pw)))})}var FF=Uw(7713),DF=Uw(7722);function uF(ww){return"blocks"===ww||"items"===ww}const jF=new Map;function pF(ww){let Pw=jF.get(ww);return Pw||(Pw=function(ww){const Pw={entries:[],legend:[],notes:[],examples:[]};let Uw=!1;for(const uw of ww.split(/\r?\n/).slice(1)){if(uw.startsWith("#")){const ww=uw.replace(/^# ?/,""),Fw=ww.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);Fw?Pw.legend.push({code:Fw[1],meaning:Fw[2],usage:Fw[3].trim()}):/^Examples:/.test(ww.trim())?Uw=!0:Uw&&ww.trim()?Pw.examples.push(ww.trim()):ww.trim()&&!/^\s/.test(ww)&&Pw.notes.push(ww.trim());continue}const ww=uw.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var Fw,Dw;ww&&Pw.entries.push({name:ww[1],variants:null!==(Fw=null===(Dw=ww[2])||void 0===Dw?void 0:Dw.split(","))&&void 0!==Fw?Fw:[]})}return Pw}("blocks"===ww?FF:DF),jF.set(ww,Pw)),Pw}function oF(ww){let{className:Pw,value:Uw,placeholder:Fw,label:Dw,onChange:uw,count:jw,children:pw}=ww;return(0,hw.jsxs)("div",{className:Pw,children:[(0,hw.jsx)(Zw,{name:"magnifying-glass"}),(0,hw.jsx)("input",{type:"search",value:Uw,placeholder:Fw,"aria-label":Dw,onChange:ww=>{uw(ww.target.value)}}),pw,jw&&(0,hw.jsxs)("span",{className:"DocsFilterCount",children:[jw.visible," of ",jw.total]})]})}var LF=Uw(1853);function KF(ww){const Pw=ww.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Pw?Pw[2]:null}function tF(ww){return"paragraph"===ww.kind&&""===ww.text.trim()}function eF(ww){const Pw={name:ww.heading.text,description:[],params:[],returns:null};let Uw="description";for(const Dw of ww.blocks)if(!tF(Dw))if("heading"===Dw.kind&&/^Parameters:?$/.test(Dw.text))Uw="params";else if("heading"===Dw.kind&&/^Returns:?$/.test(Dw.text))Uw="returns",Pw.returns={type:"",description:[]};else if("params"!==Uw||"table"!==Dw.kind){if("returns"===Uw&&"paragraph"===Dw.kind&&""===Pw.returns.type){const ww=KF(Dw.text);if(null!==ww){Pw.returns.type=ww.replaceAll("\\|","|");continue}}"returns"===Uw?Pw.returns.description.push(Dw):Pw.description.push(Dw)}else for(const[ww,Uw,uw]of Dw.rows){var Fw;Pw.params.push({name:ww,type:null!==(Fw=KF(Uw))&&void 0!==Fw?Fw:Uw,description:null!==uw&&void 0!==uw?uw:""})}return Pw}const QF=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function hF(ww){return ww.filter((ww=>!tF(ww)))}const EF=/^[\w][\w .'&!:()-]*$/,ZF=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function gF(ww){var Pw;if("code"===ww.kind&&"text"===ww.lang){const Pw=ww.code.split("\n").map((ww=>ww.trim())).filter(Boolean);return Pw.length>0&&Pw.every((ww=>EF.test(ww)))?Pw.map((ww=>({name:ww}))):null}return"paragraph"===ww.kind&&ZF.test(ww.text.trim())?[...ww.text.matchAll(/`([ ^ `]+)` / g)].flatMap((ww => ww[1].split(/,\s*/).map((ww => ({
                              name: ww.trim()
                            }))))): "table" === ww.kind && null !== (Pw = ww.header[0]) && void 0 !== Pw && Pw.startsWith("Song") ? ww.rows.map((ww => {
                              let [Pw, Uw] = ww;
                              return {
                                name: Pw.replace(/`/g, ""),
                                caption: Uw
                              }
                            })) : null
                          }

                          function WF(ww) {
                            const Pw = [];
                            for (const Uw of ww) {
                              const ww = gF(Uw),
                                Fw = Pw.at(-1),
                                Dw = "table" === Uw.kind;
                              ww ? "names" === (null === Fw || void 0 === Fw ? void 0 : Fw.kind) && Fw.isSongs === Dw ? Fw.names.push(...ww) : Pw.push({
                                kind: "names",
                                names: ww,
                                isSongs: Dw
                              }) : Pw.push({
                                kind: "block",
                                block: Uw
                              })
                            }
                            return Pw
                          }
                          const nF = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function sF(ww, Pw) {
                            return `${nF[ww]}-${(0,zw.q)(Pw)}`
                          }
                          const aF = new WeakMap;

                          function AF(ww, Pw, Uw) {
                            let Fw = aF.get(Pw);
                            if (!Fw) {
                              Fw = new Map;
                              const Uw = new Set;
                              for (const Dw of (0, zw.t)(Pw)) {
                                const Pw = WF(hF(Dw.blocks)).map((Pw => {
                                  if ("block" === Pw.kind) return Pw;
                                  return {
                                    kind: "names",
                                    names: Pw.names.map((Pw => {
                                      var Fw, uw;
                                      const jw = sF(ww, Pw.name);
                                      let pw = jw;
                                      for (let ww = 2; Uw.has(pw); ww++) pw = `${jw}-${ww}`;
                                      return Uw.add(pw), {
                                        ...Pw,
                                        anchor: pw,
                                        heading: null !== (Fw = null === (uw = Dw.heading) || void 0 === uw ? void 0 : uw.text) && void 0 !== Fw ? Fw : ""
                                      }
                                    })),
                                    isSongs: Pw.isSongs
                                  }
                                }));
                                Fw.set(Dw.blocks, Pw)
                              }
                              aF.set(Pw, Fw)
                            }
                            const Dw = Fw.get(Uw);
                            if (!Dw) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Dw
                          }
                          const lF = "/textures/docs/skinPreviews",
                            dF = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var HF = Uw(3998),
                            qF = Uw(4014);

                          function MF(ww) {
                            return Object.hasOwn(HF.i, ww) ? HF.i[ww] : null
                          }
                          const mF = {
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
                            blendMode: qF.g.Standard
                          };

                          function fF(ww, Pw, Uw) {
                            return Pw + (Uw - Pw) * ww()
                          }

                          function BF(ww, Pw, Uw) {
                            return ww + (Pw - ww) * Uw
                          }

                          function zF(ww) {
                            return ww.length > 0 && "timeFraction" in ww[0]
                          }

                          function YF(ww, Pw) {
                            if (0 === ww.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!zF(ww.colorGradients)) {
                              const Uw = ww.colorGradients,
                                {
                                  color: Fw
                                } = Uw[Math.floor(Pw() * Uw.length) % Uw.length];
                              return [{
                                at: 0,
                                colour: [Fw[0] / 255, Fw[1] / 255, Fw[2] / 255, 1]
                              }]
                            }
                            return [...ww.colorGradients].sort(((ww, Pw) => ww.timeFraction - Pw.timeFraction)).map((ww => {
                              var Uw, Fw, Dw;
                              const uw = ww.minColor,
                                jw = null !== (Uw = ww.maxColor) && void 0 !== Uw ? Uw : uw,
                                pw = Pw(),
                                ow = [BF(uw[0], jw[0], pw) / 255, BF(uw[1], jw[1], pw) / 255, BF(uw[2], jw[2], pw) / 255, BF(null !== (Fw = uw[3]) && void 0 !== Fw ? Fw : 1, null !== (Dw = jw[3]) && void 0 !== Dw ? Dw : 1, pw)];
                              return {
                                at: ww.timeFraction,
                                colour: ow
                              }
                            }))
                          }

                          function SF(ww, Pw, Uw, Fw) {
                            const Dw = fF(Fw, ww.minEmitPower, ww.maxEmitPower),
                              uw = Pw => fF(Fw, Math.min(ww.dir1[Pw], ww.dir2[Pw]), Math.max(ww.dir1[Pw], ww.dir2[Pw])) * Dw,
                              jw = [...ww.velocityGradients].sort(((ww, Pw) => ww.timeFraction - Pw.timeFraction)).map((ww => ({
                                at: ww.timeFraction,
                                factor: fF(Fw, ww.factor, ww.factor2)
                              })));
                            return {
                              pos: [fF(Fw, Pw[0], Uw[0]), fF(Fw, Pw[1], Uw[1]), fF(Fw, Pw[2], Uw[2])],
                              dir: [uw(0), uw(1), uw(2)],
                              age: 0,
                              life: fF(Fw, ww.minLifeTime, ww.maxLifeTime),
                              size: fF(Fw, ww.minSize, ww.maxSize),
                              colours: YF(ww, Fw),
                              velocityFactors: jw
                            }
                          }

                          function iF(ww, Pw, Uw, Fw) {
                            if (Pw < ww[0].at) return Uw(Math.min(1, ww.length - 1));
                            for (let Dw = 0; Dw < ww.length - 1; Dw++)
                              if (Pw <= ww[Dw + 1].at) {
                                const uw = ww[Dw + 1].at - ww[Dw].at;
                                return Fw(Uw(Dw), Uw(Dw + 1), uw > 0 ? (Pw - ww[Dw].at) / uw : 1)
                              } return Uw(ww.length - 1)
                          }

                          function kF(ww) {
                            return iF(ww.colours, ww.age / ww.life, (Pw => ww.colours[Pw].colour), ((ww, Pw, Uw) => [BF(ww[0], Pw[0], Uw), BF(ww[1], Pw[1], Uw), BF(ww[2], Pw[2], Uw), BF(ww[3], Pw[3], Uw)]))
                          }

                          function xF(ww, Pw, Uw) {
                            if (ww.age += Uw, ww.age >= ww.life) return !1;
                            const Fw = function(ww) {
                              return 0 === ww.velocityFactors.length ? 1 : iF(ww.velocityFactors, ww.age / ww.life, (Pw => ww.velocityFactors[Pw].factor), BF)
                            }(ww) * Uw;
                            for (let uw = 0; uw < 3; uw++) {
                              var Dw;
                              ww.pos[uw] += ww.dir[uw] * Fw, ww.dir[uw] += (null !== (Dw = Pw[uw]) && void 0 !== Dw ? Dw : 0) * Uw
                            }
                            return !0
                          }

                          function GF(ww) {
                            return String(Math.round(1e6 * ww) / 1e6)
                          }

                          function vF(ww) {
                            return `[${ww.map(GF).join(", ")}]`
                          }

                          function CF(ww, Pw) {
                            const Uw = `${Pw}    `;
                            return `[\n${(zF(ww)?ww.map((ww=>{const Pw=[`${Uw}    timeFraction: ${GF(ww.timeFraction)},`,`${Uw}    minColor: ${vF(ww.minColor)},`];return ww.maxColor&&Pw.push(`${Uw}    maxColor: ${vF(ww.maxColor)},`),`${Uw}{\n${Pw.join("\n")}\n${Uw}},`})):ww.map((ww=>`
                            $ {
                              Uw
                            } {
                              color: $ {
                                vF(ww.color)
                              }
                            }, `))).join("\n")}\n${Pw}]`
                          }
                          const yF = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            RF = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const OF = .6;

                          function cF(ww, Pw) {
                            return `${Pw?"song":"sound"}:${ww}`
                          }
                          let TF = {
                              track: null,
                              volume: OF
                            },
                            JF = null,
                            VF = 0,
                            rF = 0;
                          const IF = new Set;

                          function XF(ww) {
                            TF = {
                              ...TF,
                              ...ww
                            }, IF.forEach((ww => {
                              ww()
                            }))
                          }

                          function NF(ww) {
                            TF.track && XF({
                              track: {
                                ...TF.track,
                                ...ww
                              }
                            })
                          }

                          function bF(ww) {
                            const [Pw, Uw] = (0, Fw.useState)((() => ww(TF))), Dw = (0, Fw.useRef)(ww);
                            return Dw.current = ww, (0, Fw.useEffect)((() => {
                              const ww = () => {
                                Uw((() => Dw.current(TF)))
                              };
                              return IF.add(ww), ww(), () => {
                                IF.delete(ww)
                              }
                            }), []), Pw
                          }

                          function wD() {
                            VF++;
                            const ww = JF;
                            JF = null, null === ww || void 0 === ww || ww.stop()
                          }

                          function PD(ww, Pw) {
                            let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            wD();
                            const Dw = VF,
                              {
                                track: uw
                              } = TF,
                              jw = uw && uw.name === ww && uw.isSong === Pw ? uw.duration : 0;
                            rF = Fw, XF({
                              track: {
                                name: ww,
                                isSong: Pw,
                                status: "loading",
                                duration: jw
                              }
                            }), Promise.all([Uw.e(253), Uw.e(338)]).then((() => Uw(42637))).then((Uw => {
                              let {
                                playDocsSound: uw
                              } = Uw;
                              Dw === VF && (JF = uw(ww, Pw, TF.volume, Fw, {
                                onPlay: ww => {
                                  Dw === VF && NF({
                                    status: "playing",
                                    duration: ww
                                  })
                                },
                                onEnd: ww => {
                                  var Pw, Uw;
                                  Dw === VF && (JF = null, ww ? XF({
                                    track: null
                                  }) : (rF = null !== (Pw = null === (Uw = TF.track) || void 0 === Uw ? void 0 : Uw.duration) && void 0 !== Pw ? Pw : 0, NF({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Pw => {
                              console.error(`Could not play docs sound ${ww}`, Pw), Dw === VF && XF({
                                track: null
                              })
                            }))
                          }

                          function UD() {
                            const {
                              track: ww
                            } = TF;
                            if (!ww) return;
                            if ("playing" === ww.status && JF) return rF = JF.pH(), JF.pause(), void NF({
                              status: "paused"
                            });
                            if ("loading" === ww.status) return wD(), void NF({
                              status: "paused"
                            });
                            if (JF) return void JF.resume();
                            const Pw = ww.duration > 0 && rF >= ww.duration - .05;
                            PD(ww.name, ww.isSong, Pw ? 0 : rF)
                          }

                          function FD() {
                            var ww;
                            return JF && "playing" === (null === (ww = TF.track) || void 0 === ww ? void 0 : ww.status) ? JF.pH() : rF
                          }

                          function DD(ww) {
                            var Pw;
                            null === (Pw = JF) || void 0 === Pw || Pw.setVolume(ww), XF({
                              volume: ww
                            })
                          }

                          function uD() {
                            wD(), rF = 0, XF({
                              track: null
                            })
                          }
                          const jD = (0, Fw.createContext)(null);
                          let pD = null;

                          function oD() {
                            const [ww, Pw] = (0, Fw.useState)(null);
                            return (0, Fw.useEffect)((() => {
                              let ww = !1;
                              return pD ??= Promise.all([Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(259), Uw.e(40), Uw.e(337)]).then((() => Uw(42589))), pD.then((Uw => {
                                ww || Pw(Uw)
                              }), (ww => {
                                console.error("Could not load the docs gallery's textures", ww), pD = null
                              })), () => {
                                ww = !0
                              }
                            }), []), ww
                          }
                          const LD = 24,
                            KD = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function tD(ww, Pw) {
                            const Uw = "skins" === ww ? function(ww, Pw) {
                              const Uw = dF.find((Pw => ww.startsWith(Pw.heading)));
                              return Uw ? function(ww, Pw) {
                                return `${ww}-${Pw}`
                              }(Uw.prefix, Pw) : null
                            }(Pw.heading, Pw.name) : null;
                            return null === Uw ? null : `${lF}/${Uw}.webp`
                          }

                          function eD(ww) {
                            let {
                              kind: Pw,
                              entry: Uw,
                              assets: Dw,
                              renderedUrl: jw
                            } = ww;
                            const {
                              name: pw
                            } = Uw, [ow, Lw] = (0, Fw.useState)(!1);
                            if ("icons" === Pw && MU(pw)) return (0, hw.jsx)(LF.b, {
                              className: "DocsTileIcon",
                              name: pw
                            });
                            let Kw = null;
                            var tw;
                            if ("icons" === Pw) Kw = null !== (tw = null === Dw || void 0 === Dw ? void 0 : Dw.getIngameIconUrl(pw)) && void 0 !== tw ? tw : null;
                            else if ("particles" === Pw) {
                              var ew, Qw, Ew;
                              Kw = null !== (ew = null === Dw || void 0 === Dw ? void 0 : Dw.getParticleTextureUrl(null !== (Qw = null === (Ew = MF(pw)) || void 0 === Ew ? void 0 : Ew.texture) && void 0 !== Qw ? Qw : pw)) && void 0 !== ew ? ew : null
                            } else "skins" === Pw && (Kw = null !== jw && void 0 !== jw ? jw : KD.test(pw) ? `/textures/charSkins/previews/${pw}_preview.png` : null);
                            return !Kw || ow ? (0, hw.jsx)(Zw, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Pw ? "person" : "image"
                            }) : (0, hw.jsx)("img", {
                              className: uw()("DocsTileImage", {
                                Pixelated: "skins" !== Pw
                              }),
                              src: Kw,
                              srcSet: Kw === jw ? `${Kw} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Kw}`), Lw(!0)
                              }
                            })
                          }

                          function QD(ww) {
                            let {
                              entry: Pw,
                              isSong: Uw
                            } = ww;
                            const Fw = bF((ww => {
                                let {
                                  track: Fw
                                } = ww;
                                return (null === Fw || void 0 === Fw ? void 0 : Fw.name) === Pw.name && Fw.isSong === Uw ? Fw.status : null
                              })),
                              Dw = null !== Fw && "paused" !== Fw;
                            return (0, hw.jsxs)("button", {
                              type: "button",
                              id: Pw.anchor,
                              className: uw()("DocsSoundTile", {
                                Playing: Dw
                              }),
                              "data-docs-track": cF(Pw.name, Uw),
                              "aria-label": Dw ? `Pause ${Pw.name}` : `Play ${Pw.name}`,
                              onClick: () => {
                                null !== Fw ? UD() : PD(Pw.name, Uw)
                              },
                              children: [(0, hw.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, hw.jsx)(Zw, {
                                  name: Dw ? "pause" : "play"
                                })
                              }), (0, hw.jsx)("code", {
                                className: "DocsSoundName",
                                children: Pw.name
                              }), Pw.caption && (0, hw.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Pw.caption
                              })]
                            })
                          }

                          function hD(ww) {
                            let {
                              kind: Pw,
                              names: Uw,
                              isSongs: Dw
                            } = ww;
                            const jw = oD(),
                              [pw, ow] = Ww(),
                              Lw = !1 === (null === pw || void 0 === pw ? void 0 : pw.failed) ? pw.text : null,
                              Kw = (0, Fw.useContext)(jD),
                              [tw, ew] = (0, Fw.useState)(""),
                              Qw = tw.trim().toLowerCase(),
                              Ew = Qw ? Uw.filter((ww => ww.name.toLowerCase().includes(Qw))) : Uw;
                            return (0, hw.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Uw.length > LD && (0, hw.jsx)(oF, {
                                className: "DocsGalleryFilter",
                                value: tw,
                                placeholder: `Filter ${Uw.length} names\u2026`,
                                label: "Filter names",
                                onChange: ew,
                                count: Qw ? {
                                  visible: Ew.length,
                                  total: Uw.length
                                } : null
                              }), (0, hw.jsx)("div", {
                                className: uw()("DocsGalleryGrid", `Kind-${Pw}`, {
                                  Songs: Dw
                                }),
                                children: Ew.map((ww => {
                                  if ("sounds" === Pw) return (0, hw.jsx)(QD, {
                                    entry: ww,
                                    isSong: Dw
                                  }, ww.anchor);
                                  if (Kw && "particles" === Pw && MF(ww.name)) return (0, hw.jsxs)("button", {
                                    type: "button",
                                    id: ww.anchor,
                                    className: uw()("DocsTile Previewable", {
                                      Copied: Lw === ww.name
                                    }),
                                    title: `Play "${ww.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Kw(ww.name), ow(ww.name)
                                    },
                                    children: [(0, hw.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, hw.jsx)(eD, {
                                        kind: Pw,
                                        entry: ww,
                                        assets: jw,
                                        renderedUrl: null
                                      }), (0, hw.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, hw.jsx)(Zw, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, hw.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Lw === ww.name ? "Copied!" : ww.name
                                    })]
                                  }, ww.anchor);
                                  const Uw = tD(Pw, ww);
                                  return (0, hw.jsxs)("button", {
                                    type: "button",
                                    id: ww.anchor,
                                    className: uw()("DocsTile", {
                                      Copied: Lw === ww.name
                                    }),
                                    title: `Copy "${ww.name}"`,
                                    onClick: () => {
                                      ow(ww.name)
                                    },
                                    children: [(0, hw.jsx)("span", {
                                      className: uw()("DocsTilePreview", {
                                        Rendered: null !== Uw
                                      }),
                                      children: (0, hw.jsx)(eD, {
                                        kind: Pw,
                                        entry: ww,
                                        assets: jw,
                                        renderedUrl: Uw
                                      })
                                    }), (0, hw.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Lw === ww.name ? "Copied!" : ww.name
                                    })]
                                  }, ww.anchor)
                                }))
                              })]
                            })
                          }

                          function ED(ww) {
                            let {
                              kind: Pw,
                              content: Uw,
                              blocks: Fw
                            } = ww;
                            return (0, hw.jsx)(hw.Fragment, {
                              children: AF(Pw, Uw, Fw).map(((ww, Uw) => "block" === ww.kind ? (0, hw.jsx)(PF, {
                                block: ww.block
                              }, Uw) : (0, hw.jsx)(hD, {
                                kind: Pw,
                                names: ww.names,
                                isSongs: ww.isSongs
                              }, Uw)))
                            })
                          }
                          const ZD = [{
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

                          function gD(ww) {
                            let {
                              cards: Pw = ZD,
                              label: Uw = "Start here"
                            } = ww;
                            const Dw = (0, Fw.useContext)(UU);
                            return (0, hw.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Uw,
                              children: Pw.map((ww => {
                                let {
                                  pageId: Pw,
                                  countNoun: Uw
                                } = ww;
                                const Fw = HP(Pw);
                                return (0, hw.jsxs)(jw.e, {
                                  to: zP(Dw, Fw),
                                  className: "DocsLandingCard",
                                  children: [(0, hw.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, hw.jsx)(Zw, {
                                      name: Fw.icon
                                    })
                                  }), (0, hw.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: Fw.title
                                  }), (0, hw.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: Fw.summary
                                  }), Uw && (0, hw.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [MP(Fw).sections.length, " ", Uw]
                                  })]
                                }, Pw)
                              }))
                            })
                          }

                          function WD(ww, Pw, Uw) {
                            const Dw = (0, pw.t)(),
                              [uw, jw] = (0, Fw.useState)(""),
                              [ow, Lw] = (0, Fw.useState)(null),
                              Kw = (0, Fw.useRef)(null);
                            return (0, Fw.useEffect)((() => {
                              const Fw = (0, zw.n)(Dw.hash),
                                uw = ww.find((ww => Pw(ww) === Fw));
                              if (void 0 !== uw) Kw.current = uw, jw(uw), null === Uw || void 0 === Uw || Uw(), Lw(uw);
                              else if (null !== Kw.current) {
                                const ww = Kw.current;
                                Kw.current = null, jw((Pw => Pw === ww ? "" : Pw)), Lw(null)
                              }
                            }), [ww, Pw, Uw, Dw.hash, Dw.key]), (0, Fw.useEffect)((() => {
                              var ww;
                              null !== ow && (null === (ww = document.getElementById(Pw(ow))) || void 0 === ww || ww.scrollIntoView({
                                block: "center"
                              }))
                            }), [Pw, ow]), {
                              filter: uw,
                              setFilter: jw,
                              targetName: ow
                            }
                          }
                          const nD = 240;

                          function sD(ww) {
                            let {
                              faces: Pw
                            } = ww;
                            return (0, hw.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, hw.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Pw.top}")`
                                }
                              }), (0, hw.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Pw.left}")`
                                }
                              }), (0, hw.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Pw.right}")`
                                }
                              })]
                            })
                          }

                          function aD(ww) {
                            let {
                              src: Pw
                            } = ww;
                            const [Uw, Dw] = (0, Fw.useState)(!1);
                            return Uw ? null : (0, hw.jsx)("img", {
                              src: Pw,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Pw}`), Dw(!0)
                              }
                            })
                          }

                          function AD(ww) {
                            let {
                              kind: Pw
                            } = ww;
                            const Uw = pF(Pw),
                              Dw = oD(),
                              [jw, pw] = (0, Fw.useState)(null),
                              [ow, Lw] = (0, Fw.useState)(nD),
                              Kw = (0, Fw.useMemo)((() => Uw.entries.map((ww => ww.name))), [Uw]),
                              tw = (0, Fw.useCallback)((ww => sF(Pw, ww)), [Pw]),
                              ew = (0, Fw.useCallback)((() => {
                                pw(null)
                              }), []),
                              {
                                filter: Qw,
                                setFilter: Ew,
                                targetName: gw
                              } = WD(Kw, tw, ew),
                              Ww = Qw.trim().toLowerCase(),
                              sw = Uw.entries.filter((ww => (!Ww || ww.name.toLowerCase().includes(Ww)) && (!jw || ww.variants.includes(jw))));
                            return (0, hw.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Uw.notes.length > 0 && (0, hw.jsx)("div", {
                                className: "DocsProse",
                                children: Uw.notes.map((ww => (0, hw.jsx)("p", {
                                  children: ww
                                }, ww)))
                              }), Uw.legend.length > 0 && (0, hw.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, hw.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, hw.jsx)("thead", {
                                    children: (0, hw.jsxs)("tr", {
                                      children: [(0, hw.jsx)("th", {
                                        children: "Code"
                                      }), (0, hw.jsx)("th", {
                                        children: "Variant"
                                      }), (0, hw.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, hw.jsx)("tbody", {
                                    children: Uw.legend.map((ww => (0, hw.jsxs)("tr", {
                                      children: [(0, hw.jsx)("td", {
                                        children: (0, hw.jsx)("button", {
                                          type: "button",
                                          className: uw()("DocsVariantChip", {
                                            Active: jw === ww.code
                                          }),
                                          "aria-pressed": jw === ww.code,
                                          title: `Show only ${Pw} with ${ww.meaning} variants`,
                                          onClick: () => {
                                            pw(jw === ww.code ? null : ww.code)
                                          },
                                          children: ww.code
                                        })
                                      }), (0, hw.jsx)("td", {
                                        children: ww.meaning
                                      }), (0, hw.jsx)("td", {
                                        children: (0, hw.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: ww.usage
                                        })
                                      })]
                                    }, ww.code)))
                                  })]
                                })
                              }), Uw.examples.length > 0 && (0, hw.jsx)(Bw, {
                                lang: "text",
                                code: Uw.examples.join("\n")
                              }), (0, hw.jsx)(oF, {
                                className: "DocsFilterBar",
                                value: Qw,
                                placeholder: `Search ${Uw.entries.length} ${Pw}\u2026`,
                                label: `Search ${Pw}`,
                                onChange: ww => {
                                  Ew(ww), Lw(nD)
                                },
                                count: Ww || jw ? {
                                  visible: sw.length,
                                  total: Uw.entries.length
                                } : null,
                                children: jw && (0, hw.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    pw(null)
                                  },
                                  children: [jw, " ", (0, hw.jsx)(Zw, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, hw.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: sw.slice(0, ow).map((ww => {
                                  const Uw = "blocks" === Pw ? null === Dw || void 0 === Dw ? void 0 : Dw.getBlockFaces(ww.name) : null,
                                    Fw = Dw && !Uw ? Dw.getItemTextureUrl(ww.name) : null;
                                  return (0, hw.jsxs)("div", {
                                    id: sF(Pw, ww.name),
                                    className: uw()("DocsCatalogueTile", {
                                      Linked: ww.name === gw
                                    }),
                                    children: [(0, hw.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Uw && (0, hw.jsx)(sD, {
                                        faces: Uw
                                      }), Fw && (0, hw.jsx)(aD, {
                                        src: Fw
                                      })]
                                    }), (0, hw.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: ww.name
                                    }), ww.variants.length > 0 && (0, hw.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: ww.variants.map((ww => (0, hw.jsx)("span", {
                                        children: ww
                                      }, ww)))
                                    }), (0, hw.jsx)(nw, {
                                      text: ww.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ww.name)
                                }))
                              }), sw.length > ow && (0, hw.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Lw(sw.length)
                                },
                                children: ["Show all ", sw.length]
                              }), 0 === sw.length && (0, hw.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Pw, " match."]
                              })]
                            })
                          }
                          var lD = Uw(2097),
                            dD = Uw(830);
                          const HD = .95 * lD.e;

                          function qD(ww) {
                            return /^\s*```/.test(ww)
                          }

                          function MD(ww, Pw) {
                            const Uw = [
                              []
                            ];
                            let Fw = !1;
                            for (const Dw of ww.split("\n")) !Fw && Pw(Dw) && Uw.at(-1).length > 0 && Uw.push([]), qD(Dw) && (Fw = !Fw), Uw.at(-1).push(Dw);
                            return Uw.map((ww => ww.join("\n").trim())).filter(Boolean)
                          }

                          function mD(ww, Pw) {
                            const Uw = `${"#".repeat(Pw)} `,
                              Fw = [];
                            let Dw = !1;
                            for (const uw of ww.split("\n")) qD(uw) ? Dw = !Dw : !Dw && uw.startsWith(Uw) && Fw.push(uw.slice(Uw.length).trim());
                            return Fw
                          }

                          function fD(ww) {
                            return ww.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class BD {
                            constructor(ww, Pw) {
                              this.origin = Pw, this.pages = void 0, this.partPaths = new Map;
                              const Uw = ww.map((ww => {
                                const Pw = Pw => this.resolveLinks(ww, Pw).length,
                                  Uw = function(ww, Pw) {
                                    const Uw = ww.map((ww => Pw(ww.markdown) + 2)),
                                      Fw = Uw.reduce(((ww, Pw) => ww + Pw), 0),
                                      Dw = Fw / Math.ceil(Fw / HD),
                                      uw = [];
                                    let jw = 0;
                                    return ww.forEach(((ww, Pw) => {
                                      const Fw = Uw[Pw];
                                      (0 === uw.length || jw + Fw > HD || jw + Fw / 2 > Dw) && (uw.push([]), jw = 0), uw.at(-1).push(ww), jw += Fw
                                    })), uw
                                  }(function(ww, Pw) {
                                    return MD(ww, (ww => ww.startsWith("## "))).flatMap((ww => {
                                      var Uw;
                                      const Fw = null !== (Uw = mD(ww, 2)[0]) && void 0 !== Uw ? Uw : "";
                                      if (Pw(ww) <= HD) return [{
                                        markdown: ww,
                                        section: Fw
                                      }];
                                      let Dw = !1,
                                        uw = "";
                                      return MD(ww, (ww => {
                                        const Pw = Dw && "" !== ww.trim();
                                        return Dw = "" === ww.trim(), Pw
                                      })).map((ww => {
                                        var Pw;
                                        const Uw = mD(ww, 3),
                                          Dw = ww.startsWith("### ") ? Uw[0] : uw;
                                        return uw = null !== (Pw = Uw.at(-1)) && void 0 !== Pw ? Pw : uw, {
                                          markdown: ww,
                                          section: Fw || Dw
                                        }
                                      }))
                                    }))
                                  }(fD(ww), Pw), Pw);
                                return {
                                  page: ww,
                                  groups: Uw.length > 1 ? Uw : []
                                }
                              }));
                              for (const {
                                  page: Fw,
                                  groups: Dw
                                }
                                of Uw) Dw.forEach(((ww, Pw) => {
                                const Uw = (0, lD.v)(Fw.slug, Pw);
                                for (const Dw of ww.flatMap((ww => [...mD(ww.markdown, 2), ...mD(ww.markdown, 3)]))) {
                                  const ww = `${Fw.id}#${(0,zw.q)(Dw)}`;
                                  this.partPaths.has(ww) || this.partPaths.set(ww, Uw)
                                }
                              }));
                              this.pages = Uw.map((ww => {
                                let {
                                  page: Pw,
                                  groups: Uw
                                } = ww;
                                return {
                                  page: Pw,
                                  path: (0, lD.t)(Pw.slug),
                                  markdown: `# ${Pw.title}\n\n${this.resolveLinks(Pw,fD(Pw))}\n`,
                                  parts: Uw.map(((ww, Fw) => this.renderPart(Pw, ww, Fw, Uw.length)))
                                }
                              }))
                            }
                            url(ww) {
                              return `${this.origin}${ww}`
                            }
                            getPage(ww) {
                              return this.pages.find((Pw => Pw.page.id === ww))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((ww => (ww.parts.length > 0 ? ww.parts : [{
                                path: ww.path,
                                label: "",
                                markdown: ww.markdown
                              }]).filter((ww => ww.markdown.length > lD.e))))
                            }
                            markdownUrl(ww, Pw) {
                              const Uw = Pw && this.partPaths.get(`${ww.id}#${Pw}`) || (0, lD.t)(ww.slug);
                              return this.url(Pw ? `${Uw}#${Pw}` : Uw)
                            }
                            resolveLinks(ww, Pw) {
                              return Pw.replace(/\]\((#[^)]+)\)/g, ((Pw, Uw) => {
                                var Fw;
                                const Dw = null !== (Fw = fP(Uw)) && void 0 !== Fw ? Fw : this.samePageTarget(ww, Uw);
                                return Dw ? `](${this.markdownUrl(Dw.page,Dw.anchor)})` : Pw
                              }))
                            }
                            samePageTarget(ww, Pw) {
                              const Uw = (0, zw.q)(Pw.slice(1));
                              return mP(ww, Uw) ? {
                                page: ww,
                                anchor: Uw
                              } : null
                            }
                            renderPart(ww, Pw, Uw, Fw) {
                              const Dw = function(ww) {
                                  const Pw = ww.map((ww => ww.section)).filter(Boolean);
                                  if (0 === Pw.length) return "";
                                  const Uw = Pw[0],
                                    Fw = Pw.at(-1);
                                  return Uw === Fw ? Uw : `${Uw} to ${Fw}`
                                }(Pw),
                                uw = Pw.map((ww => ww.markdown)).join("\n\n"),
                                jw = Dw ? `It covers ${Dw}. ` : "",
                                pw = `Part ${Uw+1} of ${Fw} of [${ww.title}](${this.url((0,lD.t)(ww.slug))}). ${jw}[llms.txt](${this.url(lD.i)}) lists every part.`;
                              return {
                                path: (0, lD.v)(ww.slug, Uw),
                                label: Dw,
                                markdown: `# ${ww.title}, part ${Uw+1} of ${Fw}\n\n${pw}\n\n${this.resolveLinks(ww,uw)}\n`
                              }
                            }
                            llmsTxt(ww) {
                              const Pw = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${zD(lD.e)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Uw of dP) {
                                Pw.push("", `## ${Uw.title}`, "");
                                for (const ww of Uw.pageIds) {
                                  const Uw = this.getPage(ww),
                                    {
                                      page: Fw,
                                      parts: Dw
                                    } = Uw,
                                    uw = `About ${zD(Uw.markdown.length)} tokens${Dw.length>0?`, in ${Dw.length} parts:`:"."}`;
                                  Pw.push(`- [${Fw.title}](${this.url(Uw.path)}): ${Fw.summary} ${uw}`), Dw.forEach(((ww, Uw) => {
                                    Pw.push(`  - [Part ${Uw+1}${ww.label?`: ${ww.label}`:""}](${this.url(ww.path)})`)
                                  }))
                                }
                              }
                              return Pw.push("", "## Optional", "", `- [Every page in one file](${this.url(lD.f)}): About ${zD(ww.length)} tokens, for a model with a large context window.`, ""), Pw.join("\n")
                            }
                            llmsFullTxt() {
                              return dP.flatMap((ww => ww.pageIds.map((ww => this.getPage(ww).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const ww = this.llmsFullTxt(),
                                Pw = this.llmsTxt(ww),
                                Uw = new Map([
                                  [lD.n, Pw],
                                  [lD.i, Pw],
                                  [lD.f, ww]
                                ]);
                              for (const Fw of this.pages) {
                                Uw.set(Fw.path, Fw.markdown);
                                for (const ww of Fw.parts) Uw.set(ww.path, ww.markdown)
                              }
                              return Uw
                            }
                          }

                          function zD(ww) {
                            return `${Math.max(1,Math.round(ww/4e3))}K`
                          }
                          let YD = null;

                          function SD() {
                            return YD ??= new BD(lP, dD.c), YD
                          }
                          var iD = Uw(7804);
                          const kD = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: iD.m
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: pP,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${lD.j} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function xD(ww, Pw) {
                            const Uw = new Set;
                            return dP.flatMap((Fw => {
                              if (Fw.section === ww) return [{
                                key: Fw.title,
                                title: Fw.title,
                                links: Fw.pageIds.map((ww => ({
                                  pageId: ww
                                })))
                              }];
                              const Dw = kD[Fw.section];
                              return Uw.has(Fw.section) || Pw && !Dw.inStudio ? [] : (Uw.add(Fw.section), [{
                                key: Fw.section,
                                title: Dw.groupTitle,
                                links: [{
                                  pageId: Dw.landingPageId,
                                  label: Dw.linkTitle
                                }]
                              }])
                            }))
                          }
                          const GD = [iD.f, iD.p];

                          function vD(ww) {
                            return SD().getPage(ww.id).parts.length > 0 ? `Read ${lD.j}, then the parts of ${kD[ww.section].promptOwner} ${ww.title} page it lists, so I can ask questions about it.` : `Read ${dD.c}${(0,lD.t)(ww.slug)} so I can ask questions about it. ${kD[ww.section].promptIndex}`
                          }

                          function CD(ww) {
                            let {
                              page: Pw
                            } = ww;
                            const [Uw, Fw] = Ww();
                            return (0, hw.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, hw.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  Fw(SD().getPage(Pw.id).markdown)
                                },
                                children: [(0, hw.jsx)(Zw, {
                                  name: !1 === (null === Uw || void 0 === Uw ? void 0 : Uw.failed) ? "check" : "copy"
                                }), (0, hw.jsx)("span", {
                                  children: Uw ? Uw.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), GD.map((ww => (0, hw.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, iD.d)(ww, vD(Pw)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, hw.jsx)(Zw, {
                                  name: "external-link"
                                }), (0, hw.jsxs)("span", {
                                  children: ["Open in ", ww.name]
                                })]
                              }, ww.name)))]
                            })
                          }
                          var yD = Uw(7811);

                          function RD(ww) {
                            let {
                              label: Pw,
                              min: Uw,
                              max: Fw,
                              step: Dw,
                              low: uw,
                              high: jw,
                              onChange: pw
                            } = ww;
                            return (0, hw.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, hw.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, hw.jsx)("span", {
                                  children: Pw
                                }), (0, hw.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: uw === jw ? uw : `${uw}\u2013${jw}`
                                })]
                              }), (0, hw.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, hw.jsx)("input", {
                                  type: "range",
                                  min: Uw,
                                  max: Fw,
                                  step: Dw,
                                  value: Math.min(Fw, uw),
                                  "aria-label": `Minimum ${Pw.toLowerCase()}`,
                                  onChange: ww => {
                                    const Pw = Number(ww.target.value);
                                    pw(Pw, Math.max(Pw, jw))
                                  }
                                }), (0, hw.jsx)("input", {
                                  type: "range",
                                  min: Uw,
                                  max: Fw,
                                  step: Dw,
                                  value: Math.min(Fw, jw),
                                  "aria-label": `Maximum ${Pw.toLowerCase()}`,
                                  onChange: ww => {
                                    const Pw = Number(ww.target.value);
                                    pw(Math.min(Pw, uw), Pw)
                                  }
                                })]
                              })]
                            })
                          }

                          function OD(ww) {
                            let {
                              label: Pw,
                              min: Uw,
                              max: Fw,
                              step: Dw,
                              value: uw,
                              onChange: jw,
                              format: pw = String
                            } = ww;
                            return (0, hw.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, hw.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, hw.jsx)("span", {
                                  children: Pw
                                }), (0, hw.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: pw(uw)
                                })]
                              }), (0, hw.jsx)("input", {
                                type: "range",
                                min: Uw,
                                max: Fw,
                                step: Dw,
                                value: Math.min(Fw, Math.max(Uw, uw)),
                                "aria-label": Pw,
                                onChange: ww => {
                                  jw(Number(ww.target.value))
                                }
                              })]
                            })
                          }

                          function cD(ww) {
                            let {
                              opts: Pw,
                              onChange: Uw
                            } = ww;
                            const Fw = Pw.colorGradients;
                            if (!zF(Fw)) return (0, hw.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, hw.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, hw.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, hw.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: Fw.map(((ww, Pw) => (0, hw.jsx)("input", {
                                  type: "color",
                                  value: (0, yD.h)(ww.color),
                                  "aria-label": `Colour ${Pw+1}`,
                                  onChange: ww => {
                                    const Dw = [...Fw];
                                    Dw[Pw] = {
                                      color: (0, yD.e)(ww.target.value)
                                    }, Uw(Dw)
                                  }
                                }, Pw)))
                              })]
                            });
                            const Dw = (ww, Pw) => {
                              const Dw = [...Fw];
                              Dw[ww] = Pw, Uw(Dw)
                            };
                            return (0, hw.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, hw.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, hw.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, hw.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), Fw.map(((ww, Pw) => {
                                var Uw;
                                const Fw = null !== (Uw = ww.maxColor) && void 0 !== Uw ? Uw : ww.minColor;
                                return (0, hw.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, hw.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * ww.timeFraction), "%"]
                                  }), (0, hw.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,yD.h)(ww.minColor)}, ${(0,yD.h)(Fw)})`
                                    }
                                  }), (0, hw.jsx)("input", {
                                    type: "color",
                                    value: (0, yD.h)(ww.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*ww.timeFraction)}%`,
                                    onChange: Uw => {
                                      Dw(Pw, {
                                        ...ww,
                                        minColor: [...(0, yD.e)(Uw.target.value), ww.minColor[3]]
                                      })
                                    }
                                  }), (0, hw.jsx)("input", {
                                    type: "color",
                                    value: (0, yD.h)(Fw),
                                    "aria-label": `Maximum colour at ${Math.round(100*ww.timeFraction)}%`,
                                    onChange: Uw => {
                                      Dw(Pw, {
                                        ...ww,
                                        maxColor: [...(0, yD.e)(Uw.target.value), Fw[3]]
                                      })
                                    }
                                  })]
                                }, Pw)
                              }))]
                            })
                          }
                          const TD = [-.5, -.5, -.5],
                            JD = [.5, .5, .5],
                            VD = [0, 1, 2, 3, 4, 5, 6, 7].map((ww => [1 & ww ? JD[0] : TD[0], 2 & ww ? JD[1] : TD[1], 4 & ww ? JD[2] : TD[2]]));class rD {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(ww, Pw, Uw, Fw) {
                              const Dw = Math.round(31 * Pw),
                                uw = Math.round(31 * Uw),
                                jw = Math.round(31 * Fw),
                                pw = `${Dw}|${uw}|${jw}`;
                              let ow = this.tints.get(ww);
                              (!ow || ow.size > 2e3) && (ow = new Map, this.tints.set(ww, ow));
                              let Lw = ow.get(pw);
                              if (Lw) return Lw;
                              Lw = document.createElement("canvas"), Lw.width = ww.naturalWidth || 16, Lw.height = ww.naturalHeight || 16;
                              const Kw = Lw.getContext("2d");
                              return Kw ? (Kw.imageSmoothingEnabled = !1, Kw.drawImage(ww, 0, 0, Lw.width, Lw.height), Kw.globalCompositeOperation = "multiply", Kw.fillStyle = `rgb(${Dw/31*255}, ${uw/31*255}, ${jw/31*255})`, Kw.fillRect(0, 0, Lw.width, Lw.height), Kw.globalCompositeOperation = "destination-in", Kw.drawImage(ww, 0, 0, Lw.width, Lw.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), ow.set(pw, Lw), Lw
                            }
                          }

                          function ID(ww) {
                            let {
                              opts: Pw,
                              textureUrl: Uw,
                              burst: Dw,
                              paused: uw
                            } = ww;
                            const jw = (0, Fw.useRef)(null),
                              pw = (0, Fw.useRef)(Pw);
                            pw.current = Pw;
                            const ow = (0, Fw.useRef)(uw);
                            ow.current = uw;
                            const Lw = (0, Fw.useRef)(null),
                              Kw = (0, Fw.useRef)(null),
                              tw = (0, Fw.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(ww) {
                                let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Uw = [-.5, -.5, -.5],
                                  Fw = [.5, .5, .5];
                                let Dw = .5;
                                for (let uw = 0; uw < 40; uw++) {
                                  const uw = SF(ww, Uw, Fw, Pw),
                                    jw = Math.max(uw.life / 30, .001);
                                  for (; xF(uw, ww.gravity, jw);) Dw = Math.max(Dw, Math.hypot(uw.pos[0], uw.pos[1], uw.pos[2]) + uw.size / 2)
                                }
                                return Dw
                              }(Pw)))), [Pw]),
                              ew = (0, Fw.useRef)(tw);
                            return ew.current = tw, (0, Fw.useEffect)((() => {
                              if (Lw.current = null, !Uw) return;
                              const ww = new Image;
                              let Pw = !1;
                              return ww.onload = () => {
                                Pw || (Lw.current = ww)
                              }, ww.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Uw}`)
                              }, ww.src = Uw, () => {
                                Pw = !0
                              }
                            }), [Uw]), (0, Fw.useEffect)((() => {
                              var ww;
                              null === (ww = Kw.current) || void 0 === ww || ww.call(Kw)
                            }), [Pw, Dw]), (0, Fw.useEffect)((() => {
                              const ww = jw.current,
                                Pw = null === ww || void 0 === ww ? void 0 : ww.getContext("2d");
                              if (!ww || !Pw) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Uw = new rD;
                              let Fw = [],
                                Dw = 0,
                                uw = -.7,
                                tw = ew.current,
                                Qw = performance.now(),
                                hw = 0,
                                Ew = !0,
                                Zw = null;
                              const gw = () => {
                                const ww = pw.current,
                                  Pw = Math.min(400, Math.max(0, Math.ceil(ww.manualEmitCount)));
                                Fw = [];
                                for (let Uw = 0; Uw < Pw; Uw++) Fw.push(SF(ww, TD, JD, Math.random));
                                Dw = 0
                              };
                              Kw.current = gw, gw();
                              const Ww = jw => {
                                hw = requestAnimationFrame(Ww);
                                const Kw = Math.min(.05, (jw - Qw) / 1e3);
                                if (Qw = jw, !Ew) return;
                                const nw = window.devicePixelRatio || 1,
                                  sw = Math.round(ww.clientWidth * nw),
                                  aw = Math.round(ww.clientHeight * nw);
                                if (0 === sw || 0 === aw) return;
                                ww.width === sw && ww.height === aw || (ww.width = sw, ww.height = aw);
                                const Aw = pw.current;
                                null === Zw && (uw += .18 * Kw), tw += (ew.current - tw) * Math.min(1, 4 * Kw);
                                const lw = .6 * Kw;
                                Fw = Fw.filter((ww => xF(ww, Aw.gravity, lw))), 0 !== Fw.length || ow.current || (Dw += Kw, Dw > .6 && gw());
                                const dw = function(ww, Pw, Uw, Fw) {
                                  const Dw = 3.2 * Fw,
                                    uw = .44 * Math.min(ww, Pw) * Dw / Fw,
                                    jw = Math.cos(Uw),
                                    pw = Math.sin(Uw),
                                    ow = Math.cos(.42),
                                    Lw = Math.sin(.42);
                                  return (Uw, Fw, Kw) => {
                                    const tw = Uw * pw + Kw * jw,
                                      ew = Dw - (Fw * Lw + tw * ow);
                                    if (ew < .05) return null;
                                    const Qw = uw / ew;
                                    return {
                                      x: ww / 2 + (Uw * jw - Kw * pw) * Qw,
                                      y: Pw / 2 - (Fw * ow - tw * Lw) * Qw,
                                      scale: Qw,
                                      depth: ew
                                    }
                                  }
                                }(sw, aw, uw, tw);
                                ! function(ww, Pw, Uw, Fw, Dw) {
                                  const uw = ww.createLinearGradient(0, 0, 0, Uw);
                                  uw.addColorStop(0, "#23262d"), uw.addColorStop(1, "#16181c"), ww.globalCompositeOperation = "source-over", ww.globalAlpha = 1, ww.fillStyle = uw, ww.fillRect(0, 0, Pw, Uw);
                                  const jw = (Pw, Uw) => {
                                      const Dw = Fw(Pw[0], Pw[1], Pw[2]),
                                        uw = Fw(Uw[0], Uw[1], Uw[2]);
                                      Dw && uw && (ww.beginPath(), ww.moveTo(Dw.x, Dw.y), ww.lineTo(uw.x, uw.y), ww.stroke())
                                    },
                                    pw = Math.ceil(Dw) + 1,
                                    ow = TD[1];
                                  ww.lineWidth = 1, ww.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let Lw = -pw; Lw <= pw; Lw++) jw([Lw + .5, ow, .5 - pw], [Lw + .5, ow, pw + .5]), jw([.5 - pw, ow, Lw + .5], [pw + .5, ow, Lw + .5]);
                                  ww.strokeStyle = "rgba(255, 255, 255, 0.28)", ww.setLineDash([4, 4]);
                                  for (const Lw of VD)
                                    for (const ww of VD) {
                                      const Pw = [0, 1, 2].filter((Pw => Lw[Pw] !== ww[Pw]));
                                      1 === Pw.length && Lw[Pw[0]] < ww[Pw[0]] && jw(Lw, ww)
                                    }
                                  ww.setLineDash([])
                                }(Pw, sw, aw, dw, tw);
                                const Hw = Lw.current,
                                  qw = Fw.map((ww => ({
                                    particle: ww,
                                    at: dw(ww.pos[0], ww.pos[1], ww.pos[2])
                                  }))).filter((ww => null !== ww.at)).sort(((ww, Pw) => Pw.at.depth - ww.at.depth));
                                Pw.imageSmoothingEnabled = !1;
                                for (const ww of function(ww) {
                                    switch (ww) {
                                      case qF.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case qF.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case qF.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case qF.g.MultiplyAdd:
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
                                  }(Aw.blendMode)) {
                                  Pw.globalCompositeOperation = ww.operation;
                                  for (const {
                                      particle: Fw,
                                      at: Dw
                                    }
                                    of qw) {
                                    const [uw, jw, pw, ow] = kF(Fw), Lw = Math.max(1, Fw.size * Dw.scale);
                                    Pw.globalAlpha = ww.usesAlpha ? Math.min(1, Math.max(0, ow)) : 1, Hw ? Pw.drawImage(Uw.get(Hw, uw, jw, pw), Dw.x - Lw / 2, Dw.y - Lw / 2, Lw, Lw) : (Pw.fillStyle = `rgb(${255*uw}, ${255*jw}, ${255*pw})`, Pw.fillRect(Dw.x - Lw / 2, Dw.y - Lw / 2, Lw, Lw))
                                  }
                                }
                                Pw.globalCompositeOperation = "source-over", Pw.globalAlpha = 1
                              };
                              hw = requestAnimationFrame(Ww);
                              const nw = new IntersectionObserver((ww => {
                                let [Pw] = ww;
                                Ew = Pw.isIntersecting
                              }));
                              nw.observe(ww);
                              const sw = Pw => {
                                  Zw = Pw.clientX, ww.setPointerCapture(Pw.pointerId)
                                },
                                aw = ww => {
                                  null !== Zw && (uw += .01 * (ww.clientX - Zw), Zw = ww.clientX)
                                },
                                Aw = () => {
                                  Zw = null
                                };
                              return ww.addEventListener("pointerdown", sw), ww.addEventListener("pointermove", aw), ww.addEventListener("pointerup", Aw), ww.addEventListener("pointercancel", Aw), () => {
                                cancelAnimationFrame(hw), nw.disconnect(), Kw.current = null, ww.removeEventListener("pointerdown", sw), ww.removeEventListener("pointermove", aw), ww.removeEventListener("pointerup", Aw), ww.removeEventListener("pointercancel", Aw)
                              }
                            }), []), (0, hw.jsx)("canvas", {
                              ref: jw,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Pw.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const XD = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            ND = [{
                              mode: qF.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: qF.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: qF.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: qF.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: qF.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            bD = (0, Fw.forwardRef)((function(ww, Pw) {
                              var Uw, Dw;
                              let {
                                textures: jw
                              } = ww;
                              const pw = oD(),
                                ow = (0, Fw.useRef)(null),
                                [Lw, Kw] = (0, Fw.useState)(mF),
                                [tw, ew] = (0, Fw.useState)("example"),
                                [Qw, Ew] = (0, Fw.useState)(0),
                                [gw, Ww] = (0, Fw.useState)(!1),
                                sw = ww => {
                                  const Pw = "example" === ww ? mF : MF(ww);
                                  Pw && (Kw(Pw), ew(ww))
                                };
                              (0, Fw.useImperativeHandle)(Pw, (() => ({
                                preview: ww => {
                                  var Pw;
                                  sw(ww), null === (Pw = ow.current) || void 0 === Pw || Pw.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const aw = ww => {
                                  Kw({
                                    ...Lw,
                                    ...ww
                                  }), ew(null)
                                },
                                Aw = function(ww, Pw) {
                                  if (null !== Pw) return `${yF}    presetId: "${Pw}",\n${RF}\n})`;
                                  const Uw = ww.velocityGradients.map((ww => `        {\n            timeFraction: ${GF(ww.timeFraction)},\n            factor: ${GF(ww.factor)},\n            factor2: ${GF(ww.factor2)},\n        },`)),
                                    Fw = [`    dir1: ${vF(ww.dir1)},`, `    dir2: ${vF(ww.dir2)},`, RF, `    texture: "${ww.texture}",`, `    minLifeTime: ${GF(ww.minLifeTime)},`, `    maxLifeTime: ${GF(ww.maxLifeTime)},`, `    minEmitPower: ${GF(ww.minEmitPower)},`, `    maxEmitPower: ${GF(ww.maxEmitPower)},`, `    minSize: ${GF(ww.minSize)},`, `    maxSize: ${GF(ww.maxSize)},`, `    manualEmitCount: ${GF(ww.manualEmitCount)},`, `    gravity: ${vF(ww.gravity)},`, `    colorGradients: ${CF(ww.colorGradients,"    ")},`, `    velocityGradients: ${Uw.length>0?`[\n${Uw.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${GF(ww.blendMode)},`];
                                  return void 0 !== ww.hideDist && Fw.push(`    hideDist: ${GF(ww.hideDist)},`), `${yF}${Fw.join("\n")}\n})`
                                }(Lw, null === tw || "example" === tw ? null : tw),
                                lw = jw.includes(Lw.texture) ? jw : [...jw, Lw.texture];
                              return (0, hw.jsxs)("section", {
                                ref: ow,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, hw.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, hw.jsxs)("div", {
                                    children: [(0, hw.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, hw.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, hw.jsx)(nw, {
                                    text: Aw,
                                    label: "Copy code"
                                  })]
                                }), (0, hw.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, hw.jsx)("button", {
                                    type: "button",
                                    className: uw()("DocsVariantChip", {
                                      Active: "example" === tw
                                    }),
                                    onClick: () => {
                                      sw("example")
                                    },
                                    children: "Example"
                                  }), XD.filter((ww => null !== MF(ww))).map((ww => (0, hw.jsx)("button", {
                                    type: "button",
                                    className: uw()("DocsVariantChip", {
                                      Active: tw === ww
                                    }),
                                    onClick: () => {
                                      sw(ww)
                                    },
                                    children: ww
                                  }, ww))), (0, hw.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== tw && void 0 !== tw ? tw : "custom",
                                    "aria-label": "Preset",
                                    onChange: ww => {
                                      sw(ww.target.value)
                                    },
                                    children: [(0, hw.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === tw && (0, hw.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), HF.e.map((ww => (0, hw.jsx)("option", {
                                      value: ww,
                                      children: ww
                                    }, ww)))]
                                  })]
                                }), (0, hw.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, hw.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, hw.jsx)(ID, {
                                      opts: Lw,
                                      textureUrl: null !== (Uw = null === pw || void 0 === pw ? void 0 : pw.getParticleTextureUrl(Lw.texture)) && void 0 !== Uw ? Uw : null,
                                      burst: Qw,
                                      paused: gw
                                    }), (0, hw.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, hw.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Ew(Qw + 1)
                                        },
                                        children: [(0, hw.jsx)(Zw, {
                                          name: "replay"
                                        }), (0, hw.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, hw.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": gw,
                                        onClick: () => {
                                          Ww(!gw)
                                        },
                                        children: [(0, hw.jsx)(Zw, {
                                          name: gw ? "play" : "pause"
                                        }), (0, hw.jsx)("span", {
                                          children: gw ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, hw.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, hw.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, hw.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, hw.jsx)("span", {
                                          children: "Texture"
                                        }), (0, hw.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: Lw.texture
                                        })]
                                      }), (0, hw.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: lw.map((ww => {
                                          var Pw;
                                          const Uw = null !== (Pw = null === pw || void 0 === pw ? void 0 : pw.getParticleTextureUrl(ww)) && void 0 !== Pw ? Pw : null;
                                          return (0, hw.jsx)("button", {
                                            type: "button",
                                            className: uw()("DocsParticleTexture", {
                                              Active: Lw.texture === ww
                                            }),
                                            title: ww,
                                            "aria-label": ww,
                                            "aria-pressed": Lw.texture === ww,
                                            onClick: () => {
                                              aw({
                                                texture: ww
                                              })
                                            },
                                            children: Uw ? (0, hw.jsx)("img", {
                                              src: Uw,
                                              alt: ""
                                            }) : (0, hw.jsx)(Zw, {
                                              name: "image"
                                            })
                                          }, ww)
                                        }))
                                      })]
                                    }), (0, hw.jsx)(OD, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: Lw.manualEmitCount,
                                      onChange: ww => {
                                        aw({
                                          manualEmitCount: ww
                                        })
                                      }
                                    }), (0, hw.jsx)(RD, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: Lw.minLifeTime,
                                      high: Lw.maxLifeTime,
                                      onChange: (ww, Pw) => {
                                        aw({
                                          minLifeTime: ww,
                                          maxLifeTime: Pw
                                        })
                                      }
                                    }), (0, hw.jsx)(RD, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: Lw.minEmitPower,
                                      high: Lw.maxEmitPower,
                                      onChange: (ww, Pw) => {
                                        aw({
                                          minEmitPower: ww,
                                          maxEmitPower: Pw
                                        })
                                      }
                                    }), (0, hw.jsx)(RD, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: Lw.minSize,
                                      high: Lw.maxSize,
                                      onChange: (ww, Pw) => {
                                        aw({
                                          minSize: ww,
                                          maxSize: Pw
                                        })
                                      }
                                    }), (0, hw.jsx)(OD, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Dw = Lw.gravity[1]) && void 0 !== Dw ? Dw : 0,
                                      onChange: ww => {
                                        var Pw, Uw;
                                        aw({
                                          gravity: [null !== (Pw = Lw.gravity[0]) && void 0 !== Pw ? Pw : 0, ww, null !== (Uw = Lw.gravity[2]) && void 0 !== Uw ? Uw : 0]
                                        })
                                      }
                                    }), (0, hw.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, hw.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, hw.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, hw.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: Lw.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: ww => {
                                          aw({
                                            blendMode: Number(ww.target.value)
                                          })
                                        },
                                        children: ND.map((ww => {
                                          let {
                                            mode: Pw,
                                            label: Uw
                                          } = ww;
                                          return (0, hw.jsx)("option", {
                                            value: Pw,
                                            children: Uw
                                          }, Pw)
                                        }))
                                      })]
                                    }), (0, hw.jsx)(cD, {
                                      opts: Lw,
                                      onChange: ww => {
                                        aw({
                                          colorGradients: ww
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, hw.jsx)(Bw, {
                                  code: Aw,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var wu = Uw(7818),
                            Pu = Uw(2581);

                          function Uu(ww, Pw) {
                            return ww ? wu.e.includes(Pw) ? ww.getIngameIconUrl(Pw) : ww.getItemIconUrl(Pw) : null
                          }

                          function Fu(ww) {
                            var Pw, Uw, Fw;
                            let {
                              part: Dw,
                              assets: jw
                            } = ww;
                            const pw = Uu(jw, Dw.icon),
                              ow = null !== (Pw = null === (Uw = Dw.style) || void 0 === Uw ? void 0 : Uw.fontSize) && void 0 !== Pw ? Pw : "1.8em",
                              Lw = (0, HU.nc)(Dw.style);
                            return (0, hw.jsxs)("span", {
                              className: uw()("DocsBloxdTextIcon", {
                                Missing: !pw
                              }),
                              style: {
                                width: ow,
                                height: ow,
                                opacity: null === (Fw = Dw.style) || void 0 === Fw ? void 0 : Fw.opacity
                              },
                              title: pw ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [pw && Lw && (0, hw.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: Lw,
                                  maskImage: `url("${pw}")`,
                                  WebkitMaskImage: `url("${pw}")`
                                }
                              }), pw ? (0, hw.jsx)("img", {
                                src: pw,
                                alt: "",
                                className: uw()({
                                  Tinted: Lw
                                })
                              }) : (0, hw.jsx)(Zw, {
                                name: "image"
                              })]
                            })
                          }

                          function Du(ww) {
                            let {
                              parts: Pw,
                              className: Uw
                            } = ww;
                            const Fw = oD(),
                              Dw = [];
                            let jw = [];
                            const pw = ww => {
                              jw.length > 0 && (Dw.push((0, hw.jsx)(Pu.d, {
                                text: jw
                              }, `run-${ww}`)), jw = [])
                            };
                            return Pw.forEach(((ww, Pw) => {
                              "icon" !== BU(ww) || MU(ww.icon) ? jw.push(ww) : (pw(Pw), Dw.push((0, hw.jsx)(Fu, {
                                part: ww,
                                assets: Fw
                              }, `icon-${Pw}`)))
                            })), pw(Pw.length), (0, hw.jsx)("div", {
                              className: uw()("DocsStyledTextPreview", Uw),
                              children: Dw
                            })
                          }
                          const uu = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let ju = null;

                          function pu(ww) {
                            if (ju ??= document.createElement("canvas").getContext("2d"), !ju) return "#000000";
                            ju.fillStyle = "#000000", ju.fillStyle = ww;
                            const Pw = ju.fillStyle;
                            return Pw.startsWith("#") ? Pw : "#000000"
                          }

                          function ou(ww) {
                            let {
                              value: Pw,
                              label: Uw,
                              onChange: Fw
                            } = ww;
                            return (0, hw.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, hw.jsx)("input", {
                                type: "color",
                                value: pu(Pw),
                                "aria-label": `${Uw} picker`,
                                onChange: ww => {
                                  Fw(ww.target.value)
                                }
                              }), (0, hw.jsx)("input", {
                                type: "text",
                                value: Pw,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Uw,
                                spellCheck: !1,
                                onChange: ww => {
                                  Fw(ww.target.value)
                                }
                              })]
                            })
                          }

                          function Lu(ww) {
                            let {
                              value: Pw,
                              fontAwesomeIcons: Uw,
                              onChange: Dw
                            } = ww;
                            const jw = oD(),
                              [pw, ow] = (0, Fw.useState)(MU(Pw) ? "fontAwesome" : "bloxd"),
                              [Lw, Kw] = (0, Fw.useState)(""),
                              tw = Lw.trim().toLowerCase(),
                              ew = "bloxd" === pw ? wu.e : Uw,
                              Qw = tw ? ew.filter((ww => ww.toLowerCase().includes(tw))) : ew;
                            return (0, hw.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, hw.jsx)("input", {
                                type: "text",
                                value: Pw,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: ww => {
                                  Dw(ww.target.value)
                                }
                              }), (0, hw.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, hw.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((ww => (0, hw.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": pw === ww,
                                    className: uw()("DocsVariantChip", {
                                      Active: pw === ww
                                    }),
                                    onClick: () => {
                                      ow(ww)
                                    },
                                    children: "bloxd" === ww ? `Bloxd icons (${wu.e.length})` : `Font Awesome (${Uw.length})`
                                  }, ww))), (0, hw.jsx)("input", {
                                    type: "search",
                                    value: Lw,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: ww => {
                                      Kw(ww.target.value)
                                    }
                                  })
                                ]
                              }), (0, hw.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Qw.map((ww => {
                                  const Uw = "bloxd" === pw ? Uu(jw, ww) : null;
                                  return (0, hw.jsx)("button", {
                                    type: "button",
                                    title: ww,
                                    "aria-label": ww,
                                    "aria-pressed": ww === Pw,
                                    className: uw()("DocsIconPickerOption", {
                                      Active: ww === Pw
                                    }),
                                    onClick: () => {
                                      Dw(ww)
                                    },
                                    children: "fontAwesome" === pw ? (0, hw.jsx)(LF.b, {
                                      name: ww
                                    }) : Uw ? (0, hw.jsx)("img", {
                                      src: Uw,
                                      alt: ""
                                    }) : (0, hw.jsx)(Zw, {
                                      name: "image"
                                    })
                                  }, ww)
                                })), 0 === Qw.length && (0, hw.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", Lw, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function Ku(ww) {
                            let {
                              property: Pw,
                              value: Uw,
                              fontAwesomeIcons: Fw,
                              onChange: Dw
                            } = ww;
                            const {
                              field: uw,
                              label: jw
                            } = Pw, pw = ww => "" !== ww || Pw.isRequired ? ww : void 0;
                            switch (uw.kind) {
                              case "text":
                                return uw.multiline ? (0, hw.jsx)("textarea", {
                                  value: String(null !== Uw && void 0 !== Uw ? Uw : ""),
                                  rows: 2,
                                  "aria-label": jw,
                                  onChange: ww => {
                                    Dw(ww.target.value)
                                  }
                                }) : (0, hw.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Uw && void 0 !== Uw ? Uw : ""),
                                  "aria-label": jw,
                                  onChange: ww => {
                                    Dw(pw(ww.target.value))
                                  }
                                });
                              case "size":
                                return (0, hw.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Uw && void 0 !== Uw ? Uw : ""),
                                  placeholder: Pw.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": jw,
                                  spellCheck: !1,
                                  onChange: ww => {
                                    Dw(pw(ww.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, hw.jsx)(ou, {
                                  value: String(null !== Uw && void 0 !== Uw ? Uw : ""),
                                  label: jw,
                                  onChange: ww => {
                                    Dw(pw(ww))
                                  }
                                });
                              case "colours": {
                                const ww = Array.isArray(Uw) ? Uw : [],
                                  Pw = ww => {
                                    Dw(ww.length > 0 ? ww : void 0)
                                  };
                                return (0, hw.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [ww.map(((Uw, Fw) => (0, hw.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, hw.jsx)(ou, {
                                      value: Uw,
                                      label: `${jw} ${Fw+1}`,
                                      onChange: Uw => {
                                        Pw(ww.map(((ww, Pw) => Pw === Fw ? Uw : ww)))
                                      }
                                    }), (0, hw.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${Fw+1}`,
                                      onClick: () => {
                                        Pw(ww.filter(((ww, Pw) => Pw !== Fw)))
                                      },
                                      children: (0, hw.jsx)(Zw, {
                                        name: "cross"
                                      })
                                    })]
                                  }, Fw))), (0, hw.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Uw;
                                      Pw([...ww, null !== (Uw = ww.at(-1)) && void 0 !== Uw ? Uw : "#ffffff"])
                                    },
                                    children: [(0, hw.jsx)(Zw, {
                                      name: "plus"
                                    }), 0 === ww.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var ow;
                                const ww = "number" === typeof Uw ? Uw : Number(null !== (ow = Pw.defaultText) && void 0 !== ow ? ow : 0);
                                return (0, hw.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, hw.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ww,
                                    "aria-label": jw,
                                    onChange: ww => {
                                      Dw(Number(ww.target.value))
                                    }
                                  }), (0, hw.jsx)("output", {
                                    children: ww.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, hw.jsxs)("select", {
                                  value: String(null !== Uw && void 0 !== Uw ? Uw : ""),
                                  "aria-label": jw,
                                  onChange: ww => {
                                    Dw(pw(ww.target.value))
                                  },
                                  children: [!Pw.isRequired && (0, hw.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Pw.defaultText, ")"]
                                  }), uw.options.map((ww => (0, hw.jsx)("option", {
                                    value: ww,
                                    children: ww
                                  }, ww)))]
                                });
                              case "icon":
                                return (0, hw.jsx)(Lu, {
                                  value: String(null !== Uw && void 0 !== Uw ? Uw : ""),
                                  fontAwesomeIcons: Fw,
                                  onChange: Dw
                                })
                            }
                          }

                          function tu(ww) {
                            let Pw;
                            try {
                              Pw = JSON.parse(ww)
                            } catch (Uw) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Uw.message}`
                              }
                            }
                            return cU(Pw) ? {
                              part: Pw,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function eu(ww) {
                            let {
                              parts: Pw,
                              index: Uw,
                              fontAwesomeIcons: Dw,
                              onChange: uw,
                              mG: jw,
                              onClose: pw
                            } = ww;
                            const ow = (0, Fw.useContext)(DU),
                              Kw = (0, Fw.useRef)(null),
                              tw = Pw[Uw],
                              ew = BU(tw),
                              [Qw, Ew] = (0, Fw.useState)((() => JSON.stringify(tw, null, 2))),
                              gw = (0, Fw.useMemo)((() => "other" === ew ? tu(Qw).error : null), [ew, Qw]);
                            (0, Fw.useEffect)((() => {
                              var ww;
                              null === (ww = Kw.current) || void 0 === ww || ww.focus()
                            }), []);
                            const Ww = (0, hw.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: ww => {
                                ww.target === ww.currentTarget && pw()
                              },
                              children: (0, hw.jsxs)("div", {
                                ref: Kw,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Uw+1}: ${mU[ew]}`,
                                tabIndex: -1,
                                onKeyDown: ww => {
                                  "Escape" === ww.key ? (ww.stopPropagation(), pw()) : "Tab" === ww.key && Kw.current && function(ww, Pw) {
                                    const Uw = Array.from(ww.querySelectorAll(PU.e)),
                                      Fw = Uw[0],
                                      Dw = Uw.at(-1);
                                    if (!Fw || !Dw) return;
                                    const uw = document.activeElement;
                                    !Pw.shiftKey || uw !== Fw && uw !== ww ? Pw.shiftKey || uw !== Dw || (Pw.preventDefault(), Fw.focus()) : (Pw.preventDefault(), Dw.focus())
                                  }(Kw.current, ww)
                                },
                                children: [(0, hw.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, hw.jsxs)("div", {
                                    children: [(0, hw.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Uw + 1]
                                    }), (0, hw.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: mU[ew]
                                    })]
                                  }), (0, hw.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: pw,
                                    children: (0, hw.jsx)(Zw, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, hw.jsx)(Du, {
                                  parts: Pw,
                                  className: "DocsTextDialogPreview"
                                }), (0, hw.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === ew ? (0, hw.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, hw.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, hw.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Qw,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: ww => {
                                        Ew(ww.target.value);
                                        const Pw = tu(ww.target.value);
                                        null !== Pw.part && uw(Pw.part)
                                      }
                                    }), gw && (0, hw.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: gw
                                    })]
                                  }) : YU[ew].map((ww => {
                                    const Pw = iU(tw, ww.path),
                                      Uw = ww.isRequired ? JSON.stringify(xU(tw, ww.path)) === JSON.stringify(tw) : void 0 === Pw;
                                    return (0, hw.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, hw.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, hw.jsx)("span", {
                                          children: ww.label
                                        }), (0, hw.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Uw,
                                          "aria-label": `Reset ${ww.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            uw(xU(tw, ww.path))
                                          },
                                          children: [(0, hw.jsx)(Zw, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, hw.jsx)(Ku, {
                                        property: ww,
                                        value: Pw,
                                        fontAwesomeIcons: Dw,
                                        onChange: Pw => {
                                          uw(kU(tw, ww.path, Pw))
                                        }
                                      }), !ww.isRequired && (0, hw.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", ww.defaultText]
                                      })]
                                    }, ww.path.join("."))
                                  }))
                                }), (0, hw.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, hw.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: jw,
                                    children: [(0, hw.jsx)(Zw, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, hw.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: pw,
                                    children: "Done"
                                  })]
                                }), (0, hw.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: uu.map((ww => (0, hw.jsx)("option", {
                                    value: ww
                                  }, ww)))
                                })]
                              })
                            });
                            return ow ? (0, Lw.createPortal)(Ww, ow) : Ww
                          }
                          const Qu = [{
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
                            hu = Object.keys(fU);

                          function Eu(ww) {
                            let {
                              fontAwesomeIcons: Pw
                            } = ww;
                            const [Uw, Dw] = (0, Fw.useState)(Qu[0].parts), [jw, pw] = (0, Fw.useState)((() => yU(Qu[0].parts))), [ow, Lw] = (0, Fw.useState)(null), [Kw, tw] = (0, Fw.useState)(!1), [ew, Qw] = (0, Fw.useState)(null), [Ew, gw] = (0, Fw.useState)(!1), [Ww, nw] = (0, Fw.useState)(null), sw = (0, Fw.useRef)(null), aw = yU(Uw);
                            (0, Fw.useLayoutEffect)((() => {
                              var ww;
                              if (!Ww) return;
                              const Pw = ww => {
                                  var Pw;
                                  return null === (Pw = sw.current) || void 0 === Pw ? void 0 : Pw.querySelector(`[data-focus-key="${ww}"]`)
                                },
                                Uw = Pw(Ww.key);
                              null === (ww = Uw && !Uw.disabled ? Uw : Pw(Ww.fallback)) || void 0 === ww || ww.focus(), nw(null)
                            }), [Ww]);
                            const Aw = ww => {
                                Dw(ww), pw(yU(ww)), Lw(null)
                              },
                              lw = ww => {
                                Aw(Uw.filter(((Pw, Uw) => Uw !== ww))), nw({
                                  key: `edit-${Math.min(ww,Uw.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              dw = (ww, Pw) => {
                                const Fw = [...Uw],
                                  [Dw] = Fw.splice(ww, 1);
                                Fw.splice(ww + Pw, 0, Dw), Aw(Fw);
                                nw({
                                  key: `${Pw<0?"up":"down"}-${ww+Pw}`,
                                  fallback: `edit-${ww+Pw}`
                                })
                              };
                            return (0, hw.jsxs)("section", {
                              ref: sw,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, hw.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, hw.jsxs)("div", {
                                  children: [(0, hw.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, hw.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, hw.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Qu.map((ww => (0, hw.jsx)("button", {
                                  type: "button",
                                  className: uw()("DocsVariantChip", {
                                    Active: aw === yU(ww.parts)
                                  }),
                                  onClick: () => {
                                    Aw(ww.parts)
                                  },
                                  children: ww.label
                                }, ww.label)))
                              }), (0, hw.jsx)(Du, {
                                parts: Uw,
                                className: "DocsTextEditorPreview"
                              }), (0, hw.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, hw.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, hw.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, hw.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Uw.map(((ww, Pw) => {
                                      const Fw = BU(ww);
                                      return (0, hw.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, hw.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Pw}`,
                                          "aria-label": `Edit part ${Pw+1}, ${mU[Fw]}`,
                                          onClick: () => {
                                            Qw(Pw)
                                          },
                                          children: [(0, hw.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: mU[Fw]
                                          }), (0, hw.jsx)(Du, {
                                            parts: [ww],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== Fw && (0, hw.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: GU(ww)
                                          })]
                                        }), (0, hw.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, hw.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Pw+1} up`,
                                            "data-focus-key": `up-${Pw}`,
                                            disabled: 0 === Pw,
                                            onClick: () => {
                                              dw(Pw, -1)
                                            },
                                            children: (0, hw.jsx)(Zw, {
                                              name: "chevron-up"
                                            })
                                          }), (0, hw.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Pw+1} down`,
                                            "data-focus-key": `down-${Pw}`,
                                            disabled: Pw === Uw.length - 1,
                                            onClick: () => {
                                              dw(Pw, 1)
                                            },
                                            children: (0, hw.jsx)(Zw, {
                                              name: "chevron-down"
                                            })
                                          }), (0, hw.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Pw+1}`,
                                            onClick: () => {
                                              lw(Pw)
                                            },
                                            children: (0, hw.jsx)(Zw, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Pw)
                                    })), 0 === Uw.length && (0, hw.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, hw.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: ww => {
                                      "Escape" === ww.key && Ew && (ww.stopPropagation(), gw(!1), nw({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, hw.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Ew,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        gw(!Ew)
                                      },
                                      children: [(0, hw.jsx)(Zw, {
                                        name: "plus"
                                      }), "Add a part", (0, hw.jsx)(Zw, {
                                        name: Ew ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Ew && (0, hw.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: hu.map((ww => (0, hw.jsx)("li", {
                                        children: (0, hw.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (ww => {
                                              Aw([...Uw, fU[ww]]), gw(!1), Qw(Uw.length)
                                            })(ww)
                                          },
                                          children: mU[ww]
                                        })
                                      }, ww)))
                                    })]
                                  })]
                                }), (0, hw.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, hw.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, hw.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Kw,
                                      onClick: () => {
                                        tw(!Kw)
                                      },
                                      children: [(0, hw.jsx)(Zw, {
                                        name: Kw ? "check" : "pencil"
                                      }), Kw ? "Done" : "Edit"]
                                    })]
                                  }), Kw ? (0, hw.jsxs)(hw.Fragment, {
                                    children: [(0, hw.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: jw,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: ww => {
                                        pw(ww.target.value);
                                        const Pw = TU(ww.target.value);
                                        Lw(Pw.error), Pw.parts && Dw(Pw.parts)
                                      }
                                    }), ow && (0, hw.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: ow
                                    })]
                                  }) : (0, hw.jsx)(Bw, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${aw})`
                                  })]
                                })]
                              }), null !== ew && ew < Uw.length && (0, hw.jsx)(eu, {
                                parts: Uw,
                                index: ew,
                                fontAwesomeIcons: Pw,
                                onChange: ww => {
                                  ((ww, Pw) => {
                                    Aw(Uw.map(((Uw, Fw) => Fw === ww ? Pw : Uw)))
                                  })(ew, ww)
                                },
                                mG: () => {
                                  lw(ew), Qw(null)
                                },
                                onClose: () => {
                                  Qw(null), nw({
                                    key: `edit-${ew}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Zu = Uw(7845),
                            gu = Uw(7824),
                            Wu = Uw(7836),
                            nu = Uw(7850),
                            su = Uw(6783);
                          const au = 40,
                            Au = 800,
                            lu = 150,
                            du = 8e3,
                            Hu = 2e3;

                          function qu(ww, Pw) {
                            return 12 * Math.log2(Pw / ww)
                          }

                          function Mu(ww, Pw) {
                            return Math.round(ww * 2 ** (Pw / 12) * 10) / 10
                          }

                          function mu(ww) {
                            return `${ww} ms`
                          }

                          function fu(ww) {
                            return `${ww} st`
                          }
                          const Bu = [{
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

                          function zu(ww) {
                            let {
                              synth: Pw,
                              onChange: Uw
                            } = ww;
                            const Fw = (0, Zu.i)(Pw);
                            return (0, hw.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, hw.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, hw.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, hw.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, hw.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, hw.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, hw.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Zu.d.map((ww => (0, hw.jsx)("button", {
                                      type: "button",
                                      className: uw()("DocsVariantChip", {
                                        Active: Pw.waveform === ww
                                      }),
                                      "aria-pressed": Pw.waveform === ww,
                                      onClick: () => {
                                        Uw({
                                          waveform: ww
                                        })
                                      },
                                      children: ww
                                    }, ww)))
                                  })]
                                }), (0, hw.jsx)(OD, {
                                  label: "Pitch",
                                  min: 0,
                                  max: qu(au, Au),
                                  step: .1,
                                  value: qu(au, Pw.pitchHz),
                                  format: () => `${Pw.pitchHz} Hz`,
                                  onChange: ww => {
                                    Uw({
                                      pitchHz: Mu(au, ww)
                                    })
                                  }
                                }), (0, hw.jsx)(OD, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Pw.syllableMs,
                                  format: mu,
                                  onChange: ww => {
                                    Uw({
                                      syllableMs: ww
                                    })
                                  }
                                }), (0, hw.jsx)(OD, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Pw.volume,
                                  onChange: ww => {
                                    Uw({
                                      volume: ww
                                    })
                                  }
                                })]
                              }), (0, hw.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, hw.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, hw.jsx)(OD, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Pw.durationMs,
                                  format: mu,
                                  onChange: ww => {
                                    Uw({
                                      durationMs: ww
                                    })
                                  }
                                }), (0, hw.jsx)(OD, {
                                  label: "Fade in",
                                  min: 0,
                                  max: Fw.durationMs,
                                  step: 1,
                                  value: Fw.attackMs,
                                  format: mu,
                                  onChange: ww => {
                                    Uw({
                                      attackMs: ww
                                    })
                                  }
                                }), (0, hw.jsx)(OD, {
                                  label: "Fade out",
                                  min: 0,
                                  max: Fw.durationMs - Fw.attackMs,
                                  step: 1,
                                  value: Fw.releaseMs,
                                  format: mu,
                                  onChange: ww => {
                                    Uw({
                                      releaseMs: ww
                                    })
                                  }
                                }), (0, hw.jsx)(OD, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Pw.glideSemitones,
                                  format: fu,
                                  onChange: ww => {
                                    Uw({
                                      glideSemitones: ww
                                    })
                                  }
                                }), (0, hw.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, hw.jsx)(su.b, {
                                    checked: null !== Pw.lowpassHz,
                                    onChange: ww => {
                                      Uw({
                                        lowpassHz: ww.target.checked ? Hu : null
                                      })
                                    }
                                  }), (0, hw.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Pw.lowpassHz && (0, hw.jsx)(OD, {
                                  label: "Filter",
                                  min: 0,
                                  max: qu(lu, du),
                                  step: .1,
                                  value: qu(lu, Pw.lowpassHz),
                                  format: () => `${Pw.lowpassHz} Hz`,
                                  onChange: ww => {
                                    Uw({
                                      lowpassHz: Mu(lu, ww)
                                    })
                                  }
                                })]
                              }), (0, hw.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, hw.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Bu.map((ww => {
                                  let {
                                    key: Fw,
                                    label: Dw,
                                    max: uw
                                  } = ww;
                                  return (0, hw.jsx)(OD, {
                                    label: Dw,
                                    min: 0,
                                    max: uw,
                                    step: .1,
                                    value: Pw.intonation[Fw],
                                    format: fu,
                                    onChange: ww => {
                                      Uw({
                                        intonation: {
                                          ...Pw.intonation,
                                          [Fw]: ww
                                        }
                                      })
                                    }
                                  }, Fw)
                                }))]
                              })]
                            })
                          }
                          const Yu = Object.keys(Zu.h),
                            Su = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function iu(ww) {
                            var Pw;
                            const Uw = JSON.stringify((0, Zu.i)(ww));
                            return null !== (Pw = Yu.find((ww => JSON.stringify((0, Zu.i)(Zu.h[ww])) === Uw))) && void 0 !== Pw ? Pw : null
                          }

                          function ku(ww) {
                            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof ww || null === ww) return JSON.stringify(ww);
                            return `{\n${Object.entries(ww).map((ww=>{let[Uw,Fw]=ww;return`${Pw}    ${Uw}: ${ku(Fw,`${Pw}    `)},`})).join("\n")}\n${Pw}}`
                          }

                          function xu(ww, Pw, Uw) {
                            const Fw = iu(ww),
                              Dw = [`    line: ${JSON.stringify(Pw)},`];
                            return Uw && Dw.push(`    speakerName: ${JSON.stringify(Uw)},`), Dw.push("    voice,"), `const voice = ${Fw?JSON.stringify(Fw):ku((0,Zu.i)(ww))}\n\napi.setClientOption(playerId, "dialogue", {\n${Dw.join("\n")}\n})`
                          }
                          const Gu = 400,
                            vu = 90;
                          let Cu = null;

                          function yu(ww, Pw, Uw) {
                            return Cu ??= new AudioContext, Cu.resume(), (0, nu.c)(Cu, Cu.destination, ww, Pw, Uw, (() => {}))
                          }

                          function Ru() {
                            const [ww, Pw] = (0, Fw.useState)(Zu.h.regular), [Uw, Dw] = (0, Fw.useState)(Su[0]), [jw, pw] = (0, Fw.useState)("Innkeeper"), [ow, Lw] = (0, Fw.useState)(0), Kw = bF((ww => ww.volume)), tw = (0, Fw.useRef)(null), ew = (0, Fw.useRef)(0), Qw = (0, Fw.useRef)(0), Ew = () => {
                              var ww;
                              null === (ww = tw.current) || void 0 === ww || ww.call(tw), tw.current = null
                            };
                            (0, Fw.useEffect)((() => () => {
                              var ww;
                              null === (ww = tw.current) || void 0 === ww || ww.call(tw), window.clearTimeout(ew.current)
                            }), []);
                            const gw = (0, Fw.useMemo)((() => ({
                                line: Uw,
                                speakerName: jw || void 0,
                                voice: ww
                              })), [Uw, jw, ww]),
                              Ww = (0, Fw.useRef)(gw);
                            Ww.current = gw;
                            const sw = iu(ww),
                              aw = ww => {
                                window.clearTimeout(ew.current), Ew();
                                const {
                                  plan: Pw,
                                  synth: Uw
                                } = (0, Wu.f)(ww);
                                Uw && (tw.current = yu(Uw, Pw.blips, Kw)), Lw((ww => ww + 1))
                              },
                              Aw = xu(ww, Uw, jw);
                            return (0, hw.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, hw.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, hw.jsxs)("div", {
                                  children: [(0, hw.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, hw.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, hw.jsx)(nw, {
                                  text: Aw,
                                  label: "Copy code"
                                })]
                              }), (0, hw.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Yu.map((ww => (0, hw.jsx)("button", {
                                  type: "button",
                                  className: uw()("DocsVariantChip", {
                                    Active: sw === ww
                                  }),
                                  "aria-pressed": sw === ww,
                                  onClick: () => {
                                    (ww => {
                                      const Uw = Zu.h[ww];
                                      Pw(Uw), aw({
                                        ...gw,
                                        voice: Uw
                                      })
                                    })(ww)
                                  },
                                  children: ww
                                }, ww))), !sw && (0, hw.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, hw.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, hw.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, hw.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, hw.jsx)(gu.e, {
                                      display: gw
                                    }, ow)
                                  }), (0, hw.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: ww => {
                                      ww.preventDefault(), aw(gw)
                                    },
                                    children: [(0, hw.jsx)("input", {
                                      value: Uw,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: ww => {
                                        Dw(ww.target.value)
                                      }
                                    }), (0, hw.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, hw.jsx)(Zw, {
                                        name: "play"
                                      }), (0, hw.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, hw.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Su.map((ww => (0, hw.jsx)("button", {
                                      type: "button",
                                      className: uw()("DocsVariantChip", {
                                        Active: Uw === ww
                                      }),
                                      onClick: () => {
                                        var Pw;
                                        Dw(Pw = ww), aw({
                                          ...gw,
                                          line: Pw
                                        })
                                      },
                                      children: ww
                                    }, ww)))
                                  }), (0, hw.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, hw.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, hw.jsx)("input", {
                                      value: jw,
                                      placeholder: "No name",
                                      onChange: ww => {
                                        pw(ww.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, hw.jsx)(zu, {
                                  synth: ww,
                                  onChange: Uw => {
                                    const Fw = {
                                      ...ww,
                                      ...Uw
                                    };
                                    Pw(Fw);
                                    const Dw = {
                                        ...gw,
                                        voice: Fw
                                      },
                                      uw = performance.now();
                                    if (uw - Qw.current >= vu) {
                                      Qw.current = uw, Ew();
                                      const ww = (0, Wu.f)(Dw).plan.blips[0];
                                      ww && (tw.current = yu((0, Zu.i)(Fw), [{
                                        ...ww,
                                        atMs: 0
                                      }], Kw))
                                    }
                                    window.clearTimeout(ew.current), ew.current = window.setTimeout((() => {
                                      aw(Ww.current)
                                    }), Gu)
                                  }
                                })]
                              }), (0, hw.jsx)(Bw, {
                                code: Aw,
                                lang: "ts"
                              })]
                            })
                          }
                          var Ou = Uw(7866);
                          const cu = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            Tu = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Ju = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${Tu}`, "g"), Ou.n],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, Ou.n]
                            ];

                          function Vu(ww) {
                            return `${ww.pageId}#${ww.anchor}`
                          }
                          let ru, Iu, Xu;

                          function Nu(ww) {
                            const Pw = (0, zw.j)(ww),
                              Uw = new Set;
                            for (const [, , Fw] of Pw.matchAll(zw.e)) {
                              const ww = Fw.startsWith("#") ? fP(Fw) : null,
                                Pw = ww ? Vu({
                                  pageId: ww.page.id,
                                  anchor: ww.anchor
                                }) : null;
                              null !== Pw && (ru || (ru = new Set(lP.flatMap((ww => ZP(ww.layout) ? MP(ww).sections.map((Pw => Vu({
                                pageId: ww.id,
                                anchor: Pw.heading.anchor
                              }))) : [])))), ru).has(Pw) && Uw.add(Pw)
                            }
                            for (const [, , Fw] of Pw.matchAll(cu)) {
                              const ww = wU(Fw);
                              ww && Uw.add(Vu(ww))
                            }
                            return Uw
                          }

                          function bu(ww, Pw) {
                            const Uw = new Set,
                              Fw = function(ww) {
                                return ww.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(ww);
                            for (const [, Dw] of Fw.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Uw.add(Dw);
                            for (const [Dw, uw] of Ju)
                              for (const [, ww] of(0, Ou.e)(Fw, Dw, uw)) Pw.has(ww) && Uw.add(ww);
                            return Uw
                          }

                          function wj(ww, Pw, Uw, Fw) {
                            const Dw = ww.get(Pw);
                            Dw ? !Fw && Dw.some((ww => ww.pageId === Uw.pageId)) || Dw.push(Uw) : ww.set(Pw, [Uw])
                          }
                          const Pj = /^[A-Za-z_$][\w$]*$/;

                          function Uj(ww) {
                            return Pj.test(ww.name) ? ww.name : "options"
                          }

                          function Fj(ww, Pw) {
                            const Uw = ww.params.map(Uj).join(", ");
                            return Pw ? `${ww.name} = (${Uw}) => {\n\t\n}` : `api.${ww.name}(${Uw})`
                          }

                          function Dj(ww) {
                            let {
                              method: Pw,
                              isCallback: Uw
                            } = ww;
                            return (0, hw.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, hw.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Uw ? (0, hw.jsxs)(hw.Fragment, {
                                  children: [(0, hw.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Pw.name
                                  }), (0, hw.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, hw.jsxs)(hw.Fragment, {
                                  children: [(0, hw.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, hw.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Pw.name
                                  }), (0, hw.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Pw.params.map(((ww, Uw) => (0, hw.jsxs)(Fw.Fragment, {
                                  children: [Uw > 0 && (0, hw.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, hw.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Pw.name}-${Uj(ww)}`,
                                    children: ww.name
                                  })]
                                }, ww.name))), (0, hw.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Uw ? ") => " : ")"
                                }), Uw && !Pw.returns && (0, hw.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Pw.returns && Pw.returns.type && (0, hw.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Uw && (0, hw.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, hw.jsx)(EU, {
                                  type: Pw.returns.type
                                })]
                              })]
                            })
                          }

                          function uj(ww) {
                            let {
                              title: Pw,
                              references: Uw
                            } = ww;
                            const Dw = (0, Fw.useContext)(UU);
                            return (0, hw.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, hw.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Pw
                              }), Uw.map((ww => (0, hw.jsx)(jw.e, {
                                to: zP(Dw, HP(ww.pageId), ww.anchor),
                                children: ww.label
                              }, `${ww.pageId}#${ww.anchor}`)))]
                            })
                          }

                          function jj(ww) {
                            var Pw, Uw;
                            let {
                              pageId: Fw,
                              anchor: Dw
                            } = ww;
                            const uw = Vu({
                                pageId: Fw,
                                anchor: Dw
                              }),
                              jw = null !== (Pw = function() {
                                if (!Xu) {
                                  Xu = new Map;
                                  const Fw = new Set(lP.filter((ww => "callbacks" === ww.layout)).flatMap((ww => MP(ww).sections.map((ww => ww.heading.text)))));
                                  for (const Dw of lP)
                                    if (("article" === Dw.layout || "snippets" === Dw.layout) && "codeApi" === Dw.section)
                                      for (const uw of (0, zw.t)(MP(Dw)))
                                        for (const {
                                            code: jw
                                          }
                                          of(0, zw.l)(uw.blocks))
                                          for (const pw of bu(jw, Fw)) {
                                            const Fw = bP().get(pw);
                                            if (Fw) {
                                              var ww, Pw, Uw;
                                              const jw = {
                                                pageId: Dw.id,
                                                anchor: null !== (ww = null === (Pw = uw.heading) || void 0 === Pw ? void 0 : Pw.anchor) && void 0 !== ww ? ww : "",
                                                label: null !== (Uw = Dw.navTitle) && void 0 !== Uw ? Uw : Dw.title
                                              };
                                              wj(Xu, Vu(Fw), jw, !1)
                                            }
                                          }
                                }
                                return Xu
                              }().get(uw)) && void 0 !== Pw ? Pw : [],
                              pw = null !== (Uw = function() {
                                if (!Iu) {
                                  Iu = new Map;
                                  const ww = HP("changelog");
                                  for (const Pw of MP(ww).sections) {
                                    const Uw = new Set(Pw.blocks.flatMap((ww => [...Nu(ww)])));
                                    for (const Fw of Uw) {
                                      const Uw = {
                                        pageId: ww.id,
                                        anchor: Pw.heading.anchor,
                                        label: Pw.heading.text
                                      };
                                      wj(Iu, Fw, Uw, !0)
                                    }
                                  }
                                }
                                return Iu
                              }().get(uw)) && void 0 !== Uw ? Uw : [];
                            return 0 === jw.length && 0 === pw.length ? null : (0, hw.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [jw.length > 0 && (0, hw.jsx)(uj, {
                                title: "Used in",
                                references: jw
                              }), pw.length > 0 && (0, hw.jsx)(uj, {
                                title: "Changelog",
                                references: pw
                              })]
                            })
                          }

                          function pj(ww) {
                            let {
                              method: Pw,
                              pageId: Uw,
                              anchor: Fw,
                              isCallback: Dw
                            } = ww;
                            const uw = Dw ? void 0 : rP().get(Pw.name),
                              jw = Pw.description.length > 0 || null === uw || void 0 === uw || !uw.description ? Pw.description : (0, zw.w)(uw.description);
                            return (0, hw.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, hw.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, hw.jsx)(NU, {
                                  level: 2,
                                  text: Pw.name,
                                  anchor: Fw,
                                  className: "DocsCardTitle"
                                }), (0, hw.jsx)(nw, {
                                  text: Fj(Pw, Dw),
                                  label: Dw ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, hw.jsx)(Dj, {
                                method: Pw,
                                isCallback: Dw
                              }), uw && null !== uw.deprecation && (0, hw.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, hw.jsx)("strong", {
                                  children: "Deprecated"
                                }), uw.deprecation && (0, hw.jsxs)(hw.Fragment, {
                                  children: [": ", (0, hw.jsx)(eU, {
                                    text: (pw = uw.deprecation, (0, Ou.v)(pw, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, Ou.m)("`\\w"), (ww => {
                                      let [Pw] = ww;
                                      return bP().has(Pw) ? `\`${Pw}\`` : Pw
                                    })))
                                  })]
                                })]
                              }), jw.length > 0 && (0, hw.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, hw.jsx)(UF, {
                                  blocks: jw
                                })
                              }), Pw.params.length > 0 && (0, hw.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, hw.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, hw.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Pw.params.map((ww => (0, hw.jsxs)("div", {
                                    id: `${Pw.name}-${Uj(ww)}`,
                                    className: "DocsParam",
                                    children: [(0, hw.jsxs)("dt", {
                                      children: [(0, hw.jsx)("code", {
                                        className: "DocsParamName",
                                        children: ww.name
                                      }), (0, hw.jsx)(EU, {
                                        type: ww.type
                                      })]
                                    }), ww.description && (0, hw.jsx)("dd", {
                                      children: (0, hw.jsx)(eU, {
                                        text: ww.description
                                      })
                                    })]
                                  }, ww.name)))
                                })]
                              }), Pw.returns && (Pw.returns.type || Pw.returns.description.length > 0) && (0, hw.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, hw.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, hw.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Pw.returns.type && (0, hw.jsx)(EU, {
                                    type: Pw.returns.type
                                  }), Pw.returns.description.length > 0 && (0, hw.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, hw.jsx)(UF, {
                                      blocks: Pw.returns.description
                                    })
                                  })]
                                })]
                              }), (0, hw.jsx)(jj, {
                                pageId: Uw,
                                anchor: Fw
                              })]
                            });
                            var pw
                          }

                          function oj(ww) {
                            var Pw;
                            return null !== ww.defaultValue && "undefined" !== ww.defaultValue ? ww.defaultValue : null !== (Pw = ww.example) && void 0 !== Pw ? Pw : "value"
                          }

                          function Lj(ww) {
                            let {
                              setting: Pw,
                              pageId: Uw,
                              anchor: Fw,
                              setterSnippet: Dw
                            } = ww;
                            const uw = null === Pw.defaultValue ? null : pU(Pw.defaultValue);
                            return (0, hw.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, hw.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, hw.jsx)(NU, {
                                  level: 2,
                                  text: Pw.name,
                                  anchor: Fw,
                                  className: "DocsCardTitle"
                                }), (0, hw.jsx)(nw, {
                                  text: Dw(Pw.name, oj(Pw)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, hw.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, hw.jsxs)("div", {
                                  children: [(0, hw.jsx)("dt", {
                                    children: "Type"
                                  }), (0, hw.jsx)("dd", {
                                    children: (0, hw.jsx)(EU, {
                                      type: Pw.type
                                    })
                                  })]
                                }), null !== Pw.defaultValue && (0, hw.jsxs)("div", {
                                  children: [(0, hw.jsx)("dt", {
                                    children: "Default"
                                  }), (0, hw.jsx)("dd", {
                                    children: (0, hw.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [uw && (0, hw.jsx)(oU, {
                                        colour: uw
                                      }), Pw.defaultValue]
                                    })
                                  })]
                                }), null !== Pw.example && (0, hw.jsxs)("div", {
                                  children: [(0, hw.jsx)("dt", {
                                    children: "Example"
                                  }), (0, hw.jsx)("dd", {
                                    children: (0, hw.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Pw.example
                                    })
                                  })]
                                })]
                              }), Pw.description.length > 0 && (0, hw.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, hw.jsx)(UF, {
                                  blocks: Pw.description
                                })
                              }), (0, hw.jsx)(jj, {
                                pageId: Uw,
                                anchor: Fw
                              })]
                            })
                          }

                          function Kj(ww) {
                            let {
                              section: Pw
                            } = ww;
                            return (0, hw.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, hw.jsx)(NU, {
                                level: 2,
                                text: Pw.heading.text,
                                anchor: Pw.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, hw.jsx)("div", {
                                className: "DocsProse",
                                children: (0, hw.jsx)(UF, {
                                  blocks: Pw.blocks
                                })
                              })]
                            })
                          }

                          function tj(ww) {
                            let {
                              section: Pw
                            } = ww;
                            return (0, hw.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, hw.jsx)(NU, {
                                level: Pw.heading.level,
                                text: Pw.heading.text,
                                anchor: Pw.heading.anchor
                              }), (0, hw.jsx)(UF, {
                                blocks: Pw.blocks
                              })]
                            })
                          }
                          var ej = Uw(2372);

                          function Qj(ww) {
                            let {
                              action: Pw,
                              detail: Uw
                            } = ww;
                            return (0, hw.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [Pw, (0, hw.jsx)("span", {
                                className: "DocsActionDetail",
                                children: Uw
                              })]
                            })
                          }

                          function hj(ww) {
                            let {
                              label: Pw,
                              fileName: Uw,
                              detail: Fw,
                              blob: Dw
                            } = ww;
                            return (0, hw.jsx)(Qj, {
                              action: (0, hw.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, ej.d)(Dw(), Uw)
                                },
                                "aria-label": `Download ${Uw}`,
                                children: [(0, hw.jsx)(Zw, {
                                  name: "layers"
                                }), (0, hw.jsx)("span", {
                                  children: Pw
                                })]
                              }),
                              detail: (0, hw.jsxs)(hw.Fragment, {
                                children: [(0, hw.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: Uw
                                }), Fw && (0, hw.jsx)("span", {
                                  children: Fw
                                })]
                              })
                            })
                          }

                          function Ej(ww) {
                            let {
                              title: Pw,
                              downloads: Uw
                            } = ww;
                            return (0, hw.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, hw.jsx)(NU, {
                                level: 2,
                                text: Pw,
                                anchor: (0, zw.q)(Pw)
                              }), Uw.map((ww => (0, hw.jsx)(hj, {
                                label: ww.name,
                                fileName: ww.fileName,
                                detail: ww.detail,
                                blob: ww.blob
                              }, ww.fileName)))]
                            })
                          }

                          function Zj() {
                            const [ww, Pw] = (0, Fw.useState)(null), [Dw, uw] = (0, Fw.useState)(!1);
                            return (0, Fw.useEffect)((() => {
                              let ww = !1;
                              return Uw.e(171).then((() => Uw(42643))).then((Uw => {
                                const Fw = Uw.getShaderKitDownloads();
                                ww || Pw(Fw)
                              })).catch((Pw => {
                                console.error("Could not load the shader pack downloads", Pw), ww || uw(!0)
                              })), () => {
                                ww = !0
                              }
                            }), []), Dw ? (0, hw.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : ww ? (0, hw.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, hw.jsx)(Ej, {
                                title: "Packs",
                                downloads: ww.packs
                              }), (0, hw.jsx)(Ej, {
                                title: "Presets",
                                downloads: ww.presets
                              }), (0, hw.jsx)(Ej, {
                                title: "API files",
                                downloads: ww.apiFiles
                              })]
                            }) : (0, hw.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var gj = Uw(7875);

                          function Wj() {
                            return (0, hw.jsx)(Qj, {
                              action: (0, hw.jsxs)(jw.e, {
                                className: "DocsActionButton",
                                to: gj.Z,
                                children: [(0, hw.jsx)(Zw, {
                                  name: "sparkle"
                                }), (0, hw.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function nj() {
                            const ww = Tw(),
                              Pw = oD(),
                              [Uw, Dw] = (0, Fw.useState)(nD),
                              jw = (0, Fw.useMemo)((() => ww.map((ww => ww.name))), [ww]),
                              {
                                filter: pw,
                                setFilter: ow,
                                targetName: Lw
                              } = WD(jw, Jw),
                              Kw = pw.trim().toLowerCase(),
                              tw = (0, Fw.useMemo)((() => Kw ? ww.filter((ww => [ww.name, ww.file, ww.blocks].some((ww => ww.toLowerCase().includes(Kw))))) : ww), [ww, Kw]);
                            return (0, hw.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, hw.jsx)(hj, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([vw], {
                                  type: "text/markdown"
                                })
                              }), (0, hw.jsx)(oF, {
                                className: "DocsFilterBar",
                                value: pw,
                                placeholder: `Search ${ww.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: ww => {
                                  ow(ww), Dw(nD)
                                },
                                count: Kw ? {
                                  visible: tw.length,
                                  total: ww.length
                                } : null
                              }), (0, hw.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: tw.slice(0, Uw).map((ww => {
                                  var Uw;
                                  const Fw = null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.getBlockTextureUrl(ww.file)) && void 0 !== Uw ? Uw : null;
                                  return (0, hw.jsxs)("div", {
                                    id: Jw(ww.name),
                                    className: uw()("DocsCatalogueTile", {
                                      Linked: ww.name === Lw
                                    }),
                                    children: [(0, hw.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: Fw && (0, hw.jsx)(aD, {
                                        src: Fw
                                      })
                                    }), (0, hw.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: ww.name,
                                      children: [(0, hw.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: Cw
                                      }), ww.name.slice(Cw.length)]
                                    }), (0, hw.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [ww.file, ww.frames && ` (${ww.frames})`]
                                    }), ww.blocks && (0, hw.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: ww.blocks
                                    }), (0, hw.jsx)(nw, {
                                      text: ww.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ww.name)
                                }))
                              }), tw.length > Uw && (0, hw.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Dw(tw.length)
                                },
                                children: ["Show all ", tw.length]
                              }), 0 === tw.length && (0, hw.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function sj(ww) {
                            let {
                              section: Pw,
                              query: Uw
                            } = ww;
                            const {
                              intro: Fw
                            } = DP(Pw);
                            return (0, hw.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, hw.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, hw.jsx)(NU, {
                                  level: Pw.heading.level,
                                  text: Pw.heading.text,
                                  anchor: Pw.heading.anchor
                                }), (!Uw || uP("", Fw, Uw)) && (0, hw.jsx)(UF, {
                                  blocks: Fw
                                })]
                              }), jP(Pw, Uw).map((ww => (0, hw.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, hw.jsx)(NU, {
                                  level: 3,
                                  text: ww.heading.text,
                                  anchor: ww.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, hw.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, hw.jsx)(UF, {
                                    blocks: ww.blocks
                                  })
                                })]
                              }, ww.heading.anchor)))]
                            })
                          }
                          const aj = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function Aj(ww) {
                            var Pw, Uw;
                            return null !== (Pw = null === (Uw = ww.cardKind) || void 0 === Uw ? void 0 : Uw.many) && void 0 !== Pw ? Pw : aj[ww.layout]
                          }

                          function lj(ww, Pw, Uw) {
                            return "wgsl" !== ww.layout ? Pw.length : Pw.reduce(((ww, Pw) => ww + jP(Pw, Uw).length), 0)
                          }

                          function dj(ww) {
                            let {
                              page: Pw,
                              section: Uw,
                              query: Fw
                            } = ww;
                            if ("wgsl" === Pw.layout) return (0, hw.jsx)(sj, {
                              section: Uw,
                              query: Fw
                            });
                            if ("methods" === Pw.layout || "callbacks" === Pw.layout) return (0, hw.jsx)(pj, {
                              method: eF(Uw),
                              pageId: Pw.id,
                              anchor: Uw.heading.anchor,
                              isCallback: "callbacks" === Pw.layout
                            });
                            if ("settings" === Pw.layout) {
                              const ww = function(ww) {
                                const Pw = {
                                  name: ww.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const Fw of ww.blocks) {
                                  var Uw;
                                  if (tF(Fw)) continue;
                                  const ww = "paragraph" === Fw.kind ? Fw.text.match(QF) : null;
                                  if (!ww) {
                                    Pw.description.push(Fw);
                                    continue
                                  }
                                  const Dw = null !== (Uw = KF(ww[2])) && void 0 !== Uw ? Uw : ww[2];
                                  "Type" === ww[1] ? Pw.type = Dw : "Default" === ww[1] ? Pw.defaultValue = Dw : "" !== Dw && (Pw.example = Dw)
                                }
                                return Pw.type ? Pw : null
                              }(Uw);
                              if (ww) return (0, hw.jsx)(Lj, {
                                setting: ww,
                                pageId: Pw.id,
                                anchor: Uw.heading.anchor,
                                setterSnippet: Pw.setterSnippet
                              })
                            }
                            return "snippets" === Pw.layout ? (0, hw.jsx)(Kj, {
                              section: Uw
                            }) : "changelog" === Pw.layout ? (0, hw.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, hw.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, hw.jsx)(NU, {
                                  level: 2,
                                  text: Uw.heading.text,
                                  anchor: Uw.heading.anchor
                                })
                              }), (0, hw.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, hw.jsx)(UF, {
                                  blocks: hF(Uw.blocks)
                                })
                              })]
                            }) : Pw.gallery ? (0, hw.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, hw.jsx)(NU, {
                                level: Uw.heading.level,
                                text: Uw.heading.text,
                                anchor: Uw.heading.anchor
                              }), (0, hw.jsx)(ED, {
                                kind: Pw.gallery,
                                content: MP(Pw),
                                blocks: Uw.blocks
                              })]
                            }) : (0, hw.jsx)(tj, {
                              section: Uw
                            })
                          }

                          function Hj(ww) {
                            var Pw;
                            let {
                              page: Uw,
                              onTocChange: Dw
                            } = ww;
                            const uw = MP(Uw),
                              [jw, pw] = (0, Fw.useState)(""),
                              ow = "article" !== Uw.layout,
                              Lw = uF(Uw.gallery) ? Uw.gallery : null,
                              Kw = null !== Lw,
                              tw = jw.trim().toLowerCase(),
                              ew = (0, Fw.useRef)(null),
                              Qw = (0, Fw.useCallback)((ww => {
                                var Pw;
                                null === (Pw = ew.current) || void 0 === Pw || Pw.preview(ww)
                              }), []),
                              Ew = (0, Fw.useMemo)((() => {
                                if (!Uw.hasParticlePlayground) return [];
                                const ww = WF(uw.intro).find((ww => "names" === ww.kind && !ww.names.some((ww => null !== MF(ww.name)))));
                                return "names" === (null === ww || void 0 === ww ? void 0 : ww.kind) ? ww.names.map((ww => ww.name)) : []
                              }), [Uw, uw]),
                              Zw = (0, Fw.useMemo)((() => {
                                if (!Uw.hasTextPlayground) return [];
                                const ww = uw.sections.flatMap((ww => ww.blocks.flatMap((ww => {
                                  var Pw;
                                  return (null !== (Pw = gF(ww)) && void 0 !== Pw ? Pw : []).flatMap((ww => MU(ww.name) ? [ww.name] : []))
                                }))));
                                return [...new Set(ww)]
                              }), [Uw, uw]),
                              gw = (0, Fw.useMemo)((() => tw ? uw.sections.filter((ww => uP(ww.heading.text, ww.blocks, tw))) : uw.sections), [uw, tw]),
                              Ww = (0, Fw.useMemo)((() => function(ww, Pw) {
                                let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return ww.hasTextureCatalogue ? [] : "wgsl" === ww.layout ? Pw.flatMap((ww => {
                                  const Pw = jP(ww, Uw).map((ww => ({
                                    anchor: ww.heading.anchor,
                                    text: ww.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: ww.heading.anchor,
                                    text: ww.heading.text,
                                    level: 2
                                  }, ...Pw]
                                })) : "article" !== ww.layout ? Pw.map((ww => ({
                                  anchor: ww.heading.anchor,
                                  text: ww.heading.text,
                                  level: 2
                                }))) : Pw.flatMap((ww => {
                                  const Pw = ww.blocks.flatMap((ww => "heading" === ww.kind && 3 === ww.level ? [{
                                    anchor: ww.anchor,
                                    text: ww.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: ww.heading.anchor,
                                    text: ww.heading.text,
                                    level: 2
                                  }, ...Pw]
                                }))
                              }(Uw, gw, tw)), [Uw, gw, tw]),
                              nw = lj(Uw, uw.sections, ""),
                              sw = null !== (Pw = Uw.childPageIds) && void 0 !== Pw ? Pw : Uw.cardPageIds;
                            return (0, Fw.useEffect)((() => {
                              Dw(Ww)
                            }), [Ww, Dw]), (0, hw.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, hw.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, hw.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: uw.title || Uw.title
                                }), (0, hw.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: Uw.summary
                                }), (0, hw.jsx)(CD, {
                                  page: Uw
                                }), ow && (0, hw.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, hw.jsxs)("span", {
                                    children: [(0, hw.jsx)("strong", {
                                      children: nw
                                    }), " ", Aj(Uw)]
                                  })
                                })]
                              }), "" === Uw.slug && (0, hw.jsx)(gD, {}), Lw && (0, hw.jsx)(AD, {
                                kind: Lw
                              }, Lw), Uw.hasParticlePlayground && (0, hw.jsx)(bD, {
                                ref: ew,
                                textures: Ew
                              }), !Kw && uw.intro.length > 0 && (0, hw.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Uw.gallery ? (0, hw.jsx)(jD.Provider, {
                                  value: Uw.hasParticlePlayground ? Qw : null,
                                  children: (0, hw.jsx)(ED, {
                                    kind: Uw.gallery,
                                    content: uw,
                                    blocks: uw.intro
                                  })
                                }) : (0, hw.jsx)(UF, {
                                  blocks: hF(uw.intro)
                                })
                              }), Uw.hasShaderPackBrowse && (0, hw.jsx)(Wj, {}), Uw.hasTextPlayground && (0, hw.jsx)(Eu, {
                                fontAwesomeIcons: Zw
                              }), Uw.hasVoicePlayground && (0, hw.jsx)(Ru, {}), sw && (0, hw.jsx)(gD, {
                                cards: sw.map((ww => ({
                                  pageId: ww
                                }))),
                                label: Uw.title
                              }), Uw.hasTextureCatalogue && (0, hw.jsx)(nj, {}), Uw.hasShaderDownloads && (0, hw.jsx)(Zj, {}), ow && (0, hw.jsx)(oF, {
                                className: "DocsFilterBar",
                                value: jw,
                                placeholder: `Filter ${nw} ${Aj(Uw)}\u2026`,
                                label: `Filter ${Aj(Uw)}`,
                                onChange: pw,
                                count: tw ? {
                                  visible: lj(Uw, gw, tw),
                                  total: nw
                                } : null
                              }), !Kw && !Uw.hasTextureCatalogue && (0, hw.jsxs)("div", {
                                className: `DocsSections Layout-${Uw.layout}`,
                                children: [gw.map((ww => (0, hw.jsx)(dj, {
                                  page: Uw,
                                  section: ww,
                                  query: tw
                                }, ww.heading.anchor))), tw && 0 === gw.length && (0, hw.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", Aj(Uw), " match \u201c", jw, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const qj = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function Mj(ww) {
                            let {
                              entry: Pw,
                              isActive: Uw,
                              onNavigate: Fw,
                              label: Dw,
                              children: jw
                            } = ww;
                            return (0, hw.jsx)("a", {
                              href: `#${Pw.anchor}`,
                              "aria-label": Dw,
                              className: uw()(`Level${Pw.level}`, {
                                Active: Uw
                              }),
                              "aria-current": Uw ? "location" : void 0,
                              onClick: ww => {
                                ww.preventDefault(), Fw(Pw.anchor)
                              },
                              children: jw
                            })
                          }

                          function mj(ww) {
                            let {
                              toc: Pw,
                              activeAnchor: Uw,
                              onNavigate: Dw
                            } = ww;
                            const jw = Math.max(0, Pw.findIndex((ww => ww.anchor === Uw))),
                              pw = (0, Fw.useRef)(null),
                              ow = (0, Fw.useRef)(!1);
                            (0, Fw.useEffect)((() => {
                              var ww, Uw;
                              const Fw = null === (ww = pw.current) || void 0 === ww ? void 0 : ww.closest(".DocsToc"),
                                Dw = null === (Uw = pw.current) || void 0 === Uw ? void 0 : Uw.querySelector(".DocsTimelineNotch.Active");
                              if (!Fw || !Dw) return;
                              let uw = 0;
                              if (jw === Pw.length - 1) uw = Fw.scrollHeight;
                              else if (jw > 0) {
                                const ww = Fw.getBoundingClientRect(),
                                  Pw = Dw.getBoundingClientRect();
                                uw = Fw.scrollTop + Pw.top + Pw.height / 2 - (ww.top + Fw.clientHeight / 2)
                              }
                              Fw.scrollTo({
                                top: uw,
                                behavior: ow.current ? "smooth" : "auto"
                              }), ow.current = !0
                            }), [jw, Pw.length]);
                            const Lw = [];
                            return Pw.forEach(((ww, Pw) => {
                              var Uw, Fw, Dw;
                              const uw = function(ww) {
                                  const Pw = ww.trim().match(qj);
                                  return Pw ? {
                                    day: Pw[1],
                                    month: `${Pw[2]} ${Pw[3]}`
                                  } : null
                                }(ww.text),
                                jw = null !== (Uw = null === uw || void 0 === uw ? void 0 : uw.month) && void 0 !== Uw ? Uw : null;
                              null !== jw && (null === (Fw = Lw.at(-1)) || void 0 === Fw ? void 0 : Fw.month) === jw || Lw.push({
                                month: jw,
                                entries: []
                              }), Lw.at(-1).entries.push({
                                entry: ww,
                                day: null !== (Dw = null === uw || void 0 === uw ? void 0 : uw.day) && void 0 !== Dw ? Dw : null,
                                index: Pw
                              })
                            })), (0, hw.jsx)("ol", {
                              ref: pw,
                              className: "DocsTimeline",
                              children: Lw.map((ww => {
                                let {
                                  month: Pw,
                                  entries: Uw
                                } = ww;
                                return (0, hw.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Pw && (0, hw.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Pw
                                  }), (0, hw.jsx)("ol", {
                                    children: Uw.map((ww => {
                                      let {
                                        entry: Pw,
                                        day: Uw,
                                        index: Fw
                                      } = ww;
                                      return (0, hw.jsx)("li", {
                                        className: uw()("DocsTimelineNotch", {
                                          Passed: Fw < jw,
                                          Active: Fw === jw
                                        }),
                                        children: (0, hw.jsx)(Mj, {
                                          entry: Pw,
                                          isActive: Fw === jw,
                                          onNavigate: Dw,
                                          label: Pw.text,
                                          children: (0, hw.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Uw && void 0 !== Uw ? Uw : Pw.text
                                          })
                                        })
                                      }, Pw.anchor)
                                    }))
                                  })]
                                }, Uw[0].entry.anchor)
                              }))
                            })
                          }

                          function fj(ww) {
                            let {
                              isChangelog: Pw,
                              toc: Uw,
                              activeAnchor: Fw,
                              onNavigate: Dw
                            } = ww;
                            return 0 === Uw.length ? null : (0, hw.jsxs)(hw.Fragment, {
                              children: [(0, hw.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Pw ? "Updates" : "On this page"
                              }), Pw ? (0, hw.jsx)(mj, {
                                toc: Uw,
                                activeAnchor: Fw,
                                onNavigate: Dw
                              }) : (0, hw.jsx)("ul", {
                                children: Uw.map((ww => (0, hw.jsx)("li", {
                                  children: (0, hw.jsx)(Mj, {
                                    entry: ww,
                                    isActive: ww.anchor === Fw,
                                    onNavigate: Dw,
                                    children: ww.text.replace(/`/g, "")
                                  })
                                }, ww.anchor)))
                              })]
                            })
                          }
                          const Bj = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            zj = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Yj = 20,
                            Sj = 10,
                            ij = 40,
                            kj = 120,
                            xj = new Map;

                          function Gj(ww) {
                            if (ww.hasTextureCatalogue) return Tw().map((Pw => ({
                              page: ww,
                              anchor: Jw(Pw.name),
                              title: Pw.name,
                              kind: "Texture",
                              text: Pw.blocks,
                              listedUnder: ww.title
                            })));
                            const Pw = ww.gallery;
                            if (!Pw) return [];
                            if (uF(Pw)) return function(ww) {
                              return pF(ww).entries.map((ww => ww.name))
                            }(Pw).map((Uw => ({
                              page: ww,
                              anchor: sF(Pw, Uw),
                              title: Uw,
                              kind: zj[Pw],
                              text: "",
                              listedUnder: ww.title
                            })));
                            const Uw = MP(ww);
                            return (0, zw.t)(Uw).flatMap((Fw => {
                              const Dw = Fw.heading ? `${ww.title} \u203a ${Fw.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ww.title;
                              return AF(Pw, Uw, Fw.blocks).flatMap((Uw => "names" !== Uw.kind ? [] : Uw.names.map((Fw => {
                                const uw = Uw.isSongs ? "Song" : zj[Pw];
                                return {
                                  page: ww,
                                  anchor: Fw.anchor,
                                  title: Fw.name,
                                  kind: uw,
                                  text: "",
                                  listedUnder: Dw
                                }
                              }))))
                            }))
                          }

                          function vj(ww) {
                            return ww.filter((ww => "paragraph" === ww.kind)).map(zw.j).join(" ").replace(/[`*]/g, "")
                          }

                          function Cj(ww) {
                            return MP(ww).sections.flatMap((Pw => DP(Pw).cards.map((Pw => {
                              var Uw, Fw;
                              return {
                                page: ww,
                                anchor: Pw.heading.anchor,
                                title: Pw.heading.text,
                                kind: null !== (Uw = null === (Fw = ww.cardKind) || void 0 === Fw ? void 0 : Fw.one) && void 0 !== Uw ? Uw : "Section",
                                text: vj(Pw.blocks)
                              }
                            }))))
                          }

                          function yj(ww, Pw, Uw) {
                            const Fw = ww.title.toLowerCase();
                            let Dw = 0;
                            if (Fw === Pw) Dw = 100;
                            else if (Fw.startsWith(Pw)) Dw = 80;
                            else if (Fw.includes(Pw)) Dw = 60;
                            else if (Uw.every((ww => Fw.includes(ww)))) Dw = 45;
                            else {
                              if (!ww.text.toLowerCase().includes(Pw)) return 0;
                              Dw = 20
                            }
                            return Dw - Math.min(Fw.length / 10, 9) + ("Page" === ww.kind ? 8 : "Method" === ww.kind ? 3 : 0) - (ww.listedUnder ? Yj : 0)
                          }

                          function Rj(ww, Pw) {
                            const Uw = ww.toLowerCase().indexOf(Pw),
                              Fw = Math.max(0, Uw - kj / 3);
                            return `${Fw>0?"\u2026":""}${ww.slice(Fw,Fw+kj)}${Fw+kj<ww.length?"\u2026":""}`
                          }

                          function Oj(ww) {
                            let {
                              text: Pw,
                              query: Uw
                            } = ww;
                            const Fw = Uw ? Pw.toLowerCase().indexOf(Uw) : -1;
                            return -1 === Fw ? (0, hw.jsx)(hw.Fragment, {
                              children: Pw
                            }) : (0, hw.jsxs)(hw.Fragment, {
                              children: [Pw.slice(0, Fw), (0, hw.jsx)("mark", {
                                children: Pw.slice(Fw, Fw + Uw.length)
                              }), Pw.slice(Fw + Uw.length)]
                            })
                          }

                          function cj(ww) {
                            let {
                              basePath: Pw,
                              section: Uw,
                              onClose: Dw
                            } = ww;
                            const jw = (0, pw.u)(),
                              [ow, Lw] = (0, Fw.useState)(""),
                              [Kw, tw] = (0, Fw.useState)(0),
                              ew = (0, Fw.useRef)(null),
                              Qw = (0, Fw.useRef)(null),
                              Ew = ow.trim().toLowerCase(),
                              gw = (0, Fw.useMemo)((() => {
                                const ww = function(ww) {
                                  let Pw = xj.get(ww);
                                  Pw || (Pw = lP.filter((Pw => Pw.section === ww)).flatMap((ww => {
                                    const Pw = MP(ww),
                                      Uw = {
                                        page: ww,
                                        anchor: "",
                                        title: ww.title,
                                        kind: "Page",
                                        text: ww.summary
                                      };
                                    if (ww.hasTextureCatalogue) return [Uw, ...Gj(ww)];
                                    if ("wgsl" === ww.layout) return [Uw, ...Pw.sections.map((Pw => ({
                                      page: ww,
                                      anchor: Pw.heading.anchor,
                                      title: Pw.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...Cj(ww)];
                                    const Fw = Pw.sections.flatMap((Pw => {
                                      const Uw = {
                                          page: ww,
                                          anchor: Pw.heading.anchor,
                                          title: Pw.heading.text.replace(/`/g, ""),
                                          kind: Bj[ww.layout],
                                          text: vj(Pw.blocks)
                                        },
                                        Fw = Pw.blocks.flatMap((Pw => "article" === ww.layout && "heading" === Pw.kind && 3 === Pw.level ? [{
                                          page: ww,
                                          anchor: Pw.anchor,
                                          title: Pw.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: Uw.title
                                        }] : []));
                                      return [Uw, ...Fw]
                                    }));
                                    return [Uw, ...Fw, ...Gj(ww)]
                                  })), xj.set(ww, Pw));
                                  return Pw
                                }(Uw);
                                if (!Ew) return ww.filter((ww => "Page" === ww.kind));
                                const Pw = Ew.split(/\s+/);
                                let Fw = 0;
                                return ww.map((ww => ({
                                  entry: ww,
                                  score: yj(ww, Ew, Pw)
                                }))).filter((ww => ww.score > 0)).sort(((ww, Pw) => Pw.score - ww.score)).filter((ww => !ww.entry.listedUnder || (Fw++, Fw <= Sj))).slice(0, ij).map((ww => ww.entry))
                              }), [Ew, Uw]);
                            (0, Fw.useEffect)((() => {
                              tw(0)
                            }), [Ew]), (0, Fw.useEffect)((() => {
                              const ww = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === ww || void 0 === ww || ww.focus()
                              }
                            }), []), (0, Fw.useEffect)((() => {
                              var ww, Pw;
                              null === (ww = ew.current) || void 0 === ww || null === (Pw = ww.querySelector(".Active")) || void 0 === Pw || Pw.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Kw]);
                            const Ww = ww => {
                              jw(zP(Pw, ww.page, ww.anchor)), Dw()
                            };
                            return (0, hw.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: ww => {
                                ww.target === ww.currentTarget && Dw()
                              },
                              children: (0, hw.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: ww => {
                                  ww.target !== Qw.current && ww.preventDefault()
                                },
                                onKeyDown: ww => {
                                  if ("Escape" === ww.key) Dw();
                                  else if ("Tab" === ww.key) {
                                    var Pw;
                                    ww.preventDefault(), null === (Pw = Qw.current) || void 0 === Pw || Pw.focus()
                                  }
                                },
                                children: [(0, hw.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, hw.jsx)(Zw, {
                                    name: "magnifying-glass"
                                  }), (0, hw.jsx)("input", {
                                    ref: Qw,
                                    autoFocus: !0,
                                    value: ow,
                                    placeholder: kD[Uw].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": gw.length > 0 ? `DocsSearchResult-${Kw}` : void 0,
                                    onChange: ww => {
                                      Lw(ww.target.value)
                                    },
                                    onKeyDown: ww => {
                                      if ("ArrowDown" === ww.key || "ArrowUp" === ww.key) {
                                        ww.preventDefault();
                                        const Pw = "ArrowDown" === ww.key ? 1 : -1;
                                        tw((Kw + Pw + gw.length) % Math.max(gw.length, 1))
                                      } else "Enter" === ww.key && gw[Kw] && Ww(gw[Kw])
                                    }
                                  }), (0, hw.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, hw.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: ew,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Ew && (0, hw.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), gw.map(((ww, Pw) => {
                                    var Uw;
                                    return (0, hw.jsxs)("li", {
                                      id: `DocsSearchResult-${Pw}`,
                                      role: "option",
                                      "aria-selected": Pw === Kw,
                                      className: uw()("DocsSearchResult", {
                                        Active: Pw === Kw
                                      }),
                                      onMouseMove: () => {
                                        tw(Pw)
                                      },
                                      onClick: () => {
                                        Ww(ww)
                                      },
                                      children: [(0, hw.jsx)(Zw, {
                                        name: ww.page.icon
                                      }), (0, hw.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, hw.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, hw.jsx)(Oj, {
                                            text: ww.title,
                                            query: Ew
                                          })
                                        }), ww.text && (0, hw.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, hw.jsx)(Oj, {
                                            text: Rj(ww.text, Ew),
                                            query: Ew
                                          })
                                        })]
                                      }), (0, hw.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === ww.kind ? "Page" : null !== (Uw = ww.listedUnder) && void 0 !== Uw ? Uw : `${ww.kind} \xb7 ${ww.page.title}`
                                      })]
                                    }, `${ww.page.id}#${ww.anchor}`)
                                  })), Ew && 0 === gw.length && (0, hw.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", ow, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Tj(ww, Pw) {
                            if (Pw < 10) return `${ww.toFixed(1)}s`;
                            const Uw = Math.floor(ww);
                            return `${Math.floor(Uw/60)}:${String(Uw%60).padStart(2,"0")}`
                          }

                          function Jj() {
                            const ww = bF((ww => ww.track)),
                              Pw = bF((ww => ww.volume)),
                              [Uw, Dw] = (0, Fw.useState)(0),
                              jw = (0, Fw.useRef)(OF);
                            if ((0, Fw.useEffect)((() => {
                                if (!ww) return;
                                if (Dw(FD()), "playing" !== ww.status) return;
                                let Pw = 0;
                                const Uw = () => {
                                  Dw(FD()), Pw = requestAnimationFrame(Uw)
                                };
                                return Pw = requestAnimationFrame(Uw), () => {
                                  cancelAnimationFrame(Pw)
                                }
                              }), [ww]), !ww) return null;
                            const pw = "paused" !== ww.status,
                              ow = Math.min(Uw, ww.duration);
                            return (0, hw.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, hw.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, hw.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": pw ? `Pause ${ww.name}` : `Play ${ww.name}`,
                                  onClick: UD,
                                  children: (0, hw.jsx)(Zw, {
                                    name: pw ? "pause" : "play"
                                  })
                                }), (0, hw.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, hw.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, hw.jsx)("code", {
                                      children: ww.name
                                    }), (0, hw.jsx)("span", {
                                      children: ww.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, hw.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, hw.jsx)("span", {
                                      children: Tj(ow, ww.duration)
                                    }), (0, hw.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: ww.duration || 1,
                                      step: .01,
                                      value: ow,
                                      disabled: 0 === ww.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Tj(ow,ww.duration)} of ${Tj(ww.duration,ww.duration)}`,
                                      onChange: ww => {
                                        const Pw = Number(ww.target.value);
                                        ! function(ww) {
                                          var Pw;
                                          rF = ww, null === (Pw = JF) || void 0 === Pw || Pw.seek(ww)
                                        }(Pw), Dw(Pw)
                                      }
                                    }), (0, hw.jsx)("span", {
                                      children: ww.duration > 0 ? Tj(ww.duration, ww.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, hw.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, hw.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Pw ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Pw ? DD(jw.current) : (jw.current = Pw, DD(0))
                                    },
                                    children: (0, hw.jsx)(Zw, {
                                      name: "volume",
                                      className: uw()({
                                        Muted: 0 === Pw
                                      })
                                    })
                                  }), (0, hw.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Pw,
                                    "aria-label": "Volume",
                                    onChange: ww => {
                                      DD(Number(ww.target.value))
                                    }
                                  })]
                                }), (0, hw.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Pw;
                                    null === (Pw = document.querySelector(`[data-docs-track="${CSS.escape(cF(ww.name,ww.isSong))}"]`)) || void 0 === Pw || Pw.focus(), uD()
                                  },
                                  children: (0, hw.jsx)(Zw, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Vj = Uw(36);
                          const rj = "docsTheme",
                            Ij = window.matchMedia("(prefers-color-scheme: light)");

                          function Xj(ww) {
                            let {
                              theme: Pw,
                              onChange: Uw
                            } = ww;
                            const Fw = "dark" === Pw ? "light" : "dark";
                            return (0, hw.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${Fw} theme`,
                              title: `Switch to ${Fw} theme`,
                              onClick: () => {
                                Uw(Fw)
                              },
                              children: (0, hw.jsx)(Zw, {
                                name: "dark" === Pw ? "moon" : "sun"
                              })
                            })
                          }
                          const Nj = "https://github.com/Bloxdy/code-api",
                            bj = "https://discord.gg/playbloxd",
                            wp = 180,
                            Pp = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function Up(ww) {
                            let {
                              basePath: Pw,
                              activePage: Uw,
                              embedded: Fw,
                              onNavigate: Dw
                            } = ww;
                            return (0, hw.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: xD(Uw.section, Fw).map((ww => (0, hw.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, hw.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: ww.title
                                }), ww.links.map((ww => {
                                  var Fw;
                                  let {
                                    pageId: pw,
                                    label: ow
                                  } = ww;
                                  const Lw = HP(pw);
                                  return (0, hw.jsxs)(jw.e, {
                                    to: zP(Pw, Lw),
                                    className: uw()("DocsNavLink", {
                                      Active: Lw.id === Uw.id
                                    }),
                                    "aria-current": Lw.id === Uw.id ? "page" : void 0,
                                    onClick: Dw,
                                    children: [(0, hw.jsx)(Zw, {
                                      name: Lw.icon
                                    }), (0, hw.jsx)("span", {
                                      children: null !== (Fw = null !== ow && void 0 !== ow ? ow : Lw.navTitle) && void 0 !== Fw ? Fw : Lw.title
                                    })]
                                  }, Lw.id)
                                }))]
                              }, ww.key)))
                            })
                          }

                          function Fp(ww) {
                            let {
                              basePath: Pw,
                              page: Uw
                            } = ww;
                            const Fw = (Dw = Uw.section, dP.filter((ww => ww.section === Dw)).flatMap((ww => ww.pageIds)));
                            var Dw;
                            const uw = Fw.indexOf(Uw.id),
                              pw = uw > 0 ? HP(Fw[uw - 1]) : null,
                              ow = uw < Fw.length - 1 ? HP(Fw[uw + 1]) : null;
                            return (0, hw.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [pw ? (0, hw.jsxs)(jw.e, {
                                className: "DocsPagerLink Previous",
                                to: zP(Pw, pw),
                                children: [(0, hw.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, hw.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: pw.title
                                })]
                              }) : (0, hw.jsx)("span", {}), ow && (0, hw.jsxs)(jw.e, {
                                className: "DocsPagerLink Next",
                                to: zP(Pw, ow),
                                children: [(0, hw.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, hw.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: ow.title
                                })]
                              })]
                            })
                          }

                          function Dp(ww) {
                            let {
                              basePath: Pw,
                              embedded: Uw = !1
                            } = ww;
                            const {
                              pageSlug: Dw = "",
                              subPageSlug: Lw
                            } = (0, pw.A)(), Kw = (0, pw.t)(), tw = (0, pw.u)(), ew = (Qw = Lw ? `${Dw}/${Lw}` : Dw, lP.find((ww => ww.slug === Qw)));
                            var Qw;
                            const [Ew, gw] = function() {
                              const [ww, Pw] = (0, Fw.useState)((() => {
                                const ww = Vj.h.getItem(rj);
                                return "dark" === ww || "light" === ww ? ww : null
                              })), [Uw, Dw] = (0, Fw.useState)(Ij.matches ? "light" : "dark");
                              return (0, Fw.useEffect)((() => {
                                const ww = () => {
                                  Dw(Ij.matches ? "light" : "dark")
                                };
                                return Ij.addEventListener("change", ww), () => {
                                  Ij.removeEventListener("change", ww)
                                }
                              }), []), [null !== ww && void 0 !== ww ? ww : Uw, ww => {
                                Vj.h.setItem(rj, ww), Pw(ww)
                              }]
                            }(), [Ww, nw] = (0, Fw.useState)(null), [sw, aw] = (0, Fw.useState)(!1), [Aw, lw] = (0, Fw.useState)(!1), [dw, Hw] = (0, Fw.useState)([]), qw = function(ww, Pw) {
                              const [Uw, Dw] = (0, Fw.useState)("");
                              return (0, Fw.useEffect)((() => {
                                if (!Pw) return;
                                let Uw = 0;
                                const Fw = () => {
                                    var Fw, uw;
                                    Uw = 0;
                                    const jw = Pw.getBoundingClientRect().top + wp;
                                    let pw = null !== (Fw = null === (uw = ww[0]) || void 0 === uw ? void 0 : uw.anchor) && void 0 !== Fw ? Fw : "";
                                    for (const Pw of ww) {
                                      const ww = document.getElementById(Pw.anchor);
                                      ww && ww.getBoundingClientRect().top <= jw && (pw = Pw.anchor)
                                    }
                                    Pw.scrollTop + Pw.clientHeight >= Pw.scrollHeight - 2 && Pw.scrollTop > 0 && ww.length > 0 && (pw = ww[ww.length - 1].anchor), Dw(pw)
                                  },
                                  uw = () => {
                                    Uw || (Uw = requestAnimationFrame(Fw))
                                  };
                                return Fw(), Pw.addEventListener("scroll", uw, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Uw), Pw.removeEventListener("scroll", uw)
                                }
                              }), [ww, Pw]), Uw
                            }(dw, Ww), Mw = "" === Dw && Kw.hash ? function(ww) {
                              const Pw = (0, zw.n)(ww);
                              if (mP(HP("welcome"), Pw)) return null;
                              const Uw = Object.hasOwn(BP, Pw) ? BP[Pw] : null;
                              if (Uw) return {
                                page: HP(Uw.pageId),
                                anchor: Uw.anchor
                              };
                              const Fw = HP("readme");
                              return mP(Fw, Pw) ? {
                                page: Fw,
                                anchor: Pw
                              } : fP(`#${Pw}`)
                            }(Kw.hash) : null;
                            (0, Fw.useEffect)((() => (ow.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              ow.d.set({
                                musicOnFromPage: !0
                              }), uD()
                            })), []), (0, Fw.useEffect)((() => {
                              const ww = ww => {
                                const Pw = ww.target;
                                if (Pw.closest(".DocsTextDialog")) return;
                                const Uw = Pw.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Pw.tagName);
                                "k" === ww.key && (ww.metaKey || ww.ctrlKey) || "/" === ww.key && !Uw ? (ww.preventDefault(), lw(!0)) : "Escape" === ww.key && aw(!1)
                              };
                              return window.addEventListener("keydown", ww), () => {
                                window.removeEventListener("keydown", ww)
                              }
                            }), []);
                            const mw = (0, Fw.useRef)(null);
                            (0, Fw.useLayoutEffect)((() => {
                              var ww, Pw;
                              if (!Ww) return;
                              const Uw = mw.current === Kw.pathname;
                              mw.current = Kw.pathname;
                              const Fw = (0, zw.n)(Kw.hash),
                                Dw = Fw ? document.getElementById(Fw) : null;
                              if (null === (ww = Ww.querySelector(".DocsTargeted")) || void 0 === ww || ww.classList.remove("DocsTargeted"), null === Dw || void 0 === Dw || null === (Pw = Dw.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Pw || Pw.classList.add("DocsTargeted"), Dw) {
                                var uw;
                                const ww = Dw.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (uw = Dw.closest(".DocsChangelogEntry")) && void 0 !== uw ? uw : Dw).scrollIntoView({
                                  block: ww ? "center" : "start",
                                  behavior: Uw ? "smooth" : "auto"
                                })
                              } else Uw || Ww.scrollTo({
                                top: 0
                              })
                            }), [Ww, Kw.pathname, Kw.hash, Kw.key]);
                            const fw = (0, Fw.useCallback)((() => {
                                aw(!1)
                              }), []),
                              Bw = (0, Fw.useCallback)((ww => {
                                tw({
                                  hash: ww
                                })
                              }), [tw]);
                            if (Mw) return (0, hw.jsx)(pw.e, {
                              replace: !0,
                              to: zP(Pw, Mw.page, Mw.anchor)
                            });
                            if (!ew) return (0, hw.jsx)(pw.e, {
                              replace: !0,
                              to: Pw
                            });
                            const Yw = Uw ? "div" : "main",
                              Sw = kD[ew.section];
                            return (0, hw.jsx)(UU.Provider, {
                              value: Pw,
                              children: (0, hw.jsx)(DU.Provider, {
                                value: Ww,
                                children: (0, hw.jsxs)("div", {
                                  ref: nw,
                                  className: uw()("DocsSite", {
                                    Embedded: Uw,
                                    NavOpen: sw
                                  }),
                                  "data-theme": Ew,
                                  children: [(0, hw.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, hw.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": sw ? "Close menu" : "Open menu",
                                      "aria-expanded": sw,
                                      onClick: () => {
                                        aw(!sw)
                                      },
                                      children: (0, hw.jsx)(Zw, {
                                        name: sw ? "cross" : "menu"
                                      })
                                    }), (0, hw.jsxs)(jw.e, {
                                      to: zP(Pw, HP(Sw.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, hw.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, hw.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, hw.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: Sw.name
                                      })]
                                    }), (0, hw.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        lw(!0)
                                      },
                                      children: [(0, hw.jsx)(Zw, {
                                        name: "magnifying-glass"
                                      }), (0, hw.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, hw.jsxs)("kbd", {
                                        children: [Pp ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, hw.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, hw.jsxs)("a", {
                                        href: bj,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, hw.jsx)(Zw, {
                                          name: "discord"
                                        }), (0, hw.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === ew.section && (0, hw.jsxs)("a", {
                                        href: Nj,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, hw.jsx)(Zw, {
                                          name: "external-link"
                                        }), (0, hw.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Uw && (0, hw.jsxs)(jw.e, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, hw.jsx)(Zw, {
                                          name: "play"
                                        }), (0, hw.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, hw.jsx)(Xj, {
                                        theme: Ew,
                                        onChange: gw
                                      })]
                                    })]
                                  }), (0, hw.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, hw.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, hw.jsx)(Up, {
                                        basePath: Pw,
                                        activePage: ew,
                                        embedded: Uw,
                                        onNavigate: fw
                                      })
                                    }), (0, hw.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: fw
                                    }), (0, hw.jsxs)(Yw, {
                                      className: "DocsMain",
                                      children: [(0, hw.jsx)(FU.Provider, {
                                        value: ew.section,
                                        children: (0, hw.jsx)(Hj, {
                                          page: ew,
                                          onTocChange: Hw
                                        }, ew.id)
                                      }), (0, hw.jsx)(Fp, {
                                        basePath: Pw,
                                        page: ew
                                      })]
                                    }), (0, hw.jsx)("aside", {
                                      className: uw()("DocsToc", {
                                        Timeline: "changelog" === ew.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, hw.jsx)(fj, {
                                        isChangelog: "changelog" === ew.layout,
                                        toc: dw,
                                        activeAnchor: qw,
                                        onNavigate: Bw
                                      })
                                    })]
                                  }), (0, hw.jsx)(Jj, {}), Aw && (0, hw.jsx)(cj, {
                                    basePath: Pw,
                                    section: ew.section,
                                    onClose: () => {
                                      lw(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7875: (ww, Pw, Uw) => {
                          Uw.d(Pw, {
                            C: () => Cw,
                            E: () => Ew,
                            F: () => Ww,
                            J: () => mw,
                            N: () => tw,
                            P: () => Bw,
                            Q: () => Zw,
                            T: () => vw,
                            W: () => xw,
                            Z: () => jw,
                            ab: () => Gw,
                            b: () => ow,
                            eb: () => Lw,
                            f: () => nw,
                            h: () => qw,
                            ib: () => pw,
                            jb: () => iw,
                            kb: () => kw,
                            l: () => gw,
                            mb: () => sw,
                            n: () => Qw,
                            pb: () => fw,
                            q: () => ew,
                            r: () => zw,
                            v: () => hw,
                            y: () => Yw
                          });
                          var Fw = Uw(7877),
                            Dw = Uw(776),
                            uw = Uw(7023);
                          const jw = "/shader-packs",
                            pw = `${jw}/publish`,
                            ow = "/docs/shaders";

                          function Lw(ww) {
                            return `${jw}/${encodeURIComponent(ww)}`
                          }
                          let Kw = null;

                          function tw(ww) {
                            Kw = ww
                          }

                          function ew() {
                            return Kw
                          }

                          function Qw() {
                            Kw = null
                          }

                          function hw(ww) {
                            return ww.playerHasRank("developer") || ww.playerHasRank("admin")
                          }
                          const Ew = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            Zw = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function gw(ww, Pw) {
                            return ww.withFeatures.includes(Pw) ? "with" : ww.withoutFeatures.includes(Pw) ? "without" : null
                          }

                          function Ww(ww) {
                            return null === ww ? "with" : "with" === ww ? "without" : null
                          }

                          function nw(ww) {
                            return "with" === ww ? "only" : null === ww ? "include" : void 0
                          }

                          function sw(ww, Pw) {
                            const Uw = gw(ww, Pw),
                              Fw = ww => ww.filter((ww => ww !== Pw));
                            return {
                              withFeatures: null === Uw ? [...ww.withFeatures, Pw] : Fw(ww.withFeatures),
                              withoutFeatures: "with" === Uw ? [...ww.withoutFeatures, Pw] : Fw(ww.withoutFeatures)
                            }
                          }
                          const aw = "section",
                            Aw = "sort",
                            lw = "filters",
                            dw = "q",
                            Hw = "banned",
                            qw = "popular",
                            Mw = "strict";

                          function mw(ww) {
                            var Pw, Uw, Dw;
                            const jw = ww.get(aw),
                              pw = (null !== (Pw = ww.get(lw)) && void 0 !== Pw ? Pw : Mw).split(","),
                              ow = ww.get(Hw);
                            return {
                              section: "favourites" === jw || "mine" === jw ? jw : "explore",
                              sort: null !== (Uw = Fw.A.find((Pw => Pw === ww.get(Aw)))) && void 0 !== Uw ? Uw : qw,
                              withFeatures: Ew.filter((ww => pw.includes(ww) && !pw.includes(`-${ww}`))),
                              withoutFeatures: Ew.filter((ww => pw.includes(`-${ww}`))),
                              searchQuery: (null === (Dw = ww.get(dw)) || void 0 === Dw ? void 0 : Dw.slice(0, Fw.J)) || null,
                              pageNumber: (0, uw.f)(ww.get(uw.e)),
                              banned: "only" === ow ? "with" : "include" === ow ? null : "without"
                            }
                          }

                          function fw(ww, Pw) {
                            var Uw;
                            const Fw = Sw(Pw);
                            (0, uw.h)(ww, aw, "explore" === Pw.section ? null : Pw.section), (0, uw.h)(ww, Aw, Pw.sort === qw ? null : Pw.sort), (0, uw.h)(ww, lw, Fw === Mw ? null : Fw), (0, uw.h)(ww, dw, Pw.searchQuery), (0, uw.h)(ww, Hw, null !== (Uw = nw(Pw.banned)) && void 0 !== Uw ? Uw : null), (0, uw.k)(ww, Pw.pageNumber)
                          }

                          function Bw(ww) {
                            const Pw = new URLSearchParams;
                            return fw(Pw, {
                              section: "explore",
                              sort: qw,
                              withFeatures: "strict" === ww ? [ww] : [ww, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${jw}?${Pw.toString()}`
                          }

                          function zw(ww) {
                            return Sw(ww) === Mw
                          }

                          function Yw(ww) {
                            return null !== ww.searchQuery || "with" === ww.banned || Sw(ww) !== Mw
                          }

                          function Sw(ww) {
                            return Ew.flatMap((Pw => {
                              const Uw = gw(ww, Pw);
                              return "with" === Uw ? [Pw] : "without" === Uw ? [`-${Pw}`] : []
                            })).join(",")
                          }
                          const iw = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            kw = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function xw(ww) {
                            return Math.round(100 * Math.max(0, 1 - 1 / ww))
                          }

                          function Gw(ww, Pw, Uw, Dw) {
                            const uw = [];
                            ww.isBanned && uw.push({
                              tone: "warning",
                              text: Dw("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: jw
                            } = ww;
                            if (null === ww.brokenError || jw && !jw.error || uw.push({
                                tone: "warning",
                                text: Dw("shaderPackListing:ownerBroken"),
                                detail: ww.brokenError
                              }), null !== jw && void 0 !== jw && jw.error) uw.push({
                              tone: "warning",
                              text: Dw(Pw ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, Fw.r)(jw.error) ? null : jw.error
                            });
                            else if (jw) {
                              const ww = null === jw.renderNotBefore ? 0 : jw.renderNotBefore - Uw,
                                Fw = String(Math.ceil(ww / 6e4)),
                                pw = Dw(Pw ? ww > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ww > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: Fw
                                });
                              uw.push({
                                tone: "info",
                                text: pw,
                                detail: null
                              })
                            }
                            return ww.listed || uw.push({
                              tone: "info",
                              text: Dw("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), uw
                          }

                          function vw(ww) {
                            return Math.max(1, Math.round(ww / 1024))
                          }

                          function Cw(ww, Pw, Uw) {
                            return ww instanceof Dw.d && ww.errorMessageForUser ? ww.errorMessageForUser : Pw(Uw)
                          }
                        }, 7850: (ww, Pw, Uw) => {
                          Uw.d(Pw, {
                            c: () => Kw,
                            e: () => tw
                          });
                          var Fw = Uw(7858),
                            Dw = Uw(18);
                          const uw = .25,
                            jw = .85,
                            pw = .02,
                            ow = .01;

                          function Lw(ww, Pw, Uw, Fw, Dw, uw, pw) {
                            const {
                              waveform: ow,
                              pitchHz: Lw,
                              attackMs: Kw,
                              releaseMs: tw,
                              lowpassHz: ew
                            } = Uw, Qw = Dw + Fw.durationMs / 1e3, hw = Lw * 2 ** (Fw.semitones / 12), Ew = ww.createOscillator();
                            Ew.type = ow, Ew.frequency.setValueAtTime(hw, Dw), Ew.frequency.exponentialRampToValueAtTime(hw * 2 ** (Fw.glideSemitones / 12), Qw);
                            const Zw = Dw + Math.min(Kw, Fw.durationMs) / 1e3,
                              gw = ww.createGain();
                            gw.gain.setValueAtTime(0, Dw), gw.gain.linearRampToValueAtTime(uw, Zw), gw.gain.linearRampToValueAtTime(uw * jw, Math.max(Zw, Qw - tw / 1e3)), gw.gain.linearRampToValueAtTime(0, Qw);
                            const Ww = [Ew];
                            if (null !== ew) {
                              const Pw = ww.createBiquadFilter();
                              Pw.type = "lowpass", Pw.frequency.value = ew, Ww.push(Pw)
                            }
                            Ww.push(gw, Pw);
                            for (let jw = 1; jw < Ww.length; jw++) Ww[jw - 1].connect(Ww[jw]);
                            return Ew.onended = () => {
                              for (const ww of Ww.slice(0, -1)) ww.disconnect();
                              pw()
                            }, Ew.start(Dw), Ew.stop(Qw), Ew
                          }

                          function Kw(ww, Pw, Uw, Fw, Dw, jw) {
                            if (0 === Fw.length) return jw(), () => {};
                            const Kw = uw * Uw.volume * Dw,
                              tw = ww.createGain();
                            tw.connect(Pw);
                            const ew = ww.currentTime + pw,
                              Qw = new Set;
                            for (const uw of Fw) {
                              const Pw = Lw(ww, tw, Uw, uw, ew + uw.atMs / 1e3, Kw * uw.level, (() => {
                                Qw.delete(Pw), 0 === Qw.size && (tw.disconnect(), jw())
                              }));
                              Qw.add(Pw)
                            }
                            return () => {
                              const Pw = ww.currentTime;
                              tw.gain.setTargetAtTime(0, Pw, ow);
                              for (const ww of Qw) try {
                                ww.stop(Pw + 5 * ow)
                              } catch {}
                            }
                          }

                          function tw(ww, Pw) {
                            var Uw;
                            const uw = Fw.Howler.ctx,
                              jw = Fw.Howler.masterGain;
                            if (!uw || !jw || !Dw.d.get("soundOnFromAd")) return () => {};
                            const pw = Fw.Howler;
                            return null === (Uw = pw._autoResume) || void 0 === Uw || Uw.call(pw), Kw(uw, jw, ww, Pw, Dw.d.get("soundVolume"), (() => {
                              var ww;
                              null === (ww = pw._autoSuspend) || void 0 === ww || ww.call(pw)
                            }))
                          }
                        }, 7804: (ww, Pw, Uw) => {
                          Uw.d(Pw, {
                            d: () => pw,
                            f: () => Dw,
                            i: () => ow,
                            m: () => jw,
                            p: () => uw
                          });
                          var Fw = Uw(2097);
                          const Dw = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            uw = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            jw = `${Fw.j} lists every page of the Bloxd Code API docs.`;

                          function pw(ww, Pw) {
                            return `${ww.url}${encodeURIComponent(Pw.toWellFormed())}`
                          }

                          function ow(ww) {
                            const Pw = pw(Dw, ww);
                            return Pw.length <= 3e4 ? {
                              url: Pw,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Dw.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7858: (ww, Pw, Uw) => {
                          Uw.r(Pw), Uw.d(Pw, {
                            Howl: () => Dw.Howl,
                            Howler: () => Dw.Howler,
                            howlerOutput: () => ow,
                            howlerResumed: () => lw,
                            musicOutput: () => sw,
                            readyAudioContext: () => Hw,
                            resumeHowler: () => Aw,
                            whenAudioOutput: () => Zw
                          });
                          var Fw, Dw = Uw(7863),
                            uw = Uw(6345),
                            jw = Uw(7206);
                          const pw = Dw.Howler,
                            ow = pw;

                          function Lw() {
                            var ww, Pw;
                            if (pw.ctx || !pw.usingWebAudio || "undefined" === typeof AudioContext || !(0, jw.k)()) return;
                            const Uw = navigator.audioSession;
                            let Fw;
                            "auto" === (null === Uw || void 0 === Uw ? void 0 : Uw.type) && (Uw.type = "ambient");
                            try {
                              Fw = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Dw = Fw.createGain();
                            Dw.gain.setValueAtTime(pw._muted ? 0 : null !== (ww = pw._volume) && void 0 !== ww ? ww : 1, Fw.currentTime), Dw.connect(Fw.destination), pw.ctx = Fw, pw.masterGain = Dw, null === (Pw = pw._setup) || void 0 === Pw || Pw.call(pw)
                          }
                          pw._mobileUnloaded = !0;
                          const Kw = pw.volume.bind(Dw.Howler);
                          pw.volume = function() {
                            return Lw(), Kw(...arguments)
                          };
                          const tw = pw.mute.bind(Dw.Howler);
                          pw.mute = ww => (Lw(), tw(ww));
                          const ew = Dw.Howl.prototype,
                            Qw = ew.init;
                          ew.init = function(ww) {
                            return Lw(), Qw.call(this, ww)
                          };
                          let hw = [];
                          const Ew = pw._setup;

                          function Zw(ww) {
                            pw.ctx && pw.masterGain ? ww() : hw.push(ww)
                          }

                          function gw() {
                            for (; pw._html5AudioPool.length < pw.html5PoolSize;) {
                              const ww = new Audio;
                              ww._unlocked = !0, pw._releaseHtml5Audio(ww)
                            }
                            for (const Pw of pw._howls)
                              if (!Pw._webAudio)
                                for (const Uw of Pw._getSoundIds()) {
                                  var ww;
                                  const Fw = null === (ww = Pw._soundById(Uw)) || void 0 === ww ? void 0 : ww._node;
                                  Fw && !Fw._unlocked && (Fw._unlocked = !0, Fw.load())
                                }
                          }
                          pw._setup = function() {
                            if (null === Ew || void 0 === Ew || Ew.call(this), pw.ctx && pw.masterGain && hw.length > 0) {
                              const Pw = hw;
                              hw = [];
                              for (const Uw of Pw) try {
                                Uw()
                              } catch (ww) {
                                console.error("Audio output waiter failed", ww)
                              }
                            }
                          }, (0, jw.k)() && (pw._unlockAudio = () => {
                            const ww = pw.ctx;
                            if (pw._audioUnlocked || !ww) return;
                            pw.autoUnlock = !1;
                            const Pw = ww.createBuffer(1, 1, 22050);
                            pw._scratchBuffer = Pw;
                            const Uw = new AbortController;
                            let Fw = "afterPaint";
                            const Dw = () => {
                                var Fw;
                                if (pw._audioUnlocked) return;
                                null === (Fw = pw._autoResume) || void 0 === Fw || Fw.call(pw);
                                const Dw = ww.createBufferSource();
                                Dw.buffer = Pw, Dw.connect(ww.destination), Dw.start(0), ww.resume().catch((() => {})), Dw.onended = () => {
                                  Dw.disconnect(0), pw._audioUnlocked = !0, Uw.abort();
                                  for (const ww of pw._howls) ww._emit("unlock")
                                }
                              },
                              ow = () => {
                                gw(), Dw()
                              },
                              Lw = Pw => {
                                if (gw(), "inTap" === Fw) {
                                  if ("running" === ww.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Dw()
                                } else "afterPaint" === Fw && (Fw = "queued", (0, uw.b)(Pw.timeStamp, (() => {
                                  Fw = "inTap", Dw()
                                })))
                              };
                            for (const uw of ["touchstart", "touchend"]) document.addEventListener(uw, ow, {
                              capture: !0,
                              signal: Uw.signal
                            });
                            for (const uw of jw.b) document.addEventListener(uw, Lw, {
                              capture: !0,
                              signal: Uw.signal
                            })
                          });
                          let Ww = 0;
                          const nw = null === (Fw = pw._autoSuspend) || void 0 === Fw ? void 0 : Fw.bind(Dw.Howler);

                          function sw() {
                            Hw();
                            const {
                              ctx: ww,
                              masterGain: Pw
                            } = pw;
                            return ww && Pw ? {
                              ctx: ww,
                              destination: Pw,
                              holdAwake: ww => {
                                var Pw, Uw;
                                (Ww += ww ? 1 : -1, ww) ? null === (Pw = pw._autoResume) || void 0 === Pw || Pw.call(pw): null === (Uw = pw._autoSuspend) || void 0 === Uw || Uw.call(pw)
                              },
                              sleep: () => {
                                var Pw;
                                if (Ww > 0 || "suspending" === pw.state || "running" !== ww.state) return;
                                aw(), null === (Pw = pw._autoSuspend) || void 0 === Pw || Pw.call(pw);
                                const Uw = pw._suspendTimer;
                                if (null === Uw || void 0 === Uw) return;
                                clearTimeout(Uw), pw._suspendTimer = null, pw.state = "suspending";
                                const Fw = () => {
                                  var ww, Pw;
                                  (pw.state = "suspended", pw._resumeAfterSuspend) && (delete pw._resumeAfterSuspend, null === (ww = pw._autoResume) || void 0 === ww || ww.call(pw), null === (Pw = pw._autoSuspend) || void 0 === Pw || Pw.call(pw))
                                };
                                ww.suspend().then(Fw, Fw)
                              },
                              wake: Aw
                            } : null
                          }

                          function aw() {
                            pw._suspendTimer && (clearTimeout(pw._suspendTimer), pw._suspendTimer = null)
                          }

                          function Aw() {
                            const ww = pw.ctx;
                            if (ww && "running" !== ww.state) {
                              if ("suspending" === pw.state) return pw._resumeAfterSuspend = !0, void ww.resume().catch((() => {}));
                              aw(), ww.resume().then(dw, (() => {}))
                            }
                          }

                          function lw() {
                            "suspending" !== pw.state ? dw() : pw._resumeAfterSuspend = !0
                          }

                          function dw() {
                            var ww;
                            pw.state = "running";
                            for (const Pw of pw._howls) Pw._emit("resume");
                            null === (ww = pw._autoSuspend) || void 0 === ww || ww.call(pw)
                          }

                          function Hw() {
                            var ww;
                            (pw.volume(), pw.ctx && pw.autoUnlock) && (null === (ww = pw._unlockAudio) || void 0 === ww || ww.call(pw))
                          }
                          nw && (pw._autoSuspend = () => Ww > 0 ? Dw.Howler : nw()), Promise.all([Uw.e(253), Uw.e(252)]).then((() => Uw(12765))).catch((ww => {
                            console.error("Button click sound failed to load", ww)
                          }))
                        }, 7761: (ww, Pw, Uw) => {
                          Uw.d(Pw, {
                            A: () => jw,
                            E: () => pw,
                            G: () => Hw,
                            b: () => dw,
                            e: () => sw,
                            h: () => Bw,
                            l: () => fw,
                            n: () => gw,
                            o: () => Aw,
                            q: () => nw,
                            r: () => aw,
                            s: () => qw,
                            u: () => Mw,
                            x: () => mw,
                            y: () => Ww
                          });
                          var Fw = Uw(7767);
                          const Dw = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let uw = Dw;

                          function jw(ww) {
                            uw = null !== ww && void 0 !== ww ? ww : Dw
                          }

                          function pw() {
                            return uw
                          }
                          const ow = new Set,
                            Lw = new Set;
                          let Kw = -1;
                          const tw = new Set,
                            ew = new Set;
                          let Qw = 0,
                            hw = 0;
                          const Ew = new Set,
                            Zw = new Set;

                          function gw(ww) {
                            return ow.add(ww), () => {
                              ow.delete(ww)
                            }
                          }

                          function Ww(ww, Pw) {
                            for (const Fw of ow) try {
                              Fw(ww)
                            } catch (Uw) {
                              Pw(Uw)
                            }
                          }

                          function nw(ww) {
                            return Lw.add(ww), () => {
                              Lw.delete(ww)
                            }
                          }

                          function sw(ww, Pw) {
                            const Uw = Kw < 0 ? 0 : ww - Kw;
                            Kw = ww;
                            for (const Dw of Lw) try {
                              Dw(Uw)
                            } catch (Fw) {
                              Pw(Fw)
                            }
                          }

                          function aw(ww) {
                            return tw.add(ww), () => {
                              tw.delete(ww)
                            }
                          }

                          function Aw(ww) {
                            return ew.add(ww), () => {
                              ew.delete(ww)
                            }
                          }
                          let lw = 0;

                          function dw(ww) {
                            lw += ww
                          }

                          function Hw() {
                            const ww = lw;
                            return lw = 0, ww
                          }

                          function qw(ww) {
                            return Ew.add(ww), () => {
                              Ew.delete(ww)
                            }
                          }

                          function Mw(ww) {
                            return Zw.add(ww), () => {
                              Zw.delete(ww)
                            }
                          }

                          function mw() {
                            Qw = 0, hw = 0, Kw = -1
                          }

                          function fw(ww, Pw) {
                            if ("paced" === ww) return hw += Pw, null;
                            if ("drawn" !== ww && "skipped" !== ww) return null;
                            const Uw = Pw + hw;
                            return hw = 0, Uw
                          }

                          function Bw(ww, Pw, Uw, Dw) {
                            const uw = (0, Fw.k)(Pw),
                              jw = ww > 0 ? performance.now() : 0;
                            for (let Fw = 0; Fw < ww; Fw++)
                              for (const ww of Ew) try {
                                ww()
                              } catch (pw) {
                                Dw(pw)
                              }
                            if (ww > 0 && dw(performance.now() - jw), null !== Uw) {
                              for (const ww of tw) try {
                                ww(Uw)
                              } catch (pw) {
                                Dw(pw)
                              }
                              Qw += Uw
                            }
                            if ("drawn" === Pw) {
                              const ww = Qw;
                              Qw = 0;
                              for (const Pw of ew) try {
                                Pw(ww)
                              } catch (pw) {
                                Dw(pw)
                              }
                            }
                            for (const Fw of Zw) try {
                              Fw(ww, uw)
                            } catch (pw) {
                              Dw(pw)
                            }
                          }
                        }, 7791: (ww, Pw, Uw) => {
                          Uw.d(Pw, {
                            e: () => ow,
                            f: () => uw,
                            i: () => pw
                          });
                          var Fw = Uw(4302),
                            Dw = Uw(7800);

                          function uw(ww) {
                            let {
                              action: Pw,
                              flags: Uw
                            } = ww;
                            return "mid-fire" === Pw && 0 !== (Uw & Fw.d.AltLeftClick)
                          }
                          const jw = new Set;

                          function pw(ww) {
                            return jw.add(ww), () => {
                              jw.delete(ww)
                            }
                          }

                          function ow(ww) {
                            const Pw = Dw.d[255 & ww];
                            if (void 0 === Pw) return;
                            const Uw = ww >>> 8 & 255,
                              uw = {
                                action: Pw,
                                down: 0 !== (Uw & Fw.d.Down),
                                flags: Uw,
                                press: ww >>> 16
                              };
                            for (const Fw of jw) Fw(uw)
                          }
                        }, 7800: (ww, Pw, Uw) => {
                          Uw.d(Pw, {
                            d: () => Dw,
                            f: () => uw,
                            i: () => jw,
                            m: () => Fw,
                            p: () => pw
                          });
                          const Fw = {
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
                            Dw = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            uw = {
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
                            jw = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            pw = [16]
                        }, 7651: (ww, Pw, Uw) => {
                          Uw.d(Pw, {
                            b: () => pw,
                            c: () => jw,
                            f: () => Lw
                          });
                          var Fw = Uw(4302),
                            Dw = Uw(4308);
                          const uw = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function jw(ww) {
                            return ww instanceof HTMLElement && (!!(ww.isContentEditable || ww instanceof HTMLTextAreaElement || ww instanceof HTMLSelectElement) || ww instanceof HTMLInputElement && !uw.has(ww.type))
                          }

                          function pw(ww) {
                            let Pw = null;
                            const Uw = Uw => {
                                const Dw = jw(Uw);
                                Dw !== Pw && (Pw = Dw, ww(Fw.k.UiCapture, Fw.z.Keyboard, 0, 0, Dw ? Fw.z.Keyboard : 0))
                              },
                              Dw = ww => {
                                Uw(ww.target)
                              },
                              uw = ww => {
                                Uw(ww.relatedTarget)
                              },
                              pw = () => {
                                Uw(document.activeElement)
                              },
                              ow = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", Dw, ow), document.addEventListener("focusout", uw, ow), document.addEventListener("keydown", pw, ow), Uw(document.activeElement), () => {
                              document.removeEventListener("focusin", Dw, ow), document.removeEventListener("focusout", uw, ow), document.removeEventListener("keydown", pw, ow)
                            }
                          }
                          const ow = new Map;

                          function Lw(ww, Pw) {
                            var Uw;
                            let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            ow.set(Fw, (null !== (Uw = ow.get(Fw)) && void 0 !== Uw ? Uw : 0) & ~ww | Pw & ww);
                            let uw = 0;
                            for (const Dw of ow.values()) uw |= Dw;
                            return (0, Dw.r)(ww, uw & ww)
                          }
                        }, 7736: (ww, Pw, Uw) => {
                          Uw.d(Pw, {
                            e: () => Fw,
                            g: () => jw,
                            j: () => Zw,
                            l: () => Ew,
                            m: () => pw,
                            n: () => Dw,
                            q: () => uw,
                            t: () => hw,
                            v: () => Qw,
                            w: () => ew
                          });
                          const Fw = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function Dw(ww) {
                            try {
                              return decodeURIComponent(ww.slice(1))
                            } catch {
                              return ww.slice(1)
                            }
                          }

                          function uw(ww) {
                            return ww.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const jw = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Fw.source}`, "g");

                          function pw(ww, Pw) {
                            return 2 === ww.length ? Pw.replace(/^ (.*) $/, "$1") : Pw
                          }

                          function ow(ww) {
                            return "" === ww.trim()
                          }

                          function Lw(ww) {
                            const Pw = [];
                            for (const Uw of ww.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Pw.length > 0 && Pw[Pw.length - 1].endsWith("\\") ? Pw[Pw.length - 1] += `|${Uw}` : Pw.push(Uw);
                            return Pw.map((ww => ww.trim().replaceAll("\\|", "|")))
                          }
                          const Kw = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function tw(ww) {
                            const Pw = [],
                              Uw = [{
                                indent: -1,
                                items: Pw
                              }];
                            let Fw = null;
                            for (const Dw of ww) {
                              const ww = Dw.match(Kw);
                              if (!ww) {
                                Fw && (Fw.text += ` ${Dw.trim()}`);
                                continue
                              }
                              const Pw = ww[1].replace(/\t/g, "  ").length;
                              for (; Pw <= Uw[Uw.length - 1].indent;) Uw.pop();
                              Fw = {
                                text: ww[3].trim(),
                                children: []
                              }, Uw[Uw.length - 1].items.push(Fw), Uw.push({
                                indent: Pw,
                                items: Fw.children
                              })
                            }
                            return Pw
                          }

                          function ew(ww) {
                            const Pw = ww.replace(/\r\n/g, "\n").split("\n"),
                              Uw = [];
                            let Fw = 0;
                            for (; Fw < Pw.length;) {
                              const ww = Pw[Fw];
                              if (ow(ww)) {
                                Fw++;
                                continue
                              }
                              const Dw = ww.match(/^\s*```\s*(\w*)\s*$/);
                              if (Dw) {
                                const ww = [];
                                for (Fw++; Fw < Pw.length && !/^\s*```\s*$/.test(Pw[Fw]);) ww.push(Pw[Fw]), Fw++;
                                Fw++, Uw.push({
                                  kind: "code",
                                  lang: Dw[1] || "text",
                                  code: ww.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const jw = ww.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (jw) {
                                const ww = jw[2].trim();
                                Uw.push({
                                  kind: "heading",
                                  level: jw[1].length,
                                  text: ww,
                                  anchor: uw(ww)
                                }), Fw++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(ww)) {
                                Uw.push({
                                  kind: "rule"
                                }), Fw++;
                                continue
                              }
                              if (ww.trim().startsWith("|") && Fw + 1 < Pw.length && /^\s*\|[\s:|-]+\|\s*$/.test(Pw[Fw + 1])) {
                                const Dw = Lw(ww),
                                  uw = [];
                                for (Fw += 2; Fw < Pw.length && Pw[Fw].trim().startsWith("|");) uw.push(Lw(Pw[Fw])), Fw++;
                                Uw.push({
                                  kind: "table",
                                  header: Dw,
                                  rows: uw
                                });
                                continue
                              }
                              if (ww.startsWith(">")) {
                                const ww = [];
                                for (; Fw < Pw.length && Pw[Fw].startsWith(">");) ww.push(Pw[Fw].replace(/^>\s?/, "")), Fw++;
                                Uw.push({
                                  kind: "quote",
                                  blocks: ew(ww.join("\n"))
                                });
                                continue
                              }
                              if (Kw.test(ww)) {
                                const Dw = [],
                                  uw = /^\s*\d+\./.test(ww);
                                for (; Fw < Pw.length && !ow(Pw[Fw]) && (Kw.test(Pw[Fw]) || /^\s+\S/.test(Pw[Fw]));) Dw.push(Pw[Fw]), Fw++;
                                Uw.push({
                                  kind: "list",
                                  ordered: uw,
                                  items: tw(Dw)
                                });
                                continue
                              }
                              const pw = [];
                              for (; Fw < Pw.length && !ow(Pw[Fw]) && !/^\s*```/.test(Pw[Fw]) && !/^#{1,6}\s/.test(Pw[Fw]) && !Pw[Fw].startsWith(">") && !Kw.test(Pw[Fw]) && (!Pw[Fw].trim().startsWith("|") || 0 !== pw.length);) pw.push(Pw[Fw].trim()), Fw++;
                              0 === pw.length && (pw.push(Pw[Fw].trim()), Fw++), Uw.push({
                                kind: "paragraph",
                                text: pw.join(" ")
                              })
                            }
                            return Uw
                          }

                          function Qw(ww) {
                            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const Uw = ew(ww);
                            let Fw = "";
                            const Dw = [],
                              uw = [],
                              jw = new Map;
                            for (const Lw of Uw) {
                              if ("heading" === Lw.kind) {
                                var pw;
                                const ww = (null !== (pw = jw.get(Lw.anchor)) && void 0 !== pw ? pw : 0) + 1;
                                jw.set(Lw.anchor, ww), ww > 1 && (Lw.anchor = `${Lw.anchor}-${ww}`)
                              }
                              if ("heading" === Lw.kind && 1 === Lw.level && !Fw) {
                                Fw = Lw.text;
                                continue
                              }
                              if ("heading" === Lw.kind && Lw.level <= Pw) {
                                uw.push({
                                  heading: Lw,
                                  blocks: []
                                });
                                continue
                              }
                              const ww = uw.at(-1);
                              ww ? ww.blocks.push(Lw) : Dw.push(Lw)
                            }
                            const ow = ww => {
                              for (;
                                "rule" === (null === (Pw = ww.at(-1)) || void 0 === Pw ? void 0 : Pw.kind);) {
                                var Pw;
                                ww.pop()
                              }
                            };
                            ow(Dw);
                            for (const Lw of uw) ow(Lw.blocks);
                            return {
                              title: Fw,
                              intro: Dw,
                              sections: uw
                            }
                          }

                          function hw(ww) {
                            return [{
                              heading: null,
                              blocks: ww.intro
                            }, ...ww.sections.map((ww => ({
                              heading: ww.heading,
                              blocks: ww.blocks
                            })))]
                          }

                          function Ew(ww) {
                            return ww.flatMap((ww => "code" === ww.kind ? [ww] : "quote" === ww.kind ? Ew(ww.blocks) : []))
                          }

                          function Zw(ww) {
                            switch (ww.kind) {
                              case "heading":
                              case "paragraph":
                                return ww.text;
                              case "code":
                                return ww.code;
                              case "table":
                                return [ww.header, ...ww.rows].map((ww => ww.join(" "))).join(" ");
                              case "list": {
                                const Pw = ww => ww.map((ww => `${ww.text} ${Pw(ww.children)}`)).join(" ");
                                return Pw(ww.items)
                              }
                              case "quote":
                                return ww.blocks.map(Zw).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 7866: (ww, Pw, Uw) => {
                          function Fw(ww) {
                            return {
                              notAfter: ww
                            }
                          }
                          Uw.d(Pw, {
                            b: () => ow,
                            e: () => Lw,
                            i: () => pw,
                            m: () => Fw,
                            n: () => Dw,
                            p: () => uw,
                            r: () => jw,
                            v: () => Kw,
                            w: () => tw
                          });
                          const Dw = Fw("\\w$."),
                            uw = Fw("\\w.,");

                          function jw(ww) {
                            return Pw => ow(Pw, ww)
                          }

                          function pw(ww) {
                            return Pw => !ww.test(Pw.input.slice(0, Pw.index))
                          }

                          function ow(ww, Pw) {
                            return ww.index > 0 && new RegExp(`[${Pw}]`).test(ww.input[ww.index - 1])
                          }

                          function Lw(ww, Pw, Uw) {
                            return function(ww) {
                              return void 0 !== ww && "function" !== typeof ww
                            }(Uw) ? function(ww, Pw, Uw) {
                              const Fw = Pw.flags.replace(/[gy]/g, ""),
                                Dw = new RegExp(`[^${Uw}](?:${Pw.source})`, `${Fw}g`),
                                uw = [],
                                jw = Uw => {
                                  const Fw = Uw.index + Uw[0].length;
                                  return ("" === Uw[0] ? ew(ww, Pw, Fw) : Fw) - 1
                                },
                                pw = new RegExp(`(?:${Pw.source})`, `${Fw}y`).exec(ww);
                              if (pw) {
                                if (uw.push(pw), !Pw.global) return uw;
                                Dw.lastIndex = jw(pw)
                              }
                              for (let ow = Dw.exec(ww); ow; ow = Dw.exec(ww)) {
                                const Uw = ew(ww, Pw, ow.index) - ow.index;
                                if (ow[0] = ow[0].slice(Uw), ow.index += Uw, uw.push(ow), !Pw.global) break;
                                Dw.lastIndex = jw(ow)
                              }
                              return uw
                            }(ww, Pw, Uw.notAfter) : function(ww, Pw, Uw) {
                              const Fw = new RegExp(Pw.source, `${Pw.flags.replace(/[gy]/g,"")}g`),
                                Dw = [];
                              for (let uw = Fw.exec(ww); uw; uw = Fw.exec(ww))
                                if (!Uw || Uw(uw)) {
                                  if (Dw.push(uw), !Pw.global) break;
                                  "" === uw[0] && (Fw.lastIndex = ew(ww, Pw, Fw.lastIndex))
                                } else Fw.lastIndex = ew(ww, Pw, uw.index);
                              return Dw
                            }(ww, Pw, Uw)
                          }

                          function Kw(ww, Pw, Uw, Fw) {
                            let Dw = "",
                              uw = 0;
                            for (const jw of Lw(ww, Pw, Uw)) Dw += ww.slice(uw, jw.index) + Fw(jw), uw = jw.index + jw[0].length;
                            return Dw + ww.slice(uw)
                          }

                          function tw(ww, Pw, Uw) {
                            const Fw = [];
                            let Dw = 0;
                            for (const uw of Lw(ww, Pw, Uw)) Fw.push(ww.slice(Dw, uw.index)), Dw = uw.index + uw[0].length;
                            return [...Fw, ww.slice(Dw)]
                          }

                          function ew(ww, Pw, Uw) {
                            var Fw;
                            return Uw + (Pw.unicode && (null !== (Fw = ww.codePointAt(Uw)) && void 0 !== Fw ? Fw : 0) > 65535 ? 2 : 1)
                          }
                        }, 7877: (ww, Pw, Uw) => {
                          Uw.d(Pw, {
                            A: () => uw,
                            E: () => pw,
                            F: () => jw,
                            G: () => Fw,
                            H: () => ew,
                            J: () => Kw,
                            N: () => aw,
                            O: () => tw,
                            Q: () => Lw,
                            e: () => Ew,
                            i: () => gw,
                            k: () => Zw,
                            o: () => Qw,
                            r: () => sw,
                            s: () => hw,
                            t: () => lw,
                            u: () => ow,
                            y: () => Dw,
                            z: () => Aw
                          });
                          const Fw = ["forest", "desert", "water", "night", "cave"];
                          const Dw = {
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
                            uw = ["popular", "updated", "newest"],
                            jw = 3,
                            pw = 32,
                            ow = 300;

                          function Lw(ww, Pw) {
                            return ww.slice(0, Pw).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const Kw = 64,
                            tw = 512,
                            ew = 18e5;

                          function Qw(ww) {
                            const Pw = ww,
                              Uw = null === Pw || void 0 === Pw ? void 0 : Pw.files;
                            return "number" === typeof(null === Pw || void 0 === Pw ? void 0 : Pw.apiVersion) && "string" === typeof Pw.name && (null === Pw.author || "string" === typeof Pw.author) && (void 0 === Pw.keepCircleShadows || "boolean" === typeof Pw.keepCircleShadows) && "object" === typeof Uw && null !== Uw && Object.values(Uw).every((ww => "string" === typeof ww))
                          }

                          function hw(ww, Pw) {
                            return {
                              apiVersion: Pw.apiVersion,
                              name: ww.name,
                              author: ww.ownerName,
                              description: ww.description || null,
                              keepCircleShadows: !0 === Pw.keepCircleShadows
                            }
                          }
                          const Ew = "Bloxdhub",
                            Zw = "https://bloxdhub.com/shaders";

                          function gw(ww) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(ww)}`
                          }
                          const Ww = "Screenshot generation failed.",
                            nw = "Its screenshots couldn't be generated:";

                          function sw(ww) {
                            var Pw;
                            return ww === Ww || null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.startsWith(nw)) && void 0 !== Pw && Pw
                          }

                          function aw(ww, Pw) {
                            return `shaderPacks/${ww}/${Pw}.json`
                          }

                          function Aw(ww, Pw, Uw, Fw) {
                            return null === Pw.renderId ? lw(ww, Pw.baselineVersion, Uw, Fw) : `${ww}/${function(ww,Pw,Uw,Fw){return`shaderPacks/${ww}/${Pw}/${Uw}-${Fw}.webp`}(Pw.packId,Pw.renderId,Uw,Fw)}`
                          }

                          function lw(ww, Pw, Uw, Fw) {
                            return `${ww}/${function(ww,Pw,Uw){return`shaderPacks/baseline/${ww}/${Pw}-${Uw}.webp`}(Pw,Uw,Fw)}`
                          }
                        }, 7818: (ww, Pw, Uw) => {
                          Uw.d(Pw, {
                            e: () => Fw
                          });
                          const Fw = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 7725: ww => {
                          ww.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 7732: ww => {
                          ww.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 7727: ww => {
                          ww.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const ww in modules) Object.freeze(modules[ww]);