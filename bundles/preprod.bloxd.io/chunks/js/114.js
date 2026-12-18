export const id = 114;
export const ids = [114, 134];
export const modules = {
    7746: (ee, Pe, Ne) => {
        Ne.r(Pe), Ne.d(Pe, {
          default: () => yt
        });
        var Me = Ne(64),
          qe = Ne(1373),
          ye = Ne.n(qe),
          Ye = Ne(2031),
          te = Ne(2034),
          le = Ne(23),
          se = Ne(80),
          Qe = Ne(7755),
          xe = Ne(7767),
          Re = Ne(7773),
          Le = Ne(5398),
          me = Ne(1411);
        const he = "/textures/docs/icons";

        function ue(ee) {
          let {
            name: Pe,
            isTinted: Ne,
            className: Me,
            style: qe
          } = ee;
          const Ye = `${he}/${Pe}.png`;
          return Ne ? (0, me.jsxs)("span", {
            className: ye()("DocsPixelIcon", "Tinted", Me),
            "aria-hidden": "true",
            style: qe,
            children: [(0, me.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Ye}")`,
                WebkitMaskImage: `url("${Ye}")`
              }
            }), (0, me.jsx)("img", {
              src: Ye,
              alt: ""
            })]
          }) : (0, me.jsx)("img", {
            className: ye()("DocsPixelIcon", Me),
            src: Ye,
            alt: "",
            "aria-hidden": "true",
            style: qe
          })
        }
        const He = 1500;

        function Xe() {
          const [ee, Pe] = (0, Me.useState)(null);
          (0, Me.useEffect)((() => {
            if (null === ee) return;
            const Ne = setTimeout((() => {
              Pe(null)
            }), He);
            return () => {
              clearTimeout(Ne)
            }
          }), [ee]);
          return [ee, ee => {
            (0, Le.h)(ee).then((() => {
              Pe({
                text: ee,
                failed: !1
              })
            }), (Ne => {
              console.error("Could not copy to the clipboard", Ne), Pe({
                text: ee,
                failed: !0
              })
            }))
          }]
        }

        function de(ee) {
          let {
            text: Pe,
            label: Ne,
            className: Me
          } = ee;
          const [qe, Ye] = Xe(), te = !1 === (null === qe || void 0 === qe ? void 0 : qe.failed);
          return (0, me.jsxs)("button", {
            type: "button",
            className: ye()("DocsCopyButton", Me, {
              Copied: te
            }),
            title: "Copy to clipboard",
            "aria-label": Ne ? void 0 : `Copy ${Pe}`,
            onClick: ee => {
              ee.stopPropagation(), Ye(Pe)
            },
            children: [(0, me.jsx)(ue, {
              name: te ? "check" : "copy"
            }), Ne && (0, me.jsx)("span", {
              children: te ? "Copied" : null !== qe && void 0 !== qe && qe.failed ? "Copy failed" : Ne
            })]
          })
        }
        const Ve = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          Fe = new RegExp(`(?:${Ve}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function Se(ee, Pe) {
          let Ne = "",
            Me = 0;
          for (; Me < ee.length;) {
            var qe;
            const ye = null !== (qe = ee[Me - 1]) && void 0 !== qe ? qe : " ",
              Ye = !/[\w`#.]/.test(ye) ? Ze(ee, Me, Pe) : 0;
            Ye > 0 ? (Ne += `\`${ee.slice(Me,Me+Ye)}\``, Me += Ye) : (Ne += ee[Me], Me++)
          }
          return Ne
        }

        function Ze(ee, Pe, Ne) {
          var Me;
          const qe = ee.slice(Pe),
            ye = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(qe);
          if (ye) return ye[0].length;
          const Ye = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(qe);
          if (Ye) return Ye[0].length;
          Fe.lastIndex = 0;
          const te = Fe.exec(qe);
          if (te) return te[0].length + Ke(qe, te[0].length);
          const le = /^!?([A-Za-z_]\w*)/.exec(qe);
          if (!le) return 0;
          const se = le[1],
            Qe = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(se);
          let xe = le[0].length;
          if ((Qe || /^[a-z]/.test(se)) && "*" === qe[xe] && !/\w/.test(null !== (Me = qe[xe + 1]) && void 0 !== Me ? Me : "")) return xe + 1;
          const Re = /^<[\w<>, ]*>/.exec(qe.slice(xe)),
            Le = xe + (Re && Ne.has(se) ? Re[0].length : 0),
            me = Ke(qe, Le);
          if (me > 0 && (Qe || Ne.has(se))) xe = Le + me;
          else if (!Qe && ! function(ee, Pe) {
              return Pe.has(ee) && !je.has(ee) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(ee)
            }(se, Ne)) return 0;
          const he = /^(?:\.[A-Za-z_]\w*)+/.exec(qe.slice(xe));
          return xe + (he ? he[0].length : 0)
        }
        const je = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function Ke(ee, Pe) {
          if ("(" !== ee[Pe]) return 0;
          let Ne = 0;
          for (let Me = Pe; Me < ee.length; Me++)
            if ("(" === ee[Me]) Ne++;
            else if (")" === ee[Me] && (Ne--, 0 === Ne)) return Me - Pe + 1;
          return 0
        }

        function ze(ee, Pe) {
          const Ne = [];
          let Me = [],
            qe = [],
            ye = !1;
          const Ye = () => {
              Me.length > 0 && (Ne.push(Se(Me.join(" "), Pe)), Me = [])
            },
            te = () => {
              qe.length > 0 && (Ne.push(qe.map((ee => `- ${Se(ee,Pe)}`)).join("\n")), qe = []), ye = !1
            };
          for (const le of ee) {
            const ee = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(le);
            "" === le.trim() ? (Ye(), te()) : le.startsWith("- ") ? (Ye(), qe.push(le.slice(2))) : ee ? (Ye(), qe.push(`**${ee[1]}**: ${ee[2]}`)) : /^\s/.test(le) && qe.length > 0 ? qe[qe.length - 1] += ` ${le.trim()}` : ye ? qe.push(le) : /^\w+:$/.test(le) && 0 === Me.length ? (te(), Me.push(le), Ye(), ye = !0) : (te(), Me.push(le))
          }
          return Ye(), te(), Ne.join("\n\n")
        }
        Qe.b.registerLanguage("javascript", xe.c), Qe.b.registerLanguage("typescript", Re.b), Qe.b.registerLanguage("wgsl", (function(ee) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [ee.C_LINE_COMMENT_MODE, ee.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${Ve}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const We = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          ke = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          De = 24;

        function Je(ee) {
          let {
            code: Pe,
            lang: Ne,
            compact: qe = !1
          } = ee;
          const Ye = (0, Me.useMemo)((() => function(ee, Pe) {
              const Ne = We[Pe];
              return Ne ? Qe.b.highlight(ee, {
                language: Ne
              }).value : ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Pe, Ne)), [Pe, Ne]),
            te = Pe.split("\n").length,
            le = !qe && te > De + 6,
            [se, xe] = (0, Me.useState)(!1),
            Re = We[Ne];
          return (0, me.jsxs)("div", {
            className: ye()("DocsCodeBlock", {
              Compact: qe,
              Collapsed: le && !se
            }),
            children: [!qe && (0, me.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, me.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: Re ? ke[Re] : "Text"
              }), (0, me.jsx)(de, {
                text: Pe,
                label: "Copy"
              })]
            }), (0, me.jsx)("pre", {
              children: (0, me.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Ye
                }
              })
            }), le && (0, me.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": se,
              onClick: () => {
                xe(!se)
              },
              children: [(0, me.jsx)(ue, {
                name: se ? "chevron-up" : "chevron-down"
              }), se ? "Show less" : `Show all ${te} lines`]
            })]
          })
        }
        var ve = Ne(7807);
        var pe = Ne(7775);
        const Ae = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function ne(ee) {
          const Pe = new Map;
          let Ne, Me = [],
            qe = !1;
          const ye = () => {
            Ne && Pe.set(Ne.name, Ne.lines.join("\n").trimEnd())
          };
          for (const Ye of ee.split("\n")) {
            const ee = Ye.match(Ae);
            qe || Ye.startsWith("/*") ? (qe || (ye(), Ne = void 0), Me.push(Ye), qe = !Ye.includes("*/")) : ee ? (ye(), Ne = {
              name: ee[1],
              lines: [...Me, Ye]
            }, Me = []) : Ne && (Ye.startsWith(" ") || Ye.startsWith("\t") || /^[}\])|]/.test(Ye)) ? Ne.lines.push(Ye) : Ne && "" !== Ye.trim() && (ye(), Ne = void 0)
          }
          return ye(), Pe
        }
        var Ue = Ne(7793),
          we = Ne(7795),
          Ee = Ne(7799);
        const Te = "# Block Textures\n\nThe 1018 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          oe = "bloxdTextureId",
          ge = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let Ge = null;

        function re() {
          return Ge ??= function(ee) {
            var Pe, Ne;
            const Me = ee.replace(/\r\n/g, "\n").split("\n"),
              qe = Me.findIndex((ee => ee.startsWith("|")));
            if (-1 === qe) throw new Error("BLOCK_TEXTURES.md has no table");
            const ye = Me.slice(0, qe),
              Ye = null === (Pe = /^# (.+)$/.exec(null !== (Ne = ye[0]) && void 0 !== Ne ? Ne : "")) || void 0 === Pe ? void 0 : Pe[1];
            if (!Ye) throw new Error("BLOCK_TEXTURES.md has no title");
            const te = Me.slice(qe + 2).filter((ee => ee.startsWith("|"))).map((ee => {
              var Pe;
              const Ne = ge.exec(ee);
              if (!Ne) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${ee}`);
              return {
                name: Ne[1],
                file: Ne[2],
                frames: null !== (Pe = Ne[3]) && void 0 !== Pe ? Pe : Ne[4] ? `to ${Ne[4]}` : null,
                blocks: Ne[5]
              }
            }));
            return {
              title: Ye,
              intro: ye.slice(1).join("\n").trim(),
              textures: te
            }
          }(Te), Ge
        }

        function Be() {
          return re().textures
        }

        function Ce(ee) {
          return `texture-${ee.slice(oe.length)}`
        }
        const fe = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function Ie(ee) {
          return /^fn\b/.test(ee) ? "Ex" : /^struct\b/.test(ee) ? "struct" : "const"
        }
        const ie = /^fn (bloxd\w+)\(/;

        function Oe(ee) {
          return ee.replace(/^\/\/ ?/, "")
        }

        function ce(ee) {
          const Pe = ee.replace(/\r\n/g, "\n").split("\n"),
            Ne = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let Me = [],
            qe = null,
            ye = null,
            Ye = -2,
            te = 0;
          const le = (ee, Pe, te, le, se) => {
            const Qe = Ne.declarations.at(-1);
            var xe;
            "Ex" !== ee || null !== qe || 0 !== Me.length || "Ex" !== (null === Qe || void 0 === Qe ? void 0 : Qe.kind) || !Qe.names.includes(Pe) && Ye !== le - 1 || Qe.condition !== ye ? (Ne.declarations.push({
              kind: ee,
              names: [Pe],
              doc: null !== (xe = qe) && void 0 !== xe ? xe : [],
              notes: Me,
              code: te,
              condition: ye
            }), Me = []) : (Qe.code.push(...Ye === le - 1 ? [] : [""], ...te), Qe.names.includes(Pe) || Qe.names.push(Pe));
            qe = null, Ye = se
          };
          for (; te < Pe.length;) {
            const ee = Pe[te];
            if (ee.startsWith("//")) {
              var se;
              const ee = te,
                ye = [];
              for (; te < Pe.length && Pe[te].startsWith("//");) ye.push(Oe(Pe[te])), te++;
              if (ye.every((ee => ie.test(ee)))) {
                ye.forEach(((Pe, Ne) => {
                  le("hook", ie.exec(Pe)[1], [Pe], ee + Ne, ee + Ne)
                }));
                continue
              }
              const Ye = null !== (se = Pe[te]) && void 0 !== se ? se : "";
              "" === Ye.trim() || Ye.startsWith("#") ? 0 === Ne.declarations.length && 0 === Me.length && "" === Ye.trim() ? Ne.intro.push(ye) : Me.push(ye) : qe = ye;
              continue
            }
            if ("" === ee.trim()) {
              te++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(ee)) {
              ye = ee.trim(), te++;
              continue
            }
            if ("#endif" === ee.trim()) {
              ye = null, te++;
              continue
            }
            const Ye = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(ee);
            if (Ye) {
              var Qe;
              qe = Ye[2] ? [Ye[2]] : null !== (Qe = qe) && void 0 !== Qe ? Qe : [], le("define", Ye[1], [`#define ${Ye[1]}`], te, te), te++;
              continue
            }
            const xe = fe.exec(ee);
            if (!xe) throw new Error(`Unexpected line ${te+1} of a kit .wgsl file: ${ee}`);
            const Re = te,
              Le = [ee],
              me = !ee.endsWith("{");
            if (!me)
              do {
                if (te++, te >= Pe.length) throw new Error(`${xe[1]}, from line ${Re+1}, never closes`);
                Le.push(Pe[te])
              } while ("}" !== Pe[te]);
            const he = me ? [ee.replace(/\s*\{ \.\.\. \}$/, "")] : Le;
            le(Ie(ee), xe[1], he, Re, te), te++
          }
          return Ne.endNotes = Me, Ne
        }

        function ae(ee) {
          const Pe = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ee.doc.map((ee => `// ${ee}`)) : [], ...ee.code];
          return (ee.condition ? [ee.condition, ...Pe, "#endif"] : Pe).join("\n")
        }

        function be(ee) {
          var Pe, Ne, Me;
          const [qe, ...ye] = ee.split(/^(?=## )/m);
          return {
            title: null !== (Pe = null === (Ne = /^# (.+)$/m.exec(qe)) || void 0 === Ne || null === (Me = Ne[1]) || void 0 === Me ? void 0 : Me.trim()) && void 0 !== Pe ? Pe : "",
            intro: qe.replace(/^# .+\n/m, "").trim(),
            groups: ye.map((ee => {
              var Pe;
              const Ne = ee.indexOf("\n"),
                Me = ee.slice(3, -1 === Ne ? void 0 : Ne).trim();
              let qe = -1 === Ne ? "" : ee.slice(Ne + 1);
              const ye = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(qe);
              return ye && (qe = qe.slice(ye[0].length)), {
                heading: Me,
                from: ye ? null !== (Pe = ye[1]) && void 0 !== Pe ? Pe : "end" : null,
                prose: qe.trim()
              }
            }))
          }
        }

        function eP(ee) {
          var Pe;
          const {
            guide: Ne,
            declarations: Me,
            functionNames: qe
          } = ee, ye = ee => ee.map((ee => ze(ee, qe))), Ye = new Map;
          let te = -1;
          for (const Re of Ne.groups) {
            if (null === Re.from || "end" === Re.from) continue;
            const ee = Me.findIndex((ee => ee.names.includes(Re.from)));
            if (-1 === ee) throw new Error(`"${Ne.title}" starts its group "${Re.heading}" at ${Re.from}, which it doesn't show`);
            if (ee <= te) throw new Error(`"${Ne.title}"'s group "${Re.heading}" starts before the group above it`);
            Ye.set(Re.heading, ee), te = ee
          }
          if (Me.length > 0 && (0 === Ye.size || 0 !== Math.min(...Ye.values()))) throw new Error(`"${Ne.title}" has no group for ${Me[0].names[0]}`);
          const le = [...Ye.values()].sort(((ee, Pe) => ee - Pe)),
            se = [];
          for (const Re of Ne.groups) {
            const Pe = [`## ${Re.heading}`];
            var Qe;
            if ("end" === Re.from) Pe.push(...ye(null !== (Qe = ee.endNotes) && void 0 !== Qe ? Qe : []));
            const Ne = Ye.get(Re.heading),
              qe = [];
            if (void 0 !== Ne) {
              const Ye = le.find((ee => ee > Ne));
              Me.slice(Ne, Ye).forEach(((Ne, Me) => {
                var Ye, te;
                0 === Me && Pe.push(...ye(Ne.notes), ...ye(null !== (Ye = null === (te = ee.groupNotes) || void 0 === te ? void 0 : te.call(ee, Ne)) && void 0 !== Ye ? Ye : []));
                qe.push(PP(Ne, 0 === Me ? [] : Ne.notes, ee))
              }))
            }
            Pe.push(Re.prose, ...qe), se.push(Pe.filter(Boolean).join("\n\n"))
          }
          const xe = [Ne.intro, ...ye(null !== (Pe = ee.intro) && void 0 !== Pe ? Pe : [])];
          return [`# ${Ne.title}`, xe.filter(Boolean).join("\n\n"), ...se].join("\n\n") + "\n"
        }

        function PP(ee, Pe, Ne) {
          var Me, qe;
          const ye = null !== (Me = null === (qe = Ne.source) || void 0 === qe ? void 0 : qe.call(Ne, ee)) && void 0 !== Me ? Me : ae(ee),
            Ye = [ee.doc, ...Pe].filter((ee => ee.length > 0)).map((ee => ze(ee, Ne.functionNames)));
          return [`### ${ee.names.join(", ")}`, `\`\`\`wgsl\n${ye}\n\`\`\``, ...Ye].join("\n\n")
        }
        const NP = new WeakMap;

        function MP(ee) {
          let Pe = NP.get(ee);
          if (!Pe) {
            Pe = {
              intro: [],
              cards: []
            };
            for (const Ne of ee.blocks) "heading" === Ne.kind && 3 === Ne.level ? Pe.cards.push({
              heading: Ne,
              blocks: []
            }) : Pe.cards.length > 0 ? Pe.cards[Pe.cards.length - 1].blocks.push(Ne) : Pe.intro.push(Ne);
            NP.set(ee, Pe)
          }
          return Pe
        }

        function qP(ee, Pe, Ne) {
          return ee.toLowerCase().includes(Ne) || Pe.some((ee => (0, ve.m)(ee).toLowerCase().includes(Ne)))
        }

        function yP(ee, Pe) {
          const {
            cards: Ne
          } = MP(ee);
          return !Pe || ee.heading.text.toLowerCase().includes(Pe) ? Ne : Ne.filter((ee => qP(ee.heading.text, ee.blocks, Pe)))
        }
        const YP = "shaders",
          tP = "shaders";
        let lP = null;

        function sP() {
          return lP ??= {
            api: ce(Ue),
            wgsl: ce(we),
            defaultPack: ce(Ee)
          }, lP
        }

        function QP() {
          const {
            api: ee,
            wgsl: Pe
          } = sP();
          return new Set([...ee.declarations, ...Pe.declarations].filter((ee => "Ex" === ee.kind || "hook" === ee.kind)).flatMap((ee => ee.names)))
        }
        const xP = {
            define: 0,
            const: 1,
            struct: 2
          },
          RP = [{
            id: YP,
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
            build: ee => {
              const {
                api: Pe,
                defaultPack: Ne
              } = sP(), [Me, ...qe] = Pe.declarations.filter((ee => "hook" === ee.kind)), ye = new Map(Ne.declarations.map((ee => [ee.names[0], ee])));
              return eP({
                guide: be(ee),
                intro: Me.notes,
                declarations: [{
                  ...Me,
                  notes: []
                }, ...qe],
                functionNames: QP(),
                source: ee => {
                  const Pe = ye.get(ee.names[0]);
                  return Pe ? ae(Pe, !0) : ae(ee)
                },
                groupNotes: ee => {
                  const Pe = ye.get(ee.names[0]);
                  return Pe && Pe.notes.length > 0 ? [Pe.notes[Pe.notes.length - 1]] : []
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
            build: ee => {
              const {
                api: Pe
              } = sP();
              return eP({
                guide: be(ee),
                declarations: Pe.declarations.filter((ee => "Ex" === ee.kind)),
                intro: Pe.intro,
                functionNames: QP()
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
            build: ee => {
              const {
                api: Pe
              } = sP(), Ne = Pe.declarations.filter((ee => void 0 !== xP[ee.kind])).sort(((ee, Pe) => xP[ee.kind] - xP[Pe.kind]));
              return eP({
                guide: be(ee),
                declarations: Ne,
                functionNames: QP()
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
            build: ee => {
              const {
                wgsl: Pe
              } = sP();
              return eP({
                guide: be(ee),
                declarations: Pe.declarations,
                intro: Pe.intro,
                endNotes: Pe.endNotes,
                functionNames: QP()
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
                title: ee,
                intro: Pe,
                textures: Ne
              } = re(), Me = new Map;
              for (const ye of Ne) {
                var qe;
                const ee = ye.name.charAt(oe.length).toUpperCase();
                Me.set(ee, [...null !== (qe = Me.get(ee)) && void 0 !== qe ? qe : [], ye])
              }
              return [`# ${ee}`, Pe, ...[...Me].map((ee => {
                let [Pe, Ne] = ee;
                return [`## ${Pe}`, "| Name | File | Blocks |\n|---|---|---|\n" + Ne.map((ee => {
                  const Pe = ee.frames ? ` (${ee.frames})` : "";
                  return `| \`${ee.name}\` | \`${ee.file}\`${Pe} | ${ee.blocks} |`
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
          LP = Object.fromEntries(RP.flatMap((ee => ee.file ? [
            [ee.file, ee.id]
          ] : []))),
          mP = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function hP(ee) {
          return "methods" === ee || "callbacks" === ee || "settings" === ee
        }
        const uP = {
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
              setterSnippet: (ee, Pe) => `api.setClientOption(playerId, "${ee}", ${Pe})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (ee, Pe) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${ee}", ${Pe})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (ee, Pe) => `api.setMobSetting(mobId, "${ee}", ${Pe})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (ee, Pe) => `api.setVehicleSetting(vehicleId, "${ee}", ${Pe})`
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
          HP = {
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

        function XP(ee) {
          return ee.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function dP(ee) {
          let Pe = !1;
          return ee.split("\n").map((ee => (ee.startsWith("```") && (Pe = !Pe), !Pe && /^#{3,} /.test(ee) ? ee.slice(1) : ee))).join("\n")
        }

        function VP(ee, Pe, Ne) {
          const Me = Ne.trimStart(),
            qe = Me.search(/\n\s*\n/);
          if (-1 === qe) throw new Error(`The "${ee}" How-To has a ${Pe} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: Pe,
            note: Me.slice(0, qe).replace(/\s*\n\s*/g, " ")
          }, Me.slice(qe).trimStart()]
        }

        function FP(ee) {
          return "readme" === ee ? "getting-started" : XP(ee)
        }
        const SP = "## Glossary of Referenced Types";
        const ZP = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...pe.c.flatMap((ee => {
            const Pe = {
              id: ee.id,
              slug: FP(ee.id),
              section: "codeApi",
              title: ee.title,
              markdown: ee.content,
              ...uP[ee.id]
            };
            if ("readme" === ee.id) return function(ee) {
              const Pe = ee.markdown.indexOf(SP),
                Ne = ee.markdown.indexOf("\n```", Pe),
                Me = ee.markdown.indexOf("\n```", Ne + 1);
              if (-1 === Pe || -1 === Ne || -1 === Me) throw new Error(`Getting started has no "${SP}" section with a code block`);
              const qe = ee.markdown.slice(Pe + 31, Ne).trim(),
                ye = [...ne(ee.markdown.slice(ee.markdown.indexOf("\n", Ne + 1) + 1, Me))].map((ee => {
                  let [Pe, Ne] = ee;
                  return `## ${Pe}\n\n\`\`\`ts\n${Ne}\n\`\`\`\n`
                })),
                Ye = ee.markdown.slice(ee.markdown.indexOf("\n", Me + 1) + 1);
              return [{
                ...ee,
                markdown: `${ee.markdown.slice(0,Pe)}${Ye}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${qe}\n\n${ye.join("\n")}`
              }]
            }(Pe);
            if ("howTo" === ee.id) {
              const {
                parent: ee,
                guides: Ne
              } = function(ee) {
                const [Pe, ...Ne] = ee.markdown.split(/^(?=## )/m), Me = [Pe], qe = [];
                for (const Ye of Ne) {
                  var ye;
                  const Pe = Ye.indexOf("\n"),
                    Ne = Ye.slice(3, Pe).trim(),
                    te = Ye.slice(Pe + 1);
                  if (!te.includes("```")) {
                    Me.push(Ye);
                    continue
                  }
                  const {
                    badge: le,
                    ...se
                  } = null !== (ye = HP[Ne]) && void 0 !== ye ? ye : {
                    icon: "lightbulb",
                    summary: `How to use ${Ne.toLowerCase()} in World Code.`
                  }, [Qe, xe] = le ? VP(Ne, le, te) : [void 0, te];
                  qe.push({
                    section: ee.section,
                    id: `${ee.id}${Ne.split(/[^A-Za-z0-9]+/).map((ee=>ee.charAt(0).toUpperCase()+ee.slice(1))).join("")}`,
                    slug: `${ee.slug}-${XP(Ne)}`,
                    title: Ne,
                    layout: "article",
                    sourceAnchor: (0, ve.r)(Ne),
                    markdown: `# ${Ne}\n\n${dP(xe)}`,
                    badge: Qe,
                    ...se
                  })
                }
                return {
                  parent: {
                    ...ee,
                    markdown: Me.join(""),
                    childPageIds: qe.map((ee => ee.id))
                  },
                  guides: qe
                }
              }(Pe);
              return [ee, ...Ne]
            }
            return [Pe]
          })), ... function() {
            const ee = RP.map((ee => {
              var Pe, Ne;
              let {
                id: Me,
                file: qe,
                path: ye,
                source: Ye,
                build: te,
                ...le
              } = ee;
              const se = function(ee) {
                  return ee.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((ee, Pe, Ne) => {
                    var Me;
                    const qe = null !== (Me = LP[Pe]) && void 0 !== Me ? Me : mP[Pe];
                    if (!qe) throw new Error(`A link to ${Pe}, which isn't a docs page`);
                    return `](#${qe}${Ne?`-${Ne}`:""})`
                  }))
                }(null !== Ye && void 0 !== Ye ? Ye : ""),
                Qe = function(ee) {
                  return ee.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${LP["BLOCK_TEXTURES.md"]})`)
                }(te ? te(se) : se),
                xe = null === (Pe = /^# (.+)$/m.exec(Qe)) || void 0 === Pe || null === (Ne = Pe[1]) || void 0 === Ne ? void 0 : Ne.trim();
              if (!xe) throw new Error(`The shader docs page ${Me} has no # title`);
              return {
                id: Me,
                slug: ye ? `${tP}/${ye}` : tP,
                title: xe,
                markdown: Qe,
                section: "shaders",
                ...le
              }
            }));
            return ee[0].cardPageIds = ee.slice(1).map((ee => ee.id)), ee
          }()],
          jP = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...ZP.filter((ee => void 0 !== ee.sourceAnchor)).map((ee => ee.id))]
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
            pageIds: ZP.filter((ee => "shaders" === ee.section)).map((ee => ee.id))
          }];

        function KP(ee) {
          return ZP.find((Pe => Pe.id === ee))
        }
        const zP = new Map;

        function WP(ee) {
          let Pe = zP.get(ee.id);
          return Pe || (Pe = (0, ve.v)(ee.markdown, "changelog" === ee.layout ? 3 : 2), zP.set(ee.id, Pe)), Pe
        }

        function kP(ee, Pe) {
          return WP(ee).sections.some((ee => ee.heading.anchor === Pe || ee.blocks.some((ee => "heading" === ee.kind && ee.anchor === Pe))))
        }

        function DP(ee) {
          const [Pe, ...Ne] = ee.replace(/^#/, "").split("-"), Me = ZP.find((ee => ee.id === Pe));
          if (!Me) return null;
          const qe = Ne.length > 0 ? (0, ve.r)(Ne.join("-")) : "";
          for (const Ye of null !== (ye = Me.childPageIds) && void 0 !== ye ? ye : []) {
            var ye;
            const ee = KP(Ye);
            if (ee.sourceAnchor === qe) return {
              page: ee,
              anchor: ""
            };
            if (kP(ee, qe)) return {
              page: ee,
              anchor: qe
            }
          }
          return {
            page: Me,
            anchor: qe
          }
        }
        const JP = {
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

        function vP(ee, Pe) {
          let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Me = Pe.slug ? `${ee}/${Pe.slug}` : ee;
          return Ne ? `${Me}#${Ne}` : Me
        }
        var pP = Ne(7814);
        const AP = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          nP = new Set(["GameApi", "Console", "_TypeOf"]),
          UP = 4;

        function wP(ee) {
          let Pe = ee.length;
          for (; Pe > 0 && "" === ee[Pe - 1].trim();) Pe--;
          return ee.slice(0, Pe)
        }

        function EP(ee) {
          var Pe;
          const Ne = wP(ee);
          if (null === (Pe = Ne.at(-1)) || void 0 === Pe || !Pe.trimEnd().endsWith("*/")) return {
            lines: Ne,
            doc: ""
          };
          const Me = Ne.findLastIndex((ee => ee.startsWith("/**")));
          return -1 === Me ? {
            lines: Ne,
            doc: ""
          } : {
            lines: wP(Ne.slice(0, Me)),
            doc: Ne.slice(Me).join("\n")
          }
        }

        function TP(ee) {
          var Pe;
          const Ne = ee.split("\n"),
            Me = Ne.flatMap(((ee, Pe) => AP.test(ee) ? [Pe] : []));
          let qe = EP(Ne.slice(0, null !== (Pe = Me[0]) && void 0 !== Pe ? Pe : Ne.length)).doc;
          return Me.map(((ee, Pe) => {
            var ye;
            const Ye = EP(Ne.slice(ee, null !== (ye = Me[Pe + 1]) && void 0 !== ye ? ye : Ne.length)),
              te = {
                name: Ne[ee].match(AP)[1],
                doc: qe,
                lines: Ye.lines
              };
            return qe = Ye.doc, te
          }))
        }

        function oP(ee) {
          var Pe;
          const Ne = ee.match(/^readonly \[([\s\S]*)\]$/);
          return Ne ? null !== (Pe = Ne[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Pe ? Pe : [] : null
        }

        function gP(ee) {
          if (!ee.startsWith("{") || !ee.endsWith("}")) return null;
          const Pe = {
              keys: [],
              values: []
            },
            Ne = ee => {
              const Ne = ee.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Ne && (Pe.keys.push(Ne[1].startsWith('"') ? Ne[1] : `"${Ne[1]}"`), Pe.values.push(Ne[2].trim()))
            };
          let Me = 0,
            qe = "";
          for (const ye of ee.slice(1, -1)) "{[(".includes(ye) ? Me++ : "}])".includes(ye) && Me--, ";" === ye && 0 === Me ? (Ne(qe), qe = "") : qe += ye;
          return Ne(qe), Pe
        }

        function GP(ee) {
          return ee.length > UP ? `\n\t| ${ee.join("\n\t| ")}` : ee.join(" | ")
        }

        function rP(ee, Pe) {
          const Ne = function(ee, Pe) {
            return ee.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ee, Ne) => {
              var Me;
              const qe = null === (Me = Pe.get(Ne)) || void 0 === Me ? void 0 : Me.object;
              return qe ? GP(qe.values) : ee
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ee, Ne) => {
              var Me, qe;
              const ye = null === (Me = Pe.get(Ne)) || void 0 === Me || null === (qe = Me.object) || void 0 === qe ? void 0 : qe.values.map(oP);
              return null !== ye && void 0 !== ye && ye.every((ee => null !== ee)) ? GP([...new Set(ye.flat())]) : ee
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ee, Ne) => {
              var Me;
              const qe = null === (Me = Pe.get(Ne)) || void 0 === Me ? void 0 : Me.members;
              return qe ? GP(qe) : ee
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((ee, Ne) => {
              var Me;
              const qe = null === (Me = Pe.get(Ne)) || void 0 === Me ? void 0 : Me.object;
              return qe ? GP(qe.keys) : ee
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((ee, Ne) => {
              var Me, qe;
              return null !== (Me = null === (qe = Pe.get(Ne)) || void 0 === qe ? void 0 : qe.text) && void 0 !== Me ? Me : ee
            }))
          }(ee.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Pe);
          return [ee.doc, Ne].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function BP(ee) {
          const Pe = TP(ee),
            Ne = function(ee) {
              const Pe = new Map,
                Ne = ee.find((ee => "_TypeOf" === ee.name));
              let Me = null;
              const qe = () => {
                if (Me) {
                  const ee = Me.lines.join("\n");
                  Pe.set(Me.name, {
                    text: ee,
                    members: oP(ee),
                    object: gP(ee)
                  })
                }
              };
              for (const ye of Ne.lines.slice(1, -1)) {
                const ee = ye.match(/^\t([\w$]+): (.+)$/);
                ee ? (qe(), Me = {
                  name: ee[1],
                  lines: [ee[2]]
                }) : Me && Me.lines.push(ye.replace(/^\t/, ""))
              }
              return qe(), Pe
            }(Pe),
            Me = new Map;
          for (const qe of Pe) nP.has(qe.name) || Me.has(qe.name) || Me.set(qe.name, rP(qe, Ne));
          return Me
        }
        let CP, fP, IP;

        function iP() {
          return fP ??= function(ee) {
            const Pe = TP(ee).find((ee => "GameApi" === ee.name)),
              Ne = new Map,
              Me = Pe.lines;
            for (let ye = 0; ye < Me.length; ye++) {
              var qe;
              if (!Me[ye].trimStart().startsWith("/**")) continue;
              const ee = ye;
              for (; ye < Me.length && !Me[ye].includes("*/");) ye++;
              const Pe = null === (qe = Me[ye + 1]) || void 0 === qe ? void 0 : qe.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Pe) continue;
              let Ye = null;
              const te = [];
              let le = "description",
                se = !1;
              for (const Ne of Me.slice(ee, ye + 1).join("\n").split("\n").map((ee => ee.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const ee = Ne.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                ee ? (Ye = ee[1].trim(), le = "deprecation") : Ne.startsWith("@") ? (le = "otherTag", se = !0) : "" === Ne.trim() ? se || (le = "description", te.push(Ne)) : "deprecation" !== le || /^[A-Z]/.test(Ne.trim()) ? "otherTag" !== le && (le = "description", te.push(Ne)) : Ye = `${Ye} ${Ne.trim()}`.trim()
              }
              Ne.set(Pe[1], {
                deprecation: Ye,
                description: te.join("\n").trim()
              })
            }
            return Ne
          }(pP.default), fP
        }

        function OP() {
          if (!IP) {
            IP = new Map;
            for (const ee of ZP) {
              const Pe = (0, ve.s)(WP(ee)).flatMap((ee => ee.blocks));
              for (const ee of (0, ve.n)(Pe))
                if ("ts" === ee.lang || "typescript" === ee.lang)
                  for (const [Pe, Ne] of ne(ee.code)) IP.set(Pe, Ne)
            }
            for (const [ee, Pe] of(CP ??= BP(pP.default), CP)) IP.has(ee) || IP.set(ee, Pe)
          }
          return IP
        }
        const cP = {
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
          aP = new Map;

        function bP() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            Pe = aP.get(ee);
          if (!Pe) {
            Pe = new Map;
            const Ne = (ee, Ne) => {
              Pe.has(ee) || Pe.set(ee, Ne)
            };
            for (const Pe of ZP)
              if (Pe.section === ee)
                for (const ee of WP(Pe).sections)
                  if (hP(Pe.layout)) Ne(ee.heading.text, {
                    pageId: Pe.id,
                    anchor: ee.heading.anchor
                  });
                  else if ("wgsl" === Pe.layout)
              for (const Me of MP(ee).cards)
                for (const ee of Me.heading.text.split(", ")) Ne(ee, {
                  pageId: Pe.id,
                  anchor: Me.heading.anchor
                });
            aP.set(ee, Pe)
          }
          return Pe
        }

        function eN(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const Ne = "shaders" === Pe ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            Me = ee.trim().match(Ne);
          return Me ? bP(Pe).get(Me[1]) : void 0
        }
        var PN = Ne(1649);
        const NN = (0, Me.createContext)("/docs"),
          MN = (0, Me.createContext)("codeApi"),
          qN = (0, Me.createContext)(null),
          yN = (0, Me.createContext)(!1),
          YN = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function tN(ee) {
          const Pe = ee.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Pe ? Pe[1] : null
        }

        function lN(ee) {
          let {
            colour: Pe
          } = ee;
          return (0, me.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Pe
            },
            "aria-hidden": "true"
          })
        }

        function sN(ee) {
          const Pe = [];
          let Ne = 0;
          for (const Me of ee.matchAll(YN)) Pe.push(ee.slice(Ne, Me.index), (0, me.jsx)(lN, {
            colour: Me[0]
          }), Me[0]), Ne = Me.index + Me[0].length;
          return Pe.push(ee.slice(Ne)), Pe
        }

        function QN(ee) {
          let {
            href: Pe,
            children: Ne
          } = ee;
          const qe = (0, Me.useContext)(NN);
          if (Pe.startsWith("#")) {
            const ee = DP(Pe);
            if (ee) return (0, me.jsx)(Ye.b, {
              to: vP(qe, ee.page, ee.anchor),
              children: (0, me.jsx)(yN.Provider, {
                value: !0,
                children: Ne
              })
            })
          }
          return (0, me.jsx)("a", {
            href: Pe,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, me.jsx)(yN.Provider, {
              value: !0,
              children: Ne
            })
          })
        }

        function xN(ee) {
          let {
            code: Pe
          } = ee;
          const Ne = (0, Me.useContext)(NN),
            qe = (0, Me.useContext)(MN);
          if ((0, Me.useContext)(yN)) return (0, me.jsx)("code", {
            className: "DocsInlineCode",
            children: Pe
          });
          if ("codeApi" === qe && OP().has(Pe)) return (0, me.jsx)(hN, {
            type: Pe
          });
          const ye = eN(Pe, qe);
          if (ye) return (0, me.jsx)(Ye.b, {
            className: "DocsInlineCode DocsSymbolLink",
            to: vP(Ne, KP(ye.pageId), ye.anchor),
            children: Pe
          });
          const te = tN(Pe);
          return (0, me.jsxs)("code", {
            className: "DocsInlineCode",
            children: [te && (0, me.jsx)(lN, {
              colour: te
            }), Pe]
          })
        }

        function RN(ee) {
          let {
            text: Pe
          } = ee;
          const Ne = [];
          let qe = 0;
          for (const Me of Pe.matchAll(ve.j)) {
            Me.index > qe && Ne.push(...sN(Pe.slice(qe, Me.index)));
            const [, ee, ye, Ye, te, le] = Me;
            ee ? Ne.push((0, me.jsx)(xN, {
              code: (0, ve.o)(ee, ye)
            })) : Ye ? Ne.push((0, me.jsx)("strong", {
              children: (0, me.jsx)(RN, {
                text: Ye
              })
            })) : Ne.push((0, me.jsx)(QN, {
              href: le,
              children: (0, me.jsx)(RN, {
                text: te
              })
            })), qe = Me.index + Me[0].length
          }
          return qe < Pe.length && Ne.push(...sN(Pe.slice(qe))), (0, me.jsx)(me.Fragment, {
            children: Ne.map(((ee, Pe) => (0, me.jsx)(Me.Fragment, {
              children: ee
            }, Pe)))
          })
        }
        const LN = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          mN = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function hN(ee) {
          let {
            type: Pe
          } = ee;
          const Ne = OP(),
            qe = [];
          for (const Me of Pe.trim().matchAll(LN)) {
            const [ee, Pe, ye, Ye, te] = Me;
            Pe ? qe.push((0, me.jsx)("span", {
              className: "DocsTypeString",
              children: ee
            })) : ye && Ne.has(ye) ? qe.push((0, me.jsx)(dN, {
              name: ye,
              definition: Ne.get(ye)
            })) : ye ? qe.push((0, me.jsx)("span", {
              className: mN.has(ye) ? "DocsTypeKeyword" : "DocsTypeName",
              children: ee
            })) : Ye ? qe.push((0, me.jsx)("span", {
              className: "DocsTypeNumber",
              children: ee
            })) : te ? qe.push(" ") : qe.push((0, me.jsx)("span", {
              className: "DocsTypePunctuation",
              children: ee
            }))
          }
          return (0, me.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: qe.map(((ee, Pe) => (0, me.jsx)(Me.Fragment, {
              children: ee
            }, Pe)))
          })
        }
        const uN = 480,
          HN = 6;
        let XN = 0;

        function dN(ee) {
          let {
            name: Pe,
            definition: Ne
          } = ee;
          const qe = (0, Me.useContext)(NN),
            ye = cP[Pe],
            te = (0, Me.useRef)(null),
            le = (0, Me.useRef)(null),
            Qe = (0, Me.useRef)(null),
            [xe, Re] = (0, Me.useState)(!1),
            [Le, he] = (0, Me.useState)(null),
            He = (0, Me.useRef)(),
            Xe = (0, Me.useContext)(qN),
            [de] = (0, Me.useState)((() => "DocsTypePopover-" + XN++)),
            Ve = () => {
              clearTimeout(He.current), Re(!0)
            },
            Fe = () => {
              clearTimeout(He.current), He.current = setTimeout((() => {
                Re(!1)
              }), 120)
            };
          return (0, Me.useEffect)((() => {
            if (!xe) return;
            const ee = ee => {
              if ("Escape" === ee.key) {
                var Pe, Ne;
                if (null !== (Pe = le.current) && void 0 !== Pe && Pe.contains(document.activeElement)) null === (Ne = te.current) || void 0 === Ne || Ne.focus();
                Re(!1)
              }
            };
            return document.addEventListener("keydown", ee), () => {
              document.removeEventListener("keydown", ee)
            }
          }), [xe]), (0, Me.useEffect)((() => () => {
            clearTimeout(He.current)
          }), []), (0, Me.useLayoutEffect)((() => {
            if (!xe || !te.current || !le.current) return void he(null);
            const ee = te.current.getBoundingClientRect(),
              Pe = le.current.offsetHeight,
              Ne = Math.min(uN, window.innerWidth - 32),
              Me = Math.min(Math.max(16, ee.left), window.innerWidth - Ne - 16),
              qe = ee.bottom + HN + Pe < window.innerHeight;
            he({
              left: Me,
              top: qe ? ee.bottom + HN : Math.max(16, ee.top - HN - Pe)
            })
          }), [xe]), (0, me.jsxs)(me.Fragment, {
            children: [(0, me.jsx)("button", {
              type: "button",
              ref: te,
              className: "DocsTypeLink",
              "aria-expanded": xe,
              "aria-describedby": xe ? de : void 0,
              onMouseEnter: Ve,
              onMouseLeave: Fe,
              onFocus: Ve,
              onBlur: Fe,
              onKeyDown: ee => {
                "Tab" === ee.key && !ee.shiftKey && Qe.current && (ee.preventDefault(), Qe.current.focus())
              },
              onClick: Ve,
              children: Pe
            }), xe && (0, se.createPortal)((0, me.jsxs)("span", {
              ref: le,
              id: de,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Le ? {
                left: Le.left,
                top: Le.top,
                maxWidth: uN
              } : {
                visibility: "hidden"
              },
              onMouseEnter: Ve,
              onMouseLeave: Fe,
              onFocus: Ve,
              onBlur: Fe,
              children: [(0, me.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, me.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Pe
                }), ye && (0, me.jsxs)(Ye.b, {
                  ref: Qe,
                  className: "DocsTypePopoverLink",
                  to: vP(qe, KP(ye)),
                  onClick: () => {
                    Re(!1)
                  },
                  onKeyDown: ee => {
                    if ("Tab" === ee.key) {
                      var Pe;
                      if (ee.preventDefault(), ee.shiftKey || !te.current || ! function(ee, Pe) {
                          const Ne = [...document.querySelectorAll(PN.d)],
                            Me = Ne.slice(Ne.indexOf(ee) + 1).find((ee => ee.getClientRects().length > 0 && !(null !== Pe && void 0 !== Pe && Pe.contains(ee))));
                          return null === Me || void 0 === Me || Me.focus(), void 0 !== Me
                        }(te.current, le.current)) null === (Pe = te.current) || void 0 === Pe || Pe.focus();
                      ee.shiftKey || Re(!1)
                    }
                  },
                  children: [KP(ye).title, (0, me.jsx)(ue, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, me.jsx)(Je, {
                lang: "ts",
                code: Ne,
                compact: !0
              })]
            }), null !== Xe && void 0 !== Xe ? Xe : document.body)]
          })
        }

        function VN(ee) {
          let {
            label: Pe,
            isTitle: Ne = !1
          } = ee;
          return (0, me.jsx)("span", {
            className: ye()("DocsBadge", {
              Title: Ne
            }),
            children: Pe
          })
        }
        var FN = Ne(923),
          SN = Ne(7819),
          ZN = Ne(7822),
          jN = Ne(7828);
        const KN = {
          progressBar: {
            ly: 30,
            Qy: .075,
            xy: 5,
            Ry: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Ly: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            hy: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            uy: !0,
            scale: 3,
            rotation: 15,
            Hy: !1
          },
          gravityBar: {
            ly: 30,
            Vy: .25,
            Fy: 3,
            Sy: .8,
            gravity: 1,
            Zy: 1.5,
            jy: 8,
            Ky: 4,
            Ry: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Wy: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Dy: 5,
            Jy: 1200,
            vy: .15,
            py: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var zN = Ne(449),
          WN = Ne(2624);

        function kN(ee) {
          return ee.startsWith("fa-")
        }
        const DN = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          JN = {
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

        function vN(ee) {
          return "string" === typeof ee ? "text" : "entityName" in ee || "translationKey" in ee ? "other" : (0, zN.tb)(ee) ? "progressBar" : (0, zN.qb)(ee) ? "keyBinding" : "icon" in ee ? "icon" : "str" in ee && "string" === typeof ee.str ? "text" : "other"
        }
        const pN = [{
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
          AN = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...pN],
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
                options: WN.j
              },
              isRequired: !0
            }, ...pN],
            other: []
          };

        function nN(ee) {
          return "string" === typeof ee ? {
            str: ee
          } : ee
        }

        function UN(ee, Pe) {
          let Ne = nN(ee);
          for (const Me of Pe) Ne = Ne && "object" === typeof Ne ? Ne[Me] : void 0;
          return Ne
        }

        function wN(ee, Pe, Ne) {
          const Me = (ee, qe) => {
            var ye;
            const Ye = Pe[qe],
              te = {
                ...ee
              };
            if (qe === Pe.length - 1) return void 0 === Ne ? delete te[Ye] : te[Ye] = Ne, te;
            const le = Me(null !== (ye = ee[Ye]) && void 0 !== ye ? ye : {}, qe + 1);
            return 0 === Object.keys(le).length ? delete te[Ye] : te[Ye] = le, te
          };
          return function(ee) {
            const Pe = Object.keys(ee);
            return "string" === typeof ee.str && 1 === Pe.length ? ee.str : ee
          }(Me(nN(ee), 0))
        }

        function EN(ee, Pe) {
          const Ne = vN(ee),
            Me = AN[Ne].find((ee => ee.path.join(".") === Pe.join("."))),
            qe = null !== Me && void 0 !== Me && Me.isRequired && "other" !== Ne ? UN(JN[Ne], Pe) : void 0;
          return wN(ee, Pe, qe)
        }

        function TN(ee) {
          switch (vN(ee)) {
            case "text":
              return String(UN(ee, ["str"]));
            case "icon":
              return String(UN(ee, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(UN(ee,["progress"])))}%`;
            case "keyBinding":
              return String(UN(ee, ["action"]));
            case "other":
              return JSON.stringify(ee)
          }
        }
        const oN = /^[A-Za-z_$][\w$]*$/;

        function gN(ee) {
          if (Array.isArray(ee)) return `[${ee.map(gN).join(", ")}]`;
          if (ee && "object" === typeof ee) {
            const Pe = Object.entries(ee).map((ee => {
              let [Pe, Ne] = ee;
              return `${oN.test(Pe)?Pe:JSON.stringify(Pe)}: ${gN(Ne)}`
            }));
            return 0 === Pe.length ? "{}" : `{ ${Pe.join(", ")} }`
          }
          return JSON.stringify(ee)
        }

        function GN(ee) {
          const Pe = ee.map(gN),
            Ne = `[${Pe.join(", ")}]`;
          return Ne.length <= 60 ? Ne : `[\n${Pe.map((ee=>`    ${ee},`)).join("\n")}\n]`
        }
        const rN = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function BN(ee) {
          let Pe = "";
          for (let qe = 0; qe < ee.length; qe++) {
            const ye = ee[qe];
            if ("\\" === ye) {
              var Ne;
              const Me = null !== (Ne = ee[qe + 1]) && void 0 !== Ne ? Ne : "";
              Pe += "'" === Me ? "'" : ye + Me, qe++
            } else if ('"' === ye) Pe += '\\"';
            else {
              var Me;
              Pe += null !== (Me = rN[ye]) && void 0 !== Me ? Me : ye
            }
          }
          return `"${Pe}"`
        }

        function CN(ee) {
          if ("string" === typeof ee) return !0;
          if (!ee || "object" !== typeof ee || Array.isArray(ee)) return !1;
          const Pe = ee;
          return "ProgressBar" === Pe.type ? "number" === typeof Pe.progress : "StyledKeyBinding" === Pe.type ? WN.j.includes(Pe.action) : "string" === typeof Pe.icon || "string" === typeof Pe.str || "string" === typeof Pe.entityName || "string" === typeof Pe.translationKey
        }

        function fN(ee) {
          let Pe;
          try {
            Pe = function(ee) {
              let Pe = "",
                Ne = "",
                Me = 0;
              const qe = () => {
                Pe += Ne.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Ne = ""
              };
              for (; Me < ee.length;) {
                const ye = ee.slice(Me).search(/["'`]|\/\//);
                if (-1 === ye) {
                  Ne += ee.slice(Me);
                  break
                }
                Ne += ee.slice(Me, Me + ye);
                const Ye = Me + ye,
                  te = ee[Ye];
                if ("/" === te) {
                  const Pe = ee.indexOf("\n", Ye);
                  Me = -1 === Pe ? ee.length : Pe;
                  continue
                }
                if (qe(), "`" === te) throw new Error("Use quotes rather than template strings.");
                let le = Ye + 1;
                for (; le < ee.length && ee[le] !== te;) le += "\\" === ee[le] ? 2 : 1;
                if (le >= ee.length) throw new Error("A string is missing its closing quote.");
                const se = ee.slice(Ye + 1, le);
                Pe += BN(se), Me = le + 1
              }
              return qe(), JSON.parse(Pe)
            }(ee.trim())
          } catch (Me) {
            return {
              parts: null,
              error: Me instanceof SyntaxError ? "This isn't a valid array yet." : Me.message
            }
          }
          if (!Array.isArray(Pe)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Ne = Pe.findIndex((ee => !CN(ee)));
          return -1 !== Ne ? {
            parts: null,
            error: `Part ${Ne+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Pe,
            error: null
          }
        }
        const IN = 1 / FN.d.clientTicksPerSecond,
          iN = 700,
          ON = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          cN = {
            progressBar: KN.progressBar.Ly,
            timedClick: KN.timedClick.icon,
            gravityBar: KN.gravityBar.icon,
            precisionBar: KN.precisionBar.icon,
            rhythmClick: KN.rhythmClick.icon
          };

        function aN(ee) {
          let {
            type: Pe
          } = ee;
          const [Ne, qe] = (0, Me.useState)("ready"), [Ye, te] = (0, Me.useState)(1), [le, se] = (0, Me.useState)(!0), Qe = (0, Me.useRef)(null), xe = (0, Me.useRef)(null), Re = (0, Me.useRef)(null), Le = (0, Me.useRef)(new Set), he = (0, Me.useRef)(!1), He = cN[Pe], Xe = (0, Me.useMemo)((() => ({
            getState: () => {
              var ee, Pe;
              return null !== (ee = null === (Pe = Re.current) || void 0 === Pe ? void 0 : Pe.getState()) && void 0 !== ee ? ee : ON
            },
            onFrame: ee => (Le.current.add(ee), () => {
              Le.current.delete(ee)
            })
          })), []);
          (0, Me.useEffect)((() => {
            const ee = Qe.current,
              Pe = xe.current;
            if (!ee || !Pe) return;
            const Ne = new ResizeObserver((() => {
              te(ee.clientWidth / Math.max(1, Pe.offsetWidth))
            }));
            return Ne.observe(ee), () => {
              Ne.disconnect()
            }
          }), []), (0, Me.useEffect)((() => {
            var ee;
            if ("playing" !== Ne) return;
            let Me = !1;
            const ye = new jN.f[Pe](KN[Pe], (ee => {
              Me = !0, se(!1), qe(ee ? "succeeded" : "failed")
            }), (() => {}));
            Re.current = ye;
            let Ye = 0,
              te = performance.now(),
              le = requestAnimationFrame((function ee(Pe) {
                for (Ye += Math.min(.25, (Pe - te) / 1e3), te = Pe; Ye >= IN && !Me;) Ye -= IN, ye.handleTick(IN);
                for (const Ne of Le.current) Ne();
                Me || (le = requestAnimationFrame(ee))
              }));
            return null === (ee = Qe.current) || void 0 === ee || ee.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(le), ye.tearDown(), Re.current = null, he.current = !1
            }
          }), [Ne, Pe]), (0, Me.useEffect)((() => {
            if (le) return;
            const ee = setTimeout((() => {
              se(!0)
            }), iN);
            return () => {
              clearTimeout(ee)
            }
          }), [le]);
          const de = ee => {
            var Pe;
            "playing" === Ne && he.current !== ee && (he.current = ee, null === (Pe = Re.current) || void 0 === Pe || Pe.handleMouseInput(ee))
          };
          return (0, me.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, me.jsxs)("div", {
              ref: Qe,
              className: ye()("DocsQteStage", {
                Playing: "playing" === Ne
              }),
              tabIndex: "playing" === Ne ? 0 : -1,
              role: "playing" === Ne ? "button" : void 0,
              "aria-label": "playing" === Ne ? `${Pe} quick time event: click or press Space` : void 0,
              onPointerDown: ee => {
                0 === ee.button && de(!0)
              },
              onPointerUp: () => {
                de(!1)
              },
              onPointerLeave: () => {
                de(!1)
              },
              onPointerCancel: () => {
                de(!1)
              },
              onKeyDown: ee => {
                "playing" !== Ne || " " !== ee.key && "Enter" !== ee.key || (ee.preventDefault(), de(!0))
              },
              onKeyUp: ee => {
                "playing" !== Ne || " " !== ee.key && "Enter" !== ee.key || de(!1)
              },
              children: [(0, me.jsx)("div", {
                ref: xe,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Ye})`
                },
                children: "playing" === Ne && (0, me.jsx)(ZN.e.Provider, {
                  value: Xe,
                  children: (0, me.jsx)(SN.b, {
                    qte: {
                      type: Pe,
                      parameters: KN[Pe]
                    }
                  })
                })
              }), "playing" !== Ne && (0, me.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Ne && (0, me.jsxs)("div", {
                  className: ye()("DocsQteResult", "succeeded" === Ne ? "Succeeded" : "Failed"),
                  children: [(0, me.jsx)(ue, {
                    name: "succeeded" === Ne ? "check" : "cross",
                    isTinted: !0
                  }), (0, me.jsx)("span", {
                    children: "succeeded" === Ne ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, me.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !le,
                  onClick: () => {
                    qe("playing")
                  },
                  children: [(0, me.jsx)(ue, {
                    name: "ready" === Ne ? "play" : "replay"
                  }), (0, me.jsx)("span", {
                    children: "ready" === Ne ? `Try ${Pe}` : "Play again"
                  })]
                })]
              })]
            }), He && !kN(He) && (0, me.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, me.jsx)("code", {
                children: He
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function bN(ee) {
          let {
            level: Pe,
            text: Ne,
            anchor: Me,
            className: qe
          } = ee;
          const Ye = `h${Math.min(Pe,6)}`;
          return (0, me.jsxs)(Ye, {
                id: Me,
                className: ye()("DocsHeading", qe),
                children: [(0, me.jsx)(RN, {
                      text: Ne
                    }), (0, me.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${Me}`,
                        "aria-label": `Link to ${Ne.replace(/`/g,"")}`,children:"#"})]})}function eM(ee){let{items:Pe,ordered:Ne}=ee;const Me=Ne?"ol":"ul";return(0,me.jsx)(Me,{className:"DocsList",children:Pe.map(((ee,Pe)=>(0,me.jsxs)("li",{children:[(0,me.jsx)(RN,{text:ee.text}),ee.children.length>0&&(0,me.jsx)(eM,{items:ee.children,ordered:Ne})]},Pe)))})}function PM(ee){const Pe=ee[0],Ne="paragraph"===(null===Pe||void 0===Pe?void 0:Pe.kind)?Pe.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Ne)?"warning":/^\*\*(tip|prefer)/.test(Ne)?"tip":"note"}function NM(ee){let{block:Pe}=ee;switch(Pe.kind){case"heading":return(0,me.jsx)(bN,{level:Pe.level,text:Pe.text,anchor:Pe.anchor});case"paragraph":return(0,me.jsx)("p",{children:(0,me.jsx)(RN,{text:Pe.text})});case"code":{const ee="ts"===Pe.lang?function(ee){const Pe=ee.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Pe&&Object.hasOwn(KN,Pe[1])?Pe[1]:null}(Pe.code):null;return(0,me.jsxs)(me.Fragment,{children:[(0,me.jsx)(Je,{code:Pe.code,lang:Pe.lang}),ee&&(0,me.jsx)(aN,{type:ee})]})}case"table":return(0,me.jsx)("div",{className:"DocsTableScroll",children:(0,me.jsxs)("table",{className:"DocsTable",children:[(0,me.jsx)("thead",{children:(0,me.jsx)("tr",{children:Pe.header.map(((ee,Pe)=>(0,me.jsx)("th",{children:(0,me.jsx)(RN,{text:ee})},Pe)))})}),(0,me.jsx)("tbody",{children:Pe.rows.map(((ee,Pe)=>(0,me.jsx)("tr",{children:ee.map(((ee,Pe)=>(0,me.jsx)("td",{children:(0,me.jsx)(RN,{text:ee})},Pe)))},Pe)))})]})});case"list":return(0,me.jsx)(eM,{items:Pe.items,ordered:Pe.ordered});case"quote":return(0,me.jsx)("aside",{className:ye()("DocsCallout",PM(Pe.blocks)),children:(0,me.jsx)(MM,{blocks:Pe.blocks})});case"image":return(0,me.jsx)("img",{className:"DocsImage",src:Pe.src,alt:Pe.alt,loading:"lazy"});case"rule":return(0,me.jsx)("hr",{className:"DocsRule"})}}function MM(ee){let{blocks:Pe}=ee;return(0,me.jsx)(me.Fragment,{children:Pe.map(((ee,Pe)=>(0,me.jsx)(NM,{block:ee},Pe)))})}var qM=Ne(7778),yM=Ne(7787);function YM(ee){return"blocks"===ee||"items"===ee}const tM=new Map;function lM(ee){let Pe=tM.get(ee);return Pe||(Pe=function(ee){const Pe={entries:[],legend:[],notes:[],examples:[]};let Ne=!1;for(const ye of ee.split(/\r?\n/).slice(1)){if(ye.startsWith("#")){const ee=ye.replace(/^# ?/,""),Me=ee.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);Me?Pe.legend.push({code:Me[1],meaning:Me[2],usage:Me[3].trim()}):/^Examples:/.test(ee.trim())?Ne=!0:Ne&&ee.trim()?Pe.examples.push(ee.trim()):ee.trim()&&!/^\s/.test(ee)&&Pe.notes.push(ee.trim());continue}const ee=ye.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var Me,qe;ee&&Pe.entries.push({name:ee[1],variants:null!==(Me=null===(qe=ee[2])||void 0===qe?void 0:qe.split(","))&&void 0!==Me?Me:[]})}return Pe}("blocks"===ee?qM:yM),tM.set(ee,Pe)),Pe}function sM(ee){let{className:Pe,value:Ne,placeholder:Me,label:qe,onChange:ye,count:Ye,children:te}=ee;return(0,me.jsxs)("div",{className:Pe,children:[(0,me.jsx)(ue,{name:"magnifying-glass"}),(0,me.jsx)("input",{type:"search",value:Ne,placeholder:Me,"aria-label":qe,onChange:ee=>{ye(ee.target.value)}}),te,Ye&&(0,me.jsxs)("span",{className:"DocsFilterCount",children:[Ye.visible," of ",Ye.total]})]})}var QM=Ne(1874);function xM(ee){const Pe=ee.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Pe?Pe[2]:null}function RM(ee){return"paragraph"===ee.kind&&""===ee.text.trim()}function LM(ee){const Pe={name:ee.heading.text,description:[],params:[],returns:null};let Ne="description";for(const qe of ee.blocks)if(!RM(qe))if("heading"===qe.kind&&/^Parameters:?$/.test(qe.text))Ne="params";else if("heading"===qe.kind&&/^Returns:?$/.test(qe.text))Ne="returns",Pe.returns={type:"",description:[]};else if("params"!==Ne||"table"!==qe.kind){if("returns"===Ne&&"paragraph"===qe.kind&&""===Pe.returns.type){const ee=xM(qe.text);if(null!==ee){Pe.returns.type=ee.replaceAll("\\|","|");continue}}"returns"===Ne?Pe.returns.description.push(qe):Pe.description.push(qe)}else for(const[ee,Ne,ye]of qe.rows){var Me;Pe.params.push({name:ee,type:null!==(Me=xM(Ne))&&void 0!==Me?Me:Ne,description:null!==ye&&void 0!==ye?ye:""})}return Pe}const mM=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function hM(ee){return ee.filter((ee=>!RM(ee)))}const uM=/^[\w][\w .'&!:()-]*$/,HM=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function XM(ee){var Pe;if("code"===ee.kind&&"text"===ee.lang){const Pe=ee.code.split("\n").map((ee=>ee.trim())).filter(Boolean);return Pe.length>0&&Pe.every((ee=>uM.test(ee)))?Pe.map((ee=>({name:ee}))):null}return"paragraph"===ee.kind&&HM.test(ee.text.trim())?[...ee.text.matchAll(/`([ ^ `]+)` / g)].flatMap((ee => ee[1].split(/,\s*/).map((ee => ({
                              name: ee.trim()
                            }))))): "table" === ee.kind && null !== (Pe = ee.header[0]) && void 0 !== Pe && Pe.startsWith("Song") ? ee.rows.map((ee => {
                              let [Pe, Ne] = ee;
                              return {
                                name: Pe.replace(/`/g, ""),
                                caption: Ne
                              }
                            })) : null
                          }

                          function dM(ee) {
                            const Pe = [];
                            for (const Ne of ee) {
                              const ee = XM(Ne),
                                Me = Pe.at(-1),
                                qe = "table" === Ne.kind;
                              ee ? "names" === (null === Me || void 0 === Me ? void 0 : Me.kind) && Me.isSongs === qe ? Me.names.push(...ee) : Pe.push({
                                kind: "names",
                                names: ee,
                                isSongs: qe
                              }) : Pe.push({
                                kind: "block",
                                block: Ne
                              })
                            }
                            return Pe
                          }
                          const VM = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function FM(ee, Pe) {
                            return `${VM[ee]}-${(0,ve.r)(Pe)}`
                          }
                          const SM = new WeakMap;

                          function ZM(ee, Pe, Ne) {
                            let Me = SM.get(Pe);
                            if (!Me) {
                              Me = new Map;
                              const Ne = new Set;
                              for (const qe of (0, ve.s)(Pe)) {
                                const Pe = dM(hM(qe.blocks)).map((Pe => {
                                  if ("block" === Pe.kind) return Pe;
                                  return {
                                    kind: "names",
                                    names: Pe.names.map((Pe => {
                                      var Me, ye;
                                      const Ye = FM(ee, Pe.name);
                                      let te = Ye;
                                      for (let ee = 2; Ne.has(te); ee++) te = `${Ye}-${ee}`;
                                      return Ne.add(te), {
                                        ...Pe,
                                        anchor: te,
                                        heading: null !== (Me = null === (ye = qe.heading) || void 0 === ye ? void 0 : ye.text) && void 0 !== Me ? Me : ""
                                      }
                                    })),
                                    isSongs: Pe.isSongs
                                  }
                                }));
                                Me.set(qe.blocks, Pe)
                              }
                              SM.set(Pe, Me)
                            }
                            const qe = Me.get(Ne);
                            if (!qe) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return qe
                          }
                          const jM = "/textures/docs/skinPreviews",
                            KM = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var zM = Ne(3944),
                            WM = Ne(3955);

                          function kM(ee) {
                            return Object.hasOwn(zM.i, ee) ? zM.i[ee] : null
                          }
                          const DM = {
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
                            blendMode: WM.i.Standard
                          };

                          function JM(ee, Pe, Ne) {
                            return Pe + (Ne - Pe) * ee()
                          }

                          function vM(ee, Pe, Ne) {
                            return ee + (Pe - ee) * Ne
                          }

                          function pM(ee) {
                            return ee.length > 0 && "timeFraction" in ee[0]
                          }

                          function AM(ee, Pe) {
                            if (0 === ee.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!pM(ee.colorGradients)) {
                              const Ne = ee.colorGradients,
                                {
                                  color: Me
                                } = Ne[Math.floor(Pe() * Ne.length) % Ne.length];
                              return [{
                                at: 0,
                                colour: [Me[0] / 255, Me[1] / 255, Me[2] / 255, 1]
                              }]
                            }
                            return [...ee.colorGradients].sort(((ee, Pe) => ee.timeFraction - Pe.timeFraction)).map((ee => {
                              var Ne, Me, qe;
                              const ye = ee.minColor,
                                Ye = null !== (Ne = ee.maxColor) && void 0 !== Ne ? Ne : ye,
                                te = Pe(),
                                le = [vM(ye[0], Ye[0], te) / 255, vM(ye[1], Ye[1], te) / 255, vM(ye[2], Ye[2], te) / 255, vM(null !== (Me = ye[3]) && void 0 !== Me ? Me : 1, null !== (qe = Ye[3]) && void 0 !== qe ? qe : 1, te)];
                              return {
                                at: ee.timeFraction,
                                colour: le
                              }
                            }))
                          }

                          function nM(ee, Pe, Ne, Me) {
                            const qe = JM(Me, ee.minEmitPower, ee.maxEmitPower),
                              ye = Pe => JM(Me, Math.min(ee.dir1[Pe], ee.dir2[Pe]), Math.max(ee.dir1[Pe], ee.dir2[Pe])) * qe,
                              Ye = [...ee.velocityGradients].sort(((ee, Pe) => ee.timeFraction - Pe.timeFraction)).map((ee => ({
                                at: ee.timeFraction,
                                factor: JM(Me, ee.factor, ee.factor2)
                              })));
                            return {
                              pos: [JM(Me, Pe[0], Ne[0]), JM(Me, Pe[1], Ne[1]), JM(Me, Pe[2], Ne[2])],
                              dir: [ye(0), ye(1), ye(2)],
                              age: 0,
                              life: JM(Me, ee.minLifeTime, ee.maxLifeTime),
                              size: JM(Me, ee.minSize, ee.maxSize),
                              colours: AM(ee, Me),
                              velocityFactors: Ye
                            }
                          }

                          function UM(ee, Pe, Ne, Me) {
                            if (Pe < ee[0].at) return Ne(Math.min(1, ee.length - 1));
                            for (let qe = 0; qe < ee.length - 1; qe++)
                              if (Pe <= ee[qe + 1].at) {
                                const ye = ee[qe + 1].at - ee[qe].at;
                                return Me(Ne(qe), Ne(qe + 1), ye > 0 ? (Pe - ee[qe].at) / ye : 1)
                              } return Ne(ee.length - 1)
                          }

                          function wM(ee) {
                            return UM(ee.colours, ee.age / ee.life, (Pe => ee.colours[Pe].colour), ((ee, Pe, Ne) => [vM(ee[0], Pe[0], Ne), vM(ee[1], Pe[1], Ne), vM(ee[2], Pe[2], Ne), vM(ee[3], Pe[3], Ne)]))
                          }

                          function EM(ee, Pe, Ne) {
                            if (ee.age += Ne, ee.age >= ee.life) return !1;
                            const Me = function(ee) {
                              return 0 === ee.velocityFactors.length ? 1 : UM(ee.velocityFactors, ee.age / ee.life, (Pe => ee.velocityFactors[Pe].factor), vM)
                            }(ee) * Ne;
                            for (let ye = 0; ye < 3; ye++) {
                              var qe;
                              ee.pos[ye] += ee.dir[ye] * Me, ee.dir[ye] += (null !== (qe = Pe[ye]) && void 0 !== qe ? qe : 0) * Ne
                            }
                            return !0
                          }

                          function TM(ee) {
                            return String(Math.round(1e6 * ee) / 1e6)
                          }

                          function oM(ee) {
                            return `[${ee.map(TM).join(", ")}]`
                          }

                          function gM(ee, Pe) {
                            const Ne = `${Pe}    `;
                            return `[\n${(pM(ee)?ee.map((ee=>{const Pe=[`${Ne}    timeFraction: ${TM(ee.timeFraction)},`,`${Ne}    minColor: ${oM(ee.minColor)},`];return ee.maxColor&&Pe.push(`${Ne}    maxColor: ${oM(ee.maxColor)},`),`${Ne}{\n${Pe.join("\n")}\n${Ne}},`})):ee.map((ee=>`
                            $ {
                              Ne
                            } {
                              color: $ {
                                oM(ee.color)
                              }
                            }, `))).join("\n")}\n${Pe}]`
                          }
                          const GM = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            rM = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const BM = .6;

                          function CM(ee, Pe) {
                            return `${Pe?"song":"sound"}:${ee}`
                          }
                          let fM = {
                              track: null,
                              volume: BM
                            },
                            IM = null,
                            iM = 0,
                            OM = 0;
                          const cM = new Set;

                          function aM(ee) {
                            fM = {
                              ...fM,
                              ...ee
                            }, cM.forEach((ee => {
                              ee()
                            }))
                          }

                          function bM(ee) {
                            fM.track && aM({
                              track: {
                                ...fM.track,
                                ...ee
                              }
                            })
                          }

                          function eq(ee) {
                            const [Pe, Ne] = (0, Me.useState)((() => ee(fM))), qe = (0, Me.useRef)(ee);
                            return qe.current = ee, (0, Me.useEffect)((() => {
                              const ee = () => {
                                Ne((() => qe.current(fM)))
                              };
                              return cM.add(ee), ee(), () => {
                                cM.delete(ee)
                              }
                            }), []), Pe
                          }

                          function Pq() {
                            iM++;
                            const ee = IM;
                            IM = null, null === ee || void 0 === ee || ee.stop()
                          }

                          function Nq(ee, Pe) {
                            let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Pq();
                            const qe = iM,
                              {
                                track: ye
                              } = fM,
                              Ye = ye && ye.name === ee && ye.isSong === Pe ? ye.duration : 0;
                            OM = Me, aM({
                              track: {
                                name: ee,
                                isSong: Pe,
                                status: "loading",
                                duration: Ye
                              }
                            }), Promise.all([Ne.e(260), Ne.e(339)]).then((() => Ne(42631))).then((Ne => {
                              let {
                                playDocsSound: ye
                              } = Ne;
                              qe === iM && (IM = ye(ee, Pe, fM.volume, Me, {
                                onPlay: ee => {
                                  qe === iM && bM({
                                    status: "playing",
                                    duration: ee
                                  })
                                },
                                onEnd: ee => {
                                  var Pe, Ne;
                                  qe === iM && (IM = null, ee ? aM({
                                    track: null
                                  }) : (OM = null !== (Pe = null === (Ne = fM.track) || void 0 === Ne ? void 0 : Ne.duration) && void 0 !== Pe ? Pe : 0, bM({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Pe => {
                              console.error(`Could not play docs sound ${ee}`, Pe), qe === iM && aM({
                                track: null
                              })
                            }))
                          }

                          function Mq() {
                            const {
                              track: ee
                            } = fM;
                            if (!ee) return;
                            if ("playing" === ee.status && IM) return OM = IM.oV(), IM.pause(), void bM({
                              status: "paused"
                            });
                            if ("loading" === ee.status) return Pq(), void bM({
                              status: "paused"
                            });
                            if (IM) return void IM.resume();
                            const Pe = ee.duration > 0 && OM >= ee.duration - .05;
                            Nq(ee.name, ee.isSong, Pe ? 0 : OM)
                          }

                          function qq() {
                            var ee;
                            return IM && "playing" === (null === (ee = fM.track) || void 0 === ee ? void 0 : ee.status) ? IM.oV() : OM
                          }

                          function yq(ee) {
                            var Pe;
                            null === (Pe = IM) || void 0 === Pe || Pe.setVolume(ee), aM({
                              volume: ee
                            })
                          }

                          function Yq() {
                            Pq(), OM = 0, aM({
                              track: null
                            })
                          }
                          var tq = Ne(7868);
                          const lq = (0, Me.createContext)(null),
                            sq = 24,
                            Qq = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function xq(ee, Pe) {
                            const Ne = "skins" === ee ? function(ee, Pe) {
                              const Ne = KM.find((Pe => ee.startsWith(Pe.heading)));
                              return Ne ? function(ee, Pe) {
                                return `${ee}-${Pe}`
                              }(Ne.prefix, Pe) : null
                            }(Pe.heading, Pe.name) : null;
                            return null === Ne ? null : `${jM}/${Ne}.webp`
                          }

                          function Rq(ee) {
                            let {
                              kind: Pe,
                              entry: Ne,
                              assets: qe,
                              renderedUrl: Ye
                            } = ee;
                            const {
                              name: te
                            } = Ne, [le, se] = (0, Me.useState)(!1);
                            if ("icons" === Pe && kN(te)) return (0, me.jsx)(QM.b, {
                              className: "DocsTileIcon",
                              name: te
                            });
                            let Qe = null;
                            var xe;
                            if ("icons" === Pe) Qe = null !== (xe = null === qe || void 0 === qe ? void 0 : qe.getIngameIconUrl(te)) && void 0 !== xe ? xe : null;
                            else if ("particles" === Pe) {
                              var Re, Le, he;
                              Qe = null !== (Re = null === qe || void 0 === qe ? void 0 : qe.getParticleTextureUrl(null !== (Le = null === (he = kM(te)) || void 0 === he ? void 0 : he.texture) && void 0 !== Le ? Le : te)) && void 0 !== Re ? Re : null
                            } else "skins" === Pe && (Qe = null !== Ye && void 0 !== Ye ? Ye : Qq.test(te) ? `/textures/charSkins/previews/${te}_preview.png` : null);
                            return !Qe || le ? (0, me.jsx)(ue, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Pe ? "person" : "image"
                            }) : (0, me.jsx)("img", {
                              className: ye()("DocsTileImage", {
                                Pixelated: "skins" !== Pe
                              }),
                              src: Qe,
                              srcSet: Qe === Ye ? `${Qe} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Qe}`), se(!0)
                              }
                            })
                          }

                          function Lq(ee) {
                            let {
                              entry: Pe,
                              isSong: Ne
                            } = ee;
                            const Me = eq((ee => {
                                let {
                                  track: Me
                                } = ee;
                                return (null === Me || void 0 === Me ? void 0 : Me.name) === Pe.name && Me.isSong === Ne ? Me.status : null
                              })),
                              qe = null !== Me && "paused" !== Me;
                            return (0, me.jsxs)("button", {
                              type: "button",
                              id: Pe.anchor,
                              className: ye()("DocsSoundTile", {
                                Playing: qe
                              }),
                              "data-docs-track": CM(Pe.name, Ne),
                              "aria-label": qe ? `Pause ${Pe.name}` : `Play ${Pe.name}`,
                              onClick: () => {
                                null !== Me ? Mq() : Nq(Pe.name, Ne)
                              },
                              children: [(0, me.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, me.jsx)(ue, {
                                  name: qe ? "pause" : "play"
                                })
                              }), (0, me.jsx)("code", {
                                className: "DocsSoundName",
                                children: Pe.name
                              }), Pe.caption && (0, me.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Pe.caption
                              })]
                            })
                          }

                          function mq(ee) {
                            let {
                              kind: Pe,
                              names: Ne,
                              isSongs: qe
                            } = ee;
                            const Ye = (0, tq.d)(),
                              [te, le] = Xe(),
                              se = !1 === (null === te || void 0 === te ? void 0 : te.failed) ? te.text : null,
                              Qe = (0, Me.useContext)(lq),
                              [xe, Re] = (0, Me.useState)(""),
                              Le = xe.trim().toLowerCase(),
                              he = Le ? Ne.filter((ee => ee.name.toLowerCase().includes(Le))) : Ne;
                            return (0, me.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Ne.length > sq && (0, me.jsx)(sM, {
                                className: "DocsGalleryFilter",
                                value: xe,
                                placeholder: `Filter ${Ne.length} names\u2026`,
                                label: "Filter names",
                                onChange: Re,
                                count: Le ? {
                                  visible: he.length,
                                  total: Ne.length
                                } : null
                              }), (0, me.jsx)("div", {
                                className: ye()("DocsGalleryGrid", `Kind-${Pe}`, {
                                  Songs: qe
                                }),
                                children: he.map((ee => {
                                  if ("sounds" === Pe) return (0, me.jsx)(Lq, {
                                    entry: ee,
                                    isSong: qe
                                  }, ee.anchor);
                                  if (Qe && "particles" === Pe && kM(ee.name)) return (0, me.jsxs)("button", {
                                    type: "button",
                                    id: ee.anchor,
                                    className: ye()("DocsTile Previewable", {
                                      Copied: se === ee.name
                                    }),
                                    title: `Play "${ee.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Qe(ee.name), le(ee.name)
                                    },
                                    children: [(0, me.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, me.jsx)(Rq, {
                                        kind: Pe,
                                        entry: ee,
                                        assets: Ye,
                                        renderedUrl: null
                                      }), (0, me.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, me.jsx)(ue, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, me.jsx)("span", {
                                      className: "DocsTileName",
                                      children: se === ee.name ? "Copied!" : ee.name
                                    })]
                                  }, ee.anchor);
                                  const Ne = xq(Pe, ee);
                                  return (0, me.jsxs)("button", {
                                    type: "button",
                                    id: ee.anchor,
                                    className: ye()("DocsTile", {
                                      Copied: se === ee.name
                                    }),
                                    title: `Copy "${ee.name}"`,
                                    onClick: () => {
                                      le(ee.name)
                                    },
                                    children: [(0, me.jsx)("span", {
                                      className: ye()("DocsTilePreview", {
                                        Rendered: null !== Ne
                                      }),
                                      children: (0, me.jsx)(Rq, {
                                        kind: Pe,
                                        entry: ee,
                                        assets: Ye,
                                        renderedUrl: Ne
                                      })
                                    }), (0, me.jsx)("span", {
                                      className: "DocsTileName",
                                      children: se === ee.name ? "Copied!" : ee.name
                                    })]
                                  }, ee.anchor)
                                }))
                              })]
                            })
                          }

                          function hq(ee) {
                            let {
                              kind: Pe,
                              content: Ne,
                              blocks: Me
                            } = ee;
                            return (0, me.jsx)(me.Fragment, {
                              children: ZM(Pe, Ne, Me).map(((ee, Ne) => "block" === ee.kind ? (0, me.jsx)(NM, {
                                block: ee.block
                              }, Ne) : (0, me.jsx)(mq, {
                                kind: Pe,
                                names: ee.names,
                                isSongs: ee.isSongs
                              }, Ne)))
                            })
                          }
                          const uq = [{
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

                          function Hq(ee) {
                            let {
                              cards: Pe = uq,
                              label: Ne = "Start here"
                            } = ee;
                            const qe = (0, Me.useContext)(NN);
                            return (0, me.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Ne,
                              children: Pe.map((ee => {
                                let {
                                  pageId: Pe,
                                  countNoun: Ne
                                } = ee;
                                const Me = KP(Pe);
                                return (0, me.jsxs)(Ye.b, {
                                  to: vP(qe, Me),
                                  className: "DocsLandingCard",
                                  children: [(0, me.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, me.jsx)(ue, {
                                      name: Me.icon
                                    })
                                  }), (0, me.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [Me.title, Me.badge && (0, me.jsx)(VN, {
                                      label: Me.badge.label
                                    })]
                                  }), (0, me.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: Me.summary
                                  }), Ne && (0, me.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [WP(Me).sections.length, " ", Ne]
                                  })]
                                }, Pe)
                              }))
                            })
                          }

                          function Xq(ee, Pe, Ne) {
                            const qe = (0, te.s)(),
                              [ye, Ye] = (0, Me.useState)(""),
                              [le, se] = (0, Me.useState)(null),
                              Qe = (0, Me.useRef)(null);
                            return (0, Me.useEffect)((() => {
                              const Me = (0, ve.q)(qe.hash),
                                ye = ee.find((ee => Pe(ee) === Me));
                              if (void 0 !== ye) Qe.current = ye, Ye(ye), null === Ne || void 0 === Ne || Ne(), se(ye);
                              else if (null !== Qe.current) {
                                const ee = Qe.current;
                                Qe.current = null, Ye((Pe => Pe === ee ? "" : Pe)), se(null)
                              }
                            }), [ee, Pe, Ne, qe.hash, qe.key]), (0, Me.useEffect)((() => {
                              var ee;
                              null !== le && (null === (ee = document.getElementById(Pe(le))) || void 0 === ee || ee.scrollIntoView({
                                block: "center"
                              }))
                            }), [Pe, le]), {
                              filter: ye,
                              setFilter: Ye,
                              targetName: le
                            }
                          }
                          const dq = 240;

                          function Vq(ee) {
                            let {
                              faces: Pe
                            } = ee;
                            return (0, me.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, me.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Pe.top}")`
                                }
                              }), (0, me.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Pe.left}")`
                                }
                              }), (0, me.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Pe.right}")`
                                }
                              })]
                            })
                          }

                          function Fq(ee) {
                            let {
                              src: Pe
                            } = ee;
                            const [Ne, qe] = (0, Me.useState)(!1);
                            return Ne ? null : (0, me.jsx)("img", {
                              src: Pe,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Pe}`), qe(!0)
                              }
                            })
                          }

                          function Sq(ee) {
                            let {
                              kind: Pe
                            } = ee;
                            const Ne = lM(Pe),
                              qe = (0, tq.d)(),
                              [Ye, te] = (0, Me.useState)(null),
                              [le, se] = (0, Me.useState)(dq),
                              Qe = (0, Me.useMemo)((() => Ne.entries.map((ee => ee.name))), [Ne]),
                              xe = (0, Me.useCallback)((ee => FM(Pe, ee)), [Pe]),
                              Re = (0, Me.useCallback)((() => {
                                te(null)
                              }), []),
                              {
                                filter: Le,
                                setFilter: he,
                                targetName: He
                              } = Xq(Qe, xe, Re),
                              Xe = Le.trim().toLowerCase(),
                              Ve = Ne.entries.filter((ee => (!Xe || ee.name.toLowerCase().includes(Xe)) && (!Ye || ee.variants.includes(Ye))));
                            return (0, me.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Ne.notes.length > 0 && (0, me.jsx)("div", {
                                className: "DocsProse",
                                children: Ne.notes.map((ee => (0, me.jsx)("p", {
                                  children: ee
                                }, ee)))
                              }), Ne.legend.length > 0 && (0, me.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, me.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, me.jsx)("thead", {
                                    children: (0, me.jsxs)("tr", {
                                      children: [(0, me.jsx)("th", {
                                        children: "Code"
                                      }), (0, me.jsx)("th", {
                                        children: "Variant"
                                      }), (0, me.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, me.jsx)("tbody", {
                                    children: Ne.legend.map((ee => (0, me.jsxs)("tr", {
                                      children: [(0, me.jsx)("td", {
                                        children: (0, me.jsx)("button", {
                                          type: "button",
                                          className: ye()("DocsVariantChip", {
                                            Active: Ye === ee.code
                                          }),
                                          "aria-pressed": Ye === ee.code,
                                          title: `Show only ${Pe} with ${ee.meaning} variants`,
                                          onClick: () => {
                                            te(Ye === ee.code ? null : ee.code)
                                          },
                                          children: ee.code
                                        })
                                      }), (0, me.jsx)("td", {
                                        children: ee.meaning
                                      }), (0, me.jsx)("td", {
                                        children: (0, me.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: ee.usage
                                        })
                                      })]
                                    }, ee.code)))
                                  })]
                                })
                              }), Ne.examples.length > 0 && (0, me.jsx)(Je, {
                                lang: "text",
                                code: Ne.examples.join("\n")
                              }), (0, me.jsx)(sM, {
                                className: "DocsFilterBar",
                                value: Le,
                                placeholder: `Search ${Ne.entries.length} ${Pe}\u2026`,
                                label: `Search ${Pe}`,
                                onChange: ee => {
                                  he(ee), se(dq)
                                },
                                count: Xe || Ye ? {
                                  visible: Ve.length,
                                  total: Ne.entries.length
                                } : null,
                                children: Ye && (0, me.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    te(null)
                                  },
                                  children: [Ye, " ", (0, me.jsx)(ue, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, me.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: Ve.slice(0, le).map((ee => {
                                  const Ne = "blocks" === Pe ? null === qe || void 0 === qe ? void 0 : qe.getBlockFaces(ee.name) : null,
                                    Me = qe && !Ne ? qe.getItemTextureUrl(ee.name) : null;
                                  return (0, me.jsxs)("div", {
                                    id: FM(Pe, ee.name),
                                    className: ye()("DocsCatalogueTile", {
                                      Linked: ee.name === He
                                    }),
                                    children: [(0, me.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Ne && (0, me.jsx)(Vq, {
                                        faces: Ne
                                      }), Me && (0, me.jsx)(Fq, {
                                        src: Me
                                      })]
                                    }), (0, me.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: ee.name
                                    }), ee.variants.length > 0 && (0, me.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: ee.variants.map((ee => (0, me.jsx)("span", {
                                        children: ee
                                      }, ee)))
                                    }), (0, me.jsx)(de, {
                                      text: ee.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ee.name)
                                }))
                              }), Ve.length > le && (0, me.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  se(Ve.length)
                                },
                                children: ["Show all ", Ve.length]
                              }), 0 === Ve.length && (0, me.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Pe, " match."]
                              })]
                            })
                          }
                          var Zq = Ne(2123),
                            jq = Ne(797);
                          const Kq = .95 * Zq.b;

                          function zq(ee) {
                            return /^\s*```/.test(ee)
                          }

                          function Wq(ee, Pe) {
                            const Ne = [
                              []
                            ];
                            let Me = !1;
                            for (const qe of ee.split("\n")) !Me && Pe(qe) && Ne.at(-1).length > 0 && Ne.push([]), zq(qe) && (Me = !Me), Ne.at(-1).push(qe);
                            return Ne.map((ee => ee.join("\n").trim())).filter(Boolean)
                          }

                          function kq(ee, Pe) {
                            const Ne = `${"#".repeat(Pe)} `,
                              Me = [];
                            let qe = !1;
                            for (const ye of ee.split("\n")) zq(ye) ? qe = !qe : !qe && ye.startsWith(Ne) && Me.push(ye.slice(Ne.length).trim());
                            return Me
                          }

                          function Dq(ee) {
                            const Pe = ee.markdown.replace(/^\s*# .*\n/, "").trim();
                            return ee.badge ? `${ee.badge.note}\n\n${Pe}` : Pe
                          }

                          function Jq(ee) {
                            return ee.badge ? `${ee.title} (${ee.badge.label})` : ee.title
                          }
                          class vq {
                            constructor(ee, Pe) {
                              this.origin = Pe, this.pages = void 0, this.partPaths = new Map;
                              const Ne = ee.map((ee => {
                                const Pe = Pe => this.resolveLinks(ee, Pe).length,
                                  Ne = function(ee, Pe) {
                                    const Ne = ee.map((ee => Pe(ee.markdown) + 2)),
                                      Me = Ne.reduce(((ee, Pe) => ee + Pe), 0),
                                      qe = Me / Math.ceil(Me / Kq),
                                      ye = [];
                                    let Ye = 0;
                                    return ee.forEach(((ee, Pe) => {
                                      const Me = Ne[Pe];
                                      (0 === ye.length || Ye + Me > Kq || Ye + Me / 2 > qe) && (ye.push([]), Ye = 0), ye.at(-1).push(ee), Ye += Me
                                    })), ye
                                  }(function(ee, Pe) {
                                    return Wq(ee, (ee => ee.startsWith("## "))).flatMap((ee => {
                                      var Ne;
                                      const Me = null !== (Ne = kq(ee, 2)[0]) && void 0 !== Ne ? Ne : "";
                                      if (Pe(ee) <= Kq) return [{
                                        markdown: ee,
                                        section: Me
                                      }];
                                      let qe = !1,
                                        ye = "";
                                      return Wq(ee, (ee => {
                                        const Pe = qe && "" !== ee.trim();
                                        return qe = "" === ee.trim(), Pe
                                      })).map((ee => {
                                        var Pe;
                                        const Ne = kq(ee, 3),
                                          qe = ee.startsWith("### ") ? Ne[0] : ye;
                                        return ye = null !== (Pe = Ne.at(-1)) && void 0 !== Pe ? Pe : ye, {
                                          markdown: ee,
                                          section: Me || qe
                                        }
                                      }))
                                    }))
                                  }(Dq(ee), Pe), Pe);
                                return {
                                  page: ee,
                                  groups: Ne.length > 1 ? Ne : []
                                }
                              }));
                              for (const {
                                  page: Me,
                                  groups: qe
                                }
                                of Ne) qe.forEach(((ee, Pe) => {
                                const Ne = (0, Zq.x)(Me.slug, Pe);
                                for (const qe of ee.flatMap((ee => [...kq(ee.markdown, 2), ...kq(ee.markdown, 3)]))) {
                                  const ee = `${Me.id}#${(0,ve.r)(qe)}`;
                                  this.partPaths.has(ee) || this.partPaths.set(ee, Ne)
                                }
                              }));
                              this.pages = Ne.map((ee => {
                                let {
                                  page: Pe,
                                  groups: Ne
                                } = ee;
                                return {
                                  page: Pe,
                                  path: (0, Zq.v)(Pe.slug),
                                  markdown: `# ${Jq(Pe)}\n\n${this.resolveLinks(Pe,Dq(Pe))}\n`,
                                  parts: Ne.map(((ee, Me) => this.renderPart(Pe, ee, Me, Ne.length)))
                                }
                              }))
                            }
                            url(ee) {
                              return `${this.origin}${ee}`
                            }
                            getPage(ee) {
                              return this.pages.find((Pe => Pe.page.id === ee))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((ee => (ee.parts.length > 0 ? ee.parts : [{
                                path: ee.path,
                                label: "",
                                markdown: ee.markdown
                              }]).filter((ee => ee.markdown.length > Zq.b))))
                            }
                            markdownUrl(ee, Pe) {
                              const Ne = Pe && this.partPaths.get(`${ee.id}#${Pe}`) || (0, Zq.v)(ee.slug);
                              return this.url(Pe ? `${Ne}#${Pe}` : Ne)
                            }
                            resolveLinks(ee, Pe) {
                              return Pe.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((Pe, Ne) => {
                                var Me;
                                if (Ne.startsWith("/")) return `](${this.url(Ne)})`;
                                const qe = null !== (Me = DP(Ne)) && void 0 !== Me ? Me : this.samePageTarget(ee, Ne);
                                return qe ? `](${this.markdownUrl(qe.page,qe.anchor)})` : Pe
                              }))
                            }
                            samePageTarget(ee, Pe) {
                              const Ne = (0, ve.r)(Pe.slice(1));
                              return kP(ee, Ne) ? {
                                page: ee,
                                anchor: Ne
                              } : null
                            }
                            renderPart(ee, Pe, Ne, Me) {
                              const qe = function(ee) {
                                  const Pe = ee.map((ee => ee.section)).filter(Boolean);
                                  if (0 === Pe.length) return "";
                                  const Ne = Pe[0],
                                    Me = Pe.at(-1);
                                  return Ne === Me ? Ne : `${Ne} to ${Me}`
                                }(Pe),
                                ye = Pe.map((ee => ee.markdown)).join("\n\n"),
                                Ye = qe ? `It covers ${qe}. ` : "",
                                te = `Part ${Ne+1} of ${Me} of [${Jq(ee)}](${this.url((0,Zq.v)(ee.slug))}). ${Ye}[llms.txt](${this.url(Zq.h)}) lists every part.`;
                              return {
                                path: (0, Zq.x)(ee.slug, Ne),
                                label: qe,
                                markdown: `# ${Jq(ee)}, part ${Ne+1} of ${Me}\n\n${te}\n\n${this.resolveLinks(ee,ye)}\n`
                              }
                            }
                            llmsTxt(ee) {
                              const Pe = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${pq(Zq.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Ne of jP) {
                                Pe.push("", `## ${Ne.title}`, "");
                                for (const ee of Ne.pageIds) {
                                  const Ne = this.getPage(ee),
                                    {
                                      page: Me,
                                      parts: qe
                                    } = Ne,
                                    ye = `About ${pq(Ne.markdown.length)} tokens${qe.length>0?`, in ${qe.length} parts:`:"."}`;
                                  Pe.push(`- [${Jq(Me)}](${this.url(Ne.path)}): ${Me.summary} ${ye}`), qe.forEach(((ee, Ne) => {
                                    Pe.push(`  - [Part ${Ne+1}${ee.label?`: ${ee.label}`:""}](${this.url(ee.path)})`)
                                  }))
                                }
                              }
                              return Pe.push("", "## Optional", "", `- [Every page in one file](${this.url(Zq.f)}): About ${pq(ee.length)} tokens, for a model with a large context window.`, ""), Pe.join("\n")
                            }
                            llmsFullTxt() {
                              return jP.flatMap((ee => ee.pageIds.map((ee => this.getPage(ee).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const ee = this.llmsFullTxt(),
                                Pe = this.llmsTxt(ee),
                                Ne = new Map([
                                  [Zq.o, Pe],
                                  [Zq.h, Pe],
                                  [Zq.f, ee]
                                ]);
                              for (const Me of this.pages) {
                                Ne.set(Me.path, Me.markdown);
                                for (const ee of Me.parts) Ne.set(ee.path, ee.markdown)
                              }
                              return Ne
                            }
                          }

                          function pq(ee) {
                            return `${Math.max(1,Math.round(ee/4e3))}K`
                          }
                          let Aq = null;

                          function nq() {
                            return Aq ??= new vq(ZP, jq.c), Aq
                          }
                          var Uq = Ne(7872);
                          const wq = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: Uq.j
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: YP,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${Zq.j} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function Eq(ee, Pe) {
                            const Ne = new Set;
                            return jP.flatMap((Me => {
                              if (Me.section === ee) return [{
                                key: Me.title,
                                title: Me.title,
                                links: Me.pageIds.map((ee => ({
                                  pageId: ee
                                })))
                              }];
                              const qe = wq[Me.section];
                              return Ne.has(Me.section) || Pe && !qe.inStudio ? [] : (Ne.add(Me.section), [{
                                key: Me.section,
                                title: qe.groupTitle,
                                links: [{
                                  pageId: qe.landingPageId,
                                  label: qe.linkTitle
                                }]
                              }])
                            }))
                          }
                          const Tq = [Uq.g, Uq.k];

                          function oq(ee) {
                            return nq().getPage(ee.id).parts.length > 0 ? `Read ${Zq.j}, then the parts of ${wq[ee.section].promptOwner} ${ee.title} page it lists, so I can ask questions about it.` : `Read ${jq.c}${(0,Zq.v)(ee.slug)} so I can ask questions about it. ${wq[ee.section].promptIndex}`
                          }

                          function gq(ee) {
                            let {
                              page: Pe
                            } = ee;
                            const [Ne, Me] = Xe();
                            return (0, me.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, me.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  Me(nq().getPage(Pe.id).markdown)
                                },
                                children: [(0, me.jsx)(ue, {
                                  name: !1 === (null === Ne || void 0 === Ne ? void 0 : Ne.failed) ? "check" : "copy"
                                }), (0, me.jsx)("span", {
                                  children: Ne ? Ne.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Tq.map((ee => (0, me.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Uq.d)(ee, oq(Pe)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, me.jsx)(ue, {
                                  name: "external-link"
                                }), (0, me.jsxs)("span", {
                                  children: ["Open in ", ee.name]
                                })]
                              }, ee.name)))]
                            })
                          }
                          var Gq = Ne(7876);

                          function rq(ee) {
                            let {
                              label: Pe,
                              min: Ne,
                              max: Me,
                              step: qe,
                              low: ye,
                              high: Ye,
                              onChange: te
                            } = ee;
                            return (0, me.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, me.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, me.jsx)("span", {
                                  children: Pe
                                }), (0, me.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: ye === Ye ? ye : `${ye}\u2013${Ye}`
                                })]
                              }), (0, me.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, me.jsx)("input", {
                                  type: "range",
                                  min: Ne,
                                  max: Me,
                                  step: qe,
                                  value: Math.min(Me, ye),
                                  "aria-label": `Minimum ${Pe.toLowerCase()}`,
                                  onChange: ee => {
                                    const Pe = Number(ee.target.value);
                                    te(Pe, Math.max(Pe, Ye))
                                  }
                                }), (0, me.jsx)("input", {
                                  type: "range",
                                  min: Ne,
                                  max: Me,
                                  step: qe,
                                  value: Math.min(Me, Ye),
                                  "aria-label": `Maximum ${Pe.toLowerCase()}`,
                                  onChange: ee => {
                                    const Pe = Number(ee.target.value);
                                    te(Math.min(Pe, ye), Pe)
                                  }
                                })]
                              })]
                            })
                          }

                          function Bq(ee) {
                            let {
                              label: Pe,
                              min: Ne,
                              max: Me,
                              step: qe,
                              value: ye,
                              onChange: Ye,
                              format: te = String
                            } = ee;
                            return (0, me.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, me.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, me.jsx)("span", {
                                  children: Pe
                                }), (0, me.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: te(ye)
                                })]
                              }), (0, me.jsx)("input", {
                                type: "range",
                                min: Ne,
                                max: Me,
                                step: qe,
                                value: Math.min(Me, Math.max(Ne, ye)),
                                "aria-label": Pe,
                                onChange: ee => {
                                  Ye(Number(ee.target.value))
                                }
                              })]
                            })
                          }

                          function Cq(ee) {
                            let {
                              opts: Pe,
                              onChange: Ne
                            } = ee;
                            const Me = Pe.colorGradients;
                            if (!pM(Me)) return (0, me.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, me.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, me.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, me.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: Me.map(((ee, Pe) => (0, me.jsx)("input", {
                                  type: "color",
                                  value: (0, Gq.g)(ee.color),
                                  "aria-label": `Colour ${Pe+1}`,
                                  onChange: ee => {
                                    const qe = [...Me];
                                    qe[Pe] = {
                                      color: (0, Gq.c)(ee.target.value)
                                    }, Ne(qe)
                                  }
                                }, Pe)))
                              })]
                            });
                            const qe = (ee, Pe) => {
                              const qe = [...Me];
                              qe[ee] = Pe, Ne(qe)
                            };
                            return (0, me.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, me.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, me.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, me.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), Me.map(((ee, Pe) => {
                                var Ne;
                                const Me = null !== (Ne = ee.maxColor) && void 0 !== Ne ? Ne : ee.minColor;
                                return (0, me.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, me.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * ee.timeFraction), "%"]
                                  }), (0, me.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,Gq.g)(ee.minColor)}, ${(0,Gq.g)(Me)})`
                                    }
                                  }), (0, me.jsx)("input", {
                                    type: "color",
                                    value: (0, Gq.g)(ee.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*ee.timeFraction)}%`,
                                    onChange: Ne => {
                                      qe(Pe, {
                                        ...ee,
                                        minColor: [...(0, Gq.c)(Ne.target.value), ee.minColor[3]]
                                      })
                                    }
                                  }), (0, me.jsx)("input", {
                                    type: "color",
                                    value: (0, Gq.g)(Me),
                                    "aria-label": `Maximum colour at ${Math.round(100*ee.timeFraction)}%`,
                                    onChange: Ne => {
                                      qe(Pe, {
                                        ...ee,
                                        maxColor: [...(0, Gq.c)(Ne.target.value), Me[3]]
                                      })
                                    }
                                  })]
                                }, Pe)
                              }))]
                            })
                          }
                          const fq = [-.5, -.5, -.5],
                            Iq = [.5, .5, .5],
                            iq = [0, 1, 2, 3, 4, 5, 6, 7].map((ee => [1 & ee ? Iq[0] : fq[0], 2 & ee ? Iq[1] : fq[1], 4 & ee ? Iq[2] : fq[2]]));class Oq {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(ee, Pe, Ne, Me) {
                              const qe = Math.round(31 * Pe),
                                ye = Math.round(31 * Ne),
                                Ye = Math.round(31 * Me),
                                te = `${qe}|${ye}|${Ye}`;
                              let le = this.tints.get(ee);
                              (!le || le.size > 2e3) && (le = new Map, this.tints.set(ee, le));
                              let se = le.get(te);
                              if (se) return se;
                              se = document.createElement("canvas"), se.width = ee.naturalWidth || 16, se.height = ee.naturalHeight || 16;
                              const Qe = se.getContext("2d");
                              return Qe ? (Qe.imageSmoothingEnabled = !1, Qe.drawImage(ee, 0, 0, se.width, se.height), Qe.globalCompositeOperation = "multiply", Qe.fillStyle = `rgb(${qe/31*255}, ${ye/31*255}, ${Ye/31*255})`, Qe.fillRect(0, 0, se.width, se.height), Qe.globalCompositeOperation = "destination-in", Qe.drawImage(ee, 0, 0, se.width, se.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), le.set(te, se), se
                            }
                          }

                          function cq(ee) {
                            let {
                              opts: Pe,
                              textureUrl: Ne,
                              burst: qe,
                              paused: ye
                            } = ee;
                            const Ye = (0, Me.useRef)(null),
                              te = (0, Me.useRef)(Pe);
                            te.current = Pe;
                            const le = (0, Me.useRef)(ye);
                            le.current = ye;
                            const se = (0, Me.useRef)(null),
                              Qe = (0, Me.useRef)(null),
                              xe = (0, Me.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(ee) {
                                let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Ne = [-.5, -.5, -.5],
                                  Me = [.5, .5, .5];
                                let qe = .5;
                                for (let ye = 0; ye < 40; ye++) {
                                  const ye = nM(ee, Ne, Me, Pe),
                                    Ye = Math.max(ye.life / 30, .001);
                                  for (; EM(ye, ee.gravity, Ye);) qe = Math.max(qe, Math.hypot(ye.pos[0], ye.pos[1], ye.pos[2]) + ye.size / 2)
                                }
                                return qe
                              }(Pe)))), [Pe]),
                              Re = (0, Me.useRef)(xe);
                            return Re.current = xe, (0, Me.useEffect)((() => {
                              if (se.current = null, !Ne) return;
                              const ee = new Image;
                              let Pe = !1;
                              return ee.onload = () => {
                                Pe || (se.current = ee)
                              }, ee.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Ne}`)
                              }, ee.src = Ne, () => {
                                Pe = !0
                              }
                            }), [Ne]), (0, Me.useEffect)((() => {
                              var ee;
                              null === (ee = Qe.current) || void 0 === ee || ee.call(Qe)
                            }), [Pe, qe]), (0, Me.useEffect)((() => {
                              const ee = Ye.current,
                                Pe = null === ee || void 0 === ee ? void 0 : ee.getContext("2d");
                              if (!ee || !Pe) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Ne = new Oq;
                              let Me = [],
                                qe = 0,
                                ye = -.7,
                                xe = Re.current,
                                Le = performance.now(),
                                me = 0,
                                he = !0,
                                ue = null;
                              const He = () => {
                                const ee = te.current,
                                  Pe = Math.min(400, Math.max(0, Math.ceil(ee.manualEmitCount)));
                                Me = [];
                                for (let Ne = 0; Ne < Pe; Ne++) Me.push(nM(ee, fq, Iq, Math.random));
                                qe = 0
                              };
                              Qe.current = He, He();
                              const Xe = Ye => {
                                me = requestAnimationFrame(Xe);
                                const Qe = Math.min(.05, (Ye - Le) / 1e3);
                                if (Le = Ye, !he) return;
                                const de = window.devicePixelRatio || 1,
                                  Ve = Math.round(ee.clientWidth * de),
                                  Fe = Math.round(ee.clientHeight * de);
                                if (0 === Ve || 0 === Fe) return;
                                ee.width === Ve && ee.height === Fe || (ee.width = Ve, ee.height = Fe);
                                const Se = te.current;
                                null === ue && (ye += .18 * Qe), xe += (Re.current - xe) * Math.min(1, 4 * Qe);
                                const Ze = .6 * Qe;
                                Me = Me.filter((ee => EM(ee, Se.gravity, Ze))), 0 !== Me.length || le.current || (qe += Qe, qe > .6 && He());
                                const je = function(ee, Pe, Ne, Me) {
                                  const qe = 3.2 * Me,
                                    ye = .44 * Math.min(ee, Pe) * qe / Me,
                                    Ye = Math.cos(Ne),
                                    te = Math.sin(Ne),
                                    le = Math.cos(.42),
                                    se = Math.sin(.42);
                                  return (Ne, Me, Qe) => {
                                    const xe = Ne * te + Qe * Ye,
                                      Re = qe - (Me * se + xe * le);
                                    if (Re < .05) return null;
                                    const Le = ye / Re;
                                    return {
                                      x: ee / 2 + (Ne * Ye - Qe * te) * Le,
                                      y: Pe / 2 - (Me * le - xe * se) * Le,
                                      scale: Le,
                                      depth: Re
                                    }
                                  }
                                }(Ve, Fe, ye, xe);
                                ! function(ee, Pe, Ne, Me, qe) {
                                  const ye = ee.createLinearGradient(0, 0, 0, Ne);
                                  ye.addColorStop(0, "#23262d"), ye.addColorStop(1, "#16181c"), ee.globalCompositeOperation = "source-over", ee.globalAlpha = 1, ee.fillStyle = ye, ee.fillRect(0, 0, Pe, Ne);
                                  const Ye = (Pe, Ne) => {
                                      const qe = Me(Pe[0], Pe[1], Pe[2]),
                                        ye = Me(Ne[0], Ne[1], Ne[2]);
                                      qe && ye && (ee.beginPath(), ee.moveTo(qe.x, qe.y), ee.lineTo(ye.x, ye.y), ee.stroke())
                                    },
                                    te = Math.ceil(qe) + 1,
                                    le = fq[1];
                                  ee.lineWidth = 1, ee.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let se = -te; se <= te; se++) Ye([se + .5, le, .5 - te], [se + .5, le, te + .5]), Ye([.5 - te, le, se + .5], [te + .5, le, se + .5]);
                                  ee.strokeStyle = "rgba(255, 255, 255, 0.28)", ee.setLineDash([4, 4]);
                                  for (const se of iq)
                                    for (const ee of iq) {
                                      const Pe = [0, 1, 2].filter((Pe => se[Pe] !== ee[Pe]));
                                      1 === Pe.length && se[Pe[0]] < ee[Pe[0]] && Ye(se, ee)
                                    }
                                  ee.setLineDash([])
                                }(Pe, Ve, Fe, je, xe);
                                const Ke = se.current,
                                  ze = Me.map((ee => ({
                                    particle: ee,
                                    at: je(ee.pos[0], ee.pos[1], ee.pos[2])
                                  }))).filter((ee => null !== ee.at)).sort(((ee, Pe) => Pe.at.depth - ee.at.depth));
                                Pe.imageSmoothingEnabled = !1;
                                for (const ee of function(ee) {
                                    switch (ee) {
                                      case WM.i.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case WM.i.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case WM.i.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case WM.i.MultiplyAdd:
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
                                  }(Se.blendMode)) {
                                  Pe.globalCompositeOperation = ee.operation;
                                  for (const {
                                      particle: Me,
                                      at: qe
                                    }
                                    of ze) {
                                    const [ye, Ye, te, le] = wM(Me), se = Math.max(1, Me.size * qe.scale);
                                    Pe.globalAlpha = ee.usesAlpha ? Math.min(1, Math.max(0, le)) : 1, Ke ? Pe.drawImage(Ne.get(Ke, ye, Ye, te), qe.x - se / 2, qe.y - se / 2, se, se) : (Pe.fillStyle = `rgb(${255*ye}, ${255*Ye}, ${255*te})`, Pe.fillRect(qe.x - se / 2, qe.y - se / 2, se, se))
                                  }
                                }
                                Pe.globalCompositeOperation = "source-over", Pe.globalAlpha = 1
                              };
                              me = requestAnimationFrame(Xe);
                              const de = new IntersectionObserver((ee => {
                                let [Pe] = ee;
                                he = Pe.isIntersecting
                              }));
                              de.observe(ee);
                              const Ve = Pe => {
                                  ue = Pe.clientX, ee.setPointerCapture(Pe.pointerId)
                                },
                                Fe = ee => {
                                  null !== ue && (ye += .01 * (ee.clientX - ue), ue = ee.clientX)
                                },
                                Se = () => {
                                  ue = null
                                };
                              return ee.addEventListener("pointerdown", Ve), ee.addEventListener("pointermove", Fe), ee.addEventListener("pointerup", Se), ee.addEventListener("pointercancel", Se), () => {
                                cancelAnimationFrame(me), de.disconnect(), Qe.current = null, ee.removeEventListener("pointerdown", Ve), ee.removeEventListener("pointermove", Fe), ee.removeEventListener("pointerup", Se), ee.removeEventListener("pointercancel", Se)
                              }
                            }), []), (0, me.jsx)("canvas", {
                              ref: Ye,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Pe.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const aq = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            bq = [{
                              mode: WM.i.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: WM.i.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: WM.i.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: WM.i.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: WM.i.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            ey = (0, Me.forwardRef)((function(ee, Pe) {
                              var Ne, qe;
                              let {
                                textures: Ye
                              } = ee;
                              const te = (0, tq.d)(),
                                le = (0, Me.useRef)(null),
                                [se, Qe] = (0, Me.useState)(DM),
                                [xe, Re] = (0, Me.useState)("example"),
                                [Le, he] = (0, Me.useState)(0),
                                [He, Xe] = (0, Me.useState)(!1),
                                Ve = ee => {
                                  const Pe = "example" === ee ? DM : kM(ee);
                                  Pe && (Qe(Pe), Re(ee))
                                };
                              (0, Me.useImperativeHandle)(Pe, (() => ({
                                preview: ee => {
                                  var Pe;
                                  Ve(ee), null === (Pe = le.current) || void 0 === Pe || Pe.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Fe = ee => {
                                  Qe({
                                    ...se,
                                    ...ee
                                  }), Re(null)
                                },
                                Se = function(ee, Pe) {
                                  if (null !== Pe) return `${GM}    presetId: "${Pe}",\n${rM}\n})`;
                                  const Ne = ee.velocityGradients.map((ee => `        {\n            timeFraction: ${TM(ee.timeFraction)},\n            factor: ${TM(ee.factor)},\n            factor2: ${TM(ee.factor2)},\n        },`)),
                                    Me = [`    dir1: ${oM(ee.dir1)},`, `    dir2: ${oM(ee.dir2)},`, rM, `    texture: "${ee.texture}",`, `    minLifeTime: ${TM(ee.minLifeTime)},`, `    maxLifeTime: ${TM(ee.maxLifeTime)},`, `    minEmitPower: ${TM(ee.minEmitPower)},`, `    maxEmitPower: ${TM(ee.maxEmitPower)},`, `    minSize: ${TM(ee.minSize)},`, `    maxSize: ${TM(ee.maxSize)},`, `    manualEmitCount: ${TM(ee.manualEmitCount)},`, `    gravity: ${oM(ee.gravity)},`, `    colorGradients: ${gM(ee.colorGradients,"    ")},`, `    velocityGradients: ${Ne.length>0?`[\n${Ne.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${TM(ee.blendMode)},`];
                                  return void 0 !== ee.hideDist && Me.push(`    hideDist: ${TM(ee.hideDist)},`), `${GM}${Me.join("\n")}\n})`
                                }(se, null === xe || "example" === xe ? null : xe),
                                Ze = Ye.includes(se.texture) ? Ye : [...Ye, se.texture];
                              return (0, me.jsxs)("section", {
                                ref: le,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, me.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, me.jsxs)("div", {
                                    children: [(0, me.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, me.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, me.jsx)(de, {
                                    text: Se,
                                    label: "Copy code"
                                  })]
                                }), (0, me.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, me.jsx)("button", {
                                    type: "button",
                                    className: ye()("DocsVariantChip", {
                                      Active: "example" === xe
                                    }),
                                    onClick: () => {
                                      Ve("example")
                                    },
                                    children: "Example"
                                  }), aq.filter((ee => null !== kM(ee))).map((ee => (0, me.jsx)("button", {
                                    type: "button",
                                    className: ye()("DocsVariantChip", {
                                      Active: xe === ee
                                    }),
                                    onClick: () => {
                                      Ve(ee)
                                    },
                                    children: ee
                                  }, ee))), (0, me.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== xe && void 0 !== xe ? xe : "custom",
                                    "aria-label": "Preset",
                                    onChange: ee => {
                                      Ve(ee.target.value)
                                    },
                                    children: [(0, me.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === xe && (0, me.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), zM.e.map((ee => (0, me.jsx)("option", {
                                      value: ee,
                                      children: ee
                                    }, ee)))]
                                  })]
                                }), (0, me.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, me.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, me.jsx)(cq, {
                                      opts: se,
                                      textureUrl: null !== (Ne = null === te || void 0 === te ? void 0 : te.getParticleTextureUrl(se.texture)) && void 0 !== Ne ? Ne : null,
                                      burst: Le,
                                      paused: He
                                    }), (0, me.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, me.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          he(Le + 1)
                                        },
                                        children: [(0, me.jsx)(ue, {
                                          name: "replay"
                                        }), (0, me.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, me.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": He,
                                        onClick: () => {
                                          Xe(!He)
                                        },
                                        children: [(0, me.jsx)(ue, {
                                          name: He ? "play" : "pause"
                                        }), (0, me.jsx)("span", {
                                          children: He ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, me.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, me.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, me.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, me.jsx)("span", {
                                          children: "Texture"
                                        }), (0, me.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: se.texture
                                        })]
                                      }), (0, me.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Ze.map((ee => {
                                          var Pe;
                                          const Ne = null !== (Pe = null === te || void 0 === te ? void 0 : te.getParticleTextureUrl(ee)) && void 0 !== Pe ? Pe : null;
                                          return (0, me.jsx)("button", {
                                            type: "button",
                                            className: ye()("DocsParticleTexture", {
                                              Active: se.texture === ee
                                            }),
                                            title: ee,
                                            "aria-label": ee,
                                            "aria-pressed": se.texture === ee,
                                            onClick: () => {
                                              Fe({
                                                texture: ee
                                              })
                                            },
                                            children: Ne ? (0, me.jsx)("img", {
                                              src: Ne,
                                              alt: ""
                                            }) : (0, me.jsx)(ue, {
                                              name: "image"
                                            })
                                          }, ee)
                                        }))
                                      })]
                                    }), (0, me.jsx)(Bq, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: se.manualEmitCount,
                                      onChange: ee => {
                                        Fe({
                                          manualEmitCount: ee
                                        })
                                      }
                                    }), (0, me.jsx)(rq, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: se.minLifeTime,
                                      high: se.maxLifeTime,
                                      onChange: (ee, Pe) => {
                                        Fe({
                                          minLifeTime: ee,
                                          maxLifeTime: Pe
                                        })
                                      }
                                    }), (0, me.jsx)(rq, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: se.minEmitPower,
                                      high: se.maxEmitPower,
                                      onChange: (ee, Pe) => {
                                        Fe({
                                          minEmitPower: ee,
                                          maxEmitPower: Pe
                                        })
                                      }
                                    }), (0, me.jsx)(rq, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: se.minSize,
                                      high: se.maxSize,
                                      onChange: (ee, Pe) => {
                                        Fe({
                                          minSize: ee,
                                          maxSize: Pe
                                        })
                                      }
                                    }), (0, me.jsx)(Bq, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (qe = se.gravity[1]) && void 0 !== qe ? qe : 0,
                                      onChange: ee => {
                                        var Pe, Ne;
                                        Fe({
                                          gravity: [null !== (Pe = se.gravity[0]) && void 0 !== Pe ? Pe : 0, ee, null !== (Ne = se.gravity[2]) && void 0 !== Ne ? Ne : 0]
                                        })
                                      }
                                    }), (0, me.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, me.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, me.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, me.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: se.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: ee => {
                                          Fe({
                                            blendMode: Number(ee.target.value)
                                          })
                                        },
                                        children: bq.map((ee => {
                                          let {
                                            mode: Pe,
                                            label: Ne
                                          } = ee;
                                          return (0, me.jsx)("option", {
                                            value: Pe,
                                            children: Ne
                                          }, Pe)
                                        }))
                                      })]
                                    }), (0, me.jsx)(Cq, {
                                      opts: se,
                                      onChange: ee => {
                                        Fe({
                                          colorGradients: ee
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, me.jsx)(Je, {
                                  code: Se,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Py = Ne(7881),
                            Ny = Ne(2610);

                          function My(ee, Pe) {
                            return ee ? Py.b.includes(Pe) ? ee.getIngameIconUrl(Pe) : ee.getItemIconUrl(Pe) : null
                          }

                          function qy(ee) {
                            var Pe, Ne, Me;
                            let {
                              part: qe,
                              assets: Ye
                            } = ee;
                            const te = My(Ye, qe.icon),
                              le = null !== (Pe = null === (Ne = qe.style) || void 0 === Ne ? void 0 : Ne.fontSize) && void 0 !== Pe ? Pe : "1.8em",
                              se = (0, zN.Yb)(qe.style);
                            return (0, me.jsxs)("span", {
                              className: ye()("DocsBloxdTextIcon", {
                                Missing: !te
                              }),
                              style: {
                                width: le,
                                height: le,
                                opacity: null === (Me = qe.style) || void 0 === Me ? void 0 : Me.opacity
                              },
                              title: te ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [te && se && (0, me.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: se,
                                  maskImage: `url("${te}")`,
                                  WebkitMaskImage: `url("${te}")`
                                }
                              }), te ? (0, me.jsx)("img", {
                                src: te,
                                alt: "",
                                className: ye()({
                                  Tinted: se
                                })
                              }) : (0, me.jsx)(ue, {
                                name: "image"
                              })]
                            })
                          }

                          function yy(ee) {
                            let {
                              parts: Pe,
                              className: Ne
                            } = ee;
                            const Me = (0, tq.d)(),
                              qe = [];
                            let Ye = [];
                            const te = ee => {
                              Ye.length > 0 && (qe.push((0, me.jsx)(Ny.b, {
                                text: Ye
                              }, `run-${ee}`)), Ye = [])
                            };
                            return Pe.forEach(((ee, Pe) => {
                              "icon" !== vN(ee) || kN(ee.icon) ? Ye.push(ee) : (te(Pe), qe.push((0, me.jsx)(qy, {
                                part: ee,
                                assets: Me
                              }, `icon-${Pe}`)))
                            })), te(Pe.length), (0, me.jsx)("div", {
                              className: ye()("DocsStyledTextPreview", Ne),
                              children: qe
                            })
                          }
                          const Yy = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let ty = null;

                          function ly(ee) {
                            if (ty ??= document.createElement("canvas").getContext("2d"), !ty) return "#000000";
                            ty.fillStyle = "#000000", ty.fillStyle = ee;
                            const Pe = ty.fillStyle;
                            return Pe.startsWith("#") ? Pe : "#000000"
                          }

                          function sy(ee) {
                            let {
                              value: Pe,
                              label: Ne,
                              onChange: Me
                            } = ee;
                            return (0, me.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, me.jsx)("input", {
                                type: "color",
                                value: ly(Pe),
                                "aria-label": `${Ne} picker`,
                                onChange: ee => {
                                  Me(ee.target.value)
                                }
                              }), (0, me.jsx)("input", {
                                type: "text",
                                value: Pe,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Ne,
                                spellCheck: !1,
                                onChange: ee => {
                                  Me(ee.target.value)
                                }
                              })]
                            })
                          }

                          function Qy(ee) {
                            let {
                              value: Pe,
                              fontAwesomeIcons: Ne,
                              onChange: qe
                            } = ee;
                            const Ye = (0, tq.d)(),
                              [te, le] = (0, Me.useState)(kN(Pe) ? "fontAwesome" : "bloxd"),
                              [se, Qe] = (0, Me.useState)(""),
                              xe = se.trim().toLowerCase(),
                              Re = "bloxd" === te ? Py.b : Ne,
                              Le = xe ? Re.filter((ee => ee.toLowerCase().includes(xe))) : Re;
                            return (0, me.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, me.jsx)("input", {
                                type: "text",
                                value: Pe,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: ee => {
                                  qe(ee.target.value)
                                }
                              }), (0, me.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, me.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((ee => (0, me.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": te === ee,
                                    className: ye()("DocsVariantChip", {
                                      Active: te === ee
                                    }),
                                    onClick: () => {
                                      le(ee)
                                    },
                                    children: "bloxd" === ee ? `Bloxd icons (${Py.b.length})` : `Font Awesome (${Ne.length})`
                                  }, ee))), (0, me.jsx)("input", {
                                    type: "search",
                                    value: se,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: ee => {
                                      Qe(ee.target.value)
                                    }
                                  })
                                ]
                              }), (0, me.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Le.map((ee => {
                                  const Ne = "bloxd" === te ? My(Ye, ee) : null;
                                  return (0, me.jsx)("button", {
                                    type: "button",
                                    title: ee,
                                    "aria-label": ee,
                                    "aria-pressed": ee === Pe,
                                    className: ye()("DocsIconPickerOption", {
                                      Active: ee === Pe
                                    }),
                                    onClick: () => {
                                      qe(ee)
                                    },
                                    children: "fontAwesome" === te ? (0, me.jsx)(QM.b, {
                                      name: ee
                                    }) : Ne ? (0, me.jsx)("img", {
                                      src: Ne,
                                      alt: ""
                                    }) : (0, me.jsx)(ue, {
                                      name: "image"
                                    })
                                  }, ee)
                                })), 0 === Le.length && (0, me.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", se, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function xy(ee) {
                            let {
                              property: Pe,
                              value: Ne,
                              fontAwesomeIcons: Me,
                              onChange: qe
                            } = ee;
                            const {
                              field: ye,
                              label: Ye
                            } = Pe, te = ee => "" !== ee || Pe.isRequired ? ee : void 0;
                            switch (ye.kind) {
                              case "text":
                                return ye.multiline ? (0, me.jsx)("textarea", {
                                  value: String(null !== Ne && void 0 !== Ne ? Ne : ""),
                                  rows: 2,
                                  "aria-label": Ye,
                                  onChange: ee => {
                                    qe(ee.target.value)
                                  }
                                }) : (0, me.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Ne && void 0 !== Ne ? Ne : ""),
                                  "aria-label": Ye,
                                  onChange: ee => {
                                    qe(te(ee.target.value))
                                  }
                                });
                              case "size":
                                return (0, me.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Ne && void 0 !== Ne ? Ne : ""),
                                  placeholder: Pe.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Ye,
                                  spellCheck: !1,
                                  onChange: ee => {
                                    qe(te(ee.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, me.jsx)(sy, {
                                  value: String(null !== Ne && void 0 !== Ne ? Ne : ""),
                                  label: Ye,
                                  onChange: ee => {
                                    qe(te(ee))
                                  }
                                });
                              case "colours": {
                                const ee = Array.isArray(Ne) ? Ne : [],
                                  Pe = ee => {
                                    qe(ee.length > 0 ? ee : void 0)
                                  };
                                return (0, me.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [ee.map(((Ne, Me) => (0, me.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, me.jsx)(sy, {
                                      value: Ne,
                                      label: `${Ye} ${Me+1}`,
                                      onChange: Ne => {
                                        Pe(ee.map(((ee, Pe) => Pe === Me ? Ne : ee)))
                                      }
                                    }), (0, me.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${Me+1}`,
                                      onClick: () => {
                                        Pe(ee.filter(((ee, Pe) => Pe !== Me)))
                                      },
                                      children: (0, me.jsx)(ue, {
                                        name: "cross"
                                      })
                                    })]
                                  }, Me))), (0, me.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Ne;
                                      Pe([...ee, null !== (Ne = ee.at(-1)) && void 0 !== Ne ? Ne : "#ffffff"])
                                    },
                                    children: [(0, me.jsx)(ue, {
                                      name: "plus"
                                    }), 0 === ee.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var le;
                                const ee = "number" === typeof Ne ? Ne : Number(null !== (le = Pe.defaultText) && void 0 !== le ? le : 0);
                                return (0, me.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, me.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ee,
                                    "aria-label": Ye,
                                    onChange: ee => {
                                      qe(Number(ee.target.value))
                                    }
                                  }), (0, me.jsx)("output", {
                                    children: ee.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, me.jsxs)("select", {
                                  value: String(null !== Ne && void 0 !== Ne ? Ne : ""),
                                  "aria-label": Ye,
                                  onChange: ee => {
                                    qe(te(ee.target.value))
                                  },
                                  children: [!Pe.isRequired && (0, me.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Pe.defaultText, ")"]
                                  }), ye.options.map((ee => (0, me.jsx)("option", {
                                    value: ee,
                                    children: ee
                                  }, ee)))]
                                });
                              case "icon":
                                return (0, me.jsx)(Qy, {
                                  value: String(null !== Ne && void 0 !== Ne ? Ne : ""),
                                  fontAwesomeIcons: Me,
                                  onChange: qe
                                })
                            }
                          }

                          function Ry(ee) {
                            let Pe;
                            try {
                              Pe = JSON.parse(ee)
                            } catch (Ne) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Ne.message}`
                              }
                            }
                            return CN(Pe) ? {
                              part: Pe,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Ly(ee) {
                            let {
                              parts: Pe,
                              index: Ne,
                              fontAwesomeIcons: qe,
                              onChange: ye,
                              RJ: Ye,
                              onClose: te
                            } = ee;
                            const le = (0, Me.useContext)(qN),
                              Qe = (0, Me.useRef)(null),
                              xe = Pe[Ne],
                              Re = vN(xe),
                              [Le, he] = (0, Me.useState)((() => JSON.stringify(xe, null, 2))),
                              He = (0, Me.useMemo)((() => "other" === Re ? Ry(Le).error : null), [Re, Le]);
                            (0, Me.useEffect)((() => {
                              var ee;
                              null === (ee = Qe.current) || void 0 === ee || ee.focus()
                            }), []);
                            const Xe = (0, me.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: ee => {
                                ee.target === ee.currentTarget && te()
                              },
                              children: (0, me.jsxs)("div", {
                                ref: Qe,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Ne+1}: ${DN[Re]}`,
                                tabIndex: -1,
                                onKeyDown: ee => {
                                  "Escape" === ee.key ? (ee.stopPropagation(), te()) : "Tab" === ee.key && Qe.current && function(ee, Pe) {
                                    const Ne = Array.from(ee.querySelectorAll(PN.d)),
                                      Me = Ne[0],
                                      qe = Ne.at(-1);
                                    if (!Me || !qe) return;
                                    const ye = document.activeElement;
                                    !Pe.shiftKey || ye !== Me && ye !== ee ? Pe.shiftKey || ye !== qe || (Pe.preventDefault(), Me.focus()) : (Pe.preventDefault(), qe.focus())
                                  }(Qe.current, ee)
                                },
                                children: [(0, me.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, me.jsxs)("div", {
                                    children: [(0, me.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Ne + 1]
                                    }), (0, me.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: DN[Re]
                                    })]
                                  }), (0, me.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: te,
                                    children: (0, me.jsx)(ue, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, me.jsx)(yy, {
                                  parts: Pe,
                                  className: "DocsTextDialogPreview"
                                }), (0, me.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === Re ? (0, me.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, me.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, me.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Le,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: ee => {
                                        he(ee.target.value);
                                        const Pe = Ry(ee.target.value);
                                        null !== Pe.part && ye(Pe.part)
                                      }
                                    }), He && (0, me.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: He
                                    })]
                                  }) : AN[Re].map((ee => {
                                    const Pe = UN(xe, ee.path),
                                      Ne = ee.isRequired ? JSON.stringify(EN(xe, ee.path)) === JSON.stringify(xe) : void 0 === Pe;
                                    return (0, me.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, me.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, me.jsx)("span", {
                                          children: ee.label
                                        }), (0, me.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Ne,
                                          "aria-label": `Reset ${ee.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            ye(EN(xe, ee.path))
                                          },
                                          children: [(0, me.jsx)(ue, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, me.jsx)(xy, {
                                        property: ee,
                                        value: Pe,
                                        fontAwesomeIcons: qe,
                                        onChange: Pe => {
                                          ye(wN(xe, ee.path, Pe))
                                        }
                                      }), !ee.isRequired && (0, me.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", ee.defaultText]
                                      })]
                                    }, ee.path.join("."))
                                  }))
                                }), (0, me.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, me.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Ye,
                                    children: [(0, me.jsx)(ue, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, me.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: te,
                                    children: "Done"
                                  })]
                                }), (0, me.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Yy.map((ee => (0, me.jsx)("option", {
                                    value: ee
                                  }, ee)))
                                })]
                              })
                            });
                            return le ? (0, se.createPortal)(Xe, le) : Xe
                          }
                          const my = [{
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
                            hy = Object.keys(JN);

                          function uy(ee) {
                            let {
                              fontAwesomeIcons: Pe
                            } = ee;
                            const [Ne, qe] = (0, Me.useState)(my[0].parts), [Ye, te] = (0, Me.useState)((() => GN(my[0].parts))), [le, se] = (0, Me.useState)(null), [Qe, xe] = (0, Me.useState)(!1), [Re, Le] = (0, Me.useState)(null), [he, He] = (0, Me.useState)(!1), [Xe, de] = (0, Me.useState)(null), Ve = (0, Me.useRef)(null), Fe = GN(Ne);
                            (0, Me.useLayoutEffect)((() => {
                              var ee;
                              if (!Xe) return;
                              const Pe = ee => {
                                  var Pe;
                                  return null === (Pe = Ve.current) || void 0 === Pe ? void 0 : Pe.querySelector(`[data-focus-key="${ee}"]`)
                                },
                                Ne = Pe(Xe.key);
                              null === (ee = Ne && !Ne.disabled ? Ne : Pe(Xe.fallback)) || void 0 === ee || ee.focus(), de(null)
                            }), [Xe]);
                            const Se = ee => {
                                qe(ee), te(GN(ee)), se(null)
                              },
                              Ze = ee => {
                                Se(Ne.filter(((Pe, Ne) => Ne !== ee))), de({
                                  key: `edit-${Math.min(ee,Ne.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              je = (ee, Pe) => {
                                const Me = [...Ne],
                                  [qe] = Me.splice(ee, 1);
                                Me.splice(ee + Pe, 0, qe), Se(Me);
                                de({
                                  key: `${Pe<0?"up":"down"}-${ee+Pe}`,
                                  fallback: `edit-${ee+Pe}`
                                })
                              };
                            return (0, me.jsxs)("section", {
                              ref: Ve,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, me.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, me.jsxs)("div", {
                                  children: [(0, me.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, me.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, me.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: my.map((ee => (0, me.jsx)("button", {
                                  type: "button",
                                  className: ye()("DocsVariantChip", {
                                    Active: Fe === GN(ee.parts)
                                  }),
                                  onClick: () => {
                                    Se(ee.parts)
                                  },
                                  children: ee.label
                                }, ee.label)))
                              }), (0, me.jsx)(yy, {
                                parts: Ne,
                                className: "DocsTextEditorPreview"
                              }), (0, me.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, me.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, me.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, me.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Ne.map(((ee, Pe) => {
                                      const Me = vN(ee);
                                      return (0, me.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, me.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Pe}`,
                                          "aria-label": `Edit part ${Pe+1}, ${DN[Me]}`,
                                          onClick: () => {
                                            Le(Pe)
                                          },
                                          children: [(0, me.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: DN[Me]
                                          }), (0, me.jsx)(yy, {
                                            parts: [ee],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== Me && (0, me.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: TN(ee)
                                          })]
                                        }), (0, me.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, me.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Pe+1} up`,
                                            "data-focus-key": `up-${Pe}`,
                                            disabled: 0 === Pe,
                                            onClick: () => {
                                              je(Pe, -1)
                                            },
                                            children: (0, me.jsx)(ue, {
                                              name: "chevron-up"
                                            })
                                          }), (0, me.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Pe+1} down`,
                                            "data-focus-key": `down-${Pe}`,
                                            disabled: Pe === Ne.length - 1,
                                            onClick: () => {
                                              je(Pe, 1)
                                            },
                                            children: (0, me.jsx)(ue, {
                                              name: "chevron-down"
                                            })
                                          }), (0, me.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Pe+1}`,
                                            onClick: () => {
                                              Ze(Pe)
                                            },
                                            children: (0, me.jsx)(ue, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Pe)
                                    })), 0 === Ne.length && (0, me.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, me.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: ee => {
                                      "Escape" === ee.key && he && (ee.stopPropagation(), He(!1), de({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, me.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": he,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        He(!he)
                                      },
                                      children: [(0, me.jsx)(ue, {
                                        name: "plus"
                                      }), "Add a part", (0, me.jsx)(ue, {
                                        name: he ? "chevron-up" : "chevron-down"
                                      })]
                                    }), he && (0, me.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: hy.map((ee => (0, me.jsx)("li", {
                                        children: (0, me.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (ee => {
                                              Se([...Ne, JN[ee]]), He(!1), Le(Ne.length)
                                            })(ee)
                                          },
                                          children: DN[ee]
                                        })
                                      }, ee)))
                                    })]
                                  })]
                                }), (0, me.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, me.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, me.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Qe,
                                      onClick: () => {
                                        xe(!Qe)
                                      },
                                      children: [(0, me.jsx)(ue, {
                                        name: Qe ? "check" : "pencil"
                                      }), Qe ? "Done" : "Edit"]
                                    })]
                                  }), Qe ? (0, me.jsxs)(me.Fragment, {
                                    children: [(0, me.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Ye,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: ee => {
                                        te(ee.target.value);
                                        const Pe = fN(ee.target.value);
                                        se(Pe.error), Pe.parts && qe(Pe.parts)
                                      }
                                    }), le && (0, me.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: le
                                    })]
                                  }) : (0, me.jsx)(Je, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Fe})`
                                  })]
                                })]
                              }), null !== Re && Re < Ne.length && (0, me.jsx)(Ly, {
                                parts: Ne,
                                index: Re,
                                fontAwesomeIcons: Pe,
                                onChange: ee => {
                                  ((ee, Pe) => {
                                    Se(Ne.map(((Ne, Me) => Me === ee ? Pe : Ne)))
                                  })(Re, ee)
                                },
                                RJ: () => {
                                  Ze(Re), Le(null)
                                },
                                onClose: () => {
                                  Le(null), de({
                                    key: `edit-${Re}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Hy = Ne(7907),
                            Xy = Ne(7889),
                            dy = Ne(7899),
                            Vy = Ne(7912),
                            Fy = Ne(6840);
                          const Sy = 40,
                            Zy = 800,
                            jy = 150,
                            Ky = 8e3,
                            zy = 2e3;

                          function Wy(ee, Pe) {
                            return 12 * Math.log2(Pe / ee)
                          }

                          function ky(ee, Pe) {
                            return Math.round(ee * 2 ** (Pe / 12) * 10) / 10
                          }

                          function Dy(ee) {
                            return `${ee} ms`
                          }

                          function Jy(ee) {
                            return `${ee} st`
                          }
                          const vy = [{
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

                          function py(ee) {
                            let {
                              synth: Pe,
                              onChange: Ne
                            } = ee;
                            const Me = (0, Hy.n)(Pe);
                            return (0, me.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, me.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, me.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, me.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, me.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, me.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, me.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Hy.f.map((ee => (0, me.jsx)("button", {
                                      type: "button",
                                      className: ye()("DocsVariantChip", {
                                        Active: Pe.waveform === ee
                                      }),
                                      "aria-pressed": Pe.waveform === ee,
                                      onClick: () => {
                                        Ne({
                                          waveform: ee
                                        })
                                      },
                                      children: ee
                                    }, ee)))
                                  })]
                                }), (0, me.jsx)(Bq, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Wy(Sy, Zy),
                                  step: .1,
                                  value: Wy(Sy, Pe.pitchHz),
                                  format: () => `${Pe.pitchHz} Hz`,
                                  onChange: ee => {
                                    Ne({
                                      pitchHz: ky(Sy, ee)
                                    })
                                  }
                                }), (0, me.jsx)(Bq, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Pe.syllableMs,
                                  format: Dy,
                                  onChange: ee => {
                                    Ne({
                                      syllableMs: ee
                                    })
                                  }
                                }), (0, me.jsx)(Bq, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Pe.volume,
                                  onChange: ee => {
                                    Ne({
                                      volume: ee
                                    })
                                  }
                                })]
                              }), (0, me.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, me.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, me.jsx)(Bq, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Pe.durationMs,
                                  format: Dy,
                                  onChange: ee => {
                                    Ne({
                                      durationMs: ee
                                    })
                                  }
                                }), (0, me.jsx)(Bq, {
                                  label: "Fade in",
                                  min: 0,
                                  max: Me.durationMs,
                                  step: 1,
                                  value: Me.attackMs,
                                  format: Dy,
                                  onChange: ee => {
                                    Ne({
                                      attackMs: ee
                                    })
                                  }
                                }), (0, me.jsx)(Bq, {
                                  label: "Fade out",
                                  min: 0,
                                  max: Me.durationMs - Me.attackMs,
                                  step: 1,
                                  value: Me.releaseMs,
                                  format: Dy,
                                  onChange: ee => {
                                    Ne({
                                      releaseMs: ee
                                    })
                                  }
                                }), (0, me.jsx)(Bq, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Pe.glideSemitones,
                                  format: Jy,
                                  onChange: ee => {
                                    Ne({
                                      glideSemitones: ee
                                    })
                                  }
                                }), (0, me.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, me.jsx)(Fy.e, {
                                    checked: null !== Pe.lowpassHz,
                                    onChange: ee => {
                                      Ne({
                                        lowpassHz: ee.target.checked ? zy : null
                                      })
                                    }
                                  }), (0, me.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Pe.lowpassHz && (0, me.jsx)(Bq, {
                                  label: "Filter",
                                  min: 0,
                                  max: Wy(jy, Ky),
                                  step: .1,
                                  value: Wy(jy, Pe.lowpassHz),
                                  format: () => `${Pe.lowpassHz} Hz`,
                                  onChange: ee => {
                                    Ne({
                                      lowpassHz: ky(jy, ee)
                                    })
                                  }
                                })]
                              }), (0, me.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, me.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), vy.map((ee => {
                                  let {
                                    key: Me,
                                    label: qe,
                                    max: ye
                                  } = ee;
                                  return (0, me.jsx)(Bq, {
                                    label: qe,
                                    min: 0,
                                    max: ye,
                                    step: .1,
                                    value: Pe.intonation[Me],
                                    format: Jy,
                                    onChange: ee => {
                                      Ne({
                                        intonation: {
                                          ...Pe.intonation,
                                          [Me]: ee
                                        }
                                      })
                                    }
                                  }, Me)
                                }))]
                              })]
                            })
                          }
                          const Ay = Object.keys(Hy.j),
                            ny = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function Uy(ee) {
                            var Pe;
                            const Ne = JSON.stringify((0, Hy.n)(ee));
                            return null !== (Pe = Ay.find((ee => JSON.stringify((0, Hy.n)(Hy.j[ee])) === Ne))) && void 0 !== Pe ? Pe : null
                          }

                          function wy(ee) {
                            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof ee || null === ee) return JSON.stringify(ee);
                            return `{\n${Object.entries(ee).map((ee=>{let[Ne,Me]=ee;return`${Pe}    ${Ne}: ${wy(Me,`${Pe}    `)},`})).join("\n")}\n${Pe}}`
                          }

                          function Ey(ee, Pe, Ne) {
                            const Me = Uy(ee),
                              qe = [`    line: ${JSON.stringify(Pe)},`];
                            return Ne && qe.push(`    speakerName: ${JSON.stringify(Ne)},`), qe.push("    voice,"), `const voice = ${Me?JSON.stringify(Me):wy((0,Hy.n)(ee))}\n\napi.setClientOption(playerId, "dialogue", {\n${qe.join("\n")}\n})`
                          }
                          const Ty = 400,
                            oy = 90;
                          let gy = null;

                          function Gy(ee, Pe, Ne) {
                            return gy ??= new AudioContext, gy.resume(), (0, Vy.e)(gy, gy.destination, ee, Pe, Ne, (() => {}))
                          }

                          function ry() {
                            const [ee, Pe] = (0, Me.useState)(Hy.j.regular), [Ne, qe] = (0, Me.useState)(ny[0]), [Ye, te] = (0, Me.useState)("Innkeeper"), [le, se] = (0, Me.useState)(0), Qe = eq((ee => ee.volume)), xe = (0, Me.useRef)(null), Re = (0, Me.useRef)(0), Le = (0, Me.useRef)(0), he = () => {
                              var ee;
                              null === (ee = xe.current) || void 0 === ee || ee.call(xe), xe.current = null
                            };
                            (0, Me.useEffect)((() => () => {
                              var ee;
                              null === (ee = xe.current) || void 0 === ee || ee.call(xe), window.clearTimeout(Re.current)
                            }), []);
                            const He = (0, Me.useMemo)((() => ({
                                line: Ne,
                                speakerName: Ye || void 0,
                                voice: ee
                              })), [Ne, Ye, ee]),
                              Xe = (0, Me.useRef)(He);
                            Xe.current = He;
                            const Ve = Uy(ee),
                              Fe = ee => {
                                window.clearTimeout(Re.current), he();
                                const {
                                  plan: Pe,
                                  synth: Ne
                                } = (0, dy.h)(ee);
                                Ne && (xe.current = Gy(Ne, Pe.blips, Qe)), se((ee => ee + 1))
                              },
                              Se = Ey(ee, Ne, Ye);
                            return (0, me.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, me.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, me.jsxs)("div", {
                                  children: [(0, me.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, me.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, me.jsx)(de, {
                                  text: Se,
                                  label: "Copy code"
                                })]
                              }), (0, me.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Ay.map((ee => (0, me.jsx)("button", {
                                  type: "button",
                                  className: ye()("DocsVariantChip", {
                                    Active: Ve === ee
                                  }),
                                  "aria-pressed": Ve === ee,
                                  onClick: () => {
                                    (ee => {
                                      const Ne = Hy.j[ee];
                                      Pe(Ne), Fe({
                                        ...He,
                                        voice: Ne
                                      })
                                    })(ee)
                                  },
                                  children: ee
                                }, ee))), !Ve && (0, me.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, me.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, me.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, me.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, me.jsx)(Xy.b, {
                                      display: He
                                    }, le)
                                  }), (0, me.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: ee => {
                                      ee.preventDefault(), Fe(He)
                                    },
                                    children: [(0, me.jsx)("input", {
                                      value: Ne,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: ee => {
                                        qe(ee.target.value)
                                      }
                                    }), (0, me.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, me.jsx)(ue, {
                                        name: "play"
                                      }), (0, me.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, me.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: ny.map((ee => (0, me.jsx)("button", {
                                      type: "button",
                                      className: ye()("DocsVariantChip", {
                                        Active: Ne === ee
                                      }),
                                      onClick: () => {
                                        var Pe;
                                        qe(Pe = ee), Fe({
                                          ...He,
                                          line: Pe
                                        })
                                      },
                                      children: ee
                                    }, ee)))
                                  }), (0, me.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, me.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, me.jsx)("input", {
                                      value: Ye,
                                      placeholder: "No name",
                                      onChange: ee => {
                                        te(ee.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, me.jsx)(py, {
                                  synth: ee,
                                  onChange: Ne => {
                                    const Me = {
                                      ...ee,
                                      ...Ne
                                    };
                                    Pe(Me);
                                    const qe = {
                                        ...He,
                                        voice: Me
                                      },
                                      ye = performance.now();
                                    if (ye - Le.current >= oy) {
                                      Le.current = ye, he();
                                      const ee = (0, dy.h)(qe).plan.blips[0];
                                      ee && (xe.current = Gy((0, Hy.n)(Me), [{
                                        ...ee,
                                        atMs: 0
                                      }], Qe))
                                    }
                                    window.clearTimeout(Re.current), Re.current = window.setTimeout((() => {
                                      Fe(Xe.current)
                                    }), Ty)
                                  }
                                })]
                              }), (0, me.jsx)(Je, {
                                code: Se,
                                lang: "ts"
                              })]
                            })
                          }
                          var By = Ne(7932);
                          const Cy = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            fy = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Iy = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${fy}`, "g"), By.n],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, By.n]
                            ];

                          function iy(ee) {
                            return `${ee.pageId}#${ee.anchor}`
                          }
                          let Oy, cy, ay;

                          function by(ee) {
                            const Pe = (0, ve.m)(ee),
                              Ne = new Set;
                            for (const [, , Me] of Pe.matchAll(ve.g)) {
                              const ee = Me.startsWith("#") ? DP(Me) : null,
                                Pe = ee ? iy({
                                  pageId: ee.page.id,
                                  anchor: ee.anchor
                                }) : null;
                              null !== Pe && (Oy || (Oy = new Set(ZP.flatMap((ee => hP(ee.layout) ? WP(ee).sections.map((Pe => iy({
                                pageId: ee.id,
                                anchor: Pe.heading.anchor
                              }))) : [])))), Oy).has(Pe) && Ne.add(Pe)
                            }
                            for (const [, , Me] of Pe.matchAll(Cy)) {
                              const ee = eN(Me);
                              ee && Ne.add(iy(ee))
                            }
                            return Ne
                          }

                          function eY(ee, Pe) {
                            const Ne = new Set,
                              Me = function(ee) {
                                return ee.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(ee);
                            for (const [, qe] of Me.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Ne.add(qe);
                            for (const [qe, ye] of Iy)
                              for (const [, ee] of(0, By.h)(Me, qe, ye)) Pe.has(ee) && Ne.add(ee);
                            return Ne
                          }

                          function PY(ee, Pe, Ne, Me) {
                            const qe = ee.get(Pe);
                            qe ? !Me && qe.some((ee => ee.pageId === Ne.pageId)) || qe.push(Ne) : ee.set(Pe, [Ne])
                          }
                          const NY = /^[A-Za-z_$][\w$]*$/;

                          function MY(ee) {
                            return NY.test(ee.name) ? ee.name : "options"
                          }

                          function qY(ee, Pe) {
                            const Ne = ee.params.map(MY).join(", ");
                            return Pe ? `${ee.name} = (${Ne}) => {\n\t\n}` : `api.${ee.name}(${Ne})`
                          }

                          function yY(ee) {
                            let {
                              method: Pe,
                              isCallback: Ne
                            } = ee;
                            return (0, me.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, me.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Ne ? (0, me.jsxs)(me.Fragment, {
                                  children: [(0, me.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Pe.name
                                  }), (0, me.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, me.jsxs)(me.Fragment, {
                                  children: [(0, me.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, me.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Pe.name
                                  }), (0, me.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Pe.params.map(((ee, Ne) => (0, me.jsxs)(Me.Fragment, {
                                  children: [Ne > 0 && (0, me.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, me.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Pe.name}-${MY(ee)}`,
                                    children: ee.name
                                  })]
                                }, ee.name))), (0, me.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Ne ? ") => " : ")"
                                }), Ne && !Pe.returns && (0, me.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Pe.returns && Pe.returns.type && (0, me.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Ne && (0, me.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, me.jsx)(hN, {
                                  type: Pe.returns.type
                                })]
                              })]
                            })
                          }

                          function YY(ee) {
                            let {
                              title: Pe,
                              references: Ne
                            } = ee;
                            const qe = (0, Me.useContext)(NN);
                            return (0, me.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, me.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Pe
                              }), Ne.map((ee => (0, me.jsx)(Ye.b, {
                                to: vP(qe, KP(ee.pageId), ee.anchor),
                                children: ee.label
                              }, `${ee.pageId}#${ee.anchor}`)))]
                            })
                          }

                          function tY(ee) {
                            var Pe, Ne;
                            let {
                              pageId: Me,
                              anchor: qe
                            } = ee;
                            const ye = iy({
                                pageId: Me,
                                anchor: qe
                              }),
                              Ye = null !== (Pe = function() {
                                if (!ay) {
                                  ay = new Map;
                                  const Me = new Set(ZP.filter((ee => "callbacks" === ee.layout)).flatMap((ee => WP(ee).sections.map((ee => ee.heading.text)))));
                                  for (const qe of ZP)
                                    if (("article" === qe.layout || "snippets" === qe.layout) && "codeApi" === qe.section)
                                      for (const ye of (0, ve.s)(WP(qe)))
                                        for (const {
                                            code: Ye
                                          }
                                          of(0, ve.n)(ye.blocks))
                                          for (const te of eY(Ye, Me)) {
                                            const Me = bP().get(te);
                                            if (Me) {
                                              var ee, Pe, Ne;
                                              const Ye = {
                                                pageId: qe.id,
                                                anchor: null !== (ee = null === (Pe = ye.heading) || void 0 === Pe ? void 0 : Pe.anchor) && void 0 !== ee ? ee : "",
                                                label: null !== (Ne = qe.navTitle) && void 0 !== Ne ? Ne : qe.title
                                              };
                                              PY(ay, iy(Me), Ye, !1)
                                            }
                                          }
                                }
                                return ay
                              }().get(ye)) && void 0 !== Pe ? Pe : [],
                              te = null !== (Ne = function() {
                                if (!cy) {
                                  cy = new Map;
                                  const ee = KP("changelog");
                                  for (const Pe of WP(ee).sections) {
                                    const Ne = new Set(Pe.blocks.flatMap((ee => [...by(ee)])));
                                    for (const Me of Ne) {
                                      const Ne = {
                                        pageId: ee.id,
                                        anchor: Pe.heading.anchor,
                                        label: Pe.heading.text
                                      };
                                      PY(cy, Me, Ne, !0)
                                    }
                                  }
                                }
                                return cy
                              }().get(ye)) && void 0 !== Ne ? Ne : [];
                            return 0 === Ye.length && 0 === te.length ? null : (0, me.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Ye.length > 0 && (0, me.jsx)(YY, {
                                title: "Used in",
                                references: Ye
                              }), te.length > 0 && (0, me.jsx)(YY, {
                                title: "Changelog",
                                references: te
                              })]
                            })
                          }

                          function lY(ee) {
                            let {
                              method: Pe,
                              pageId: Ne,
                              anchor: Me,
                              isCallback: qe
                            } = ee;
                            const ye = qe ? void 0 : iP().get(Pe.name),
                              Ye = Pe.description.length > 0 || null === ye || void 0 === ye || !ye.description ? Pe.description : (0, ve.x)(ye.description);
                            return (0, me.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, me.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, me.jsx)(bN, {
                                  level: 2,
                                  text: Pe.name,
                                  anchor: Me,
                                  className: "DocsCardTitle"
                                }), (0, me.jsx)(de, {
                                  text: qY(Pe, qe),
                                  label: qe ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, me.jsx)(yY, {
                                method: Pe,
                                isCallback: qe
                              }), ye && null !== ye.deprecation && (0, me.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, me.jsx)("strong", {
                                  children: "Deprecated"
                                }), ye.deprecation && (0, me.jsxs)(me.Fragment, {
                                  children: [": ", (0, me.jsx)(RN, {
                                    text: (te = ye.deprecation, (0, By.r)(te, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, By.m)("`\\w"), (ee => {
                                      let [Pe] = ee;
                                      return bP().has(Pe) ? `\`${Pe}\`` : Pe
                                    })))
                                  })]
                                })]
                              }), Ye.length > 0 && (0, me.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, me.jsx)(MM, {
                                  blocks: Ye
                                })
                              }), Pe.params.length > 0 && (0, me.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, me.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, me.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Pe.params.map((ee => (0, me.jsxs)("div", {
                                    id: `${Pe.name}-${MY(ee)}`,
                                    className: "DocsParam",
                                    children: [(0, me.jsxs)("dt", {
                                      children: [(0, me.jsx)("code", {
                                        className: "DocsParamName",
                                        children: ee.name
                                      }), (0, me.jsx)(hN, {
                                        type: ee.type
                                      })]
                                    }), ee.description && (0, me.jsx)("dd", {
                                      children: (0, me.jsx)(RN, {
                                        text: ee.description
                                      })
                                    })]
                                  }, ee.name)))
                                })]
                              }), Pe.returns && (Pe.returns.type || Pe.returns.description.length > 0) && (0, me.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, me.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, me.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Pe.returns.type && (0, me.jsx)(hN, {
                                    type: Pe.returns.type
                                  }), Pe.returns.description.length > 0 && (0, me.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, me.jsx)(MM, {
                                      blocks: Pe.returns.description
                                    })
                                  })]
                                })]
                              }), (0, me.jsx)(tY, {
                                pageId: Ne,
                                anchor: Me
                              })]
                            });
                            var te
                          }

                          function sY(ee) {
                            var Pe;
                            return null !== ee.defaultValue && "undefined" !== ee.defaultValue ? ee.defaultValue : null !== (Pe = ee.example) && void 0 !== Pe ? Pe : "value"
                          }

                          function QY(ee) {
                            let {
                              setting: Pe,
                              pageId: Ne,
                              anchor: Me,
                              setterSnippet: qe
                            } = ee;
                            const ye = null === Pe.defaultValue ? null : tN(Pe.defaultValue);
                            return (0, me.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, me.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, me.jsx)(bN, {
                                  level: 2,
                                  text: Pe.name,
                                  anchor: Me,
                                  className: "DocsCardTitle"
                                }), (0, me.jsx)(de, {
                                  text: qe(Pe.name, sY(Pe)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, me.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, me.jsxs)("div", {
                                  children: [(0, me.jsx)("dt", {
                                    children: "Type"
                                  }), (0, me.jsx)("dd", {
                                    children: (0, me.jsx)(hN, {
                                      type: Pe.type
                                    })
                                  })]
                                }), null !== Pe.defaultValue && (0, me.jsxs)("div", {
                                  children: [(0, me.jsx)("dt", {
                                    children: "Default"
                                  }), (0, me.jsx)("dd", {
                                    children: (0, me.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [ye && (0, me.jsx)(lN, {
                                        colour: ye
                                      }), Pe.defaultValue]
                                    })
                                  })]
                                }), null !== Pe.example && (0, me.jsxs)("div", {
                                  children: [(0, me.jsx)("dt", {
                                    children: "Example"
                                  }), (0, me.jsx)("dd", {
                                    children: (0, me.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Pe.example
                                    })
                                  })]
                                })]
                              }), Pe.description.length > 0 && (0, me.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, me.jsx)(MM, {
                                  blocks: Pe.description
                                })
                              }), (0, me.jsx)(tY, {
                                pageId: Ne,
                                anchor: Me
                              })]
                            })
                          }

                          function xY(ee) {
                            let {
                              section: Pe
                            } = ee;
                            return (0, me.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, me.jsx)(bN, {
                                level: 2,
                                text: Pe.heading.text,
                                anchor: Pe.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, me.jsx)("div", {
                                className: "DocsProse",
                                children: (0, me.jsx)(MM, {
                                  blocks: Pe.blocks
                                })
                              })]
                            })
                          }

                          function RY(ee) {
                            let {
                              section: Pe
                            } = ee;
                            return (0, me.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, me.jsx)(bN, {
                                level: Pe.heading.level,
                                text: Pe.heading.text,
                                anchor: Pe.heading.anchor
                              }), (0, me.jsx)(MM, {
                                blocks: Pe.blocks
                              })]
                            })
                          }
                          var LY = Ne(2408);

                          function mY(ee) {
                            let {
                              action: Pe,
                              detail: Ne
                            } = ee;
                            return (0, me.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [Pe, (0, me.jsx)("span", {
                                className: "DocsActionDetail",
                                children: Ne
                              })]
                            })
                          }

                          function hY(ee) {
                            let {
                              label: Pe,
                              fileName: Ne,
                              detail: Me,
                              blob: qe
                            } = ee;
                            return (0, me.jsx)(mY, {
                              action: (0, me.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, LY.b)(qe(), Ne)
                                },
                                "aria-label": `Download ${Ne}`,
                                children: [(0, me.jsx)(ue, {
                                  name: "layers"
                                }), (0, me.jsx)("span", {
                                  children: Pe
                                })]
                              }),
                              detail: (0, me.jsxs)(me.Fragment, {
                                children: [(0, me.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: Ne
                                }), Me && (0, me.jsx)("span", {
                                  children: Me
                                })]
                              })
                            })
                          }

                          function uY(ee) {
                            let {
                              title: Pe,
                              downloads: Ne
                            } = ee;
                            return (0, me.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, me.jsx)(bN, {
                                level: 2,
                                text: Pe,
                                anchor: (0, ve.r)(Pe)
                              }), Ne.map((ee => (0, me.jsx)(hY, {
                                label: ee.name,
                                fileName: ee.fileName,
                                detail: ee.detail,
                                blob: ee.blob
                              }, ee.fileName)))]
                            })
                          }

                          function HY() {
                            const [ee, Pe] = (0, Me.useState)(null), [qe, ye] = (0, Me.useState)(!1);
                            return (0, Me.useEffect)((() => {
                              let ee = !1;
                              return Ne.e(173).then((() => Ne(42637))).then((Ne => {
                                const Me = Ne.getShaderKitDownloads();
                                ee || Pe(Me)
                              })).catch((Pe => {
                                console.error("Could not load the shader pack downloads", Pe), ee || ye(!0)
                              })), () => {
                                ee = !0
                              }
                            }), []), qe ? (0, me.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : ee ? (0, me.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, me.jsx)(uY, {
                                title: "Packs",
                                downloads: ee.packs
                              }), (0, me.jsx)(uY, {
                                title: "Presets",
                                downloads: ee.presets
                              }), (0, me.jsx)(uY, {
                                title: "API files",
                                downloads: ee.apiFiles
                              })]
                            }) : (0, me.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var XY = Ne(7938);

                          function dY() {
                            return (0, me.jsx)(mY, {
                              action: (0, me.jsxs)(Ye.b, {
                                className: "DocsActionButton",
                                to: XY.Z,
                                children: [(0, me.jsx)(ue, {
                                  name: "sparkle"
                                }), (0, me.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function VY() {
                            const ee = Be(),
                              Pe = (0, tq.d)(),
                              [Ne, qe] = (0, Me.useState)(dq),
                              Ye = (0, Me.useMemo)((() => ee.map((ee => ee.name))), [ee]),
                              {
                                filter: te,
                                setFilter: le,
                                targetName: se
                              } = Xq(Ye, Ce),
                              Qe = te.trim().toLowerCase(),
                              xe = (0, Me.useMemo)((() => Qe ? ee.filter((ee => [ee.name, ee.file, ee.blocks].some((ee => ee.toLowerCase().includes(Qe))))) : ee), [ee, Qe]);
                            return (0, me.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, me.jsx)(hY, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([Te], {
                                  type: "text/markdown"
                                })
                              }), (0, me.jsx)(sM, {
                                className: "DocsFilterBar",
                                value: te,
                                placeholder: `Search ${ee.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: ee => {
                                  le(ee), qe(dq)
                                },
                                count: Qe ? {
                                  visible: xe.length,
                                  total: ee.length
                                } : null
                              }), (0, me.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: xe.slice(0, Ne).map((ee => {
                                  var Ne;
                                  const Me = null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.getBlockTextureUrl(ee.file)) && void 0 !== Ne ? Ne : null;
                                  return (0, me.jsxs)("div", {
                                    id: Ce(ee.name),
                                    className: ye()("DocsCatalogueTile", {
                                      Linked: ee.name === se
                                    }),
                                    children: [(0, me.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: Me && (0, me.jsx)(Fq, {
                                        src: Me
                                      })
                                    }), (0, me.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: ee.name,
                                      children: [(0, me.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: oe
                                      }), ee.name.slice(oe.length)]
                                    }), (0, me.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [ee.file, ee.frames && ` (${ee.frames})`]
                                    }), ee.blocks && (0, me.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: ee.blocks
                                    }), (0, me.jsx)(de, {
                                      text: ee.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ee.name)
                                }))
                              }), xe.length > Ne && (0, me.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  qe(xe.length)
                                },
                                children: ["Show all ", xe.length]
                              }), 0 === xe.length && (0, me.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function FY(ee) {
                            let {
                              section: Pe,
                              query: Ne
                            } = ee;
                            const {
                              intro: Me
                            } = MP(Pe);
                            return (0, me.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, me.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, me.jsx)(bN, {
                                  level: Pe.heading.level,
                                  text: Pe.heading.text,
                                  anchor: Pe.heading.anchor
                                }), (!Ne || qP("", Me, Ne)) && (0, me.jsx)(MM, {
                                  blocks: Me
                                })]
                              }), yP(Pe, Ne).map((ee => (0, me.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, me.jsx)(bN, {
                                  level: 3,
                                  text: ee.heading.text,
                                  anchor: ee.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, me.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, me.jsx)(MM, {
                                    blocks: ee.blocks
                                  })
                                })]
                              }, ee.heading.anchor)))]
                            })
                          }
                          const SY = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function ZY(ee) {
                            var Pe, Ne;
                            return null !== (Pe = null === (Ne = ee.cardKind) || void 0 === Ne ? void 0 : Ne.many) && void 0 !== Pe ? Pe : SY[ee.layout]
                          }

                          function jY(ee, Pe, Ne) {
                            return "wgsl" !== ee.layout ? Pe.length : Pe.reduce(((ee, Pe) => ee + yP(Pe, Ne).length), 0)
                          }

                          function KY(ee) {
                            let {
                              page: Pe,
                              section: Ne,
                              query: Me
                            } = ee;
                            if ("wgsl" === Pe.layout) return (0, me.jsx)(FY, {
                              section: Ne,
                              query: Me
                            });
                            if ("methods" === Pe.layout || "callbacks" === Pe.layout) return (0, me.jsx)(lY, {
                              method: LM(Ne),
                              pageId: Pe.id,
                              anchor: Ne.heading.anchor,
                              isCallback: "callbacks" === Pe.layout
                            });
                            if ("settings" === Pe.layout) {
                              const ee = function(ee) {
                                const Pe = {
                                  name: ee.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const Me of ee.blocks) {
                                  var Ne;
                                  if (RM(Me)) continue;
                                  const ee = "paragraph" === Me.kind ? Me.text.match(mM) : null;
                                  if (!ee) {
                                    Pe.description.push(Me);
                                    continue
                                  }
                                  const qe = null !== (Ne = xM(ee[2])) && void 0 !== Ne ? Ne : ee[2];
                                  "Type" === ee[1] ? Pe.type = qe : "Default" === ee[1] ? Pe.defaultValue = qe : "" !== qe && (Pe.example = qe)
                                }
                                return Pe.type ? Pe : null
                              }(Ne);
                              if (ee) return (0, me.jsx)(QY, {
                                setting: ee,
                                pageId: Pe.id,
                                anchor: Ne.heading.anchor,
                                setterSnippet: Pe.setterSnippet
                              })
                            }
                            return "snippets" === Pe.layout ? (0, me.jsx)(xY, {
                              section: Ne
                            }) : "changelog" === Pe.layout ? (0, me.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, me.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, me.jsx)(bN, {
                                  level: 2,
                                  text: Ne.heading.text,
                                  anchor: Ne.heading.anchor
                                })
                              }), (0, me.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, me.jsx)(MM, {
                                  blocks: hM(Ne.blocks)
                                })
                              })]
                            }) : Pe.gallery ? (0, me.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, me.jsx)(bN, {
                                level: Ne.heading.level,
                                text: Ne.heading.text,
                                anchor: Ne.heading.anchor
                              }), (0, me.jsx)(hq, {
                                kind: Pe.gallery,
                                content: WP(Pe),
                                blocks: Ne.blocks
                              })]
                            }) : (0, me.jsx)(RY, {
                              section: Ne
                            })
                          }

                          function zY(ee) {
                            var Pe, Ne, qe;
                            let {
                              page: ye,
                              onTocChange: Ye
                            } = ee;
                            const te = WP(ye),
                              [le, se] = (0, Me.useState)(""),
                              Qe = "article" !== ye.layout,
                              xe = YM(ye.gallery) ? ye.gallery : null,
                              Re = null !== xe,
                              Le = le.trim().toLowerCase(),
                              he = (0, Me.useRef)(null),
                              ue = (0, Me.useCallback)((ee => {
                                var Pe;
                                null === (Pe = he.current) || void 0 === Pe || Pe.preview(ee)
                              }), []),
                              He = (0, Me.useMemo)((() => {
                                if (!ye.hasParticlePlayground) return [];
                                const ee = dM(te.intro).find((ee => "names" === ee.kind && !ee.names.some((ee => null !== kM(ee.name)))));
                                return "names" === (null === ee || void 0 === ee ? void 0 : ee.kind) ? ee.names.map((ee => ee.name)) : []
                              }), [ye, te]),
                              Xe = (0, Me.useMemo)((() => {
                                if (!ye.hasTextPlayground) return [];
                                const ee = te.sections.flatMap((ee => ee.blocks.flatMap((ee => {
                                  var Pe;
                                  return (null !== (Pe = XM(ee)) && void 0 !== Pe ? Pe : []).flatMap((ee => kN(ee.name) ? [ee.name] : []))
                                }))));
                                return [...new Set(ee)]
                              }), [ye, te]),
                              de = (0, Me.useMemo)((() => Le ? te.sections.filter((ee => qP(ee.heading.text, ee.blocks, Le))) : te.sections), [te, Le]),
                              Ve = (0, Me.useMemo)((() => function(ee, Pe) {
                                let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return ee.hasTextureCatalogue ? [] : "wgsl" === ee.layout ? Pe.flatMap((ee => {
                                  const Pe = yP(ee, Ne).map((ee => ({
                                    anchor: ee.heading.anchor,
                                    text: ee.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: ee.heading.anchor,
                                    text: ee.heading.text,
                                    level: 2
                                  }, ...Pe]
                                })) : "article" !== ee.layout ? Pe.map((ee => ({
                                  anchor: ee.heading.anchor,
                                  text: ee.heading.text,
                                  level: 2
                                }))) : Pe.flatMap((ee => {
                                  const Pe = ee.blocks.flatMap((ee => "heading" === ee.kind && 3 === ee.level ? [{
                                    anchor: ee.anchor,
                                    text: ee.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: ee.heading.anchor,
                                    text: ee.heading.text,
                                    level: 2
                                  }, ...Pe]
                                }))
                              }(ye, de, Le)), [ye, de, Le]),
                              Fe = jY(ye, te.sections, ""),
                              Se = null !== (Pe = ye.childPageIds) && void 0 !== Pe ? Pe : ye.cardPageIds;
                            return (0, Me.useEffect)((() => {
                              Ye(Ve)
                            }), [Ve, Ye]), (0, me.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, me.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, me.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [te.title || ye.title, ye.badge && (0, me.jsx)(VN, {
                                    label: ye.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, me.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (Ne = null === (qe = ye.badge) || void 0 === qe ? void 0 : qe.note) && void 0 !== Ne ? Ne : ye.summary
                                }), (0, me.jsx)(gq, {
                                  page: ye
                                }), Qe && (0, me.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, me.jsxs)("span", {
                                    children: [(0, me.jsx)("strong", {
                                      children: Fe
                                    }), " ", ZY(ye)]
                                  })
                                })]
                              }), "" === ye.slug && (0, me.jsx)(Hq, {}), xe && (0, me.jsx)(Sq, {
                                kind: xe
                              }, xe), ye.hasParticlePlayground && (0, me.jsx)(ey, {
                                ref: he,
                                textures: He
                              }), !Re && te.intro.length > 0 && (0, me.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: ye.gallery ? (0, me.jsx)(lq.Provider, {
                                  value: ye.hasParticlePlayground ? ue : null,
                                  children: (0, me.jsx)(hq, {
                                    kind: ye.gallery,
                                    content: te,
                                    blocks: te.intro
                                  })
                                }) : (0, me.jsx)(MM, {
                                  blocks: hM(te.intro)
                                })
                              }), ye.hasShaderPackBrowse && (0, me.jsx)(dY, {}), ye.hasTextPlayground && (0, me.jsx)(uy, {
                                fontAwesomeIcons: Xe
                              }), ye.hasVoicePlayground && (0, me.jsx)(ry, {}), Se && (0, me.jsx)(Hq, {
                                cards: Se.map((ee => ({
                                  pageId: ee
                                }))),
                                label: ye.title
                              }), ye.hasTextureCatalogue && (0, me.jsx)(VY, {}), ye.hasShaderDownloads && (0, me.jsx)(HY, {}), Qe && (0, me.jsx)(sM, {
                                className: "DocsFilterBar",
                                value: le,
                                placeholder: `Filter ${Fe} ${ZY(ye)}\u2026`,
                                label: `Filter ${ZY(ye)}`,
                                onChange: se,
                                count: Le ? {
                                  visible: jY(ye, de, Le),
                                  total: Fe
                                } : null
                              }), !Re && !ye.hasTextureCatalogue && (0, me.jsxs)("div", {
                                className: `DocsSections Layout-${ye.layout}`,
                                children: [de.map((ee => (0, me.jsx)(KY, {
                                  page: ye,
                                  section: ee,
                                  query: Le
                                }, ee.heading.anchor))), Le && 0 === de.length && (0, me.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", ZY(ye), " match \u201c", le, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const WY = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function kY(ee) {
                            let {
                              entry: Pe,
                              isActive: Ne,
                              onNavigate: Me,
                              label: qe,
                              children: Ye
                            } = ee;
                            return (0, me.jsx)("a", {
                              href: `#${Pe.anchor}`,
                              "aria-label": qe,
                              className: ye()(`Level${Pe.level}`, {
                                Active: Ne
                              }),
                              "aria-current": Ne ? "location" : void 0,
                              onClick: ee => {
                                ee.preventDefault(), Me(Pe.anchor)
                              },
                              children: Ye
                            })
                          }

                          function DY(ee) {
                            let {
                              toc: Pe,
                              activeAnchor: Ne,
                              onNavigate: qe
                            } = ee;
                            const Ye = Math.max(0, Pe.findIndex((ee => ee.anchor === Ne))),
                              te = (0, Me.useRef)(null),
                              le = (0, Me.useRef)(!1);
                            (0, Me.useEffect)((() => {
                              var ee, Ne;
                              const Me = null === (ee = te.current) || void 0 === ee ? void 0 : ee.closest(".DocsToc"),
                                qe = null === (Ne = te.current) || void 0 === Ne ? void 0 : Ne.querySelector(".DocsTimelineNotch.Active");
                              if (!Me || !qe) return;
                              let ye = 0;
                              if (Ye === Pe.length - 1) ye = Me.scrollHeight;
                              else if (Ye > 0) {
                                const ee = Me.getBoundingClientRect(),
                                  Pe = qe.getBoundingClientRect();
                                ye = Me.scrollTop + Pe.top + Pe.height / 2 - (ee.top + Me.clientHeight / 2)
                              }
                              Me.scrollTo({
                                top: ye,
                                behavior: le.current ? "smooth" : "auto"
                              }), le.current = !0
                            }), [Ye, Pe.length]);
                            const se = [];
                            return Pe.forEach(((ee, Pe) => {
                              var Ne, Me, qe;
                              const ye = function(ee) {
                                  const Pe = ee.trim().match(WY);
                                  return Pe ? {
                                    day: Pe[1],
                                    month: `${Pe[2]} ${Pe[3]}`
                                  } : null
                                }(ee.text),
                                Ye = null !== (Ne = null === ye || void 0 === ye ? void 0 : ye.month) && void 0 !== Ne ? Ne : null;
                              null !== Ye && (null === (Me = se.at(-1)) || void 0 === Me ? void 0 : Me.month) === Ye || se.push({
                                month: Ye,
                                entries: []
                              }), se.at(-1).entries.push({
                                entry: ee,
                                day: null !== (qe = null === ye || void 0 === ye ? void 0 : ye.day) && void 0 !== qe ? qe : null,
                                index: Pe
                              })
                            })), (0, me.jsx)("ol", {
                              ref: te,
                              className: "DocsTimeline",
                              children: se.map((ee => {
                                let {
                                  month: Pe,
                                  entries: Ne
                                } = ee;
                                return (0, me.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Pe && (0, me.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Pe
                                  }), (0, me.jsx)("ol", {
                                    children: Ne.map((ee => {
                                      let {
                                        entry: Pe,
                                        day: Ne,
                                        index: Me
                                      } = ee;
                                      return (0, me.jsx)("li", {
                                        className: ye()("DocsTimelineNotch", {
                                          Passed: Me < Ye,
                                          Active: Me === Ye
                                        }),
                                        children: (0, me.jsx)(kY, {
                                          entry: Pe,
                                          isActive: Me === Ye,
                                          onNavigate: qe,
                                          label: Pe.text,
                                          children: (0, me.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Ne && void 0 !== Ne ? Ne : Pe.text
                                          })
                                        })
                                      }, Pe.anchor)
                                    }))
                                  })]
                                }, Ne[0].entry.anchor)
                              }))
                            })
                          }

                          function JY(ee) {
                            let {
                              isChangelog: Pe,
                              toc: Ne,
                              activeAnchor: Me,
                              onNavigate: qe
                            } = ee;
                            return 0 === Ne.length ? null : (0, me.jsxs)(me.Fragment, {
                              children: [(0, me.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Pe ? "Updates" : "On this page"
                              }), Pe ? (0, me.jsx)(DY, {
                                toc: Ne,
                                activeAnchor: Me,
                                onNavigate: qe
                              }) : (0, me.jsx)("ul", {
                                children: Ne.map((ee => (0, me.jsx)("li", {
                                  children: (0, me.jsx)(kY, {
                                    entry: ee,
                                    isActive: ee.anchor === Me,
                                    onNavigate: qe,
                                    children: ee.text.replace(/`/g, "")
                                  })
                                }, ee.anchor)))
                              })]
                            })
                          }
                          const vY = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            pY = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            AY = 20,
                            nY = 10,
                            UY = 40,
                            wY = 120,
                            EY = new Map;

                          function TY(ee) {
                            if (ee.hasTextureCatalogue) return Be().map((Pe => ({
                              page: ee,
                              anchor: Ce(Pe.name),
                              title: Pe.name,
                              kind: "Texture",
                              text: Pe.blocks,
                              listedUnder: ee.title
                            })));
                            const Pe = ee.gallery;
                            if (!Pe) return [];
                            if (YM(Pe)) return function(ee) {
                              return lM(ee).entries.map((ee => ee.name))
                            }(Pe).map((Ne => ({
                              page: ee,
                              anchor: FM(Pe, Ne),
                              title: Ne,
                              kind: pY[Pe],
                              text: "",
                              listedUnder: ee.title
                            })));
                            const Ne = WP(ee);
                            return (0, ve.s)(Ne).flatMap((Me => {
                              const qe = Me.heading ? `${ee.title} \u203a ${Me.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ee.title;
                              return ZM(Pe, Ne, Me.blocks).flatMap((Ne => "names" !== Ne.kind ? [] : Ne.names.map((Me => {
                                const ye = Ne.isSongs ? "Song" : pY[Pe];
                                return {
                                  page: ee,
                                  anchor: Me.anchor,
                                  title: Me.name,
                                  kind: ye,
                                  text: "",
                                  listedUnder: qe
                                }
                              }))))
                            }))
                          }

                          function oY(ee) {
                            return ee.filter((ee => "paragraph" === ee.kind)).map(ve.m).join(" ").replace(/[`*]/g, "")
                          }

                          function gY(ee) {
                            return WP(ee).sections.flatMap((Pe => MP(Pe).cards.map((Pe => {
                              var Ne, Me;
                              return {
                                page: ee,
                                anchor: Pe.heading.anchor,
                                title: Pe.heading.text,
                                kind: null !== (Ne = null === (Me = ee.cardKind) || void 0 === Me ? void 0 : Me.one) && void 0 !== Ne ? Ne : "Section",
                                text: oY(Pe.blocks)
                              }
                            }))))
                          }

                          function GY(ee, Pe, Ne) {
                            const Me = ee.title.toLowerCase();
                            let qe = 0;
                            if (Me === Pe) qe = 100;
                            else if (Me.startsWith(Pe)) qe = 80;
                            else if (Me.includes(Pe)) qe = 60;
                            else if (Ne.every((ee => Me.includes(ee)))) qe = 45;
                            else {
                              if (!ee.text.toLowerCase().includes(Pe)) return 0;
                              qe = 20
                            }
                            return qe - Math.min(Me.length / 10, 9) + ("Page" === ee.kind ? 8 : "Method" === ee.kind ? 3 : 0) - (ee.listedUnder ? AY : 0)
                          }

                          function rY(ee, Pe) {
                            const Ne = ee.toLowerCase().indexOf(Pe),
                              Me = Math.max(0, Ne - wY / 3);
                            return `${Me>0?"\u2026":""}${ee.slice(Me,Me+wY)}${Me+wY<ee.length?"\u2026":""}`
                          }

                          function BY(ee) {
                            let {
                              text: Pe,
                              query: Ne
                            } = ee;
                            const Me = Ne ? Pe.toLowerCase().indexOf(Ne) : -1;
                            return -1 === Me ? (0, me.jsx)(me.Fragment, {
                              children: Pe
                            }) : (0, me.jsxs)(me.Fragment, {
                              children: [Pe.slice(0, Me), (0, me.jsx)("mark", {
                                children: Pe.slice(Me, Me + Ne.length)
                              }), Pe.slice(Me + Ne.length)]
                            })
                          }

                          function CY(ee) {
                            let {
                              basePath: Pe,
                              section: Ne,
                              onClose: qe
                            } = ee;
                            const Ye = (0, te.v)(),
                              [le, se] = (0, Me.useState)(""),
                              [Qe, xe] = (0, Me.useState)(0),
                              Re = (0, Me.useRef)(null),
                              Le = (0, Me.useRef)(null),
                              he = le.trim().toLowerCase(),
                              He = (0, Me.useMemo)((() => {
                                const ee = function(ee) {
                                  let Pe = EY.get(ee);
                                  Pe || (Pe = ZP.filter((Pe => Pe.section === ee)).flatMap((ee => {
                                    const Pe = WP(ee),
                                      Ne = {
                                        page: ee,
                                        anchor: "",
                                        title: ee.title,
                                        kind: "Page",
                                        text: ee.summary
                                      };
                                    if (ee.hasTextureCatalogue) return [Ne, ...TY(ee)];
                                    if ("wgsl" === ee.layout) return [Ne, ...Pe.sections.map((Pe => ({
                                      page: ee,
                                      anchor: Pe.heading.anchor,
                                      title: Pe.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...gY(ee)];
                                    const Me = Pe.sections.flatMap((Pe => {
                                      const Ne = {
                                          page: ee,
                                          anchor: Pe.heading.anchor,
                                          title: Pe.heading.text.replace(/`/g, ""),
                                          kind: vY[ee.layout],
                                          text: oY(Pe.blocks)
                                        },
                                        Me = Pe.blocks.flatMap((Pe => "article" === ee.layout && "heading" === Pe.kind && 3 === Pe.level ? [{
                                          page: ee,
                                          anchor: Pe.anchor,
                                          title: Pe.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: Ne.title
                                        }] : []));
                                      return [Ne, ...Me]
                                    }));
                                    return [Ne, ...Me, ...TY(ee)]
                                  })), EY.set(ee, Pe));
                                  return Pe
                                }(Ne);
                                if (!he) return ee.filter((ee => "Page" === ee.kind));
                                const Pe = he.split(/\s+/);
                                let Me = 0;
                                return ee.map((ee => ({
                                  entry: ee,
                                  score: GY(ee, he, Pe)
                                }))).filter((ee => ee.score > 0)).sort(((ee, Pe) => Pe.score - ee.score)).filter((ee => !ee.entry.listedUnder || (Me++, Me <= nY))).slice(0, UY).map((ee => ee.entry))
                              }), [he, Ne]);
                            (0, Me.useEffect)((() => {
                              xe(0)
                            }), [he]), (0, Me.useEffect)((() => {
                              const ee = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === ee || void 0 === ee || ee.focus()
                              }
                            }), []), (0, Me.useEffect)((() => {
                              var ee, Pe;
                              null === (ee = Re.current) || void 0 === ee || null === (Pe = ee.querySelector(".Active")) || void 0 === Pe || Pe.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Qe]);
                            const Xe = ee => {
                              Ye(vP(Pe, ee.page, ee.anchor)), qe()
                            };
                            return (0, me.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: ee => {
                                ee.target === ee.currentTarget && qe()
                              },
                              children: (0, me.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: ee => {
                                  ee.target !== Le.current && ee.preventDefault()
                                },
                                onKeyDown: ee => {
                                  if ("Escape" === ee.key) qe();
                                  else if ("Tab" === ee.key) {
                                    var Pe;
                                    ee.preventDefault(), null === (Pe = Le.current) || void 0 === Pe || Pe.focus()
                                  }
                                },
                                children: [(0, me.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, me.jsx)(ue, {
                                    name: "magnifying-glass"
                                  }), (0, me.jsx)("input", {
                                    ref: Le,
                                    autoFocus: !0,
                                    value: le,
                                    placeholder: wq[Ne].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": He.length > 0 ? `DocsSearchResult-${Qe}` : void 0,
                                    onChange: ee => {
                                      se(ee.target.value)
                                    },
                                    onKeyDown: ee => {
                                      if ("ArrowDown" === ee.key || "ArrowUp" === ee.key) {
                                        ee.preventDefault();
                                        const Pe = "ArrowDown" === ee.key ? 1 : -1;
                                        xe((Qe + Pe + He.length) % Math.max(He.length, 1))
                                      } else "Enter" === ee.key && He[Qe] && Xe(He[Qe])
                                    }
                                  }), (0, me.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, me.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Re,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!he && (0, me.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), He.map(((ee, Pe) => {
                                    var Ne;
                                    return (0, me.jsxs)("li", {
                                      id: `DocsSearchResult-${Pe}`,
                                      role: "option",
                                      "aria-selected": Pe === Qe,
                                      className: ye()("DocsSearchResult", {
                                        Active: Pe === Qe
                                      }),
                                      onMouseMove: () => {
                                        xe(Pe)
                                      },
                                      onClick: () => {
                                        Xe(ee)
                                      },
                                      children: [(0, me.jsx)(ue, {
                                        name: ee.page.icon
                                      }), (0, me.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, me.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, me.jsx)(BY, {
                                            text: ee.title,
                                            query: he
                                          }), "Page" === ee.kind && ee.page.badge && (0, me.jsx)(VN, {
                                            label: ee.page.badge.label
                                          })]
                                        }), ee.text && (0, me.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, me.jsx)(BY, {
                                            text: rY(ee.text, he),
                                            query: he
                                          })
                                        })]
                                      }), (0, me.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === ee.kind ? "Page" : null !== (Ne = ee.listedUnder) && void 0 !== Ne ? Ne : `${ee.kind} \xb7 ${ee.page.title}`
                                      })]
                                    }, `${ee.page.id}#${ee.anchor}`)
                                  })), he && 0 === He.length && (0, me.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", le, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function fY(ee, Pe) {
                            if (Pe < 10) return `${ee.toFixed(1)}s`;
                            const Ne = Math.floor(ee);
                            return `${Math.floor(Ne/60)}:${String(Ne%60).padStart(2,"0")}`
                          }

                          function IY() {
                            const ee = eq((ee => ee.track)),
                              Pe = eq((ee => ee.volume)),
                              [Ne, qe] = (0, Me.useState)(0),
                              Ye = (0, Me.useRef)(BM);
                            if ((0, Me.useEffect)((() => {
                                if (!ee) return;
                                if (qe(qq()), "playing" !== ee.status) return;
                                let Pe = 0;
                                const Ne = () => {
                                  qe(qq()), Pe = requestAnimationFrame(Ne)
                                };
                                return Pe = requestAnimationFrame(Ne), () => {
                                  cancelAnimationFrame(Pe)
                                }
                              }), [ee]), !ee) return null;
                            const te = "paused" !== ee.status,
                              le = Math.min(Ne, ee.duration);
                            return (0, me.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, me.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, me.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": te ? `Pause ${ee.name}` : `Play ${ee.name}`,
                                  onClick: Mq,
                                  children: (0, me.jsx)(ue, {
                                    name: te ? "pause" : "play"
                                  })
                                }), (0, me.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, me.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, me.jsx)("code", {
                                      children: ee.name
                                    }), (0, me.jsx)("span", {
                                      children: ee.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, me.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, me.jsx)("span", {
                                      children: fY(le, ee.duration)
                                    }), (0, me.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: ee.duration || 1,
                                      step: .01,
                                      value: le,
                                      disabled: 0 === ee.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${fY(le,ee.duration)} of ${fY(ee.duration,ee.duration)}`,
                                      onChange: ee => {
                                        const Pe = Number(ee.target.value);
                                        ! function(ee) {
                                          var Pe;
                                          OM = ee, null === (Pe = IM) || void 0 === Pe || Pe.seek(ee)
                                        }(Pe), qe(Pe)
                                      }
                                    }), (0, me.jsx)("span", {
                                      children: ee.duration > 0 ? fY(ee.duration, ee.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, me.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, me.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Pe ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Pe ? yq(Ye.current) : (Ye.current = Pe, yq(0))
                                    },
                                    children: (0, me.jsx)(ue, {
                                      name: "volume",
                                      className: ye()({
                                        Muted: 0 === Pe
                                      })
                                    })
                                  }), (0, me.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Pe,
                                    "aria-label": "Volume",
                                    onChange: ee => {
                                      yq(Number(ee.target.value))
                                    }
                                  })]
                                }), (0, me.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Pe;
                                    null === (Pe = document.querySelector(`[data-docs-track="${CSS.escape(CM(ee.name,ee.isSong))}"]`)) || void 0 === Pe || Pe.focus(), Yq()
                                  },
                                  children: (0, me.jsx)(ue, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var iY = Ne(37);
                          const OY = "docsTheme",
                            cY = window.matchMedia("(prefers-color-scheme: light)");

                          function aY(ee) {
                            let {
                              theme: Pe,
                              onChange: Ne
                            } = ee;
                            const Me = "dark" === Pe ? "light" : "dark";
                            return (0, me.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${Me} theme`,
                              title: `Switch to ${Me} theme`,
                              onClick: () => {
                                Ne(Me)
                              },
                              children: (0, me.jsx)(ue, {
                                name: "dark" === Pe ? "moon" : "sun"
                              })
                            })
                          }
                          const bY = "https://github.com/Bloxdy/code-api",
                            et = "https://discord.gg/playbloxd",
                            Pt = 180,
                            Nt = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function Mt(ee) {
                            let {
                              basePath: Pe,
                              activePage: Ne,
                              embedded: Me,
                              onNavigate: qe
                            } = ee;
                            return (0, me.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: Eq(Ne.section, Me).map((ee => (0, me.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, me.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: ee.title
                                }), ee.links.map((ee => {
                                  var Me;
                                  let {
                                    pageId: te,
                                    label: le
                                  } = ee;
                                  const se = KP(te);
                                  return (0, me.jsxs)(Ye.b, {
                                    to: vP(Pe, se),
                                    className: ye()("DocsNavLink", {
                                      Active: se.id === Ne.id
                                    }),
                                    "aria-current": se.id === Ne.id ? "page" : void 0,
                                    onClick: qe,
                                    children: [(0, me.jsx)(ue, {
                                      name: se.icon
                                    }), (0, me.jsxs)("span", {
                                      children: [null !== (Me = null !== le && void 0 !== le ? le : se.navTitle) && void 0 !== Me ? Me : se.title, se.badge && (0, me.jsx)(VN, {
                                        label: se.badge.label
                                      })]
                                    })]
                                  }, se.id)
                                }))]
                              }, ee.key)))
                            })
                          }

                          function qt(ee) {
                            let {
                              basePath: Pe,
                              page: Ne
                            } = ee;
                            const Me = (qe = Ne.section, jP.filter((ee => ee.section === qe)).flatMap((ee => ee.pageIds)));
                            var qe;
                            const ye = Me.indexOf(Ne.id),
                              te = ye > 0 ? KP(Me[ye - 1]) : null,
                              le = ye < Me.length - 1 ? KP(Me[ye + 1]) : null;
                            return (0, me.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [te ? (0, me.jsxs)(Ye.b, {
                                className: "DocsPagerLink Previous",
                                to: vP(Pe, te),
                                children: [(0, me.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, me.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: te.title
                                })]
                              }) : (0, me.jsx)("span", {}), le && (0, me.jsxs)(Ye.b, {
                                className: "DocsPagerLink Next",
                                to: vP(Pe, le),
                                children: [(0, me.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, me.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: le.title
                                })]
                              })]
                            })
                          }

                          function yt(ee) {
                            let {
                              basePath: Pe,
                              embedded: Ne = !1
                            } = ee;
                            const {
                              pageSlug: qe = "",
                              subPageSlug: se
                            } = (0, te.C)(), Qe = (0, te.s)(), xe = (0, te.v)(), Re = (Le = se ? `${qe}/${se}` : qe, ZP.find((ee => ee.slug === Le)));
                            var Le;
                            const [he, He] = function() {
                              const [ee, Pe] = (0, Me.useState)((() => {
                                const ee = iY.k.getItem(OY);
                                return "dark" === ee || "light" === ee ? ee : null
                              })), [Ne, qe] = (0, Me.useState)(cY.matches ? "light" : "dark");
                              return (0, Me.useEffect)((() => {
                                const ee = () => {
                                  qe(cY.matches ? "light" : "dark")
                                };
                                return cY.addEventListener("change", ee), () => {
                                  cY.removeEventListener("change", ee)
                                }
                              }), []), [null !== ee && void 0 !== ee ? ee : Ne, ee => {
                                iY.k.setItem(OY, ee), Pe(ee)
                              }]
                            }(), [Xe, de] = (0, Me.useState)(null), [Ve, Fe] = (0, Me.useState)(!1), [Se, Ze] = (0, Me.useState)(!1), [je, Ke] = (0, Me.useState)([]), ze = function(ee, Pe) {
                              const [Ne, qe] = (0, Me.useState)("");
                              return (0, Me.useEffect)((() => {
                                if (!Pe) return;
                                let Ne = 0;
                                const Me = () => {
                                    var Me, ye;
                                    Ne = 0;
                                    const Ye = Pe.getBoundingClientRect().top + Pt;
                                    let te = null !== (Me = null === (ye = ee[0]) || void 0 === ye ? void 0 : ye.anchor) && void 0 !== Me ? Me : "";
                                    for (const Pe of ee) {
                                      const ee = document.getElementById(Pe.anchor);
                                      ee && ee.getBoundingClientRect().top <= Ye && (te = Pe.anchor)
                                    }
                                    Pe.scrollTop + Pe.clientHeight >= Pe.scrollHeight - 2 && Pe.scrollTop > 0 && ee.length > 0 && (te = ee[ee.length - 1].anchor), qe(te)
                                  },
                                  ye = () => {
                                    Ne || (Ne = requestAnimationFrame(Me))
                                  };
                                return Me(), Pe.addEventListener("scroll", ye, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Ne), Pe.removeEventListener("scroll", ye)
                                }
                              }), [ee, Pe]), Ne
                            }(je, Xe), We = "" === qe && Qe.hash ? function(ee) {
                              const Pe = (0, ve.q)(ee);
                              if (kP(KP("welcome"), Pe)) return null;
                              const Ne = Object.hasOwn(JP, Pe) ? JP[Pe] : null;
                              if (Ne) return {
                                page: KP(Ne.pageId),
                                anchor: Ne.anchor
                              };
                              const Me = KP("readme");
                              return kP(Me, Pe) ? {
                                page: Me,
                                anchor: Pe
                              } : DP(`#${Pe}`)
                            }(Qe.hash) : null;
                            (0, Me.useEffect)((() => (le.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              le.d.set({
                                musicOnFromPage: !0
                              }), Yq()
                            })), []), (0, Me.useEffect)((() => {
                              const ee = ee => {
                                const Pe = ee.target;
                                if (Pe.closest(".DocsTextDialog")) return;
                                const Ne = Pe.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Pe.tagName);
                                "k" === ee.key && (ee.metaKey || ee.ctrlKey) || "/" === ee.key && !Ne ? (ee.preventDefault(), Ze(!0)) : "Escape" === ee.key && Fe(!1)
                              };
                              return window.addEventListener("keydown", ee), () => {
                                window.removeEventListener("keydown", ee)
                              }
                            }), []);
                            const ke = (0, Me.useRef)(null);
                            (0, Me.useLayoutEffect)((() => {
                              var ee, Pe;
                              if (!Xe) return;
                              const Ne = ke.current === Qe.pathname;
                              ke.current = Qe.pathname;
                              const Me = (0, ve.q)(Qe.hash),
                                qe = Me ? document.getElementById(Me) : null;
                              if (null === (ee = Xe.querySelector(".DocsTargeted")) || void 0 === ee || ee.classList.remove("DocsTargeted"), null === qe || void 0 === qe || null === (Pe = qe.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Pe || Pe.classList.add("DocsTargeted"), qe) {
                                var ye;
                                const ee = qe.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (ye = qe.closest(".DocsChangelogEntry")) && void 0 !== ye ? ye : qe).scrollIntoView({
                                  block: ee ? "center" : "start",
                                  behavior: Ne ? "smooth" : "auto"
                                })
                              } else Ne || Xe.scrollTo({
                                top: 0
                              })
                            }), [Xe, Qe.pathname, Qe.hash, Qe.key]);
                            const De = (0, Me.useCallback)((() => {
                                Fe(!1)
                              }), []),
                              Je = (0, Me.useCallback)((ee => {
                                xe({
                                  hash: ee
                                })
                              }), [xe]);
                            if (We) return (0, me.jsx)(te.e, {
                              replace: !0,
                              to: vP(Pe, We.page, We.anchor)
                            });
                            if (!Re) return (0, me.jsx)(te.e, {
                              replace: !0,
                              to: Pe
                            });
                            const pe = Ne ? "div" : "main",
                              Ae = wq[Re.section];
                            return (0, me.jsx)(NN.Provider, {
                              value: Pe,
                              children: (0, me.jsx)(qN.Provider, {
                                value: Xe,
                                children: (0, me.jsxs)("div", {
                                  ref: de,
                                  className: ye()("DocsSite", {
                                    Embedded: Ne,
                                    NavOpen: Ve
                                  }),
                                  "data-theme": he,
                                  children: [(0, me.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, me.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": Ve ? "Close menu" : "Open menu",
                                      "aria-expanded": Ve,
                                      onClick: () => {
                                        Fe(!Ve)
                                      },
                                      children: (0, me.jsx)(ue, {
                                        name: Ve ? "cross" : "menu"
                                      })
                                    }), (0, me.jsxs)(Ye.b, {
                                      to: vP(Pe, KP(Ae.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, me.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, me.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, me.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: Ae.name
                                      })]
                                    }), (0, me.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        Ze(!0)
                                      },
                                      children: [(0, me.jsx)(ue, {
                                        name: "magnifying-glass"
                                      }), (0, me.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, me.jsxs)("kbd", {
                                        children: [Nt ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, me.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, me.jsxs)("a", {
                                        href: et,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, me.jsx)(ue, {
                                          name: "discord"
                                        }), (0, me.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === Re.section && (0, me.jsxs)("a", {
                                        href: bY,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, me.jsx)(ue, {
                                          name: "external-link"
                                        }), (0, me.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Ne && (0, me.jsxs)(Ye.b, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, me.jsx)(ue, {
                                          name: "play"
                                        }), (0, me.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, me.jsx)(aY, {
                                        theme: he,
                                        onChange: He
                                      })]
                                    })]
                                  }), (0, me.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, me.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, me.jsx)(Mt, {
                                        basePath: Pe,
                                        activePage: Re,
                                        embedded: Ne,
                                        onNavigate: De
                                      })
                                    }), (0, me.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: De
                                    }), (0, me.jsxs)(pe, {
                                      className: "DocsMain",
                                      children: [(0, me.jsx)(MN.Provider, {
                                        value: Re.section,
                                        children: (0, me.jsx)(zY, {
                                          page: Re,
                                          onTocChange: Ke
                                        }, Re.id)
                                      }), (0, me.jsx)(qt, {
                                        basePath: Pe,
                                        page: Re
                                      })]
                                    }), (0, me.jsx)("aside", {
                                      className: ye()("DocsToc", {
                                        Timeline: "changelog" === Re.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, me.jsx)(JY, {
                                        isChangelog: "changelog" === Re.layout,
                                        toc: je,
                                        activeAnchor: ze,
                                        onNavigate: Je
                                      })
                                    })]
                                  }), (0, me.jsx)(IY, {}), Se && (0, me.jsx)(CY, {
                                    basePath: Pe,
                                    section: Re.section,
                                    onClose: () => {
                                      Ze(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7938: (ee, Pe, Ne) => {
                          Ne.d(Pe, {
                            A: () => pe,
                            C: () => oe,
                            F: () => he,
                            H: () => Xe,
                            L: () => ke,
                            O: () => xe,
                            P: () => Je,
                            Q: () => ue,
                            S: () => Te,
                            V: () => we,
                            Z: () => Ye,
                            b: () => le,
                            bb: () => Ee,
                            e: () => de,
                            fb: () => se,
                            h: () => ze,
                            jb: () => te,
                            l: () => He,
                            n: () => Le,
                            nb: () => ne,
                            pb: () => Ue,
                            r: () => Re,
                            tb: () => Ve,
                            ub: () => De,
                            v: () => ve,
                            z: () => me
                          });
                          var Me = Ne(7942),
                            qe = Ne(742),
                            ye = Ne(7068);
                          const Ye = "/shader-packs",
                            te = `${Ye}/publish`,
                            le = "/docs/shaders";

                          function se(ee) {
                            return `${Ye}/${encodeURIComponent(ee)}`
                          }
                          let Qe = null;

                          function xe(ee) {
                            Qe = ee
                          }

                          function Re() {
                            return Qe
                          }

                          function Le() {
                            Qe = null
                          }

                          function me(ee) {
                            return ee.playerHasRank("developer") || ee.playerHasRank("admin")
                          }
                          const he = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            ue = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function He(ee, Pe) {
                            return ee.withFeatures.includes(Pe) ? "with" : ee.withoutFeatures.includes(Pe) ? "without" : null
                          }

                          function Xe(ee) {
                            return null === ee ? "with" : "with" === ee ? "without" : null
                          }

                          function de(ee) {
                            return "with" === ee ? "only" : null === ee ? "include" : void 0
                          }

                          function Ve(ee, Pe) {
                            const Ne = He(ee, Pe),
                              Me = ee => ee.filter((ee => ee !== Pe));
                            return {
                              withFeatures: null === Ne ? [...ee.withFeatures, Pe] : Me(ee.withFeatures),
                              withoutFeatures: "with" === Ne ? [...ee.withoutFeatures, Pe] : Me(ee.withoutFeatures)
                            }
                          }
                          const Fe = "section",
                            Se = "sort",
                            Ze = "filters",
                            je = "q",
                            Ke = "banned",
                            ze = "popular",
                            We = "strict";

                          function ke(ee) {
                            var Pe, Ne, qe;
                            const Ye = ee.get(Fe),
                              te = (null !== (Pe = ee.get(Ze)) && void 0 !== Pe ? Pe : We).split(","),
                              le = ee.get(Ke);
                            return {
                              section: "favourites" === Ye || "mine" === Ye ? Ye : "explore",
                              sort: null !== (Ne = Me.D.find((Pe => Pe === ee.get(Se)))) && void 0 !== Ne ? Ne : ze,
                              withFeatures: he.filter((ee => te.includes(ee) && !te.includes(`-${ee}`))),
                              withoutFeatures: he.filter((ee => te.includes(`-${ee}`))),
                              searchQuery: (null === (qe = ee.get(je)) || void 0 === qe ? void 0 : qe.slice(0, Me.M)) || null,
                              pageNumber: (0, ye.f)(ee.get(ye.e)),
                              banned: "only" === le ? "with" : "include" === le ? null : "without"
                            }
                          }

                          function De(ee, Pe) {
                            var Ne;
                            const Me = Ae(Pe);
                            (0, ye.h)(ee, Fe, "explore" === Pe.section ? null : Pe.section), (0, ye.h)(ee, Se, Pe.sort === ze ? null : Pe.sort), (0, ye.h)(ee, Ze, Me === We ? null : Me), (0, ye.h)(ee, je, Pe.searchQuery), (0, ye.h)(ee, Ke, null !== (Ne = de(Pe.banned)) && void 0 !== Ne ? Ne : null), (0, ye.i)(ee, Pe.pageNumber)
                          }

                          function Je(ee) {
                            const Pe = new URLSearchParams;
                            return De(Pe, {
                              section: "explore",
                              sort: ze,
                              withFeatures: "strict" === ee ? [ee] : [ee, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${Ye}?${Pe.toString()}`
                          }

                          function ve(ee) {
                            return Ae(ee) === We
                          }

                          function pe(ee) {
                            return null !== ee.searchQuery || "with" === ee.banned || Ae(ee) !== We
                          }

                          function Ae(ee) {
                            return he.flatMap((Pe => {
                              const Ne = He(ee, Pe);
                              return "with" === Ne ? [Pe] : "without" === Ne ? [`-${Pe}`] : []
                            })).join(",")
                          }
                          const ne = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            Ue = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function we(ee) {
                            return Math.round(100 * Math.max(0, 1 - 1 / ee))
                          }

                          function Ee(ee, Pe, Ne, qe) {
                            const ye = [];
                            ee.isBanned && ye.push({
                              tone: "warning",
                              text: qe("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: Ye
                            } = ee;
                            if (null === ee.brokenError || Ye && !Ye.error || ye.push({
                                tone: "warning",
                                text: qe("shaderPackListing:ownerBroken"),
                                detail: ee.brokenError
                              }), null !== Ye && void 0 !== Ye && Ye.error) ye.push({
                              tone: "warning",
                              text: qe(Pe ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, Me.p)(Ye.error) ? null : Ye.error
                            });
                            else if (Ye) {
                              const ee = null === Ye.renderNotBefore ? 0 : Ye.renderNotBefore - Ne,
                                Me = String(Math.ceil(ee / 6e4)),
                                te = qe(Pe ? ee > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ee > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: Me
                                });
                              ye.push({
                                tone: "info",
                                text: te,
                                detail: null
                              })
                            }
                            return ee.listed || ye.push({
                              tone: "info",
                              text: qe("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), ye
                          }

                          function Te(ee) {
                            return Math.max(1, Math.round(ee / 1024))
                          }

                          function oe(ee, Pe, Ne) {
                            return ee instanceof qe.b && ee.errorMessageForUser ? ee.errorMessageForUser : Pe(Ne)
                          }
                        }, 7868: (ee, Pe, Ne) => {
                          Ne.d(Pe, {
                            d: () => ye
                          });
                          var Me = Ne(64);
                          let qe = null;

                          function ye() {
                            const [ee, Pe] = (0, Me.useState)(null);
                            return (0, Me.useEffect)((() => {
                              let ee = !1;
                              return qe ??= Promise.all([Ne.e(104), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(178), Ne.e(40), Ne.e(181)]).then((() => Ne(42633))), qe.then((Ne => {
                                ee || Pe(Ne)
                              }), (ee => {
                                console.error("Could not load the default textures", ee), qe = null
                              })), () => {
                                ee = !0
                              }
                            }), []), ee
                          }
                        }, 7912: (ee, Pe, Ne) => {
                          Ne.d(Pe, {
                            e: () => Qe,
                            i: () => xe
                          });
                          var Me = Ne(7918),
                            qe = Ne(23);
                          const ye = .25,
                            Ye = .85,
                            te = .02,
                            le = .01;

                          function se(ee, Pe, Ne, Me, qe, ye, te) {
                            const {
                              waveform: le,
                              pitchHz: se,
                              attackMs: Qe,
                              releaseMs: xe,
                              lowpassHz: Re
                            } = Ne, Le = qe + Me.durationMs / 1e3, me = se * 2 ** (Me.semitones / 12), he = ee.createOscillator();
                            he.type = le, he.frequency.setValueAtTime(me, qe), he.frequency.exponentialRampToValueAtTime(me * 2 ** (Me.glideSemitones / 12), Le);
                            const ue = qe + Math.min(Qe, Me.durationMs) / 1e3,
                              He = ee.createGain();
                            He.gain.setValueAtTime(0, qe), He.gain.linearRampToValueAtTime(ye, ue), He.gain.linearRampToValueAtTime(ye * Ye, Math.max(ue, Le - xe / 1e3)), He.gain.linearRampToValueAtTime(0, Le);
                            const Xe = [he];
                            if (null !== Re) {
                              const Pe = ee.createBiquadFilter();
                              Pe.type = "lowpass", Pe.frequency.value = Re, Xe.push(Pe)
                            }
                            Xe.push(He, Pe);
                            for (let Ye = 1; Ye < Xe.length; Ye++) Xe[Ye - 1].connect(Xe[Ye]);
                            return he.onended = () => {
                              for (const ee of Xe.slice(0, -1)) ee.disconnect();
                              te()
                            }, he.start(qe), he.stop(Le), he
                          }

                          function Qe(ee, Pe, Ne, Me, qe, Ye) {
                            if (0 === Me.length) return Ye(), () => {};
                            const Qe = ye * Ne.volume * qe,
                              xe = ee.createGain();
                            xe.connect(Pe);
                            const Re = ee.currentTime + te,
                              Le = new Set;
                            for (const ye of Me) {
                              const Pe = se(ee, xe, Ne, ye, Re + ye.atMs / 1e3, Qe * ye.level, (() => {
                                Le.delete(Pe), 0 === Le.size && (xe.disconnect(), Ye())
                              }));
                              Le.add(Pe)
                            }
                            return () => {
                              const Pe = ee.currentTime;
                              xe.gain.setTargetAtTime(0, Pe, le);
                              for (const ee of Le) try {
                                ee.stop(Pe + 5 * le)
                              } catch {}
                            }
                          }

                          function xe(ee, Pe) {
                            var Ne;
                            const ye = Me.Howler.ctx,
                              Ye = Me.Howler.masterGain;
                            if (!ye || !Ye || !qe.d.get("soundOnFromAd")) return () => {};
                            const te = Me.Howler;
                            return null === (Ne = te._autoResume) || void 0 === Ne || Ne.call(te), Qe(ye, Ye, ee, Pe, qe.d.get("soundVolume"), (() => {
                              var ee;
                              null === (ee = te._autoSuspend) || void 0 === ee || ee.call(te)
                            }))
                          }
                        }, 7872: (ee, Pe, Ne) => {
                          Ne.d(Pe, {
                            d: () => te,
                            g: () => qe,
                            i: () => le,
                            j: () => Ye,
                            k: () => ye
                          });
                          var Me = Ne(2123);
                          const qe = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            ye = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Ye = `${Me.j} lists every page of the Bloxd Code API docs.`;

                          function te(ee, Pe) {
                            return `${ee.url}${encodeURIComponent(Pe.toWellFormed())}`
                          }

                          function le(ee) {
                            const Pe = te(qe, ee);
                            return Pe.length <= 3e4 ? {
                              url: Pe,
                              sendsPrompt: !0
                            } : {
                              url: new URL(qe.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7918: (ee, Pe, Ne) => {
                          Ne.r(Pe), Ne.d(Pe, {
                            Howl: () => qe.Howl,
                            Howler: () => qe.Howler,
                            howlerOutput: () => le,
                            howlerResumed: () => Ze,
                            musicOutput: () => Ve,
                            readyAudioContext: () => Ke,
                            resumeHowler: () => Se,
                            whenAudioOutput: () => ue
                          });
                          var Me, qe = Ne(7924),
                            ye = Ne(2187),
                            Ye = Ne(7276);
                          const te = qe.Howler,
                            le = te;

                          function se() {
                            var ee, Pe;
                            if (te.ctx || !te.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ye.k)()) return;
                            const Ne = navigator.audioSession;
                            let Me;
                            "auto" === (null === Ne || void 0 === Ne ? void 0 : Ne.type) && (Ne.type = "ambient");
                            try {
                              Me = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const qe = Me.createGain();
                            qe.gain.setValueAtTime(te._muted ? 0 : null !== (ee = te._volume) && void 0 !== ee ? ee : 1, Me.currentTime), qe.connect(Me.destination), te.ctx = Me, te.masterGain = qe, null === (Pe = te._setup) || void 0 === Pe || Pe.call(te)
                          }
                          te._mobileUnloaded = !0;
                          const Qe = te.volume.bind(qe.Howler);
                          te.volume = function() {
                            return se(), Qe(...arguments)
                          };
                          const xe = te.mute.bind(qe.Howler);
                          te.mute = ee => (se(), xe(ee));
                          const Re = qe.Howl.prototype,
                            Le = Re.init;
                          Re.init = function(ee) {
                            return se(), Le.call(this, ee)
                          };
                          let me = [];
                          const he = te._setup;

                          function ue(ee) {
                            te.ctx && te.masterGain ? ee() : me.push(ee)
                          }

                          function He() {
                            for (; te._html5AudioPool.length < te.html5PoolSize;) {
                              const ee = new Audio;
                              ee._unlocked = !0, te._releaseHtml5Audio(ee)
                            }
                            for (const Pe of te._howls)
                              if (!Pe._webAudio)
                                for (const Ne of Pe._getSoundIds()) {
                                  var ee;
                                  const Me = null === (ee = Pe._soundById(Ne)) || void 0 === ee ? void 0 : ee._node;
                                  Me && !Me._unlocked && (Me._unlocked = !0, Me.load())
                                }
                          }
                          te._setup = function() {
                            if (null === he || void 0 === he || he.call(this), te.ctx && te.masterGain && me.length > 0) {
                              const Pe = me;
                              me = [];
                              for (const Ne of Pe) try {
                                Ne()
                              } catch (ee) {
                                console.error("Audio output waiter failed", ee)
                              }
                            }
                          }, (0, Ye.k)() && (te._unlockAudio = () => {
                            const ee = te.ctx;
                            if (te._audioUnlocked || !ee) return;
                            te.autoUnlock = !1;
                            const Pe = ee.createBuffer(1, 1, 22050);
                            te._scratchBuffer = Pe;
                            const Ne = new AbortController;
                            let Me = "afterPaint";
                            const qe = () => {
                                var Me;
                                if (te._audioUnlocked) return;
                                null === (Me = te._autoResume) || void 0 === Me || Me.call(te);
                                const qe = ee.createBufferSource();
                                qe.buffer = Pe, qe.connect(ee.destination), qe.start(0), ee.resume().catch((() => {})), qe.onended = () => {
                                  qe.disconnect(0), te._audioUnlocked = !0, Ne.abort();
                                  for (const ee of te._howls) ee._emit("unlock")
                                }
                              },
                              le = () => {
                                He(), qe()
                              },
                              se = Pe => {
                                if (He(), "inTap" === Me) {
                                  if ("running" === ee.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), qe()
                                } else "afterPaint" === Me && (Me = "queued", (0, ye.d)(Pe.timeStamp, (() => {
                                  Me = "inTap", qe()
                                })))
                              };
                            for (const ye of ["touchstart", "touchend"]) document.addEventListener(ye, le, {
                              capture: !0,
                              signal: Ne.signal
                            });
                            for (const ye of Ye.e) document.addEventListener(ye, se, {
                              capture: !0,
                              signal: Ne.signal
                            })
                          });
                          let Xe = 0;
                          const de = null === (Me = te._autoSuspend) || void 0 === Me ? void 0 : Me.bind(qe.Howler);

                          function Ve() {
                            Ke();
                            const {
                              ctx: ee,
                              masterGain: Pe
                            } = te;
                            return ee && Pe ? {
                              ctx: ee,
                              destination: Pe,
                              holdAwake: ee => {
                                var Pe, Ne;
                                (Xe += ee ? 1 : -1, ee) ? null === (Pe = te._autoResume) || void 0 === Pe || Pe.call(te): null === (Ne = te._autoSuspend) || void 0 === Ne || Ne.call(te)
                              },
                              sleep: () => {
                                var Pe;
                                if (Xe > 0 || "suspending" === te.state || "running" !== ee.state) return;
                                Fe(), null === (Pe = te._autoSuspend) || void 0 === Pe || Pe.call(te);
                                const Ne = te._suspendTimer;
                                if (null === Ne || void 0 === Ne) return;
                                clearTimeout(Ne), te._suspendTimer = null, te.state = "suspending";
                                const Me = () => {
                                  var ee, Pe;
                                  (te.state = "suspended", te._resumeAfterSuspend) && (delete te._resumeAfterSuspend, null === (ee = te._autoResume) || void 0 === ee || ee.call(te), null === (Pe = te._autoSuspend) || void 0 === Pe || Pe.call(te))
                                };
                                ee.suspend().then(Me, Me)
                              },
                              wake: Se
                            } : null
                          }

                          function Fe() {
                            te._suspendTimer && (clearTimeout(te._suspendTimer), te._suspendTimer = null)
                          }

                          function Se() {
                            const ee = te.ctx;
                            if (ee && "running" !== ee.state) {
                              if ("suspending" === te.state) return te._resumeAfterSuspend = !0, void ee.resume().catch((() => {}));
                              Fe(), ee.resume().then(je, (() => {}))
                            }
                          }

                          function Ze() {
                            "suspending" !== te.state ? je() : te._resumeAfterSuspend = !0
                          }

                          function je() {
                            var ee;
                            te.state = "running";
                            for (const Pe of te._howls) Pe._emit("resume");
                            null === (ee = te._autoSuspend) || void 0 === ee || ee.call(te)
                          }

                          function Ke() {
                            var ee;
                            (te.volume(), te.ctx && te.autoUnlock) && (null === (ee = te._unlockAudio) || void 0 === ee || ee.call(te))
                          }
                          de && (te._autoSuspend = () => Xe > 0 ? qe.Howler : de()), Promise.all([Ne.e(260), Ne.e(259)]).then((() => Ne(13342))).catch((ee => {
                            console.error("Button click sound failed to load", ee)
                          }))
                        }, 7832: (ee, Pe, Ne) => {
                          Ne.d(Pe, {
                            C: () => Ye,
                            E: () => te,
                            G: () => Ke,
                            b: () => je,
                            d: () => Ve,
                            e: () => Je,
                            i: () => De,
                            m: () => He,
                            p: () => Se,
                            q: () => de,
                            s: () => Fe,
                            w: () => ze,
                            x: () => We,
                            y: () => ke,
                            z: () => Xe
                          });
                          var Me = Ne(7841);
                          const qe = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let ye = qe;

                          function Ye(ee) {
                            ye = null !== ee && void 0 !== ee ? ee : qe
                          }

                          function te() {
                            return ye
                          }
                          const le = new Set,
                            se = new Set;
                          let Qe = -1;
                          const xe = new Set,
                            Re = new Set;
                          let Le = 0,
                            me = 0;
                          const he = new Set,
                            ue = new Set;

                          function He(ee) {
                            return le.add(ee), () => {
                              le.delete(ee)
                            }
                          }

                          function Xe(ee, Pe) {
                            for (const Me of le) try {
                              Me(ee)
                            } catch (Ne) {
                              Pe(Ne)
                            }
                          }

                          function de(ee) {
                            return se.add(ee), () => {
                              se.delete(ee)
                            }
                          }

                          function Ve(ee, Pe) {
                            const Ne = Qe < 0 ? 0 : ee - Qe;
                            Qe = ee;
                            for (const qe of se) try {
                              qe(Ne)
                            } catch (Me) {
                              Pe(Me)
                            }
                          }

                          function Fe(ee) {
                            return xe.add(ee), () => {
                              xe.delete(ee)
                            }
                          }

                          function Se(ee) {
                            return Re.add(ee), () => {
                              Re.delete(ee)
                            }
                          }
                          let Ze = 0;

                          function je(ee) {
                            Ze += ee
                          }

                          function Ke() {
                            const ee = Ze;
                            return Ze = 0, ee
                          }

                          function ze(ee) {
                            return he.add(ee), () => {
                              he.delete(ee)
                            }
                          }

                          function We(ee) {
                            return ue.add(ee), () => {
                              ue.delete(ee)
                            }
                          }

                          function ke() {
                            Le = 0, me = 0, Qe = -1
                          }

                          function De(ee, Pe) {
                            if ("paced" === ee) return me += Pe, null;
                            if ("drawn" !== ee && "skipped" !== ee) return null;
                            const Ne = Pe + me;
                            return me = 0, Ne
                          }

                          function Je(ee, Pe, Ne, qe) {
                            const ye = (0, Me.i)(Pe),
                              Ye = ee > 0 ? performance.now() : 0;
                            for (let Me = 0; Me < ee; Me++)
                              for (const ee of he) try {
                                ee()
                              } catch (te) {
                                qe(te)
                              }
                            if (ee > 0 && je(performance.now() - Ye), null !== Ne) {
                              for (const ee of xe) try {
                                ee(Ne)
                              } catch (te) {
                                qe(te)
                              }
                              Le += Ne
                            }
                            if ("drawn" === Pe) {
                              const ee = Le;
                              Le = 0;
                              for (const Pe of Re) try {
                                Pe(ee)
                              } catch (te) {
                                qe(te)
                              }
                            }
                            for (const Me of ue) try {
                              Me(ee, ye)
                            } catch (te) {
                              qe(te)
                            }
                          }
                        }, 7855: (ee, Pe, Ne) => {
                          Ne.d(Pe, {
                            c: () => le,
                            f: () => ye,
                            i: () => te
                          });
                          var Me = Ne(4223),
                            qe = Ne(7864);

                          function ye(ee) {
                            let {
                              action: Pe,
                              flags: Ne
                            } = ee;
                            return "mid-fire" === Pe && 0 !== (Ne & Me.b.AltLeftClick)
                          }
                          const Ye = new Set;

                          function te(ee) {
                            return Ye.add(ee), () => {
                              Ye.delete(ee)
                            }
                          }

                          function le(ee) {
                            const Pe = qe.d[255 & ee];
                            if (void 0 === Pe) return;
                            const Ne = ee >>> 8 & 255,
                              ye = {
                                action: Pe,
                                down: 0 !== (Ne & Me.b.Down),
                                flags: Ne,
                                press: ee >>> 16
                              };
                            for (const Me of Ye) Me(ye)
                          }
                        }, 7864: (ee, Pe, Ne) => {
                          Ne.d(Pe, {
                            d: () => qe,
                            e: () => ye,
                            g: () => Ye,
                            k: () => Me,
                            m: () => te
                          });
                          const Me = {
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
                            qe = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            ye = {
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
                            Ye = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            te = [16]
                        }, 7721: (ee, Pe, Ne) => {
                          Ne.d(Pe, {
                            d: () => te,
                            g: () => Ye,
                            i: () => se
                          });
                          var Me = Ne(4223),
                            qe = Ne(4231);
                          const ye = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function Ye(ee) {
                            return ee instanceof HTMLElement && (!!(ee.isContentEditable || ee instanceof HTMLTextAreaElement || ee instanceof HTMLSelectElement) || ee instanceof HTMLInputElement && !ye.has(ee.type))
                          }

                          function te(ee) {
                            let Pe = null;
                            const Ne = Ne => {
                                const qe = Ye(Ne);
                                qe !== Pe && (Pe = qe, ee(Me.g.UiCapture, Me.u.Keyboard, 0, 0, qe ? Me.u.Keyboard : 0))
                              },
                              qe = ee => {
                                Ne(ee.target)
                              },
                              ye = ee => {
                                Ne(ee.relatedTarget)
                              },
                              te = () => {
                                Ne(document.activeElement)
                              },
                              le = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", qe, le), document.addEventListener("focusout", ye, le), document.addEventListener("keydown", te, le), Ne(document.activeElement), () => {
                              document.removeEventListener("focusin", qe, le), document.removeEventListener("focusout", ye, le), document.removeEventListener("keydown", te, le)
                            }
                          }
                          const le = new Map;

                          function se(ee, Pe) {
                            var Ne;
                            let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            le.set(Me, (null !== (Ne = le.get(Me)) && void 0 !== Ne ? Ne : 0) & ~ee | Pe & ee);
                            let ye = 0;
                            for (const qe of le.values()) ye |= qe;
                            return (0, qe.z)(ee, ye & ee)
                          }
                        }, 7932: (ee, Pe, Ne) => {
                          function Me(ee) {
                            return {
                              notAfter: ee
                            }
                          }
                          Ne.d(Pe, {
                            d: () => le,
                            h: () => se,
                            l: () => te,
                            m: () => Me,
                            n: () => qe,
                            o: () => ye,
                            p: () => Ye,
                            r: () => Qe,
                            u: () => xe
                          });
                          const qe = Me("\\w$."),
                            ye = Me("\\w.,");

                          function Ye(ee) {
                            return Pe => le(Pe, ee)
                          }

                          function te(ee) {
                            return Pe => !ee.test(Pe.input.slice(0, Pe.index))
                          }

                          function le(ee, Pe) {
                            return ee.index > 0 && new RegExp(`[${Pe}]`).test(ee.input[ee.index - 1])
                          }

                          function se(ee, Pe, Ne) {
                            return function(ee) {
                              return void 0 !== ee && "function" !== typeof ee
                            }(Ne) ? function(ee, Pe, Ne) {
                              const Me = Pe.flags.replace(/[gy]/g, ""),
                                qe = new RegExp(`[^${Ne}](?:${Pe.source})`, `${Me}g`),
                                ye = [],
                                Ye = Ne => {
                                  const Me = Ne.index + Ne[0].length;
                                  return ("" === Ne[0] ? Re(ee, Pe, Me) : Me) - 1
                                },
                                te = new RegExp(`(?:${Pe.source})`, `${Me}y`).exec(ee);
                              if (te) {
                                if (ye.push(te), !Pe.global) return ye;
                                qe.lastIndex = Ye(te)
                              }
                              for (let le = qe.exec(ee); le; le = qe.exec(ee)) {
                                const Ne = Re(ee, Pe, le.index) - le.index;
                                if (le[0] = le[0].slice(Ne), le.index += Ne, ye.push(le), !Pe.global) break;
                                qe.lastIndex = Ye(le)
                              }
                              return ye
                            }(ee, Pe, Ne.notAfter) : function(ee, Pe, Ne) {
                              const Me = new RegExp(Pe.source, `${Pe.flags.replace(/[gy]/g,"")}g`),
                                qe = [];
                              for (let ye = Me.exec(ee); ye; ye = Me.exec(ee))
                                if (!Ne || Ne(ye)) {
                                  if (qe.push(ye), !Pe.global) break;
                                  "" === ye[0] && (Me.lastIndex = Re(ee, Pe, Me.lastIndex))
                                } else Me.lastIndex = Re(ee, Pe, ye.index);
                              return qe
                            }(ee, Pe, Ne)
                          }

                          function Qe(ee, Pe, Ne, Me) {
                            let qe = "",
                              ye = 0;
                            for (const Ye of se(ee, Pe, Ne)) qe += ee.slice(ye, Ye.index) + Me(Ye), ye = Ye.index + Ye[0].length;
                            return qe + ee.slice(ye)
                          }

                          function xe(ee, Pe, Ne) {
                            const Me = [];
                            let qe = 0;
                            for (const ye of se(ee, Pe, Ne)) Me.push(ee.slice(qe, ye.index)), qe = ye.index + ye[0].length;
                            return [...Me, ee.slice(qe)]
                          }

                          function Re(ee, Pe, Ne) {
                            var Me;
                            return Ne + (Pe.unicode && (null !== (Me = ee.codePointAt(Ne)) && void 0 !== Me ? Me : 0) > 65535 ? 2 : 1)
                          }
                        }, 7942: (ee, Pe, Ne) => {
                          Ne.d(Pe, {
                            D: () => ye,
                            E: () => te,
                            F: () => Ye,
                            J: () => Me,
                            L: () => Re,
                            M: () => Qe,
                            Q: () => Fe,
                            R: () => xe,
                            S: () => se,
                            e: () => he,
                            f: () => He,
                            j: () => ue,
                            m: () => Le,
                            p: () => Ve,
                            q: () => me,
                            r: () => Ze,
                            u: () => le,
                            w: () => qe,
                            z: () => Se
                          });
                          const Me = ["forest", "desert", "water", "night", "cave"];
                          const qe = {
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
                            ye = ["popular", "updated", "newest"],
                            Ye = 3,
                            te = 32,
                            le = 300;

                          function se(ee, Pe) {
                            return ee.slice(0, Pe).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const Qe = 64,
                            xe = 512,
                            Re = 18e5;

                          function Le(ee) {
                            const Pe = ee,
                              Ne = null === Pe || void 0 === Pe ? void 0 : Pe.files;
                            return "number" === typeof(null === Pe || void 0 === Pe ? void 0 : Pe.apiVersion) && "string" === typeof Pe.name && (null === Pe.author || "string" === typeof Pe.author) && (void 0 === Pe.keepCircleShadows || "boolean" === typeof Pe.keepCircleShadows) && "object" === typeof Ne && null !== Ne && Object.values(Ne).every((ee => "string" === typeof ee))
                          }

                          function me(ee, Pe) {
                            return {
                              apiVersion: Pe.apiVersion,
                              name: ee.name,
                              author: ee.ownerName,
                              description: ee.description || null,
                              keepCircleShadows: !0 === Pe.keepCircleShadows
                            }
                          }
                          const he = "Bloxdhub",
                            ue = "https://bloxdhub.com/shaders";

                          function He(ee) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
                          }
                          const Xe = "Screenshot generation failed.",
                            de = "Its screenshots couldn't be generated:";

                          function Ve(ee) {
                            var Pe;
                            return ee === Xe || null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.startsWith(de)) && void 0 !== Pe && Pe
                          }

                          function Fe(ee, Pe) {
                            return `shaderPacks/${ee}/${Pe}.json`
                          }

                          function Se(ee, Pe, Ne, Me) {
                            return null === Pe.renderId ? Ze(ee, Pe.baselineVersion, Ne, Me) : `${ee}/${function(ee,Pe,Ne,Me){return`shaderPacks/${ee}/${Pe}/${Ne}-${Me}.webp`}(Pe.packId,Pe.renderId,Ne,Me)}`
                          }

                          function Ze(ee, Pe, Ne, Me) {
                            return `${ee}/${function(ee,Pe,Ne){return`shaderPacks/baseline/${ee}/${Pe}-${Ne}.webp`}(Pe,Ne,Me)}`
                          }
                        }, 7881: (ee, Pe, Ne) => {
                          Ne.d(Pe, {
                            b: () => Me
                          });
                          const Me = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 7793: ee => {
                          ee.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 7799: ee => {
                          ee.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 7795: ee => {
                          ee.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const ee in modules) Object.freeze(modules[ee]);