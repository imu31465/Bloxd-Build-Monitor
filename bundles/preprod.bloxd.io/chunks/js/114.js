export const id = 114;
export const ids = [114, 134];
export const modules = {
    7637: (OO, DO, MO) => {
        MO.r(DO), MO.d(DO, {
          default: () => Hu
        });
        var TO = MO(63),
          SO = MO(1348),
          HO = MO.n(SO),
          IO = MO(2009),
          uO = MO(2014),
          kO = MO(13),
          aO = MO(80),
          QO = MO(7641),
          LO = MO(7651),
          gO = MO(7658),
          zO = MO(5307),
          EO = MO(1386);
        const PO = "/textures/docs/icons";

        function xO(OO) {
          let {
            name: DO,
            isTinted: MO,
            className: TO,
            style: SO
          } = OO;
          const IO = `${PO}/${DO}.png`;
          return MO ? (0, EO.jsxs)("span", {
            className: HO()("DocsPixelIcon", "Tinted", TO),
            "aria-hidden": "true",
            style: SO,
            children: [(0, EO.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${IO}")`,
                WebkitMaskImage: `url("${IO}")`
              }
            }), (0, EO.jsx)("img", {
              src: IO,
              alt: ""
            })]
          }) : (0, EO.jsx)("img", {
            className: HO()("DocsPixelIcon", TO),
            src: IO,
            alt: "",
            "aria-hidden": "true",
            style: SO
          })
        }
        const XO = 1500;

        function pO() {
          const [OO, DO] = (0, TO.useState)(null);
          (0, TO.useEffect)((() => {
            if (null === OO) return;
            const MO = setTimeout((() => {
              DO(null)
            }), XO);
            return () => {
              clearTimeout(MO)
            }
          }), [OO]);
          return [OO, OO => {
            (0, zO.l)(OO).then((() => {
              DO({
                text: OO,
                failed: !1
              })
            }), (MO => {
              console.error("Could not copy to the clipboard", MO), DO({
                text: OO,
                failed: !0
              })
            }))
          }]
        }

        function wO(OO) {
          let {
            text: DO,
            label: MO,
            className: TO
          } = OO;
          const [SO, IO] = pO(), uO = !1 === (null === SO || void 0 === SO ? void 0 : SO.failed);
          return (0, EO.jsxs)("button", {
            type: "button",
            className: HO()("DocsCopyButton", TO, {
              Copied: uO
            }),
            title: "Copy to clipboard",
            "aria-label": MO ? void 0 : `Copy ${DO}`,
            onClick: OO => {
              OO.stopPropagation(), IO(DO)
            },
            children: [(0, EO.jsx)(xO, {
              name: uO ? "check" : "copy"
            }), MO && (0, EO.jsx)("span", {
              children: uO ? "Copied" : null !== SO && void 0 !== SO && SO.failed ? "Copy failed" : MO
            })]
          })
        }
        const CO = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          ZO = new RegExp(`(?:${CO}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function KO(OO, DO) {
          let MO = "",
            TO = 0;
          for (; TO < OO.length;) {
            var SO;
            const HO = null !== (SO = OO[TO - 1]) && void 0 !== SO ? SO : " ",
              IO = !/[\w`#.]/.test(HO) ? UO(OO, TO, DO) : 0;
            IO > 0 ? (MO += `\`${OO.slice(TO,TO+IO)}\``, TO += IO) : (MO += OO[TO], TO++)
          }
          return MO
        }

        function UO(OO, DO, MO) {
          var TO;
          const SO = OO.slice(DO),
            HO = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(SO);
          if (HO) return HO[0].length;
          const IO = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(SO);
          if (IO) return IO[0].length;
          ZO.lastIndex = 0;
          const uO = ZO.exec(SO);
          if (uO) return uO[0].length + AO(SO, uO[0].length);
          const kO = /^!?([A-Za-z_]\w*)/.exec(SO);
          if (!kO) return 0;
          const aO = kO[1],
            QO = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(aO);
          let LO = kO[0].length;
          if ((QO || /^[a-z]/.test(aO)) && "*" === SO[LO] && !/\w/.test(null !== (TO = SO[LO + 1]) && void 0 !== TO ? TO : "")) return LO + 1;
          const gO = /^<[\w<>, ]*>/.exec(SO.slice(LO)),
            zO = LO + (gO && MO.has(aO) ? gO[0].length : 0),
            EO = AO(SO, zO);
          if (EO > 0 && (QO || MO.has(aO))) LO = zO + EO;
          else if (!QO && ! function(OO, DO) {
              return DO.has(OO) && !sO.has(OO) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(OO)
            }(aO, MO)) return 0;
          const PO = /^(?:\.[A-Za-z_]\w*)+/.exec(SO.slice(LO));
          return LO + (PO ? PO[0].length : 0)
        }
        const sO = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function AO(OO, DO) {
          if ("(" !== OO[DO]) return 0;
          let MO = 0;
          for (let TO = DO; TO < OO.length; TO++)
            if ("(" === OO[TO]) MO++;
            else if (")" === OO[TO] && (MO--, 0 === MO)) return TO - DO + 1;
          return 0
        }

        function RO(OO, DO) {
          const MO = [];
          let TO = [],
            SO = [],
            HO = !1;
          const IO = () => {
              TO.length > 0 && (MO.push(KO(TO.join(" "), DO)), TO = [])
            },
            uO = () => {
              SO.length > 0 && (MO.push(SO.map((OO => `- ${KO(OO,DO)}`)).join("\n")), SO = []), HO = !1
            };
          for (const kO of OO) {
            const OO = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(kO);
            "" === kO.trim() ? (IO(), uO()) : kO.startsWith("- ") ? (IO(), SO.push(kO.slice(2))) : OO ? (IO(), SO.push(`**${OO[1]}**: ${OO[2]}`)) : /^\s/.test(kO) && SO.length > 0 ? SO[SO.length - 1] += ` ${kO.trim()}` : HO ? SO.push(kO) : /^\w+:$/.test(kO) && 0 === TO.length ? (uO(), TO.push(kO), IO(), HO = !0) : (uO(), TO.push(kO))
          }
          return IO(), uO(), MO.join("\n\n")
        }
        QO.e.registerLanguage("javascript", LO.c), QO.e.registerLanguage("typescript", gO.e), QO.e.registerLanguage("wgsl", (function(OO) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [OO.C_LINE_COMMENT_MODE, OO.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${CO}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const jO = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          eO = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          yO = 24;

        function iO(OO) {
          let {
            code: DO,
            lang: MO,
            compact: SO = !1
          } = OO;
          const IO = (0, TO.useMemo)((() => function(OO, DO) {
              const MO = jO[DO];
              return MO ? QO.e.highlight(OO, {
                language: MO
              }).value : OO.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(DO, MO)), [DO, MO]),
            uO = DO.split("\n").length,
            kO = !SO && uO > yO + 6,
            [aO, LO] = (0, TO.useState)(!1),
            gO = jO[MO];
          return (0, EO.jsxs)("div", {
            className: HO()("DocsCodeBlock", {
              Compact: SO,
              Collapsed: kO && !aO
            }),
            children: [!SO && (0, EO.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, EO.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: gO ? eO[gO] : "Text"
              }), (0, EO.jsx)(wO, {
                text: DO,
                label: "Copy"
              })]
            }), (0, EO.jsx)("pre", {
              children: (0, EO.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: IO
                }
              })
            }), kO && (0, EO.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": aO,
              onClick: () => {
                LO(!aO)
              },
              children: [(0, EO.jsx)(xO, {
                name: aO ? "chevron-up" : "chevron-down"
              }), aO ? "Show less" : `Show all ${uO} lines`]
            })]
          })
        }
        var YO = MO(7694);
        var WO = MO(7660);
        const fO = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function NO(OO) {
          const DO = new Map;
          let MO, TO = [],
            SO = !1;
          const HO = () => {
            MO && DO.set(MO.name, MO.lines.join("\n").trimEnd())
          };
          for (const IO of OO.split("\n")) {
            const OO = IO.match(fO);
            SO || IO.startsWith("/*") ? (SO || (HO(), MO = void 0), TO.push(IO), SO = !IO.includes("*/")) : OO ? (HO(), MO = {
              name: OO[1],
              lines: [...TO, IO]
            }, TO = []) : MO && (IO.startsWith(" ") || IO.startsWith("\t") || /^[}\])|]/.test(IO)) ? MO.lines.push(IO) : MO && "" !== IO.trim() && (HO(), MO = void 0)
          }
          return HO(), DO
        }
        var lO = MO(7675),
          dO = MO(7682),
          qO = MO(7686);
        const hO = "# Block Textures\n\nThe 1018 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          rO = "bloxdTextureId",
          cO = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let JO = null;

        function BO() {
          return JO ??= function(OO) {
            var DO, MO;
            const TO = OO.replace(/\r\n/g, "\n").split("\n"),
              SO = TO.findIndex((OO => OO.startsWith("|")));
            if (-1 === SO) throw new Error("BLOCK_TEXTURES.md has no table");
            const HO = TO.slice(0, SO),
              IO = null === (DO = /^# (.+)$/.exec(null !== (MO = HO[0]) && void 0 !== MO ? MO : "")) || void 0 === DO ? void 0 : DO[1];
            if (!IO) throw new Error("BLOCK_TEXTURES.md has no title");
            const uO = TO.slice(SO + 2).filter((OO => OO.startsWith("|"))).map((OO => {
              var DO;
              const MO = cO.exec(OO);
              if (!MO) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${OO}`);
              return {
                name: MO[1],
                file: MO[2],
                frames: null !== (DO = MO[3]) && void 0 !== DO ? DO : MO[4] ? `to ${MO[4]}` : null,
                blocks: MO[5]
              }
            }));
            return {
              title: IO,
              intro: HO.slice(1).join("\n").trim(),
              textures: uO
            }
          }(hO), JO
        }

        function mO() {
          return BO().textures
        }

        function FO(OO) {
          return `texture-${OO.slice(rO.length)}`
        }
        const tO = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function oO(OO) {
          return /^fn\b/.test(OO) ? "PL" : /^struct\b/.test(OO) ? "struct" : "const"
        }
        const vO = /^fn (bloxd\w+)\(/;

        function VO(OO) {
          return OO.replace(/^\/\/ ?/, "")
        }

        function bO(OO) {
          const DO = OO.replace(/\r\n/g, "\n").split("\n"),
            MO = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let TO = [],
            SO = null,
            HO = null,
            IO = -2,
            uO = 0;
          const kO = (OO, DO, uO, kO, aO) => {
            const QO = MO.declarations.at(-1);
            var LO;
            "PL" !== OO || null !== SO || 0 !== TO.length || "PL" !== (null === QO || void 0 === QO ? void 0 : QO.kind) || !QO.names.includes(DO) && IO !== kO - 1 || QO.condition !== HO ? (MO.declarations.push({
              kind: OO,
              names: [DO],
              doc: null !== (LO = SO) && void 0 !== LO ? LO : [],
              notes: TO,
              code: uO,
              condition: HO
            }), TO = []) : (QO.code.push(...IO === kO - 1 ? [] : [""], ...uO), QO.names.includes(DO) || QO.names.push(DO));
            SO = null, IO = aO
          };
          for (; uO < DO.length;) {
            const OO = DO[uO];
            if (OO.startsWith("//")) {
              var aO;
              const OO = uO,
                HO = [];
              for (; uO < DO.length && DO[uO].startsWith("//");) HO.push(VO(DO[uO])), uO++;
              if (HO.every((OO => vO.test(OO)))) {
                HO.forEach(((DO, MO) => {
                  kO("hook", vO.exec(DO)[1], [DO], OO + MO, OO + MO)
                }));
                continue
              }
              const IO = null !== (aO = DO[uO]) && void 0 !== aO ? aO : "";
              "" === IO.trim() || IO.startsWith("#") ? 0 === MO.declarations.length && 0 === TO.length && "" === IO.trim() ? MO.intro.push(HO) : TO.push(HO) : SO = HO;
              continue
            }
            if ("" === OO.trim()) {
              uO++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(OO)) {
              HO = OO.trim(), uO++;
              continue
            }
            if ("#endif" === OO.trim()) {
              HO = null, uO++;
              continue
            }
            const IO = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(OO);
            if (IO) {
              var QO;
              SO = IO[2] ? [IO[2]] : null !== (QO = SO) && void 0 !== QO ? QO : [], kO("define", IO[1], [`#define ${IO[1]}`], uO, uO), uO++;
              continue
            }
            const LO = tO.exec(OO);
            if (!LO) throw new Error(`Unexpected line ${uO+1} of a kit .wgsl file: ${OO}`);
            const gO = uO,
              zO = [OO],
              EO = !OO.endsWith("{");
            if (!EO)
              do {
                if (uO++, uO >= DO.length) throw new Error(`${LO[1]}, from line ${gO+1}, never closes`);
                zO.push(DO[uO])
              } while ("}" !== DO[uO]);
            const PO = EO ? [OO.replace(/\s*\{ \.\.\. \}$/, "")] : zO;
            kO(oO(OO), LO[1], PO, gO, uO), uO++
          }
          return MO.endNotes = TO, MO
        }

        function GO(OO) {
          const DO = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? OO.doc.map((OO => `// ${OO}`)) : [], ...OO.code];
          return (OO.condition ? [OO.condition, ...DO, "#endif"] : DO).join("\n")
        }

        function nO(OO) {
          var DO, MO, TO;
          const [SO, ...HO] = OO.split(/^(?=## )/m);
          return {
            title: null !== (DO = null === (MO = /^# (.+)$/m.exec(SO)) || void 0 === MO || null === (TO = MO[1]) || void 0 === TO ? void 0 : TO.trim()) && void 0 !== DO ? DO : "",
            intro: SO.replace(/^# .+\n/m, "").trim(),
            groups: HO.map((OO => {
              var DO;
              const MO = OO.indexOf("\n"),
                TO = OO.slice(3, -1 === MO ? void 0 : MO).trim();
              let SO = -1 === MO ? "" : OO.slice(MO + 1);
              const HO = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(SO);
              return HO && (SO = SO.slice(HO[0].length)), {
                heading: TO,
                from: HO ? null !== (DO = HO[1]) && void 0 !== DO ? DO : "end" : null,
                prose: SO.trim()
              }
            }))
          }
        }

        function OD(OO) {
          var DO;
          const {
            guide: MO,
            declarations: TO,
            functionNames: SO
          } = OO, HO = OO => OO.map((OO => RO(OO, SO))), IO = new Map;
          let uO = -1;
          for (const gO of MO.groups) {
            if (null === gO.from || "end" === gO.from) continue;
            const OO = TO.findIndex((OO => OO.names.includes(gO.from)));
            if (-1 === OO) throw new Error(`"${MO.title}" starts its group "${gO.heading}" at ${gO.from}, which it doesn't show`);
            if (OO <= uO) throw new Error(`"${MO.title}"'s group "${gO.heading}" starts before the group above it`);
            IO.set(gO.heading, OO), uO = OO
          }
          if (TO.length > 0 && (0 === IO.size || 0 !== Math.min(...IO.values()))) throw new Error(`"${MO.title}" has no group for ${TO[0].names[0]}`);
          const kO = [...IO.values()].sort(((OO, DO) => OO - DO)),
            aO = [];
          for (const gO of MO.groups) {
            const DO = [`## ${gO.heading}`];
            var QO;
            if ("end" === gO.from) DO.push(...HO(null !== (QO = OO.endNotes) && void 0 !== QO ? QO : []));
            const MO = IO.get(gO.heading),
              SO = [];
            if (void 0 !== MO) {
              const IO = kO.find((OO => OO > MO));
              TO.slice(MO, IO).forEach(((MO, TO) => {
                var IO, uO;
                0 === TO && DO.push(...HO(MO.notes), ...HO(null !== (IO = null === (uO = OO.groupNotes) || void 0 === uO ? void 0 : uO.call(OO, MO)) && void 0 !== IO ? IO : []));
                SO.push(DD(MO, 0 === TO ? [] : MO.notes, OO))
              }))
            }
            DO.push(gO.prose, ...SO), aO.push(DO.filter(Boolean).join("\n\n"))
          }
          const LO = [MO.intro, ...HO(null !== (DO = OO.intro) && void 0 !== DO ? DO : [])];
          return [`# ${MO.title}`, LO.filter(Boolean).join("\n\n"), ...aO].join("\n\n") + "\n"
        }

        function DD(OO, DO, MO) {
          var TO, SO;
          const HO = null !== (TO = null === (SO = MO.source) || void 0 === SO ? void 0 : SO.call(MO, OO)) && void 0 !== TO ? TO : GO(OO),
            IO = [OO.doc, ...DO].filter((OO => OO.length > 0)).map((OO => RO(OO, MO.functionNames)));
          return [`### ${OO.names.join(", ")}`, `\`\`\`wgsl\n${HO}\n\`\`\``, ...IO].join("\n\n")
        }
        const MD = new WeakMap;

        function TD(OO) {
          let DO = MD.get(OO);
          if (!DO) {
            DO = {
              intro: [],
              cards: []
            };
            for (const MO of OO.blocks) "heading" === MO.kind && 3 === MO.level ? DO.cards.push({
              heading: MO,
              blocks: []
            }) : DO.cards.length > 0 ? DO.cards[DO.cards.length - 1].blocks.push(MO) : DO.intro.push(MO);
            MD.set(OO, DO)
          }
          return DO
        }

        function SD(OO, DO, MO) {
          return OO.toLowerCase().includes(MO) || DO.some((OO => (0, YO.i)(OO).toLowerCase().includes(MO)))
        }

        function HD(OO, DO) {
          const {
            cards: MO
          } = TD(OO);
          return !DO || OO.heading.text.toLowerCase().includes(DO) ? MO : MO.filter((OO => SD(OO.heading.text, OO.blocks, DO)))
        }
        const ID = "shaders",
          uD = "shaders";
        let kD = null;

        function aD() {
          return kD ??= {
            api: bO(lO),
            wgsl: bO(dO),
            defaultPack: bO(qO)
          }, kD
        }

        function QD() {
          const {
            api: OO,
            wgsl: DO
          } = aD();
          return new Set([...OO.declarations, ...DO.declarations].filter((OO => "PL" === OO.kind || "hook" === OO.kind)).flatMap((OO => OO.names)))
        }
        const LD = {
            define: 0,
            const: 1,
            struct: 2
          },
          gD = [{
            id: ID,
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
            build: OO => {
              const {
                api: DO,
                defaultPack: MO
              } = aD(), [TO, ...SO] = DO.declarations.filter((OO => "hook" === OO.kind)), HO = new Map(MO.declarations.map((OO => [OO.names[0], OO])));
              return OD({
                guide: nO(OO),
                intro: TO.notes,
                declarations: [{
                  ...TO,
                  notes: []
                }, ...SO],
                functionNames: QD(),
                source: OO => {
                  const DO = HO.get(OO.names[0]);
                  return DO ? GO(DO, !0) : GO(OO)
                },
                groupNotes: OO => {
                  const DO = HO.get(OO.names[0]);
                  return DO && DO.notes.length > 0 ? [DO.notes[DO.notes.length - 1]] : []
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
            build: OO => {
              const {
                api: DO
              } = aD();
              return OD({
                guide: nO(OO),
                declarations: DO.declarations.filter((OO => "PL" === OO.kind)),
                intro: DO.intro,
                functionNames: QD()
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
            build: OO => {
              const {
                api: DO
              } = aD(), MO = DO.declarations.filter((OO => void 0 !== LD[OO.kind])).sort(((OO, DO) => LD[OO.kind] - LD[DO.kind]));
              return OD({
                guide: nO(OO),
                declarations: MO,
                functionNames: QD()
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
            build: OO => {
              const {
                wgsl: DO
              } = aD();
              return OD({
                guide: nO(OO),
                declarations: DO.declarations,
                intro: DO.intro,
                endNotes: DO.endNotes,
                functionNames: QD()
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
                title: OO,
                intro: DO,
                textures: MO
              } = BO(), TO = new Map;
              for (const HO of MO) {
                var SO;
                const OO = HO.name.charAt(rO.length).toUpperCase();
                TO.set(OO, [...null !== (SO = TO.get(OO)) && void 0 !== SO ? SO : [], HO])
              }
              return [`# ${OO}`, DO, ...[...TO].map((OO => {
                let [DO, MO] = OO;
                return [`## ${DO}`, "| Name | File | Blocks |\n|---|---|---|\n" + MO.map((OO => {
                  const DO = OO.frames ? ` (${OO.frames})` : "";
                  return `| \`${OO.name}\` | \`${OO.file}\`${DO} | ${OO.blocks} |`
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
          zD = Object.fromEntries(gD.flatMap((OO => OO.file ? [
            [OO.file, OO.id]
          ] : []))),
          ED = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function PD(OO) {
          return "methods" === OO || "callbacks" === OO || "settings" === OO
        }
        const xD = {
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
              setterSnippet: (OO, DO) => `api.setClientOption(playerId, "${OO}", ${DO})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (OO, DO) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${OO}", ${DO})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (OO, DO) => `api.setMobSetting(mobId, "${OO}", ${DO})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (OO, DO) => `api.setVehicleSetting(vehicleId, "${OO}", ${DO})`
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
          XD = {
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

        function pD(OO) {
          return OO.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function wD(OO) {
          let DO = !1;
          return OO.split("\n").map((OO => (OO.startsWith("```") && (DO = !DO), !DO && /^#{3,} /.test(OO) ? OO.slice(1) : OO))).join("\n")
        }

        function CD(OO, DO, MO) {
          const TO = MO.trimStart(),
            SO = TO.search(/\n\s*\n/);
          if (-1 === SO) throw new Error(`The "${OO}" How-To has a ${DO} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: DO,
            note: TO.slice(0, SO).replace(/\s*\n\s*/g, " ")
          }, TO.slice(SO).trimStart()]
        }

        function ZD(OO) {
          return "readme" === OO ? "getting-started" : pD(OO)
        }
        const KD = "## Glossary of Referenced Types";
        const UD = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...WO.c.flatMap((OO => {
            const DO = {
              id: OO.id,
              slug: ZD(OO.id),
              section: "codeApi",
              title: OO.title,
              markdown: OO.content,
              ...xD[OO.id]
            };
            if ("readme" === OO.id) return function(OO) {
              const DO = OO.markdown.indexOf(KD),
                MO = OO.markdown.indexOf("\n```", DO),
                TO = OO.markdown.indexOf("\n```", MO + 1);
              if (-1 === DO || -1 === MO || -1 === TO) throw new Error(`Getting started has no "${KD}" section with a code block`);
              const SO = OO.markdown.slice(DO + 31, MO).trim(),
                HO = [...NO(OO.markdown.slice(OO.markdown.indexOf("\n", MO + 1) + 1, TO))].map((OO => {
                  let [DO, MO] = OO;
                  return `## ${DO}\n\n\`\`\`ts\n${MO}\n\`\`\`\n`
                })),
                IO = OO.markdown.slice(OO.markdown.indexOf("\n", TO + 1) + 1);
              return [{
                ...OO,
                markdown: `${OO.markdown.slice(0,DO)}${IO}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${SO}\n\n${HO.join("\n")}`
              }]
            }(DO);
            if ("howTo" === OO.id) {
              const {
                parent: OO,
                guides: MO
              } = function(OO) {
                const [DO, ...MO] = OO.markdown.split(/^(?=## )/m), TO = [DO], SO = [];
                for (const IO of MO) {
                  var HO;
                  const DO = IO.indexOf("\n"),
                    MO = IO.slice(3, DO).trim(),
                    uO = IO.slice(DO + 1);
                  if (!uO.includes("```")) {
                    TO.push(IO);
                    continue
                  }
                  const {
                    badge: kO,
                    ...aO
                  } = null !== (HO = XD[MO]) && void 0 !== HO ? HO : {
                    icon: "lightbulb",
                    summary: `How to use ${MO.toLowerCase()} in World Code.`
                  }, [QO, LO] = kO ? CD(MO, kO, uO) : [void 0, uO];
                  SO.push({
                    section: OO.section,
                    id: `${OO.id}${MO.split(/[^A-Za-z0-9]+/).map((OO=>OO.charAt(0).toUpperCase()+OO.slice(1))).join("")}`,
                    slug: `${OO.slug}-${pD(MO)}`,
                    title: MO,
                    layout: "article",
                    sourceAnchor: (0, YO.s)(MO),
                    markdown: `# ${MO}\n\n${wD(LO)}`,
                    badge: QO,
                    ...aO
                  })
                }
                return {
                  parent: {
                    ...OO,
                    markdown: TO.join(""),
                    childPageIds: SO.map((OO => OO.id))
                  },
                  guides: SO
                }
              }(DO);
              return [OO, ...MO]
            }
            return [DO]
          })), ... function() {
            const OO = gD.map((OO => {
              var DO, MO;
              let {
                id: TO,
                file: SO,
                path: HO,
                source: IO,
                build: uO,
                ...kO
              } = OO;
              const aO = function(OO) {
                  return OO.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((OO, DO, MO) => {
                    var TO;
                    const SO = null !== (TO = zD[DO]) && void 0 !== TO ? TO : ED[DO];
                    if (!SO) throw new Error(`A link to ${DO}, which isn't a docs page`);
                    return `](#${SO}${MO?`-${MO}`:""})`
                  }))
                }(null !== IO && void 0 !== IO ? IO : ""),
                QO = function(OO) {
                  return OO.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${zD["BLOCK_TEXTURES.md"]})`)
                }(uO ? uO(aO) : aO),
                LO = null === (DO = /^# (.+)$/m.exec(QO)) || void 0 === DO || null === (MO = DO[1]) || void 0 === MO ? void 0 : MO.trim();
              if (!LO) throw new Error(`The shader docs page ${TO} has no # title`);
              return {
                id: TO,
                slug: HO ? `${uD}/${HO}` : uD,
                title: LO,
                markdown: QO,
                section: "shaders",
                ...kO
              }
            }));
            return OO[0].cardPageIds = OO.slice(1).map((OO => OO.id)), OO
          }()],
          sD = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...UD.filter((OO => void 0 !== OO.sourceAnchor)).map((OO => OO.id))]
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
            pageIds: UD.filter((OO => "shaders" === OO.section)).map((OO => OO.id))
          }];

        function AD(OO) {
          return UD.find((DO => DO.id === OO))
        }
        const RD = new Map;

        function jD(OO) {
          let DO = RD.get(OO.id);
          return DO || (DO = (0, YO.w)(OO.markdown, "changelog" === OO.layout ? 3 : 2), RD.set(OO.id, DO)), DO
        }

        function eD(OO, DO) {
          return jD(OO).sections.some((OO => OO.heading.anchor === DO || OO.blocks.some((OO => "heading" === OO.kind && OO.anchor === DO))))
        }

        function yD(OO) {
          const [DO, ...MO] = OO.replace(/^#/, "").split("-"), TO = UD.find((OO => OO.id === DO));
          if (!TO) return null;
          const SO = MO.length > 0 ? (0, YO.s)(MO.join("-")) : "";
          for (const IO of null !== (HO = TO.childPageIds) && void 0 !== HO ? HO : []) {
            var HO;
            const OO = AD(IO);
            if (OO.sourceAnchor === SO) return {
              page: OO,
              anchor: ""
            };
            if (eD(OO, SO)) return {
              page: OO,
              anchor: SO
            }
          }
          return {
            page: TO,
            anchor: SO
          }
        }
        const iD = {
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

        function YD(OO, DO) {
          let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const TO = DO.slug ? `${OO}/${DO.slug}` : OO;
          return MO ? `${TO}#${MO}` : TO
        }
        var WD = MO(7698);
        const fD = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          ND = new Set(["GameApi", "Console", "_TypeOf"]),
          lD = 4;

        function dD(OO) {
          let DO = OO.length;
          for (; DO > 0 && "" === OO[DO - 1].trim();) DO--;
          return OO.slice(0, DO)
        }

        function qD(OO) {
          var DO;
          const MO = dD(OO);
          if (null === (DO = MO.at(-1)) || void 0 === DO || !DO.trimEnd().endsWith("*/")) return {
            lines: MO,
            doc: ""
          };
          const TO = MO.findLastIndex((OO => OO.startsWith("/**")));
          return -1 === TO ? {
            lines: MO,
            doc: ""
          } : {
            lines: dD(MO.slice(0, TO)),
            doc: MO.slice(TO).join("\n")
          }
        }

        function hD(OO) {
          var DO;
          const MO = OO.split("\n"),
            TO = MO.flatMap(((OO, DO) => fD.test(OO) ? [DO] : []));
          let SO = qD(MO.slice(0, null !== (DO = TO[0]) && void 0 !== DO ? DO : MO.length)).doc;
          return TO.map(((OO, DO) => {
            var HO;
            const IO = qD(MO.slice(OO, null !== (HO = TO[DO + 1]) && void 0 !== HO ? HO : MO.length)),
              uO = {
                name: MO[OO].match(fD)[1],
                doc: SO,
                lines: IO.lines
              };
            return SO = IO.doc, uO
          }))
        }

        function rD(OO) {
          var DO;
          const MO = OO.match(/^readonly \[([\s\S]*)\]$/);
          return MO ? null !== (DO = MO[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== DO ? DO : [] : null
        }

        function cD(OO) {
          if (!OO.startsWith("{") || !OO.endsWith("}")) return null;
          const DO = {
              keys: [],
              values: []
            },
            MO = OO => {
              const MO = OO.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              MO && (DO.keys.push(MO[1].startsWith('"') ? MO[1] : `"${MO[1]}"`), DO.values.push(MO[2].trim()))
            };
          let TO = 0,
            SO = "";
          for (const HO of OO.slice(1, -1)) "{[(".includes(HO) ? TO++ : "}])".includes(HO) && TO--, ";" === HO && 0 === TO ? (MO(SO), SO = "") : SO += HO;
          return MO(SO), DO
        }

        function JD(OO) {
          return OO.length > lD ? `\n\t| ${OO.join("\n\t| ")}` : OO.join(" | ")
        }

        function BD(OO, DO) {
          const MO = function(OO, DO) {
            return OO.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((OO, MO) => {
              var TO;
              const SO = null === (TO = DO.get(MO)) || void 0 === TO ? void 0 : TO.object;
              return SO ? JD(SO.values) : OO
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((OO, MO) => {
              var TO, SO;
              const HO = null === (TO = DO.get(MO)) || void 0 === TO || null === (SO = TO.object) || void 0 === SO ? void 0 : SO.values.map(rD);
              return null !== HO && void 0 !== HO && HO.every((OO => null !== OO)) ? JD([...new Set(HO.flat())]) : OO
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((OO, MO) => {
              var TO;
              const SO = null === (TO = DO.get(MO)) || void 0 === TO ? void 0 : TO.members;
              return SO ? JD(SO) : OO
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((OO, MO) => {
              var TO;
              const SO = null === (TO = DO.get(MO)) || void 0 === TO ? void 0 : TO.object;
              return SO ? JD(SO.keys) : OO
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((OO, MO) => {
              var TO, SO;
              return null !== (TO = null === (SO = DO.get(MO)) || void 0 === SO ? void 0 : SO.text) && void 0 !== TO ? TO : OO
            }))
          }(OO.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), DO);
          return [OO.doc, MO].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function mD(OO) {
          const DO = hD(OO),
            MO = function(OO) {
              const DO = new Map,
                MO = OO.find((OO => "_TypeOf" === OO.name));
              let TO = null;
              const SO = () => {
                if (TO) {
                  const OO = TO.lines.join("\n");
                  DO.set(TO.name, {
                    text: OO,
                    members: rD(OO),
                    object: cD(OO)
                  })
                }
              };
              for (const HO of MO.lines.slice(1, -1)) {
                const OO = HO.match(/^\t([\w$]+): (.+)$/);
                OO ? (SO(), TO = {
                  name: OO[1],
                  lines: [OO[2]]
                }) : TO && TO.lines.push(HO.replace(/^\t/, ""))
              }
              return SO(), DO
            }(DO),
            TO = new Map;
          for (const SO of DO) ND.has(SO.name) || TO.has(SO.name) || TO.set(SO.name, BD(SO, MO));
          return TO
        }
        let FD, tD, oD;

        function vD() {
          return tD ??= function(OO) {
            const DO = hD(OO).find((OO => "GameApi" === OO.name)),
              MO = new Map,
              TO = DO.lines;
            for (let HO = 0; HO < TO.length; HO++) {
              var SO;
              if (!TO[HO].trimStart().startsWith("/**")) continue;
              const OO = HO;
              for (; HO < TO.length && !TO[HO].includes("*/");) HO++;
              const DO = null === (SO = TO[HO + 1]) || void 0 === SO ? void 0 : SO.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!DO) continue;
              let IO = null;
              const uO = [];
              let kO = "description",
                aO = !1;
              for (const MO of TO.slice(OO, HO + 1).join("\n").split("\n").map((OO => OO.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const OO = MO.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                OO ? (IO = OO[1].trim(), kO = "deprecation") : MO.startsWith("@") ? (kO = "otherTag", aO = !0) : "" === MO.trim() ? aO || (kO = "description", uO.push(MO)) : "deprecation" !== kO || /^[A-Z]/.test(MO.trim()) ? "otherTag" !== kO && (kO = "description", uO.push(MO)) : IO = `${IO} ${MO.trim()}`.trim()
              }
              MO.set(DO[1], {
                deprecation: IO,
                description: uO.join("\n").trim()
              })
            }
            return MO
          }(WD.default), tD
        }

        function VD() {
          if (!oD) {
            oD = new Map;
            for (const OO of UD) {
              const DO = (0, YO.v)(jD(OO)).flatMap((OO => OO.blocks));
              for (const OO of (0, YO.k)(DO))
                if ("ts" === OO.lang || "typescript" === OO.lang)
                  for (const [DO, MO] of NO(OO.code)) oD.set(DO, MO)
            }
            for (const [OO, DO] of(FD ??= mD(WD.default), FD)) oD.has(OO) || oD.set(OO, DO)
          }
          return oD
        }
        const bD = {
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
          GD = new Map;

        function nD() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            DO = GD.get(OO);
          if (!DO) {
            DO = new Map;
            const MO = (OO, MO) => {
              DO.has(OO) || DO.set(OO, MO)
            };
            for (const DO of UD)
              if (DO.section === OO)
                for (const OO of jD(DO).sections)
                  if (PD(DO.layout)) MO(OO.heading.text, {
                    pageId: DO.id,
                    anchor: OO.heading.anchor
                  });
                  else if ("wgsl" === DO.layout)
              for (const TO of TD(OO).cards)
                for (const OO of TO.heading.text.split(", ")) MO(OO, {
                  pageId: DO.id,
                  anchor: TO.heading.anchor
                });
            GD.set(OO, DO)
          }
          return DO
        }

        function OM(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const MO = "shaders" === DO ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            TO = OO.trim().match(MO);
          return TO ? nD(DO).get(TO[1]) : void 0
        }
        var DM = MO(1592);
        const MM = (0, TO.createContext)("/docs"),
          TM = (0, TO.createContext)("codeApi"),
          SM = (0, TO.createContext)(null),
          HM = (0, TO.createContext)(!1),
          IM = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function uM(OO) {
          const DO = OO.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return DO ? DO[1] : null
        }

        function kM(OO) {
          let {
            colour: DO
          } = OO;
          return (0, EO.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: DO
            },
            "aria-hidden": "true"
          })
        }

        function aM(OO) {
          const DO = [];
          let MO = 0;
          for (const TO of OO.matchAll(IM)) DO.push(OO.slice(MO, TO.index), (0, EO.jsx)(kM, {
            colour: TO[0]
          }), TO[0]), MO = TO.index + TO[0].length;
          return DO.push(OO.slice(MO)), DO
        }

        function QM(OO) {
          let {
            href: DO,
            children: MO
          } = OO;
          const SO = (0, TO.useContext)(MM);
          if (DO.startsWith("#")) {
            const OO = yD(DO);
            if (OO) return (0, EO.jsx)(IO.d, {
              to: YD(SO, OO.page, OO.anchor),
              children: (0, EO.jsx)(HM.Provider, {
                value: !0,
                children: MO
              })
            })
          }
          return (0, EO.jsx)("a", {
            href: DO,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, EO.jsx)(HM.Provider, {
              value: !0,
              children: MO
            })
          })
        }

        function LM(OO) {
          let {
            code: DO
          } = OO;
          const MO = (0, TO.useContext)(MM),
            SO = (0, TO.useContext)(TM);
          if ((0, TO.useContext)(HM)) return (0, EO.jsx)("code", {
            className: "DocsInlineCode",
            children: DO
          });
          if ("codeApi" === SO && VD().has(DO)) return (0, EO.jsx)(PM, {
            type: DO
          });
          const HO = OM(DO, SO);
          if (HO) return (0, EO.jsx)(IO.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: YD(MO, AD(HO.pageId), HO.anchor),
            children: DO
          });
          const uO = uM(DO);
          return (0, EO.jsxs)("code", {
            className: "DocsInlineCode",
            children: [uO && (0, EO.jsx)(kM, {
              colour: uO
            }), DO]
          })
        }

        function gM(OO) {
          let {
            text: DO
          } = OO;
          const MO = [];
          let SO = 0;
          for (const TO of DO.matchAll(YO.g)) {
            TO.index > SO && MO.push(...aM(DO.slice(SO, TO.index)));
            const [, OO, HO, IO, uO, kO] = TO;
            OO ? MO.push((0, EO.jsx)(LM, {
              code: (0, YO.n)(OO, HO)
            })) : IO ? MO.push((0, EO.jsx)("strong", {
              children: (0, EO.jsx)(gM, {
                text: IO
              })
            })) : MO.push((0, EO.jsx)(QM, {
              href: kO,
              children: (0, EO.jsx)(gM, {
                text: uO
              })
            })), SO = TO.index + TO[0].length
          }
          return SO < DO.length && MO.push(...aM(DO.slice(SO))), (0, EO.jsx)(EO.Fragment, {
            children: MO.map(((OO, DO) => (0, EO.jsx)(TO.Fragment, {
              children: OO
            }, DO)))
          })
        }
        const zM = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          EM = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function PM(OO) {
          let {
            type: DO
          } = OO;
          const MO = VD(),
            SO = [];
          for (const TO of DO.trim().matchAll(zM)) {
            const [OO, DO, HO, IO, uO] = TO;
            DO ? SO.push((0, EO.jsx)("span", {
              className: "DocsTypeString",
              children: OO
            })) : HO && MO.has(HO) ? SO.push((0, EO.jsx)(wM, {
              name: HO,
              definition: MO.get(HO)
            })) : HO ? SO.push((0, EO.jsx)("span", {
              className: EM.has(HO) ? "DocsTypeKeyword" : "DocsTypeName",
              children: OO
            })) : IO ? SO.push((0, EO.jsx)("span", {
              className: "DocsTypeNumber",
              children: OO
            })) : uO ? SO.push(" ") : SO.push((0, EO.jsx)("span", {
              className: "DocsTypePunctuation",
              children: OO
            }))
          }
          return (0, EO.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: SO.map(((OO, DO) => (0, EO.jsx)(TO.Fragment, {
              children: OO
            }, DO)))
          })
        }
        const xM = 480,
          XM = 6;
        let pM = 0;

        function wM(OO) {
          let {
            name: DO,
            definition: MO
          } = OO;
          const SO = (0, TO.useContext)(MM),
            HO = bD[DO],
            uO = (0, TO.useRef)(null),
            kO = (0, TO.useRef)(null),
            QO = (0, TO.useRef)(null),
            [LO, gO] = (0, TO.useState)(!1),
            [zO, PO] = (0, TO.useState)(null),
            XO = (0, TO.useRef)(),
            pO = (0, TO.useContext)(SM),
            [wO] = (0, TO.useState)((() => "DocsTypePopover-" + pM++)),
            CO = () => {
              clearTimeout(XO.current), gO(!0)
            },
            ZO = () => {
              clearTimeout(XO.current), XO.current = setTimeout((() => {
                gO(!1)
              }), 120)
            };
          return (0, TO.useEffect)((() => {
            if (!LO) return;
            const OO = OO => {
              if ("Escape" === OO.key) {
                var DO, MO;
                if (null !== (DO = kO.current) && void 0 !== DO && DO.contains(document.activeElement)) null === (MO = uO.current) || void 0 === MO || MO.focus();
                gO(!1)
              }
            };
            return document.addEventListener("keydown", OO), () => {
              document.removeEventListener("keydown", OO)
            }
          }), [LO]), (0, TO.useEffect)((() => () => {
            clearTimeout(XO.current)
          }), []), (0, TO.useLayoutEffect)((() => {
            if (!LO || !uO.current || !kO.current) return void PO(null);
            const OO = uO.current.getBoundingClientRect(),
              DO = kO.current.offsetHeight,
              MO = Math.min(xM, window.innerWidth - 32),
              TO = Math.min(Math.max(16, OO.left), window.innerWidth - MO - 16),
              SO = OO.bottom + XM + DO < window.innerHeight;
            PO({
              left: TO,
              top: SO ? OO.bottom + XM : Math.max(16, OO.top - XM - DO)
            })
          }), [LO]), (0, EO.jsxs)(EO.Fragment, {
            children: [(0, EO.jsx)("button", {
              type: "button",
              ref: uO,
              className: "DocsTypeLink",
              "aria-expanded": LO,
              "aria-describedby": LO ? wO : void 0,
              onMouseEnter: CO,
              onMouseLeave: ZO,
              onFocus: CO,
              onBlur: ZO,
              onKeyDown: OO => {
                "Tab" === OO.key && !OO.shiftKey && QO.current && (OO.preventDefault(), QO.current.focus())
              },
              onClick: CO,
              children: DO
            }), LO && (0, aO.createPortal)((0, EO.jsxs)("span", {
              ref: kO,
              id: wO,
              className: "DocsTypePopover",
              role: "tooltip",
              style: zO ? {
                left: zO.left,
                top: zO.top,
                maxWidth: xM
              } : {
                visibility: "hidden"
              },
              onMouseEnter: CO,
              onMouseLeave: ZO,
              onFocus: CO,
              onBlur: ZO,
              children: [(0, EO.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, EO.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: DO
                }), HO && (0, EO.jsxs)(IO.d, {
                  ref: QO,
                  className: "DocsTypePopoverLink",
                  to: YD(SO, AD(HO)),
                  onClick: () => {
                    gO(!1)
                  },
                  onKeyDown: OO => {
                    if ("Tab" === OO.key) {
                      var DO;
                      if (OO.preventDefault(), OO.shiftKey || !uO.current || ! function(OO, DO) {
                          const MO = [...document.querySelectorAll(DM.b)],
                            TO = MO.slice(MO.indexOf(OO) + 1).find((OO => OO.getClientRects().length > 0 && !(null !== DO && void 0 !== DO && DO.contains(OO))));
                          return null === TO || void 0 === TO || TO.focus(), void 0 !== TO
                        }(uO.current, kO.current)) null === (DO = uO.current) || void 0 === DO || DO.focus();
                      OO.shiftKey || gO(!1)
                    }
                  },
                  children: [AD(HO).title, (0, EO.jsx)(xO, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, EO.jsx)(iO, {
                lang: "ts",
                code: MO,
                compact: !0
              })]
            }), null !== pO && void 0 !== pO ? pO : document.body)]
          })
        }

        function CM(OO) {
          let {
            label: DO,
            isTitle: MO = !1
          } = OO;
          return (0, EO.jsx)("span", {
            className: HO()("DocsBadge", {
              Title: MO
            }),
            children: DO
          })
        }
        var ZM = MO(861),
          KM = MO(7705),
          UM = MO(7714),
          sM = MO(7722);
        const AM = {
          progressBar: {
            SM: 30,
            HM: .075,
            IM: 5,
            uM: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            kM: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            QM: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            LM: !0,
            scale: 3,
            rotation: 15,
            gM: !1
          },
          gravityBar: {
            SM: 30,
            EM: .25,
            PM: 3,
            xM: .8,
            gravity: 1,
            XM: 1.5,
            pM: 8,
            wM: 4,
            uM: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            ZM: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            UM: 5,
            sM: 1200,
            AM: .15,
            RM: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var RM = MO(383),
          jM = MO(2576);

        function eM(OO) {
          return OO.startsWith("fa-")
        }
        const yM = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          iM = {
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

        function YM(OO) {
          return "string" === typeof OO ? "text" : "entityName" in OO || "translationKey" in OO ? "other" : (0, RM.Rb)(OO) ? "progressBar" : (0, RM.Nb)(OO) ? "keyBinding" : "icon" in OO ? "icon" : "str" in OO && "string" === typeof OO.str ? "text" : "other"
        }
        const WM = [{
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
          fM = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...WM],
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
                options: jM.f
              },
              isRequired: !0
            }, ...WM],
            other: []
          };

        function NM(OO) {
          return "string" === typeof OO ? {
            str: OO
          } : OO
        }

        function lM(OO, DO) {
          let MO = NM(OO);
          for (const TO of DO) MO = MO && "object" === typeof MO ? MO[TO] : void 0;
          return MO
        }

        function dM(OO, DO, MO) {
          const TO = (OO, SO) => {
            var HO;
            const IO = DO[SO],
              uO = {
                ...OO
              };
            if (SO === DO.length - 1) return void 0 === MO ? delete uO[IO] : uO[IO] = MO, uO;
            const kO = TO(null !== (HO = OO[IO]) && void 0 !== HO ? HO : {}, SO + 1);
            return 0 === Object.keys(kO).length ? delete uO[IO] : uO[IO] = kO, uO
          };
          return function(OO) {
            const DO = Object.keys(OO);
            return "string" === typeof OO.str && 1 === DO.length ? OO.str : OO
          }(TO(NM(OO), 0))
        }

        function qM(OO, DO) {
          const MO = YM(OO),
            TO = fM[MO].find((OO => OO.path.join(".") === DO.join("."))),
            SO = null !== TO && void 0 !== TO && TO.isRequired && "other" !== MO ? lM(iM[MO], DO) : void 0;
          return dM(OO, DO, SO)
        }

        function hM(OO) {
          switch (YM(OO)) {
            case "text":
              return String(lM(OO, ["str"]));
            case "icon":
              return String(lM(OO, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(lM(OO,["progress"])))}%`;
            case "keyBinding":
              return String(lM(OO, ["action"]));
            case "other":
              return JSON.stringify(OO)
          }
        }
        const rM = /^[A-Za-z_$][\w$]*$/;

        function cM(OO) {
          if (Array.isArray(OO)) return `[${OO.map(cM).join(", ")}]`;
          if (OO && "object" === typeof OO) {
            const DO = Object.entries(OO).map((OO => {
              let [DO, MO] = OO;
              return `${rM.test(DO)?DO:JSON.stringify(DO)}: ${cM(MO)}`
            }));
            return 0 === DO.length ? "{}" : `{ ${DO.join(", ")} }`
          }
          return JSON.stringify(OO)
        }

        function JM(OO) {
          const DO = OO.map(cM),
            MO = `[${DO.join(", ")}]`;
          return MO.length <= 60 ? MO : `[\n${DO.map((OO=>`    ${OO},`)).join("\n")}\n]`
        }
        const BM = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function mM(OO) {
          let DO = "";
          for (let SO = 0; SO < OO.length; SO++) {
            const HO = OO[SO];
            if ("\\" === HO) {
              var MO;
              const TO = null !== (MO = OO[SO + 1]) && void 0 !== MO ? MO : "";
              DO += "'" === TO ? "'" : HO + TO, SO++
            } else if ('"' === HO) DO += '\\"';
            else {
              var TO;
              DO += null !== (TO = BM[HO]) && void 0 !== TO ? TO : HO
            }
          }
          return `"${DO}"`
        }

        function FM(OO) {
          if ("string" === typeof OO) return !0;
          if (!OO || "object" !== typeof OO || Array.isArray(OO)) return !1;
          const DO = OO;
          return "ProgressBar" === DO.type ? "number" === typeof DO.progress : "StyledKeyBinding" === DO.type ? jM.f.includes(DO.action) : "string" === typeof DO.icon || "string" === typeof DO.str || "string" === typeof DO.entityName || "string" === typeof DO.translationKey
        }

        function tM(OO) {
          let DO;
          try {
            DO = function(OO) {
              let DO = "",
                MO = "",
                TO = 0;
              const SO = () => {
                DO += MO.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), MO = ""
              };
              for (; TO < OO.length;) {
                const HO = OO.slice(TO).search(/["'`]|\/\//);
                if (-1 === HO) {
                  MO += OO.slice(TO);
                  break
                }
                MO += OO.slice(TO, TO + HO);
                const IO = TO + HO,
                  uO = OO[IO];
                if ("/" === uO) {
                  const DO = OO.indexOf("\n", IO);
                  TO = -1 === DO ? OO.length : DO;
                  continue
                }
                if (SO(), "`" === uO) throw new Error("Use quotes rather than template strings.");
                let kO = IO + 1;
                for (; kO < OO.length && OO[kO] !== uO;) kO += "\\" === OO[kO] ? 2 : 1;
                if (kO >= OO.length) throw new Error("A string is missing its closing quote.");
                const aO = OO.slice(IO + 1, kO);
                DO += mM(aO), TO = kO + 1
              }
              return SO(), JSON.parse(DO)
            }(OO.trim())
          } catch (TO) {
            return {
              parts: null,
              error: TO instanceof SyntaxError ? "This isn't a valid array yet." : TO.message
            }
          }
          if (!Array.isArray(DO)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const MO = DO.findIndex((OO => !FM(OO)));
          return -1 !== MO ? {
            parts: null,
            error: `Part ${MO+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: DO,
            error: null
          }
        }
        const oM = 1 / ZM.g.clientTicksPerSecond,
          vM = 700,
          VM = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          bM = {
            progressBar: AM.progressBar.kM,
            timedClick: AM.timedClick.icon,
            gravityBar: AM.gravityBar.icon,
            precisionBar: AM.precisionBar.icon,
            rhythmClick: AM.rhythmClick.icon
          };

        function GM(OO) {
          let {
            type: DO
          } = OO;
          const [MO, SO] = (0, TO.useState)("ready"), [IO, uO] = (0, TO.useState)(1), [kO, aO] = (0, TO.useState)(!0), QO = (0, TO.useRef)(null), LO = (0, TO.useRef)(null), gO = (0, TO.useRef)(null), zO = (0, TO.useRef)(new Set), PO = (0, TO.useRef)(!1), XO = bM[DO], pO = (0, TO.useMemo)((() => ({
            getState: () => {
              var OO, DO;
              return null !== (OO = null === (DO = gO.current) || void 0 === DO ? void 0 : DO.getState()) && void 0 !== OO ? OO : VM
            },
            onFrame: OO => (zO.current.add(OO), () => {
              zO.current.delete(OO)
            })
          })), []);
          (0, TO.useEffect)((() => {
            const OO = QO.current,
              DO = LO.current;
            if (!OO || !DO) return;
            const MO = new ResizeObserver((() => {
              uO(OO.clientWidth / Math.max(1, DO.offsetWidth))
            }));
            return MO.observe(OO), () => {
              MO.disconnect()
            }
          }), []), (0, TO.useEffect)((() => {
            var OO;
            if ("playing" !== MO) return;
            let TO = !1;
            const HO = new sM.d[DO](AM[DO], (OO => {
              TO = !0, aO(!1), SO(OO ? "succeeded" : "failed")
            }), (() => {}));
            gO.current = HO;
            let IO = 0,
              uO = performance.now(),
              kO = requestAnimationFrame((function OO(DO) {
                for (IO += Math.min(.25, (DO - uO) / 1e3), uO = DO; IO >= oM && !TO;) IO -= oM, HO.handleTick(oM);
                for (const MO of zO.current) MO();
                TO || (kO = requestAnimationFrame(OO))
              }));
            return null === (OO = QO.current) || void 0 === OO || OO.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(kO), HO.tearDown(), gO.current = null, PO.current = !1
            }
          }), [MO, DO]), (0, TO.useEffect)((() => {
            if (kO) return;
            const OO = setTimeout((() => {
              aO(!0)
            }), vM);
            return () => {
              clearTimeout(OO)
            }
          }), [kO]);
          const wO = OO => {
            var DO;
            "playing" === MO && PO.current !== OO && (PO.current = OO, null === (DO = gO.current) || void 0 === DO || DO.handleMouseInput(OO))
          };
          return (0, EO.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, EO.jsxs)("div", {
              ref: QO,
              className: HO()("DocsQteStage", {
                Playing: "playing" === MO
              }),
              tabIndex: "playing" === MO ? 0 : -1,
              role: "playing" === MO ? "button" : void 0,
              "aria-label": "playing" === MO ? `${DO} quick time event: click or press Space` : void 0,
              onPointerDown: OO => {
                0 === OO.button && wO(!0)
              },
              onPointerUp: () => {
                wO(!1)
              },
              onPointerLeave: () => {
                wO(!1)
              },
              onPointerCancel: () => {
                wO(!1)
              },
              onKeyDown: OO => {
                "playing" !== MO || " " !== OO.key && "Enter" !== OO.key || (OO.preventDefault(), wO(!0))
              },
              onKeyUp: OO => {
                "playing" !== MO || " " !== OO.key && "Enter" !== OO.key || wO(!1)
              },
              children: [(0, EO.jsx)("div", {
                ref: LO,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${IO})`
                },
                children: "playing" === MO && (0, EO.jsx)(UM.d.Provider, {
                  value: pO,
                  children: (0, EO.jsx)(KM.d, {
                    qte: {
                      type: DO,
                      parameters: AM[DO]
                    }
                  })
                })
              }), "playing" !== MO && (0, EO.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== MO && (0, EO.jsxs)("div", {
                  className: HO()("DocsQteResult", "succeeded" === MO ? "Succeeded" : "Failed"),
                  children: [(0, EO.jsx)(xO, {
                    name: "succeeded" === MO ? "check" : "cross",
                    isTinted: !0
                  }), (0, EO.jsx)("span", {
                    children: "succeeded" === MO ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, EO.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !kO,
                  onClick: () => {
                    SO("playing")
                  },
                  children: [(0, EO.jsx)(xO, {
                    name: "ready" === MO ? "play" : "replay"
                  }), (0, EO.jsx)("span", {
                    children: "ready" === MO ? `Try ${DO}` : "Play again"
                  })]
                })]
              })]
            }), XO && !eM(XO) && (0, EO.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, EO.jsx)("code", {
                children: XO
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function nM(OO) {
          let {
            level: DO,
            text: MO,
            anchor: TO,
            className: SO
          } = OO;
          const IO = `h${Math.min(DO,6)}`;
          return (0, EO.jsxs)(IO, {
                id: TO,
                className: HO()("DocsHeading", SO),
                children: [(0, EO.jsx)(gM, {
                      text: MO
                    }), (0, EO.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${TO}`,
                        "aria-label": `Link to ${MO.replace(/`/g,"")}`,children:"#"})]})}function OT(OO){let{items:DO,ordered:MO}=OO;const TO=MO?"ol":"ul";return(0,EO.jsx)(TO,{className:"DocsList",children:DO.map(((OO,DO)=>(0,EO.jsxs)("li",{children:[(0,EO.jsx)(gM,{text:OO.text}),OO.children.length>0&&(0,EO.jsx)(OT,{items:OO.children,ordered:MO})]},DO)))})}function DT(OO){const DO=OO[0],MO="paragraph"===(null===DO||void 0===DO?void 0:DO.kind)?DO.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(MO)?"warning":/^\*\*(tip|prefer)/.test(MO)?"tip":"note"}function MT(OO){let{block:DO}=OO;switch(DO.kind){case"heading":return(0,EO.jsx)(nM,{level:DO.level,text:DO.text,anchor:DO.anchor});case"paragraph":return(0,EO.jsx)("p",{children:(0,EO.jsx)(gM,{text:DO.text})});case"code":{const OO="ts"===DO.lang?function(OO){const DO=OO.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return DO&&Object.hasOwn(AM,DO[1])?DO[1]:null}(DO.code):null;return(0,EO.jsxs)(EO.Fragment,{children:[(0,EO.jsx)(iO,{code:DO.code,lang:DO.lang}),OO&&(0,EO.jsx)(GM,{type:OO})]})}case"table":return(0,EO.jsx)("div",{className:"DocsTableScroll",children:(0,EO.jsxs)("table",{className:"DocsTable",children:[(0,EO.jsx)("thead",{children:(0,EO.jsx)("tr",{children:DO.header.map(((OO,DO)=>(0,EO.jsx)("th",{children:(0,EO.jsx)(gM,{text:OO})},DO)))})}),(0,EO.jsx)("tbody",{children:DO.rows.map(((OO,DO)=>(0,EO.jsx)("tr",{children:OO.map(((OO,DO)=>(0,EO.jsx)("td",{children:(0,EO.jsx)(gM,{text:OO})},DO)))},DO)))})]})});case"list":return(0,EO.jsx)(OT,{items:DO.items,ordered:DO.ordered});case"quote":return(0,EO.jsx)("aside",{className:HO()("DocsCallout",DT(DO.blocks)),children:(0,EO.jsx)(TT,{blocks:DO.blocks})});case"image":return(0,EO.jsx)("img",{className:"DocsImage",src:DO.src,alt:DO.alt,loading:"lazy"});case"rule":return(0,EO.jsx)("hr",{className:"DocsRule"})}}function TT(OO){let{blocks:DO}=OO;return(0,EO.jsx)(EO.Fragment,{children:DO.map(((OO,DO)=>(0,EO.jsx)(MT,{block:OO},DO)))})}var ST=MO(7667),HT=MO(7670);function IT(OO){return"blocks"===OO||"items"===OO}const uT=new Map;function kT(OO){let DO=uT.get(OO);return DO||(DO=function(OO){const DO={entries:[],legend:[],notes:[],examples:[]};let MO=!1;for(const HO of OO.split(/\r?\n/).slice(1)){if(HO.startsWith("#")){const OO=HO.replace(/^# ?/,""),TO=OO.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);TO?DO.legend.push({code:TO[1],meaning:TO[2],usage:TO[3].trim()}):/^Examples:/.test(OO.trim())?MO=!0:MO&&OO.trim()?DO.examples.push(OO.trim()):OO.trim()&&!/^\s/.test(OO)&&DO.notes.push(OO.trim());continue}const OO=HO.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var TO,SO;OO&&DO.entries.push({name:OO[1],variants:null!==(TO=null===(SO=OO[2])||void 0===SO?void 0:SO.split(","))&&void 0!==TO?TO:[]})}return DO}("blocks"===OO?ST:HT),uT.set(OO,DO)),DO}function aT(OO){let{className:DO,value:MO,placeholder:TO,label:SO,onChange:HO,count:IO,children:uO}=OO;return(0,EO.jsxs)("div",{className:DO,children:[(0,EO.jsx)(xO,{name:"magnifying-glass"}),(0,EO.jsx)("input",{type:"search",value:MO,placeholder:TO,"aria-label":SO,onChange:OO=>{HO(OO.target.value)}}),uO,IO&&(0,EO.jsxs)("span",{className:"DocsFilterCount",children:[IO.visible," of ",IO.total]})]})}var QT=MO(1844);function LT(OO){const DO=OO.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return DO?DO[2]:null}function gT(OO){return"paragraph"===OO.kind&&""===OO.text.trim()}function zT(OO){const DO={name:OO.heading.text,description:[],params:[],returns:null};let MO="description";for(const SO of OO.blocks)if(!gT(SO))if("heading"===SO.kind&&/^Parameters:?$/.test(SO.text))MO="params";else if("heading"===SO.kind&&/^Returns:?$/.test(SO.text))MO="returns",DO.returns={type:"",description:[]};else if("params"!==MO||"table"!==SO.kind){if("returns"===MO&&"paragraph"===SO.kind&&""===DO.returns.type){const OO=LT(SO.text);if(null!==OO){DO.returns.type=OO.replaceAll("\\|","|");continue}}"returns"===MO?DO.returns.description.push(SO):DO.description.push(SO)}else for(const[OO,MO,HO]of SO.rows){var TO;DO.params.push({name:OO,type:null!==(TO=LT(MO))&&void 0!==TO?TO:MO,description:null!==HO&&void 0!==HO?HO:""})}return DO}const ET=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function PT(OO){return OO.filter((OO=>!gT(OO)))}const xT=/^[\w][\w .'&!:()-]*$/,XT=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function pT(OO){var DO;if("code"===OO.kind&&"text"===OO.lang){const DO=OO.code.split("\n").map((OO=>OO.trim())).filter(Boolean);return DO.length>0&&DO.every((OO=>xT.test(OO)))?DO.map((OO=>({name:OO}))):null}return"paragraph"===OO.kind&&XT.test(OO.text.trim())?[...OO.text.matchAll(/`([ ^ `]+)` / g)].flatMap((OO => OO[1].split(/,\s*/).map((OO => ({
                              name: OO.trim()
                            }))))): "table" === OO.kind && null !== (DO = OO.header[0]) && void 0 !== DO && DO.startsWith("Song") ? OO.rows.map((OO => {
                              let [DO, MO] = OO;
                              return {
                                name: DO.replace(/`/g, ""),
                                caption: MO
                              }
                            })) : null
                          }

                          function wT(OO) {
                            const DO = [];
                            for (const MO of OO) {
                              const OO = pT(MO),
                                TO = DO.at(-1),
                                SO = "table" === MO.kind;
                              OO ? "names" === (null === TO || void 0 === TO ? void 0 : TO.kind) && TO.isSongs === SO ? TO.names.push(...OO) : DO.push({
                                kind: "names",
                                names: OO,
                                isSongs: SO
                              }) : DO.push({
                                kind: "block",
                                block: MO
                              })
                            }
                            return DO
                          }
                          const CT = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function ZT(OO, DO) {
                            return `${CT[OO]}-${(0,YO.s)(DO)}`
                          }
                          const KT = new WeakMap;

                          function UT(OO, DO, MO) {
                            let TO = KT.get(DO);
                            if (!TO) {
                              TO = new Map;
                              const MO = new Set;
                              for (const SO of (0, YO.v)(DO)) {
                                const DO = wT(PT(SO.blocks)).map((DO => {
                                  if ("block" === DO.kind) return DO;
                                  return {
                                    kind: "names",
                                    names: DO.names.map((DO => {
                                      var TO, HO;
                                      const IO = ZT(OO, DO.name);
                                      let uO = IO;
                                      for (let OO = 2; MO.has(uO); OO++) uO = `${IO}-${OO}`;
                                      return MO.add(uO), {
                                        ...DO,
                                        anchor: uO,
                                        heading: null !== (TO = null === (HO = SO.heading) || void 0 === HO ? void 0 : HO.text) && void 0 !== TO ? TO : ""
                                      }
                                    })),
                                    isSongs: DO.isSongs
                                  }
                                }));
                                TO.set(SO.blocks, DO)
                              }
                              KT.set(DO, TO)
                            }
                            const SO = TO.get(MO);
                            if (!SO) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return SO
                          }
                          const sT = "/textures/docs/skinPreviews",
                            AT = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var RT = MO(3894),
                            jT = MO(3911);

                          function eT(OO) {
                            return Object.hasOwn(RT.f, OO) ? RT.f[OO] : null
                          }
                          const yT = {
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
                            blendMode: jT.h.Standard
                          };

                          function iT(OO, DO, MO) {
                            return DO + (MO - DO) * OO()
                          }

                          function YT(OO, DO, MO) {
                            return OO + (DO - OO) * MO
                          }

                          function WT(OO) {
                            return OO.length > 0 && "timeFraction" in OO[0]
                          }

                          function fT(OO, DO) {
                            if (0 === OO.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!WT(OO.colorGradients)) {
                              const MO = OO.colorGradients,
                                {
                                  color: TO
                                } = MO[Math.floor(DO() * MO.length) % MO.length];
                              return [{
                                at: 0,
                                colour: [TO[0] / 255, TO[1] / 255, TO[2] / 255, 1]
                              }]
                            }
                            return [...OO.colorGradients].sort(((OO, DO) => OO.timeFraction - DO.timeFraction)).map((OO => {
                              var MO, TO, SO;
                              const HO = OO.minColor,
                                IO = null !== (MO = OO.maxColor) && void 0 !== MO ? MO : HO,
                                uO = DO(),
                                kO = [YT(HO[0], IO[0], uO) / 255, YT(HO[1], IO[1], uO) / 255, YT(HO[2], IO[2], uO) / 255, YT(null !== (TO = HO[3]) && void 0 !== TO ? TO : 1, null !== (SO = IO[3]) && void 0 !== SO ? SO : 1, uO)];
                              return {
                                at: OO.timeFraction,
                                colour: kO
                              }
                            }))
                          }

                          function NT(OO, DO, MO, TO) {
                            const SO = iT(TO, OO.minEmitPower, OO.maxEmitPower),
                              HO = DO => iT(TO, Math.min(OO.dir1[DO], OO.dir2[DO]), Math.max(OO.dir1[DO], OO.dir2[DO])) * SO,
                              IO = [...OO.velocityGradients].sort(((OO, DO) => OO.timeFraction - DO.timeFraction)).map((OO => ({
                                at: OO.timeFraction,
                                factor: iT(TO, OO.factor, OO.factor2)
                              })));
                            return {
                              pos: [iT(TO, DO[0], MO[0]), iT(TO, DO[1], MO[1]), iT(TO, DO[2], MO[2])],
                              dir: [HO(0), HO(1), HO(2)],
                              age: 0,
                              life: iT(TO, OO.minLifeTime, OO.maxLifeTime),
                              size: iT(TO, OO.minSize, OO.maxSize),
                              colours: fT(OO, TO),
                              velocityFactors: IO
                            }
                          }

                          function lT(OO, DO, MO, TO) {
                            if (DO < OO[0].at) return MO(Math.min(1, OO.length - 1));
                            for (let SO = 0; SO < OO.length - 1; SO++)
                              if (DO <= OO[SO + 1].at) {
                                const HO = OO[SO + 1].at - OO[SO].at;
                                return TO(MO(SO), MO(SO + 1), HO > 0 ? (DO - OO[SO].at) / HO : 1)
                              } return MO(OO.length - 1)
                          }

                          function dT(OO) {
                            return lT(OO.colours, OO.age / OO.life, (DO => OO.colours[DO].colour), ((OO, DO, MO) => [YT(OO[0], DO[0], MO), YT(OO[1], DO[1], MO), YT(OO[2], DO[2], MO), YT(OO[3], DO[3], MO)]))
                          }

                          function qT(OO, DO, MO) {
                            if (OO.age += MO, OO.age >= OO.life) return !1;
                            const TO = function(OO) {
                              return 0 === OO.velocityFactors.length ? 1 : lT(OO.velocityFactors, OO.age / OO.life, (DO => OO.velocityFactors[DO].factor), YT)
                            }(OO) * MO;
                            for (let HO = 0; HO < 3; HO++) {
                              var SO;
                              OO.pos[HO] += OO.dir[HO] * TO, OO.dir[HO] += (null !== (SO = DO[HO]) && void 0 !== SO ? SO : 0) * MO
                            }
                            return !0
                          }

                          function hT(OO) {
                            return String(Math.round(1e6 * OO) / 1e6)
                          }

                          function rT(OO) {
                            return `[${OO.map(hT).join(", ")}]`
                          }

                          function cT(OO, DO) {
                            const MO = `${DO}    `;
                            return `[\n${(WT(OO)?OO.map((OO=>{const DO=[`${MO}    timeFraction: ${hT(OO.timeFraction)},`,`${MO}    minColor: ${rT(OO.minColor)},`];return OO.maxColor&&DO.push(`${MO}    maxColor: ${rT(OO.maxColor)},`),`${MO}{\n${DO.join("\n")}\n${MO}},`})):OO.map((OO=>`
                            $ {
                              MO
                            } {
                              color: $ {
                                rT(OO.color)
                              }
                            }, `))).join("\n")}\n${DO}]`
                          }
                          const JT = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            BT = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const mT = .6;

                          function FT(OO, DO) {
                            return `${DO?"song":"sound"}:${OO}`
                          }
                          let tT = {
                              track: null,
                              volume: mT
                            },
                            oT = null,
                            vT = 0,
                            VT = 0;
                          const bT = new Set;

                          function GT(OO) {
                            tT = {
                              ...tT,
                              ...OO
                            }, bT.forEach((OO => {
                              OO()
                            }))
                          }

                          function nT(OO) {
                            tT.track && GT({
                              track: {
                                ...tT.track,
                                ...OO
                              }
                            })
                          }

                          function OS(OO) {
                            const [DO, MO] = (0, TO.useState)((() => OO(tT))), SO = (0, TO.useRef)(OO);
                            return SO.current = OO, (0, TO.useEffect)((() => {
                              const OO = () => {
                                MO((() => SO.current(tT)))
                              };
                              return bT.add(OO), OO(), () => {
                                bT.delete(OO)
                              }
                            }), []), DO
                          }

                          function DS() {
                            vT++;
                            const OO = oT;
                            oT = null, null === OO || void 0 === OO || OO.stop()
                          }

                          function MS(OO, DO) {
                            let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            DS();
                            const SO = vT,
                              {
                                track: HO
                              } = tT,
                              IO = HO && HO.name === OO && HO.isSong === DO ? HO.duration : 0;
                            VT = TO, GT({
                              track: {
                                name: OO,
                                isSong: DO,
                                status: "loading",
                                duration: IO
                              }
                            }), Promise.all([MO.e(262), MO.e(339)]).then((() => MO(42715))).then((MO => {
                              let {
                                playDocsSound: HO
                              } = MO;
                              SO === vT && (oT = HO(OO, DO, tT.volume, TO, {
                                onPlay: OO => {
                                  SO === vT && nT({
                                    status: "playing",
                                    duration: OO
                                  })
                                },
                                onEnd: OO => {
                                  var DO, MO;
                                  SO === vT && (oT = null, OO ? GT({
                                    track: null
                                  }) : (VT = null !== (DO = null === (MO = tT.track) || void 0 === MO ? void 0 : MO.duration) && void 0 !== DO ? DO : 0, nT({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((DO => {
                              console.error(`Could not play docs sound ${OO}`, DO), SO === vT && GT({
                                track: null
                              })
                            }))
                          }

                          function TS() {
                            const {
                              track: OO
                            } = tT;
                            if (!OO) return;
                            if ("playing" === OO.status && oT) return VT = oT.gC(), oT.pause(), void nT({
                              status: "paused"
                            });
                            if ("loading" === OO.status) return DS(), void nT({
                              status: "paused"
                            });
                            if (oT) return void oT.resume();
                            const DO = OO.duration > 0 && VT >= OO.duration - .05;
                            MS(OO.name, OO.isSong, DO ? 0 : VT)
                          }

                          function SS() {
                            var OO;
                            return oT && "playing" === (null === (OO = tT.track) || void 0 === OO ? void 0 : OO.status) ? oT.gC() : VT
                          }

                          function HS(OO) {
                            var DO;
                            null === (DO = oT) || void 0 === DO || DO.setVolume(OO), GT({
                              volume: OO
                            })
                          }

                          function IS() {
                            DS(), VT = 0, GT({
                              track: null
                            })
                          }
                          var uS = MO(7753);
                          const kS = (0, TO.createContext)(null),
                            aS = 24,
                            QS = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function LS(OO, DO) {
                            const MO = "skins" === OO ? function(OO, DO) {
                              const MO = AT.find((DO => OO.startsWith(DO.heading)));
                              return MO ? function(OO, DO) {
                                return `${OO}-${DO}`
                              }(MO.prefix, DO) : null
                            }(DO.heading, DO.name) : null;
                            return null === MO ? null : `${sT}/${MO}.webp`
                          }

                          function gS(OO) {
                            let {
                              kind: DO,
                              entry: MO,
                              assets: SO,
                              renderedUrl: IO
                            } = OO;
                            const {
                              name: uO
                            } = MO, [kO, aO] = (0, TO.useState)(!1);
                            if ("icons" === DO && eM(uO)) return (0, EO.jsx)(QT.b, {
                              className: "DocsTileIcon",
                              name: uO
                            });
                            let QO = null;
                            var LO;
                            if ("icons" === DO) QO = null !== (LO = null === SO || void 0 === SO ? void 0 : SO.getIngameIconUrl(uO)) && void 0 !== LO ? LO : null;
                            else if ("particles" === DO) {
                              var gO, zO, PO;
                              QO = null !== (gO = null === SO || void 0 === SO ? void 0 : SO.getParticleTextureUrl(null !== (zO = null === (PO = eT(uO)) || void 0 === PO ? void 0 : PO.texture) && void 0 !== zO ? zO : uO)) && void 0 !== gO ? gO : null
                            } else "skins" === DO && (QO = null !== IO && void 0 !== IO ? IO : QS.test(uO) ? `/textures/charSkins/previews/${uO}_preview.png` : null);
                            return !QO || kO ? (0, EO.jsx)(xO, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === DO ? "person" : "image"
                            }) : (0, EO.jsx)("img", {
                              className: HO()("DocsTileImage", {
                                Pixelated: "skins" !== DO
                              }),
                              src: QO,
                              srcSet: QO === IO ? `${QO} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${QO}`), aO(!0)
                              }
                            })
                          }

                          function zS(OO) {
                            let {
                              entry: DO,
                              isSong: MO
                            } = OO;
                            const TO = OS((OO => {
                                let {
                                  track: TO
                                } = OO;
                                return (null === TO || void 0 === TO ? void 0 : TO.name) === DO.name && TO.isSong === MO ? TO.status : null
                              })),
                              SO = null !== TO && "paused" !== TO;
                            return (0, EO.jsxs)("button", {
                              type: "button",
                              id: DO.anchor,
                              className: HO()("DocsSoundTile", {
                                Playing: SO
                              }),
                              "data-docs-track": FT(DO.name, MO),
                              "aria-label": SO ? `Pause ${DO.name}` : `Play ${DO.name}`,
                              onClick: () => {
                                null !== TO ? TS() : MS(DO.name, MO)
                              },
                              children: [(0, EO.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, EO.jsx)(xO, {
                                  name: SO ? "pause" : "play"
                                })
                              }), (0, EO.jsx)("code", {
                                className: "DocsSoundName",
                                children: DO.name
                              }), DO.caption && (0, EO.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: DO.caption
                              })]
                            })
                          }

                          function ES(OO) {
                            let {
                              kind: DO,
                              names: MO,
                              isSongs: SO
                            } = OO;
                            const IO = (0, uS.b)(),
                              [uO, kO] = pO(),
                              aO = !1 === (null === uO || void 0 === uO ? void 0 : uO.failed) ? uO.text : null,
                              QO = (0, TO.useContext)(kS),
                              [LO, gO] = (0, TO.useState)(""),
                              zO = LO.trim().toLowerCase(),
                              PO = zO ? MO.filter((OO => OO.name.toLowerCase().includes(zO))) : MO;
                            return (0, EO.jsxs)("div", {
                              className: "DocsGallery",
                              children: [MO.length > aS && (0, EO.jsx)(aT, {
                                className: "DocsGalleryFilter",
                                value: LO,
                                placeholder: `Filter ${MO.length} names\u2026`,
                                label: "Filter names",
                                onChange: gO,
                                count: zO ? {
                                  visible: PO.length,
                                  total: MO.length
                                } : null
                              }), (0, EO.jsx)("div", {
                                className: HO()("DocsGalleryGrid", `Kind-${DO}`, {
                                  Songs: SO
                                }),
                                children: PO.map((OO => {
                                  if ("sounds" === DO) return (0, EO.jsx)(zS, {
                                    entry: OO,
                                    isSong: SO
                                  }, OO.anchor);
                                  if (QO && "particles" === DO && eT(OO.name)) return (0, EO.jsxs)("button", {
                                    type: "button",
                                    id: OO.anchor,
                                    className: HO()("DocsTile Previewable", {
                                      Copied: aO === OO.name
                                    }),
                                    title: `Play "${OO.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      QO(OO.name), kO(OO.name)
                                    },
                                    children: [(0, EO.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, EO.jsx)(gS, {
                                        kind: DO,
                                        entry: OO,
                                        assets: IO,
                                        renderedUrl: null
                                      }), (0, EO.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, EO.jsx)(xO, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, EO.jsx)("span", {
                                      className: "DocsTileName",
                                      children: aO === OO.name ? "Copied!" : OO.name
                                    })]
                                  }, OO.anchor);
                                  const MO = LS(DO, OO);
                                  return (0, EO.jsxs)("button", {
                                    type: "button",
                                    id: OO.anchor,
                                    className: HO()("DocsTile", {
                                      Copied: aO === OO.name
                                    }),
                                    title: `Copy "${OO.name}"`,
                                    onClick: () => {
                                      kO(OO.name)
                                    },
                                    children: [(0, EO.jsx)("span", {
                                      className: HO()("DocsTilePreview", {
                                        Rendered: null !== MO
                                      }),
                                      children: (0, EO.jsx)(gS, {
                                        kind: DO,
                                        entry: OO,
                                        assets: IO,
                                        renderedUrl: MO
                                      })
                                    }), (0, EO.jsx)("span", {
                                      className: "DocsTileName",
                                      children: aO === OO.name ? "Copied!" : OO.name
                                    })]
                                  }, OO.anchor)
                                }))
                              })]
                            })
                          }

                          function PS(OO) {
                            let {
                              kind: DO,
                              content: MO,
                              blocks: TO
                            } = OO;
                            return (0, EO.jsx)(EO.Fragment, {
                              children: UT(DO, MO, TO).map(((OO, MO) => "block" === OO.kind ? (0, EO.jsx)(MT, {
                                block: OO.block
                              }, MO) : (0, EO.jsx)(ES, {
                                kind: DO,
                                names: OO.names,
                                isSongs: OO.isSongs
                              }, MO)))
                            })
                          }
                          const xS = [{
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

                          function XS(OO) {
                            let {
                              cards: DO = xS,
                              label: MO = "Start here"
                            } = OO;
                            const SO = (0, TO.useContext)(MM);
                            return (0, EO.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": MO,
                              children: DO.map((OO => {
                                let {
                                  pageId: DO,
                                  countNoun: MO
                                } = OO;
                                const TO = AD(DO);
                                return (0, EO.jsxs)(IO.d, {
                                  to: YD(SO, TO),
                                  className: "DocsLandingCard",
                                  children: [(0, EO.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, EO.jsx)(xO, {
                                      name: TO.icon
                                    })
                                  }), (0, EO.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [TO.title, TO.badge && (0, EO.jsx)(CM, {
                                      label: TO.badge.label
                                    })]
                                  }), (0, EO.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: TO.summary
                                  }), MO && (0, EO.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [jD(TO).sections.length, " ", MO]
                                  })]
                                }, DO)
                              }))
                            })
                          }

                          function pS(OO, DO, MO) {
                            const SO = (0, uO.s)(),
                              [HO, IO] = (0, TO.useState)(""),
                              [kO, aO] = (0, TO.useState)(null),
                              QO = (0, TO.useRef)(null);
                            return (0, TO.useEffect)((() => {
                              const TO = (0, YO.r)(SO.hash),
                                HO = OO.find((OO => DO(OO) === TO));
                              if (void 0 !== HO) QO.current = HO, IO(HO), null === MO || void 0 === MO || MO(), aO(HO);
                              else if (null !== QO.current) {
                                const OO = QO.current;
                                QO.current = null, IO((DO => DO === OO ? "" : DO)), aO(null)
                              }
                            }), [OO, DO, MO, SO.hash, SO.key]), (0, TO.useEffect)((() => {
                              var OO;
                              null !== kO && (null === (OO = document.getElementById(DO(kO))) || void 0 === OO || OO.scrollIntoView({
                                block: "center"
                              }))
                            }), [DO, kO]), {
                              filter: HO,
                              setFilter: IO,
                              targetName: kO
                            }
                          }
                          const wS = 240;

                          function CS(OO) {
                            let {
                              faces: DO
                            } = OO;
                            return (0, EO.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, EO.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${DO.top}")`
                                }
                              }), (0, EO.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${DO.left}")`
                                }
                              }), (0, EO.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${DO.right}")`
                                }
                              })]
                            })
                          }

                          function ZS(OO) {
                            let {
                              src: DO
                            } = OO;
                            const [MO, SO] = (0, TO.useState)(!1);
                            return MO ? null : (0, EO.jsx)("img", {
                              src: DO,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${DO}`), SO(!0)
                              }
                            })
                          }

                          function KS(OO) {
                            let {
                              kind: DO
                            } = OO;
                            const MO = kT(DO),
                              SO = (0, uS.b)(),
                              [IO, uO] = (0, TO.useState)(null),
                              [kO, aO] = (0, TO.useState)(wS),
                              QO = (0, TO.useMemo)((() => MO.entries.map((OO => OO.name))), [MO]),
                              LO = (0, TO.useCallback)((OO => ZT(DO, OO)), [DO]),
                              gO = (0, TO.useCallback)((() => {
                                uO(null)
                              }), []),
                              {
                                filter: zO,
                                setFilter: PO,
                                targetName: XO
                              } = pS(QO, LO, gO),
                              pO = zO.trim().toLowerCase(),
                              CO = MO.entries.filter((OO => (!pO || OO.name.toLowerCase().includes(pO)) && (!IO || OO.variants.includes(IO))));
                            return (0, EO.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [MO.notes.length > 0 && (0, EO.jsx)("div", {
                                className: "DocsProse",
                                children: MO.notes.map((OO => (0, EO.jsx)("p", {
                                  children: OO
                                }, OO)))
                              }), MO.legend.length > 0 && (0, EO.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, EO.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, EO.jsx)("thead", {
                                    children: (0, EO.jsxs)("tr", {
                                      children: [(0, EO.jsx)("th", {
                                        children: "Code"
                                      }), (0, EO.jsx)("th", {
                                        children: "Variant"
                                      }), (0, EO.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, EO.jsx)("tbody", {
                                    children: MO.legend.map((OO => (0, EO.jsxs)("tr", {
                                      children: [(0, EO.jsx)("td", {
                                        children: (0, EO.jsx)("button", {
                                          type: "button",
                                          className: HO()("DocsVariantChip", {
                                            Active: IO === OO.code
                                          }),
                                          "aria-pressed": IO === OO.code,
                                          title: `Show only ${DO} with ${OO.meaning} variants`,
                                          onClick: () => {
                                            uO(IO === OO.code ? null : OO.code)
                                          },
                                          children: OO.code
                                        })
                                      }), (0, EO.jsx)("td", {
                                        children: OO.meaning
                                      }), (0, EO.jsx)("td", {
                                        children: (0, EO.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: OO.usage
                                        })
                                      })]
                                    }, OO.code)))
                                  })]
                                })
                              }), MO.examples.length > 0 && (0, EO.jsx)(iO, {
                                lang: "text",
                                code: MO.examples.join("\n")
                              }), (0, EO.jsx)(aT, {
                                className: "DocsFilterBar",
                                value: zO,
                                placeholder: `Search ${MO.entries.length} ${DO}\u2026`,
                                label: `Search ${DO}`,
                                onChange: OO => {
                                  PO(OO), aO(wS)
                                },
                                count: pO || IO ? {
                                  visible: CO.length,
                                  total: MO.entries.length
                                } : null,
                                children: IO && (0, EO.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    uO(null)
                                  },
                                  children: [IO, " ", (0, EO.jsx)(xO, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, EO.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: CO.slice(0, kO).map((OO => {
                                  const MO = "blocks" === DO ? null === SO || void 0 === SO ? void 0 : SO.getBlockFaces(OO.name) : null,
                                    TO = SO && !MO ? SO.getItemTextureUrl(OO.name) : null;
                                  return (0, EO.jsxs)("div", {
                                    id: ZT(DO, OO.name),
                                    className: HO()("DocsCatalogueTile", {
                                      Linked: OO.name === XO
                                    }),
                                    children: [(0, EO.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [MO && (0, EO.jsx)(CS, {
                                        faces: MO
                                      }), TO && (0, EO.jsx)(ZS, {
                                        src: TO
                                      })]
                                    }), (0, EO.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: OO.name
                                    }), OO.variants.length > 0 && (0, EO.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: OO.variants.map((OO => (0, EO.jsx)("span", {
                                        children: OO
                                      }, OO)))
                                    }), (0, EO.jsx)(wO, {
                                      text: OO.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, OO.name)
                                }))
                              }), CO.length > kO && (0, EO.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  aO(CO.length)
                                },
                                children: ["Show all ", CO.length]
                              }), 0 === CO.length && (0, EO.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", DO, " match."]
                              })]
                            })
                          }
                          var US = MO(2085),
                            sS = MO(714);
                          const AS = .95 * US.c;

                          function RS(OO) {
                            return /^\s*```/.test(OO)
                          }

                          function jS(OO, DO) {
                            const MO = [
                              []
                            ];
                            let TO = !1;
                            for (const SO of OO.split("\n")) !TO && DO(SO) && MO.at(-1).length > 0 && MO.push([]), RS(SO) && (TO = !TO), MO.at(-1).push(SO);
                            return MO.map((OO => OO.join("\n").trim())).filter(Boolean)
                          }

                          function eS(OO, DO) {
                            const MO = `${"#".repeat(DO)} `,
                              TO = [];
                            let SO = !1;
                            for (const HO of OO.split("\n")) RS(HO) ? SO = !SO : !SO && HO.startsWith(MO) && TO.push(HO.slice(MO.length).trim());
                            return TO
                          }

                          function yS(OO) {
                            const DO = OO.markdown.replace(/^\s*# .*\n/, "").trim();
                            return OO.badge ? `${OO.badge.note}\n\n${DO}` : DO
                          }

                          function iS(OO) {
                            return OO.badge ? `${OO.title} (${OO.badge.label})` : OO.title
                          }
                          class YS {
                            constructor(OO, DO) {
                              this.origin = DO, this.pages = void 0, this.partPaths = new Map;
                              const MO = OO.map((OO => {
                                const DO = DO => this.resolveLinks(OO, DO).length,
                                  MO = function(OO, DO) {
                                    const MO = OO.map((OO => DO(OO.markdown) + 2)),
                                      TO = MO.reduce(((OO, DO) => OO + DO), 0),
                                      SO = TO / Math.ceil(TO / AS),
                                      HO = [];
                                    let IO = 0;
                                    return OO.forEach(((OO, DO) => {
                                      const TO = MO[DO];
                                      (0 === HO.length || IO + TO > AS || IO + TO / 2 > SO) && (HO.push([]), IO = 0), HO.at(-1).push(OO), IO += TO
                                    })), HO
                                  }(function(OO, DO) {
                                    return jS(OO, (OO => OO.startsWith("## "))).flatMap((OO => {
                                      var MO;
                                      const TO = null !== (MO = eS(OO, 2)[0]) && void 0 !== MO ? MO : "";
                                      if (DO(OO) <= AS) return [{
                                        markdown: OO,
                                        section: TO
                                      }];
                                      let SO = !1,
                                        HO = "";
                                      return jS(OO, (OO => {
                                        const DO = SO && "" !== OO.trim();
                                        return SO = "" === OO.trim(), DO
                                      })).map((OO => {
                                        var DO;
                                        const MO = eS(OO, 3),
                                          SO = OO.startsWith("### ") ? MO[0] : HO;
                                        return HO = null !== (DO = MO.at(-1)) && void 0 !== DO ? DO : HO, {
                                          markdown: OO,
                                          section: TO || SO
                                        }
                                      }))
                                    }))
                                  }(yS(OO), DO), DO);
                                return {
                                  page: OO,
                                  groups: MO.length > 1 ? MO : []
                                }
                              }));
                              for (const {
                                  page: TO,
                                  groups: SO
                                }
                                of MO) SO.forEach(((OO, DO) => {
                                const MO = (0, US.s)(TO.slug, DO);
                                for (const SO of OO.flatMap((OO => [...eS(OO.markdown, 2), ...eS(OO.markdown, 3)]))) {
                                  const OO = `${TO.id}#${(0,YO.s)(SO)}`;
                                  this.partPaths.has(OO) || this.partPaths.set(OO, MO)
                                }
                              }));
                              this.pages = MO.map((OO => {
                                let {
                                  page: DO,
                                  groups: MO
                                } = OO;
                                return {
                                  page: DO,
                                  path: (0, US.r)(DO.slug),
                                  markdown: `# ${iS(DO)}\n\n${this.resolveLinks(DO,yS(DO))}\n`,
                                  parts: MO.map(((OO, TO) => this.renderPart(DO, OO, TO, MO.length)))
                                }
                              }))
                            }
                            url(OO) {
                              return `${this.origin}${OO}`
                            }
                            getPage(OO) {
                              return this.pages.find((DO => DO.page.id === OO))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((OO => (OO.parts.length > 0 ? OO.parts : [{
                                path: OO.path,
                                label: "",
                                markdown: OO.markdown
                              }]).filter((OO => OO.markdown.length > US.c))))
                            }
                            markdownUrl(OO, DO) {
                              const MO = DO && this.partPaths.get(`${OO.id}#${DO}`) || (0, US.r)(OO.slug);
                              return this.url(DO ? `${MO}#${DO}` : MO)
                            }
                            resolveLinks(OO, DO) {
                              return DO.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((DO, MO) => {
                                var TO;
                                if (MO.startsWith("/")) return `](${this.url(MO)})`;
                                const SO = null !== (TO = yD(MO)) && void 0 !== TO ? TO : this.samePageTarget(OO, MO);
                                return SO ? `](${this.markdownUrl(SO.page,SO.anchor)})` : DO
                              }))
                            }
                            samePageTarget(OO, DO) {
                              const MO = (0, YO.s)(DO.slice(1));
                              return eD(OO, MO) ? {
                                page: OO,
                                anchor: MO
                              } : null
                            }
                            renderPart(OO, DO, MO, TO) {
                              const SO = function(OO) {
                                  const DO = OO.map((OO => OO.section)).filter(Boolean);
                                  if (0 === DO.length) return "";
                                  const MO = DO[0],
                                    TO = DO.at(-1);
                                  return MO === TO ? MO : `${MO} to ${TO}`
                                }(DO),
                                HO = DO.map((OO => OO.markdown)).join("\n\n"),
                                IO = SO ? `It covers ${SO}. ` : "",
                                uO = `Part ${MO+1} of ${TO} of [${iS(OO)}](${this.url((0,US.r)(OO.slug))}). ${IO}[llms.txt](${this.url(US.e)}) lists every part.`;
                              return {
                                path: (0, US.s)(OO.slug, MO),
                                label: SO,
                                markdown: `# ${iS(OO)}, part ${MO+1} of ${TO}\n\n${uO}\n\n${this.resolveLinks(OO,HO)}\n`
                              }
                            }
                            llmsTxt(OO) {
                              const DO = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${WS(US.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const MO of sD) {
                                DO.push("", `## ${MO.title}`, "");
                                for (const OO of MO.pageIds) {
                                  const MO = this.getPage(OO),
                                    {
                                      page: TO,
                                      parts: SO
                                    } = MO,
                                    HO = `About ${WS(MO.markdown.length)} tokens${SO.length>0?`, in ${SO.length} parts:`:"."}`;
                                  DO.push(`- [${iS(TO)}](${this.url(MO.path)}): ${TO.summary} ${HO}`), SO.forEach(((OO, MO) => {
                                    DO.push(`  - [Part ${MO+1}${OO.label?`: ${OO.label}`:""}](${this.url(OO.path)})`)
                                  }))
                                }
                              }
                              return DO.push("", "## Optional", "", `- [Every page in one file](${this.url(US.d)}): About ${WS(OO.length)} tokens, for a model with a large context window.`, ""), DO.join("\n")
                            }
                            llmsFullTxt() {
                              return sD.flatMap((OO => OO.pageIds.map((OO => this.getPage(OO).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const OO = this.llmsFullTxt(),
                                DO = this.llmsTxt(OO),
                                MO = new Map([
                                  [US.l, DO],
                                  [US.e, DO],
                                  [US.d, OO]
                                ]);
                              for (const TO of this.pages) {
                                MO.set(TO.path, TO.markdown);
                                for (const OO of TO.parts) MO.set(OO.path, OO.markdown)
                              }
                              return MO
                            }
                          }

                          function WS(OO) {
                            return `${Math.max(1,Math.round(OO/4e3))}K`
                          }
                          let fS = null;

                          function NS() {
                            return fS ??= new YS(UD, sS.d), fS
                          }
                          var lS = MO(7757);
                          const dS = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: lS.i
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: ID,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${US.h} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function qS(OO, DO) {
                            const MO = new Set;
                            return sD.flatMap((TO => {
                              if (TO.section === OO) return [{
                                key: TO.title,
                                title: TO.title,
                                links: TO.pageIds.map((OO => ({
                                  pageId: OO
                                })))
                              }];
                              const SO = dS[TO.section];
                              return MO.has(TO.section) || DO && !SO.inStudio ? [] : (MO.add(TO.section), [{
                                key: TO.section,
                                title: SO.groupTitle,
                                links: [{
                                  pageId: SO.landingPageId,
                                  label: SO.linkTitle
                                }]
                              }])
                            }))
                          }
                          const hS = [lS.f, lS.l];

                          function rS(OO) {
                            return NS().getPage(OO.id).parts.length > 0 ? `Read ${US.h}, then the parts of ${dS[OO.section].promptOwner} ${OO.title} page it lists, so I can ask questions about it.` : `Read ${sS.d}${(0,US.r)(OO.slug)} so I can ask questions about it. ${dS[OO.section].promptIndex}`
                          }

                          function cS(OO) {
                            let {
                              page: DO
                            } = OO;
                            const [MO, TO] = pO();
                            return (0, EO.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, EO.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  TO(NS().getPage(DO.id).markdown)
                                },
                                children: [(0, EO.jsx)(xO, {
                                  name: !1 === (null === MO || void 0 === MO ? void 0 : MO.failed) ? "check" : "copy"
                                }), (0, EO.jsx)("span", {
                                  children: MO ? MO.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), hS.map((OO => (0, EO.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, lS.d)(OO, rS(DO)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, EO.jsx)(xO, {
                                  name: "external-link"
                                }), (0, EO.jsxs)("span", {
                                  children: ["Open in ", OO.name]
                                })]
                              }, OO.name)))]
                            })
                          }
                          var JS = MO(7765);

                          function BS(OO) {
                            let {
                              label: DO,
                              min: MO,
                              max: TO,
                              step: SO,
                              low: HO,
                              high: IO,
                              onChange: uO
                            } = OO;
                            return (0, EO.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, EO.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, EO.jsx)("span", {
                                  children: DO
                                }), (0, EO.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: HO === IO ? HO : `${HO}\u2013${IO}`
                                })]
                              }), (0, EO.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, EO.jsx)("input", {
                                  type: "range",
                                  min: MO,
                                  max: TO,
                                  step: SO,
                                  value: Math.min(TO, HO),
                                  "aria-label": `Minimum ${DO.toLowerCase()}`,
                                  onChange: OO => {
                                    const DO = Number(OO.target.value);
                                    uO(DO, Math.max(DO, IO))
                                  }
                                }), (0, EO.jsx)("input", {
                                  type: "range",
                                  min: MO,
                                  max: TO,
                                  step: SO,
                                  value: Math.min(TO, IO),
                                  "aria-label": `Maximum ${DO.toLowerCase()}`,
                                  onChange: OO => {
                                    const DO = Number(OO.target.value);
                                    uO(Math.min(DO, HO), DO)
                                  }
                                })]
                              })]
                            })
                          }

                          function mS(OO) {
                            let {
                              label: DO,
                              min: MO,
                              max: TO,
                              step: SO,
                              value: HO,
                              onChange: IO,
                              format: uO = String
                            } = OO;
                            return (0, EO.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, EO.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, EO.jsx)("span", {
                                  children: DO
                                }), (0, EO.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: uO(HO)
                                })]
                              }), (0, EO.jsx)("input", {
                                type: "range",
                                min: MO,
                                max: TO,
                                step: SO,
                                value: Math.min(TO, Math.max(MO, HO)),
                                "aria-label": DO,
                                onChange: OO => {
                                  IO(Number(OO.target.value))
                                }
                              })]
                            })
                          }

                          function FS(OO) {
                            let {
                              opts: DO,
                              onChange: MO
                            } = OO;
                            const TO = DO.colorGradients;
                            if (!WT(TO)) return (0, EO.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, EO.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, EO.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, EO.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: TO.map(((OO, DO) => (0, EO.jsx)("input", {
                                  type: "color",
                                  value: (0, JS.d)(OO.color),
                                  "aria-label": `Colour ${DO+1}`,
                                  onChange: OO => {
                                    const SO = [...TO];
                                    SO[DO] = {
                                      color: (0, JS.b)(OO.target.value)
                                    }, MO(SO)
                                  }
                                }, DO)))
                              })]
                            });
                            const SO = (OO, DO) => {
                              const SO = [...TO];
                              SO[OO] = DO, MO(SO)
                            };
                            return (0, EO.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, EO.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, EO.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, EO.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), TO.map(((OO, DO) => {
                                var MO;
                                const TO = null !== (MO = OO.maxColor) && void 0 !== MO ? MO : OO.minColor;
                                return (0, EO.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, EO.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * OO.timeFraction), "%"]
                                  }), (0, EO.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,JS.d)(OO.minColor)}, ${(0,JS.d)(TO)})`
                                    }
                                  }), (0, EO.jsx)("input", {
                                    type: "color",
                                    value: (0, JS.d)(OO.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*OO.timeFraction)}%`,
                                    onChange: MO => {
                                      SO(DO, {
                                        ...OO,
                                        minColor: [...(0, JS.b)(MO.target.value), OO.minColor[3]]
                                      })
                                    }
                                  }), (0, EO.jsx)("input", {
                                    type: "color",
                                    value: (0, JS.d)(TO),
                                    "aria-label": `Maximum colour at ${Math.round(100*OO.timeFraction)}%`,
                                    onChange: MO => {
                                      SO(DO, {
                                        ...OO,
                                        maxColor: [...(0, JS.b)(MO.target.value), TO[3]]
                                      })
                                    }
                                  })]
                                }, DO)
                              }))]
                            })
                          }
                          const tS = [-.5, -.5, -.5],
                            oS = [.5, .5, .5],
                            vS = [0, 1, 2, 3, 4, 5, 6, 7].map((OO => [1 & OO ? oS[0] : tS[0], 2 & OO ? oS[1] : tS[1], 4 & OO ? oS[2] : tS[2]]));class VS {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(OO, DO, MO, TO) {
                              const SO = Math.round(31 * DO),
                                HO = Math.round(31 * MO),
                                IO = Math.round(31 * TO),
                                uO = `${SO}|${HO}|${IO}`;
                              let kO = this.tints.get(OO);
                              (!kO || kO.size > 2e3) && (kO = new Map, this.tints.set(OO, kO));
                              let aO = kO.get(uO);
                              if (aO) return aO;
                              aO = document.createElement("canvas"), aO.width = OO.naturalWidth || 16, aO.height = OO.naturalHeight || 16;
                              const QO = aO.getContext("2d");
                              return QO ? (QO.imageSmoothingEnabled = !1, QO.drawImage(OO, 0, 0, aO.width, aO.height), QO.globalCompositeOperation = "multiply", QO.fillStyle = `rgb(${SO/31*255}, ${HO/31*255}, ${IO/31*255})`, QO.fillRect(0, 0, aO.width, aO.height), QO.globalCompositeOperation = "destination-in", QO.drawImage(OO, 0, 0, aO.width, aO.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), kO.set(uO, aO), aO
                            }
                          }

                          function bS(OO) {
                            let {
                              opts: DO,
                              textureUrl: MO,
                              burst: SO,
                              paused: HO
                            } = OO;
                            const IO = (0, TO.useRef)(null),
                              uO = (0, TO.useRef)(DO);
                            uO.current = DO;
                            const kO = (0, TO.useRef)(HO);
                            kO.current = HO;
                            const aO = (0, TO.useRef)(null),
                              QO = (0, TO.useRef)(null),
                              LO = (0, TO.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(OO) {
                                let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const MO = [-.5, -.5, -.5],
                                  TO = [.5, .5, .5];
                                let SO = .5;
                                for (let HO = 0; HO < 40; HO++) {
                                  const HO = NT(OO, MO, TO, DO),
                                    IO = Math.max(HO.life / 30, .001);
                                  for (; qT(HO, OO.gravity, IO);) SO = Math.max(SO, Math.hypot(HO.pos[0], HO.pos[1], HO.pos[2]) + HO.size / 2)
                                }
                                return SO
                              }(DO)))), [DO]),
                              gO = (0, TO.useRef)(LO);
                            return gO.current = LO, (0, TO.useEffect)((() => {
                              if (aO.current = null, !MO) return;
                              const OO = new Image;
                              let DO = !1;
                              return OO.onload = () => {
                                DO || (aO.current = OO)
                              }, OO.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${MO}`)
                              }, OO.src = MO, () => {
                                DO = !0
                              }
                            }), [MO]), (0, TO.useEffect)((() => {
                              var OO;
                              null === (OO = QO.current) || void 0 === OO || OO.call(QO)
                            }), [DO, SO]), (0, TO.useEffect)((() => {
                              const OO = IO.current,
                                DO = null === OO || void 0 === OO ? void 0 : OO.getContext("2d");
                              if (!OO || !DO) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const MO = new VS;
                              let TO = [],
                                SO = 0,
                                HO = -.7,
                                LO = gO.current,
                                zO = performance.now(),
                                EO = 0,
                                PO = !0,
                                xO = null;
                              const XO = () => {
                                const OO = uO.current,
                                  DO = Math.min(400, Math.max(0, Math.ceil(OO.manualEmitCount)));
                                TO = [];
                                for (let MO = 0; MO < DO; MO++) TO.push(NT(OO, tS, oS, Math.random));
                                SO = 0
                              };
                              QO.current = XO, XO();
                              const pO = IO => {
                                EO = requestAnimationFrame(pO);
                                const QO = Math.min(.05, (IO - zO) / 1e3);
                                if (zO = IO, !PO) return;
                                const wO = window.devicePixelRatio || 1,
                                  CO = Math.round(OO.clientWidth * wO),
                                  ZO = Math.round(OO.clientHeight * wO);
                                if (0 === CO || 0 === ZO) return;
                                OO.width === CO && OO.height === ZO || (OO.width = CO, OO.height = ZO);
                                const KO = uO.current;
                                null === xO && (HO += .18 * QO), LO += (gO.current - LO) * Math.min(1, 4 * QO);
                                const UO = .6 * QO;
                                TO = TO.filter((OO => qT(OO, KO.gravity, UO))), 0 !== TO.length || kO.current || (SO += QO, SO > .6 && XO());
                                const sO = function(OO, DO, MO, TO) {
                                  const SO = 3.2 * TO,
                                    HO = .44 * Math.min(OO, DO) * SO / TO,
                                    IO = Math.cos(MO),
                                    uO = Math.sin(MO),
                                    kO = Math.cos(.42),
                                    aO = Math.sin(.42);
                                  return (MO, TO, QO) => {
                                    const LO = MO * uO + QO * IO,
                                      gO = SO - (TO * aO + LO * kO);
                                    if (gO < .05) return null;
                                    const zO = HO / gO;
                                    return {
                                      x: OO / 2 + (MO * IO - QO * uO) * zO,
                                      y: DO / 2 - (TO * kO - LO * aO) * zO,
                                      scale: zO,
                                      depth: gO
                                    }
                                  }
                                }(CO, ZO, HO, LO);
                                ! function(OO, DO, MO, TO, SO) {
                                  const HO = OO.createLinearGradient(0, 0, 0, MO);
                                  HO.addColorStop(0, "#23262d"), HO.addColorStop(1, "#16181c"), OO.globalCompositeOperation = "source-over", OO.globalAlpha = 1, OO.fillStyle = HO, OO.fillRect(0, 0, DO, MO);
                                  const IO = (DO, MO) => {
                                      const SO = TO(DO[0], DO[1], DO[2]),
                                        HO = TO(MO[0], MO[1], MO[2]);
                                      SO && HO && (OO.beginPath(), OO.moveTo(SO.x, SO.y), OO.lineTo(HO.x, HO.y), OO.stroke())
                                    },
                                    uO = Math.ceil(SO) + 1,
                                    kO = tS[1];
                                  OO.lineWidth = 1, OO.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let aO = -uO; aO <= uO; aO++) IO([aO + .5, kO, .5 - uO], [aO + .5, kO, uO + .5]), IO([.5 - uO, kO, aO + .5], [uO + .5, kO, aO + .5]);
                                  OO.strokeStyle = "rgba(255, 255, 255, 0.28)", OO.setLineDash([4, 4]);
                                  for (const aO of vS)
                                    for (const OO of vS) {
                                      const DO = [0, 1, 2].filter((DO => aO[DO] !== OO[DO]));
                                      1 === DO.length && aO[DO[0]] < OO[DO[0]] && IO(aO, OO)
                                    }
                                  OO.setLineDash([])
                                }(DO, CO, ZO, sO, LO);
                                const AO = aO.current,
                                  RO = TO.map((OO => ({
                                    particle: OO,
                                    at: sO(OO.pos[0], OO.pos[1], OO.pos[2])
                                  }))).filter((OO => null !== OO.at)).sort(((OO, DO) => DO.at.depth - OO.at.depth));
                                DO.imageSmoothingEnabled = !1;
                                for (const OO of function(OO) {
                                    switch (OO) {
                                      case jT.h.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case jT.h.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case jT.h.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case jT.h.MultiplyAdd:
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
                                  }(KO.blendMode)) {
                                  DO.globalCompositeOperation = OO.operation;
                                  for (const {
                                      particle: TO,
                                      at: SO
                                    }
                                    of RO) {
                                    const [HO, IO, uO, kO] = dT(TO), aO = Math.max(1, TO.size * SO.scale);
                                    DO.globalAlpha = OO.usesAlpha ? Math.min(1, Math.max(0, kO)) : 1, AO ? DO.drawImage(MO.get(AO, HO, IO, uO), SO.x - aO / 2, SO.y - aO / 2, aO, aO) : (DO.fillStyle = `rgb(${255*HO}, ${255*IO}, ${255*uO})`, DO.fillRect(SO.x - aO / 2, SO.y - aO / 2, aO, aO))
                                  }
                                }
                                DO.globalCompositeOperation = "source-over", DO.globalAlpha = 1
                              };
                              EO = requestAnimationFrame(pO);
                              const wO = new IntersectionObserver((OO => {
                                let [DO] = OO;
                                PO = DO.isIntersecting
                              }));
                              wO.observe(OO);
                              const CO = DO => {
                                  xO = DO.clientX, OO.setPointerCapture(DO.pointerId)
                                },
                                ZO = OO => {
                                  null !== xO && (HO += .01 * (OO.clientX - xO), xO = OO.clientX)
                                },
                                KO = () => {
                                  xO = null
                                };
                              return OO.addEventListener("pointerdown", CO), OO.addEventListener("pointermove", ZO), OO.addEventListener("pointerup", KO), OO.addEventListener("pointercancel", KO), () => {
                                cancelAnimationFrame(EO), wO.disconnect(), QO.current = null, OO.removeEventListener("pointerdown", CO), OO.removeEventListener("pointermove", ZO), OO.removeEventListener("pointerup", KO), OO.removeEventListener("pointercancel", KO)
                              }
                            }), []), (0, EO.jsx)("canvas", {
                              ref: IO,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${DO.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const GS = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            nS = [{
                              mode: jT.h.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: jT.h.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: jT.h.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: jT.h.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: jT.h.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            OH = (0, TO.forwardRef)((function(OO, DO) {
                              var MO, SO;
                              let {
                                textures: IO
                              } = OO;
                              const uO = (0, uS.b)(),
                                kO = (0, TO.useRef)(null),
                                [aO, QO] = (0, TO.useState)(yT),
                                [LO, gO] = (0, TO.useState)("example"),
                                [zO, PO] = (0, TO.useState)(0),
                                [XO, pO] = (0, TO.useState)(!1),
                                CO = OO => {
                                  const DO = "example" === OO ? yT : eT(OO);
                                  DO && (QO(DO), gO(OO))
                                };
                              (0, TO.useImperativeHandle)(DO, (() => ({
                                preview: OO => {
                                  var DO;
                                  CO(OO), null === (DO = kO.current) || void 0 === DO || DO.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const ZO = OO => {
                                  QO({
                                    ...aO,
                                    ...OO
                                  }), gO(null)
                                },
                                KO = function(OO, DO) {
                                  if (null !== DO) return `${JT}    presetId: "${DO}",\n${BT}\n})`;
                                  const MO = OO.velocityGradients.map((OO => `        {\n            timeFraction: ${hT(OO.timeFraction)},\n            factor: ${hT(OO.factor)},\n            factor2: ${hT(OO.factor2)},\n        },`)),
                                    TO = [`    dir1: ${rT(OO.dir1)},`, `    dir2: ${rT(OO.dir2)},`, BT, `    texture: "${OO.texture}",`, `    minLifeTime: ${hT(OO.minLifeTime)},`, `    maxLifeTime: ${hT(OO.maxLifeTime)},`, `    minEmitPower: ${hT(OO.minEmitPower)},`, `    maxEmitPower: ${hT(OO.maxEmitPower)},`, `    minSize: ${hT(OO.minSize)},`, `    maxSize: ${hT(OO.maxSize)},`, `    manualEmitCount: ${hT(OO.manualEmitCount)},`, `    gravity: ${rT(OO.gravity)},`, `    colorGradients: ${cT(OO.colorGradients,"    ")},`, `    velocityGradients: ${MO.length>0?`[\n${MO.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${hT(OO.blendMode)},`];
                                  return void 0 !== OO.hideDist && TO.push(`    hideDist: ${hT(OO.hideDist)},`), `${JT}${TO.join("\n")}\n})`
                                }(aO, null === LO || "example" === LO ? null : LO),
                                UO = IO.includes(aO.texture) ? IO : [...IO, aO.texture];
                              return (0, EO.jsxs)("section", {
                                ref: kO,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, EO.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, EO.jsxs)("div", {
                                    children: [(0, EO.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, EO.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, EO.jsx)(wO, {
                                    text: KO,
                                    label: "Copy code"
                                  })]
                                }), (0, EO.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, EO.jsx)("button", {
                                    type: "button",
                                    className: HO()("DocsVariantChip", {
                                      Active: "example" === LO
                                    }),
                                    onClick: () => {
                                      CO("example")
                                    },
                                    children: "Example"
                                  }), GS.filter((OO => null !== eT(OO))).map((OO => (0, EO.jsx)("button", {
                                    type: "button",
                                    className: HO()("DocsVariantChip", {
                                      Active: LO === OO
                                    }),
                                    onClick: () => {
                                      CO(OO)
                                    },
                                    children: OO
                                  }, OO))), (0, EO.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== LO && void 0 !== LO ? LO : "custom",
                                    "aria-label": "Preset",
                                    onChange: OO => {
                                      CO(OO.target.value)
                                    },
                                    children: [(0, EO.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === LO && (0, EO.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), RT.e.map((OO => (0, EO.jsx)("option", {
                                      value: OO,
                                      children: OO
                                    }, OO)))]
                                  })]
                                }), (0, EO.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, EO.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, EO.jsx)(bS, {
                                      opts: aO,
                                      textureUrl: null !== (MO = null === uO || void 0 === uO ? void 0 : uO.getParticleTextureUrl(aO.texture)) && void 0 !== MO ? MO : null,
                                      burst: zO,
                                      paused: XO
                                    }), (0, EO.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, EO.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          PO(zO + 1)
                                        },
                                        children: [(0, EO.jsx)(xO, {
                                          name: "replay"
                                        }), (0, EO.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, EO.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": XO,
                                        onClick: () => {
                                          pO(!XO)
                                        },
                                        children: [(0, EO.jsx)(xO, {
                                          name: XO ? "play" : "pause"
                                        }), (0, EO.jsx)("span", {
                                          children: XO ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, EO.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, EO.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, EO.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, EO.jsx)("span", {
                                          children: "Texture"
                                        }), (0, EO.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: aO.texture
                                        })]
                                      }), (0, EO.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: UO.map((OO => {
                                          var DO;
                                          const MO = null !== (DO = null === uO || void 0 === uO ? void 0 : uO.getParticleTextureUrl(OO)) && void 0 !== DO ? DO : null;
                                          return (0, EO.jsx)("button", {
                                            type: "button",
                                            className: HO()("DocsParticleTexture", {
                                              Active: aO.texture === OO
                                            }),
                                            title: OO,
                                            "aria-label": OO,
                                            "aria-pressed": aO.texture === OO,
                                            onClick: () => {
                                              ZO({
                                                texture: OO
                                              })
                                            },
                                            children: MO ? (0, EO.jsx)("img", {
                                              src: MO,
                                              alt: ""
                                            }) : (0, EO.jsx)(xO, {
                                              name: "image"
                                            })
                                          }, OO)
                                        }))
                                      })]
                                    }), (0, EO.jsx)(mS, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: aO.manualEmitCount,
                                      onChange: OO => {
                                        ZO({
                                          manualEmitCount: OO
                                        })
                                      }
                                    }), (0, EO.jsx)(BS, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: aO.minLifeTime,
                                      high: aO.maxLifeTime,
                                      onChange: (OO, DO) => {
                                        ZO({
                                          minLifeTime: OO,
                                          maxLifeTime: DO
                                        })
                                      }
                                    }), (0, EO.jsx)(BS, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: aO.minEmitPower,
                                      high: aO.maxEmitPower,
                                      onChange: (OO, DO) => {
                                        ZO({
                                          minEmitPower: OO,
                                          maxEmitPower: DO
                                        })
                                      }
                                    }), (0, EO.jsx)(BS, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: aO.minSize,
                                      high: aO.maxSize,
                                      onChange: (OO, DO) => {
                                        ZO({
                                          minSize: OO,
                                          maxSize: DO
                                        })
                                      }
                                    }), (0, EO.jsx)(mS, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (SO = aO.gravity[1]) && void 0 !== SO ? SO : 0,
                                      onChange: OO => {
                                        var DO, MO;
                                        ZO({
                                          gravity: [null !== (DO = aO.gravity[0]) && void 0 !== DO ? DO : 0, OO, null !== (MO = aO.gravity[2]) && void 0 !== MO ? MO : 0]
                                        })
                                      }
                                    }), (0, EO.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, EO.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, EO.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, EO.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: aO.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: OO => {
                                          ZO({
                                            blendMode: Number(OO.target.value)
                                          })
                                        },
                                        children: nS.map((OO => {
                                          let {
                                            mode: DO,
                                            label: MO
                                          } = OO;
                                          return (0, EO.jsx)("option", {
                                            value: DO,
                                            children: MO
                                          }, DO)
                                        }))
                                      })]
                                    }), (0, EO.jsx)(FS, {
                                      opts: aO,
                                      onChange: OO => {
                                        ZO({
                                          colorGradients: OO
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, EO.jsx)(iO, {
                                  code: KO,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var DH = MO(7769),
                            MH = MO(2558);

                          function TH(OO, DO) {
                            return OO ? DH.d.includes(DO) ? OO.getIngameIconUrl(DO) : OO.getItemIconUrl(DO) : null
                          }

                          function SH(OO) {
                            var DO, MO, TO;
                            let {
                              part: SO,
                              assets: IO
                            } = OO;
                            const uO = TH(IO, SO.icon),
                              kO = null !== (DO = null === (MO = SO.style) || void 0 === MO ? void 0 : MO.fontSize) && void 0 !== DO ? DO : "1.8em",
                              aO = (0, RM.sc)(SO.style);
                            return (0, EO.jsxs)("span", {
                              className: HO()("DocsBloxdTextIcon", {
                                Missing: !uO
                              }),
                              style: {
                                width: kO,
                                height: kO,
                                opacity: null === (TO = SO.style) || void 0 === TO ? void 0 : TO.opacity
                              },
                              title: uO ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [uO && aO && (0, EO.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: aO,
                                  maskImage: `url("${uO}")`,
                                  WebkitMaskImage: `url("${uO}")`
                                }
                              }), uO ? (0, EO.jsx)("img", {
                                src: uO,
                                alt: "",
                                className: HO()({
                                  Tinted: aO
                                })
                              }) : (0, EO.jsx)(xO, {
                                name: "image"
                              })]
                            })
                          }

                          function HH(OO) {
                            let {
                              parts: DO,
                              className: MO
                            } = OO;
                            const TO = (0, uS.b)(),
                              SO = [];
                            let IO = [];
                            const uO = OO => {
                              IO.length > 0 && (SO.push((0, EO.jsx)(MH.d, {
                                text: IO
                              }, `run-${OO}`)), IO = [])
                            };
                            return DO.forEach(((OO, DO) => {
                              "icon" !== YM(OO) || eM(OO.icon) ? IO.push(OO) : (uO(DO), SO.push((0, EO.jsx)(SH, {
                                part: OO,
                                assets: TO
                              }, `icon-${DO}`)))
                            })), uO(DO.length), (0, EO.jsx)("div", {
                              className: HO()("DocsStyledTextPreview", MO),
                              children: SO
                            })
                          }
                          const IH = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let uH = null;

                          function kH(OO) {
                            if (uH ??= document.createElement("canvas").getContext("2d"), !uH) return "#000000";
                            uH.fillStyle = "#000000", uH.fillStyle = OO;
                            const DO = uH.fillStyle;
                            return DO.startsWith("#") ? DO : "#000000"
                          }

                          function aH(OO) {
                            let {
                              value: DO,
                              label: MO,
                              onChange: TO
                            } = OO;
                            return (0, EO.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, EO.jsx)("input", {
                                type: "color",
                                value: kH(DO),
                                "aria-label": `${MO} picker`,
                                onChange: OO => {
                                  TO(OO.target.value)
                                }
                              }), (0, EO.jsx)("input", {
                                type: "text",
                                value: DO,
                                placeholder: "#ffb914 or gold",
                                "aria-label": MO,
                                spellCheck: !1,
                                onChange: OO => {
                                  TO(OO.target.value)
                                }
                              })]
                            })
                          }

                          function QH(OO) {
                            let {
                              value: DO,
                              fontAwesomeIcons: MO,
                              onChange: SO
                            } = OO;
                            const IO = (0, uS.b)(),
                              [uO, kO] = (0, TO.useState)(eM(DO) ? "fontAwesome" : "bloxd"),
                              [aO, QO] = (0, TO.useState)(""),
                              LO = aO.trim().toLowerCase(),
                              gO = "bloxd" === uO ? DH.d : MO,
                              zO = LO ? gO.filter((OO => OO.toLowerCase().includes(LO))) : gO;
                            return (0, EO.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, EO.jsx)("input", {
                                type: "text",
                                value: DO,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: OO => {
                                  SO(OO.target.value)
                                }
                              }), (0, EO.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, EO.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((OO => (0, EO.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": uO === OO,
                                    className: HO()("DocsVariantChip", {
                                      Active: uO === OO
                                    }),
                                    onClick: () => {
                                      kO(OO)
                                    },
                                    children: "bloxd" === OO ? `Bloxd icons (${DH.d.length})` : `Font Awesome (${MO.length})`
                                  }, OO))), (0, EO.jsx)("input", {
                                    type: "search",
                                    value: aO,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: OO => {
                                      QO(OO.target.value)
                                    }
                                  })
                                ]
                              }), (0, EO.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [zO.map((OO => {
                                  const MO = "bloxd" === uO ? TH(IO, OO) : null;
                                  return (0, EO.jsx)("button", {
                                    type: "button",
                                    title: OO,
                                    "aria-label": OO,
                                    "aria-pressed": OO === DO,
                                    className: HO()("DocsIconPickerOption", {
                                      Active: OO === DO
                                    }),
                                    onClick: () => {
                                      SO(OO)
                                    },
                                    children: "fontAwesome" === uO ? (0, EO.jsx)(QT.b, {
                                      name: OO
                                    }) : MO ? (0, EO.jsx)("img", {
                                      src: MO,
                                      alt: ""
                                    }) : (0, EO.jsx)(xO, {
                                      name: "image"
                                    })
                                  }, OO)
                                })), 0 === zO.length && (0, EO.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", aO, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function LH(OO) {
                            let {
                              property: DO,
                              value: MO,
                              fontAwesomeIcons: TO,
                              onChange: SO
                            } = OO;
                            const {
                              field: HO,
                              label: IO
                            } = DO, uO = OO => "" !== OO || DO.isRequired ? OO : void 0;
                            switch (HO.kind) {
                              case "text":
                                return HO.multiline ? (0, EO.jsx)("textarea", {
                                  value: String(null !== MO && void 0 !== MO ? MO : ""),
                                  rows: 2,
                                  "aria-label": IO,
                                  onChange: OO => {
                                    SO(OO.target.value)
                                  }
                                }) : (0, EO.jsx)("input", {
                                  type: "text",
                                  value: String(null !== MO && void 0 !== MO ? MO : ""),
                                  "aria-label": IO,
                                  onChange: OO => {
                                    SO(uO(OO.target.value))
                                  }
                                });
                              case "size":
                                return (0, EO.jsx)("input", {
                                  type: "text",
                                  value: String(null !== MO && void 0 !== MO ? MO : ""),
                                  placeholder: DO.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": IO,
                                  spellCheck: !1,
                                  onChange: OO => {
                                    SO(uO(OO.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, EO.jsx)(aH, {
                                  value: String(null !== MO && void 0 !== MO ? MO : ""),
                                  label: IO,
                                  onChange: OO => {
                                    SO(uO(OO))
                                  }
                                });
                              case "colours": {
                                const OO = Array.isArray(MO) ? MO : [],
                                  DO = OO => {
                                    SO(OO.length > 0 ? OO : void 0)
                                  };
                                return (0, EO.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [OO.map(((MO, TO) => (0, EO.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, EO.jsx)(aH, {
                                      value: MO,
                                      label: `${IO} ${TO+1}`,
                                      onChange: MO => {
                                        DO(OO.map(((OO, DO) => DO === TO ? MO : OO)))
                                      }
                                    }), (0, EO.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${TO+1}`,
                                      onClick: () => {
                                        DO(OO.filter(((OO, DO) => DO !== TO)))
                                      },
                                      children: (0, EO.jsx)(xO, {
                                        name: "cross"
                                      })
                                    })]
                                  }, TO))), (0, EO.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var MO;
                                      DO([...OO, null !== (MO = OO.at(-1)) && void 0 !== MO ? MO : "#ffffff"])
                                    },
                                    children: [(0, EO.jsx)(xO, {
                                      name: "plus"
                                    }), 0 === OO.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var kO;
                                const OO = "number" === typeof MO ? MO : Number(null !== (kO = DO.defaultText) && void 0 !== kO ? kO : 0);
                                return (0, EO.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, EO.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: OO,
                                    "aria-label": IO,
                                    onChange: OO => {
                                      SO(Number(OO.target.value))
                                    }
                                  }), (0, EO.jsx)("output", {
                                    children: OO.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, EO.jsxs)("select", {
                                  value: String(null !== MO && void 0 !== MO ? MO : ""),
                                  "aria-label": IO,
                                  onChange: OO => {
                                    SO(uO(OO.target.value))
                                  },
                                  children: [!DO.isRequired && (0, EO.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", DO.defaultText, ")"]
                                  }), HO.options.map((OO => (0, EO.jsx)("option", {
                                    value: OO,
                                    children: OO
                                  }, OO)))]
                                });
                              case "icon":
                                return (0, EO.jsx)(QH, {
                                  value: String(null !== MO && void 0 !== MO ? MO : ""),
                                  fontAwesomeIcons: TO,
                                  onChange: SO
                                })
                            }
                          }

                          function gH(OO) {
                            let DO;
                            try {
                              DO = JSON.parse(OO)
                            } catch (MO) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${MO.message}`
                              }
                            }
                            return FM(DO) ? {
                              part: DO,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function zH(OO) {
                            let {
                              parts: DO,
                              index: MO,
                              fontAwesomeIcons: SO,
                              onChange: HO,
                              pY: IO,
                              onClose: uO
                            } = OO;
                            const kO = (0, TO.useContext)(SM),
                              QO = (0, TO.useRef)(null),
                              LO = DO[MO],
                              gO = YM(LO),
                              [zO, PO] = (0, TO.useState)((() => JSON.stringify(LO, null, 2))),
                              XO = (0, TO.useMemo)((() => "other" === gO ? gH(zO).error : null), [gO, zO]);
                            (0, TO.useEffect)((() => {
                              var OO;
                              null === (OO = QO.current) || void 0 === OO || OO.focus()
                            }), []);
                            const pO = (0, EO.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: OO => {
                                OO.target === OO.currentTarget && uO()
                              },
                              children: (0, EO.jsxs)("div", {
                                ref: QO,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${MO+1}: ${yM[gO]}`,
                                tabIndex: -1,
                                onKeyDown: OO => {
                                  "Escape" === OO.key ? (OO.stopPropagation(), uO()) : "Tab" === OO.key && QO.current && function(OO, DO) {
                                    const MO = Array.from(OO.querySelectorAll(DM.b)),
                                      TO = MO[0],
                                      SO = MO.at(-1);
                                    if (!TO || !SO) return;
                                    const HO = document.activeElement;
                                    !DO.shiftKey || HO !== TO && HO !== OO ? DO.shiftKey || HO !== SO || (DO.preventDefault(), TO.focus()) : (DO.preventDefault(), SO.focus())
                                  }(QO.current, OO)
                                },
                                children: [(0, EO.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, EO.jsxs)("div", {
                                    children: [(0, EO.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", MO + 1]
                                    }), (0, EO.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: yM[gO]
                                    })]
                                  }), (0, EO.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: uO,
                                    children: (0, EO.jsx)(xO, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, EO.jsx)(HH, {
                                  parts: DO,
                                  className: "DocsTextDialogPreview"
                                }), (0, EO.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === gO ? (0, EO.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, EO.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, EO.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: zO,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: OO => {
                                        PO(OO.target.value);
                                        const DO = gH(OO.target.value);
                                        null !== DO.part && HO(DO.part)
                                      }
                                    }), XO && (0, EO.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: XO
                                    })]
                                  }) : fM[gO].map((OO => {
                                    const DO = lM(LO, OO.path),
                                      MO = OO.isRequired ? JSON.stringify(qM(LO, OO.path)) === JSON.stringify(LO) : void 0 === DO;
                                    return (0, EO.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, EO.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, EO.jsx)("span", {
                                          children: OO.label
                                        }), (0, EO.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: MO,
                                          "aria-label": `Reset ${OO.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            HO(qM(LO, OO.path))
                                          },
                                          children: [(0, EO.jsx)(xO, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, EO.jsx)(LH, {
                                        property: OO,
                                        value: DO,
                                        fontAwesomeIcons: SO,
                                        onChange: DO => {
                                          HO(dM(LO, OO.path, DO))
                                        }
                                      }), !OO.isRequired && (0, EO.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", OO.defaultText]
                                      })]
                                    }, OO.path.join("."))
                                  }))
                                }), (0, EO.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, EO.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: IO,
                                    children: [(0, EO.jsx)(xO, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, EO.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: uO,
                                    children: "Done"
                                  })]
                                }), (0, EO.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: IH.map((OO => (0, EO.jsx)("option", {
                                    value: OO
                                  }, OO)))
                                })]
                              })
                            });
                            return kO ? (0, aO.createPortal)(pO, kO) : pO
                          }
                          const EH = [{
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
                            PH = Object.keys(iM);

                          function xH(OO) {
                            let {
                              fontAwesomeIcons: DO
                            } = OO;
                            const [MO, SO] = (0, TO.useState)(EH[0].parts), [IO, uO] = (0, TO.useState)((() => JM(EH[0].parts))), [kO, aO] = (0, TO.useState)(null), [QO, LO] = (0, TO.useState)(!1), [gO, zO] = (0, TO.useState)(null), [PO, XO] = (0, TO.useState)(!1), [pO, wO] = (0, TO.useState)(null), CO = (0, TO.useRef)(null), ZO = JM(MO);
                            (0, TO.useLayoutEffect)((() => {
                              var OO;
                              if (!pO) return;
                              const DO = OO => {
                                  var DO;
                                  return null === (DO = CO.current) || void 0 === DO ? void 0 : DO.querySelector(`[data-focus-key="${OO}"]`)
                                },
                                MO = DO(pO.key);
                              null === (OO = MO && !MO.disabled ? MO : DO(pO.fallback)) || void 0 === OO || OO.focus(), wO(null)
                            }), [pO]);
                            const KO = OO => {
                                SO(OO), uO(JM(OO)), aO(null)
                              },
                              UO = OO => {
                                KO(MO.filter(((DO, MO) => MO !== OO))), wO({
                                  key: `edit-${Math.min(OO,MO.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              sO = (OO, DO) => {
                                const TO = [...MO],
                                  [SO] = TO.splice(OO, 1);
                                TO.splice(OO + DO, 0, SO), KO(TO);
                                wO({
                                  key: `${DO<0?"up":"down"}-${OO+DO}`,
                                  fallback: `edit-${OO+DO}`
                                })
                              };
                            return (0, EO.jsxs)("section", {
                              ref: CO,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, EO.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, EO.jsxs)("div", {
                                  children: [(0, EO.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, EO.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, EO.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: EH.map((OO => (0, EO.jsx)("button", {
                                  type: "button",
                                  className: HO()("DocsVariantChip", {
                                    Active: ZO === JM(OO.parts)
                                  }),
                                  onClick: () => {
                                    KO(OO.parts)
                                  },
                                  children: OO.label
                                }, OO.label)))
                              }), (0, EO.jsx)(HH, {
                                parts: MO,
                                className: "DocsTextEditorPreview"
                              }), (0, EO.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, EO.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, EO.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, EO.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [MO.map(((OO, DO) => {
                                      const TO = YM(OO);
                                      return (0, EO.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, EO.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${DO}`,
                                          "aria-label": `Edit part ${DO+1}, ${yM[TO]}`,
                                          onClick: () => {
                                            zO(DO)
                                          },
                                          children: [(0, EO.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: yM[TO]
                                          }), (0, EO.jsx)(HH, {
                                            parts: [OO],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== TO && (0, EO.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: hM(OO)
                                          })]
                                        }), (0, EO.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, EO.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${DO+1} up`,
                                            "data-focus-key": `up-${DO}`,
                                            disabled: 0 === DO,
                                            onClick: () => {
                                              sO(DO, -1)
                                            },
                                            children: (0, EO.jsx)(xO, {
                                              name: "chevron-up"
                                            })
                                          }), (0, EO.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${DO+1} down`,
                                            "data-focus-key": `down-${DO}`,
                                            disabled: DO === MO.length - 1,
                                            onClick: () => {
                                              sO(DO, 1)
                                            },
                                            children: (0, EO.jsx)(xO, {
                                              name: "chevron-down"
                                            })
                                          }), (0, EO.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${DO+1}`,
                                            onClick: () => {
                                              UO(DO)
                                            },
                                            children: (0, EO.jsx)(xO, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, DO)
                                    })), 0 === MO.length && (0, EO.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, EO.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: OO => {
                                      "Escape" === OO.key && PO && (OO.stopPropagation(), XO(!1), wO({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, EO.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": PO,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        XO(!PO)
                                      },
                                      children: [(0, EO.jsx)(xO, {
                                        name: "plus"
                                      }), "Add a part", (0, EO.jsx)(xO, {
                                        name: PO ? "chevron-up" : "chevron-down"
                                      })]
                                    }), PO && (0, EO.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: PH.map((OO => (0, EO.jsx)("li", {
                                        children: (0, EO.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (OO => {
                                              KO([...MO, iM[OO]]), XO(!1), zO(MO.length)
                                            })(OO)
                                          },
                                          children: yM[OO]
                                        })
                                      }, OO)))
                                    })]
                                  })]
                                }), (0, EO.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, EO.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, EO.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": QO,
                                      onClick: () => {
                                        LO(!QO)
                                      },
                                      children: [(0, EO.jsx)(xO, {
                                        name: QO ? "check" : "pencil"
                                      }), QO ? "Done" : "Edit"]
                                    })]
                                  }), QO ? (0, EO.jsxs)(EO.Fragment, {
                                    children: [(0, EO.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: IO,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: OO => {
                                        uO(OO.target.value);
                                        const DO = tM(OO.target.value);
                                        aO(DO.error), DO.parts && SO(DO.parts)
                                      }
                                    }), kO && (0, EO.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: kO
                                    })]
                                  }) : (0, EO.jsx)(iO, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${ZO})`
                                  })]
                                })]
                              }), null !== gO && gO < MO.length && (0, EO.jsx)(zH, {
                                parts: MO,
                                index: gO,
                                fontAwesomeIcons: DO,
                                onChange: OO => {
                                  ((OO, DO) => {
                                    KO(MO.map(((MO, TO) => TO === OO ? DO : MO)))
                                  })(gO, OO)
                                },
                                pY: () => {
                                  UO(gO), zO(null)
                                },
                                onClose: () => {
                                  zO(null), wO({
                                    key: `edit-${gO}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var XH = MO(7786),
                            pH = MO(7774),
                            wH = MO(7782),
                            CH = MO(7792),
                            ZH = MO(6797);
                          const KH = 40,
                            UH = 800,
                            sH = 150,
                            AH = 8e3,
                            RH = 2e3;

                          function jH(OO, DO) {
                            return 12 * Math.log2(DO / OO)
                          }

                          function eH(OO, DO) {
                            return Math.round(OO * 2 ** (DO / 12) * 10) / 10
                          }

                          function yH(OO) {
                            return `${OO} ms`
                          }

                          function iH(OO) {
                            return `${OO} st`
                          }
                          const YH = [{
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

                          function WH(OO) {
                            let {
                              synth: DO,
                              onChange: MO
                            } = OO;
                            const TO = (0, XH.i)(DO);
                            return (0, EO.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, EO.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, EO.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, EO.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, EO.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, EO.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, EO.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: XH.f.map((OO => (0, EO.jsx)("button", {
                                      type: "button",
                                      className: HO()("DocsVariantChip", {
                                        Active: DO.waveform === OO
                                      }),
                                      "aria-pressed": DO.waveform === OO,
                                      onClick: () => {
                                        MO({
                                          waveform: OO
                                        })
                                      },
                                      children: OO
                                    }, OO)))
                                  })]
                                }), (0, EO.jsx)(mS, {
                                  label: "Pitch",
                                  min: 0,
                                  max: jH(KH, UH),
                                  step: .1,
                                  value: jH(KH, DO.pitchHz),
                                  format: () => `${DO.pitchHz} Hz`,
                                  onChange: OO => {
                                    MO({
                                      pitchHz: eH(KH, OO)
                                    })
                                  }
                                }), (0, EO.jsx)(mS, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: DO.syllableMs,
                                  format: yH,
                                  onChange: OO => {
                                    MO({
                                      syllableMs: OO
                                    })
                                  }
                                }), (0, EO.jsx)(mS, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: DO.volume,
                                  onChange: OO => {
                                    MO({
                                      volume: OO
                                    })
                                  }
                                })]
                              }), (0, EO.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, EO.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, EO.jsx)(mS, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: DO.durationMs,
                                  format: yH,
                                  onChange: OO => {
                                    MO({
                                      durationMs: OO
                                    })
                                  }
                                }), (0, EO.jsx)(mS, {
                                  label: "Fade in",
                                  min: 0,
                                  max: TO.durationMs,
                                  step: 1,
                                  value: TO.attackMs,
                                  format: yH,
                                  onChange: OO => {
                                    MO({
                                      attackMs: OO
                                    })
                                  }
                                }), (0, EO.jsx)(mS, {
                                  label: "Fade out",
                                  min: 0,
                                  max: TO.durationMs - TO.attackMs,
                                  step: 1,
                                  value: TO.releaseMs,
                                  format: yH,
                                  onChange: OO => {
                                    MO({
                                      releaseMs: OO
                                    })
                                  }
                                }), (0, EO.jsx)(mS, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: DO.glideSemitones,
                                  format: iH,
                                  onChange: OO => {
                                    MO({
                                      glideSemitones: OO
                                    })
                                  }
                                }), (0, EO.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, EO.jsx)(ZH.c, {
                                    checked: null !== DO.lowpassHz,
                                    onChange: OO => {
                                      MO({
                                        lowpassHz: OO.target.checked ? RH : null
                                      })
                                    }
                                  }), (0, EO.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== DO.lowpassHz && (0, EO.jsx)(mS, {
                                  label: "Filter",
                                  min: 0,
                                  max: jH(sH, AH),
                                  step: .1,
                                  value: jH(sH, DO.lowpassHz),
                                  format: () => `${DO.lowpassHz} Hz`,
                                  onChange: OO => {
                                    MO({
                                      lowpassHz: eH(sH, OO)
                                    })
                                  }
                                })]
                              }), (0, EO.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, EO.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), YH.map((OO => {
                                  let {
                                    key: TO,
                                    label: SO,
                                    max: HO
                                  } = OO;
                                  return (0, EO.jsx)(mS, {
                                    label: SO,
                                    min: 0,
                                    max: HO,
                                    step: .1,
                                    value: DO.intonation[TO],
                                    format: iH,
                                    onChange: OO => {
                                      MO({
                                        intonation: {
                                          ...DO.intonation,
                                          [TO]: OO
                                        }
                                      })
                                    }
                                  }, TO)
                                }))]
                              })]
                            })
                          }
                          const fH = Object.keys(XH.g),
                            NH = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function lH(OO) {
                            var DO;
                            const MO = JSON.stringify((0, XH.i)(OO));
                            return null !== (DO = fH.find((OO => JSON.stringify((0, XH.i)(XH.g[OO])) === MO))) && void 0 !== DO ? DO : null
                          }

                          function dH(OO) {
                            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof OO || null === OO) return JSON.stringify(OO);
                            return `{\n${Object.entries(OO).map((OO=>{let[MO,TO]=OO;return`${DO}    ${MO}: ${dH(TO,`${DO}    `)},`})).join("\n")}\n${DO}}`
                          }

                          function qH(OO, DO, MO) {
                            const TO = lH(OO),
                              SO = [`    line: ${JSON.stringify(DO)},`];
                            return MO && SO.push(`    speakerName: ${JSON.stringify(MO)},`), SO.push("    voice,"), `const voice = ${TO?JSON.stringify(TO):dH((0,XH.i)(OO))}\n\napi.setClientOption(playerId, "dialogue", {\n${SO.join("\n")}\n})`
                          }
                          const hH = 400,
                            rH = 90;
                          let cH = null;

                          function JH(OO, DO, MO) {
                            return cH ??= new AudioContext, cH.resume(), (0, CH.b)(cH, cH.destination, OO, DO, MO, (() => {}))
                          }

                          function BH() {
                            const [OO, DO] = (0, TO.useState)(XH.g.regular), [MO, SO] = (0, TO.useState)(NH[0]), [IO, uO] = (0, TO.useState)("Innkeeper"), [kO, aO] = (0, TO.useState)(0), QO = OS((OO => OO.volume)), LO = (0, TO.useRef)(null), gO = (0, TO.useRef)(0), zO = (0, TO.useRef)(0), PO = () => {
                              var OO;
                              null === (OO = LO.current) || void 0 === OO || OO.call(LO), LO.current = null
                            };
                            (0, TO.useEffect)((() => () => {
                              var OO;
                              null === (OO = LO.current) || void 0 === OO || OO.call(LO), window.clearTimeout(gO.current)
                            }), []);
                            const XO = (0, TO.useMemo)((() => ({
                                line: MO,
                                speakerName: IO || void 0,
                                voice: OO
                              })), [MO, IO, OO]),
                              pO = (0, TO.useRef)(XO);
                            pO.current = XO;
                            const CO = lH(OO),
                              ZO = OO => {
                                window.clearTimeout(gO.current), PO();
                                const {
                                  plan: DO,
                                  synth: MO
                                } = (0, wH.f)(OO);
                                MO && (LO.current = JH(MO, DO.blips, QO)), aO((OO => OO + 1))
                              },
                              KO = qH(OO, MO, IO);
                            return (0, EO.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, EO.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, EO.jsxs)("div", {
                                  children: [(0, EO.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, EO.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, EO.jsx)(wO, {
                                  text: KO,
                                  label: "Copy code"
                                })]
                              }), (0, EO.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [fH.map((OO => (0, EO.jsx)("button", {
                                  type: "button",
                                  className: HO()("DocsVariantChip", {
                                    Active: CO === OO
                                  }),
                                  "aria-pressed": CO === OO,
                                  onClick: () => {
                                    (OO => {
                                      const MO = XH.g[OO];
                                      DO(MO), ZO({
                                        ...XO,
                                        voice: MO
                                      })
                                    })(OO)
                                  },
                                  children: OO
                                }, OO))), !CO && (0, EO.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, EO.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, EO.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, EO.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, EO.jsx)(pH.e, {
                                      display: XO
                                    }, kO)
                                  }), (0, EO.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: OO => {
                                      OO.preventDefault(), ZO(XO)
                                    },
                                    children: [(0, EO.jsx)("input", {
                                      value: MO,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: OO => {
                                        SO(OO.target.value)
                                      }
                                    }), (0, EO.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, EO.jsx)(xO, {
                                        name: "play"
                                      }), (0, EO.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, EO.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: NH.map((OO => (0, EO.jsx)("button", {
                                      type: "button",
                                      className: HO()("DocsVariantChip", {
                                        Active: MO === OO
                                      }),
                                      onClick: () => {
                                        var DO;
                                        SO(DO = OO), ZO({
                                          ...XO,
                                          line: DO
                                        })
                                      },
                                      children: OO
                                    }, OO)))
                                  }), (0, EO.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, EO.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, EO.jsx)("input", {
                                      value: IO,
                                      placeholder: "No name",
                                      onChange: OO => {
                                        uO(OO.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, EO.jsx)(WH, {
                                  synth: OO,
                                  onChange: MO => {
                                    const TO = {
                                      ...OO,
                                      ...MO
                                    };
                                    DO(TO);
                                    const SO = {
                                        ...XO,
                                        voice: TO
                                      },
                                      HO = performance.now();
                                    if (HO - zO.current >= rH) {
                                      zO.current = HO, PO();
                                      const OO = (0, wH.f)(SO).plan.blips[0];
                                      OO && (LO.current = JH((0, XH.i)(TO), [{
                                        ...OO,
                                        atMs: 0
                                      }], QO))
                                    }
                                    window.clearTimeout(gO.current), gO.current = window.setTimeout((() => {
                                      ZO(pO.current)
                                    }), hH)
                                  }
                                })]
                              }), (0, EO.jsx)(iO, {
                                code: KO,
                                lang: "ts"
                              })]
                            })
                          }
                          var mH = MO(7812);
                          const FH = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            tH = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            oH = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${tH}`, "g"), mH.l],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, mH.l]
                            ];

                          function vH(OO) {
                            return `${OO.pageId}#${OO.anchor}`
                          }
                          let VH, bH, GH;

                          function nH(OO) {
                            const DO = (0, YO.i)(OO),
                              MO = new Set;
                            for (const [, , TO] of DO.matchAll(YO.f)) {
                              const OO = TO.startsWith("#") ? yD(TO) : null,
                                DO = OO ? vH({
                                  pageId: OO.page.id,
                                  anchor: OO.anchor
                                }) : null;
                              null !== DO && (VH || (VH = new Set(UD.flatMap((OO => PD(OO.layout) ? jD(OO).sections.map((DO => vH({
                                pageId: OO.id,
                                anchor: DO.heading.anchor
                              }))) : [])))), VH).has(DO) && MO.add(DO)
                            }
                            for (const [, , TO] of DO.matchAll(FH)) {
                              const OO = OM(TO);
                              OO && MO.add(vH(OO))
                            }
                            return MO
                          }

                          function OI(OO, DO) {
                            const MO = new Set,
                              TO = function(OO) {
                                return OO.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(OO);
                            for (const [, SO] of TO.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) MO.add(SO);
                            for (const [SO, HO] of oH)
                              for (const [, OO] of(0, mH.d)(TO, SO, HO)) DO.has(OO) && MO.add(OO);
                            return MO
                          }

                          function DI(OO, DO, MO, TO) {
                            const SO = OO.get(DO);
                            SO ? !TO && SO.some((OO => OO.pageId === MO.pageId)) || SO.push(MO) : OO.set(DO, [MO])
                          }
                          const MI = /^[A-Za-z_$][\w$]*$/;

                          function TI(OO) {
                            return MI.test(OO.name) ? OO.name : "options"
                          }

                          function SI(OO, DO) {
                            const MO = OO.params.map(TI).join(", ");
                            return DO ? `${OO.name} = (${MO}) => {\n\t\n}` : `api.${OO.name}(${MO})`
                          }

                          function HI(OO) {
                            let {
                              method: DO,
                              isCallback: MO
                            } = OO;
                            return (0, EO.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, EO.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [MO ? (0, EO.jsxs)(EO.Fragment, {
                                  children: [(0, EO.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: DO.name
                                  }), (0, EO.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, EO.jsxs)(EO.Fragment, {
                                  children: [(0, EO.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, EO.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: DO.name
                                  }), (0, EO.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), DO.params.map(((OO, MO) => (0, EO.jsxs)(TO.Fragment, {
                                  children: [MO > 0 && (0, EO.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, EO.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${DO.name}-${TI(OO)}`,
                                    children: OO.name
                                  })]
                                }, OO.name))), (0, EO.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: MO ? ") => " : ")"
                                }), MO && !DO.returns && (0, EO.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), DO.returns && DO.returns.type && (0, EO.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!MO && (0, EO.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, EO.jsx)(PM, {
                                  type: DO.returns.type
                                })]
                              })]
                            })
                          }

                          function II(OO) {
                            let {
                              title: DO,
                              references: MO
                            } = OO;
                            const SO = (0, TO.useContext)(MM);
                            return (0, EO.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, EO.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: DO
                              }), MO.map((OO => (0, EO.jsx)(IO.d, {
                                to: YD(SO, AD(OO.pageId), OO.anchor),
                                children: OO.label
                              }, `${OO.pageId}#${OO.anchor}`)))]
                            })
                          }

                          function uI(OO) {
                            var DO, MO;
                            let {
                              pageId: TO,
                              anchor: SO
                            } = OO;
                            const HO = vH({
                                pageId: TO,
                                anchor: SO
                              }),
                              IO = null !== (DO = function() {
                                if (!GH) {
                                  GH = new Map;
                                  const TO = new Set(UD.filter((OO => "callbacks" === OO.layout)).flatMap((OO => jD(OO).sections.map((OO => OO.heading.text)))));
                                  for (const SO of UD)
                                    if (("article" === SO.layout || "snippets" === SO.layout) && "codeApi" === SO.section)
                                      for (const HO of (0, YO.v)(jD(SO)))
                                        for (const {
                                            code: IO
                                          }
                                          of(0, YO.k)(HO.blocks))
                                          for (const uO of OI(IO, TO)) {
                                            const TO = nD().get(uO);
                                            if (TO) {
                                              var OO, DO, MO;
                                              const IO = {
                                                pageId: SO.id,
                                                anchor: null !== (OO = null === (DO = HO.heading) || void 0 === DO ? void 0 : DO.anchor) && void 0 !== OO ? OO : "",
                                                label: null !== (MO = SO.navTitle) && void 0 !== MO ? MO : SO.title
                                              };
                                              DI(GH, vH(TO), IO, !1)
                                            }
                                          }
                                }
                                return GH
                              }().get(HO)) && void 0 !== DO ? DO : [],
                              uO = null !== (MO = function() {
                                if (!bH) {
                                  bH = new Map;
                                  const OO = AD("changelog");
                                  for (const DO of jD(OO).sections) {
                                    const MO = new Set(DO.blocks.flatMap((OO => [...nH(OO)])));
                                    for (const TO of MO) {
                                      const MO = {
                                        pageId: OO.id,
                                        anchor: DO.heading.anchor,
                                        label: DO.heading.text
                                      };
                                      DI(bH, TO, MO, !0)
                                    }
                                  }
                                }
                                return bH
                              }().get(HO)) && void 0 !== MO ? MO : [];
                            return 0 === IO.length && 0 === uO.length ? null : (0, EO.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [IO.length > 0 && (0, EO.jsx)(II, {
                                title: "Used in",
                                references: IO
                              }), uO.length > 0 && (0, EO.jsx)(II, {
                                title: "Changelog",
                                references: uO
                              })]
                            })
                          }

                          function kI(OO) {
                            let {
                              method: DO,
                              pageId: MO,
                              anchor: TO,
                              isCallback: SO
                            } = OO;
                            const HO = SO ? void 0 : vD().get(DO.name),
                              IO = DO.description.length > 0 || null === HO || void 0 === HO || !HO.description ? DO.description : (0, YO.z)(HO.description);
                            return (0, EO.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, EO.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, EO.jsx)(nM, {
                                  level: 2,
                                  text: DO.name,
                                  anchor: TO,
                                  className: "DocsCardTitle"
                                }), (0, EO.jsx)(wO, {
                                  text: SI(DO, SO),
                                  label: SO ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, EO.jsx)(HI, {
                                method: DO,
                                isCallback: SO
                              }), HO && null !== HO.deprecation && (0, EO.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, EO.jsx)("strong", {
                                  children: "Deprecated"
                                }), HO.deprecation && (0, EO.jsxs)(EO.Fragment, {
                                  children: [": ", (0, EO.jsx)(gM, {
                                    text: (uO = HO.deprecation, (0, mH.r)(uO, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, mH.k)("`\\w"), (OO => {
                                      let [DO] = OO;
                                      return nD().has(DO) ? `\`${DO}\`` : DO
                                    })))
                                  })]
                                })]
                              }), IO.length > 0 && (0, EO.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, EO.jsx)(TT, {
                                  blocks: IO
                                })
                              }), DO.params.length > 0 && (0, EO.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, EO.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, EO.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: DO.params.map((OO => (0, EO.jsxs)("div", {
                                    id: `${DO.name}-${TI(OO)}`,
                                    className: "DocsParam",
                                    children: [(0, EO.jsxs)("dt", {
                                      children: [(0, EO.jsx)("code", {
                                        className: "DocsParamName",
                                        children: OO.name
                                      }), (0, EO.jsx)(PM, {
                                        type: OO.type
                                      })]
                                    }), OO.description && (0, EO.jsx)("dd", {
                                      children: (0, EO.jsx)(gM, {
                                        text: OO.description
                                      })
                                    })]
                                  }, OO.name)))
                                })]
                              }), DO.returns && (DO.returns.type || DO.returns.description.length > 0) && (0, EO.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, EO.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, EO.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [DO.returns.type && (0, EO.jsx)(PM, {
                                    type: DO.returns.type
                                  }), DO.returns.description.length > 0 && (0, EO.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, EO.jsx)(TT, {
                                      blocks: DO.returns.description
                                    })
                                  })]
                                })]
                              }), (0, EO.jsx)(uI, {
                                pageId: MO,
                                anchor: TO
                              })]
                            });
                            var uO
                          }

                          function aI(OO) {
                            var DO;
                            return null !== OO.defaultValue && "undefined" !== OO.defaultValue ? OO.defaultValue : null !== (DO = OO.example) && void 0 !== DO ? DO : "value"
                          }

                          function QI(OO) {
                            let {
                              setting: DO,
                              pageId: MO,
                              anchor: TO,
                              setterSnippet: SO
                            } = OO;
                            const HO = null === DO.defaultValue ? null : uM(DO.defaultValue);
                            return (0, EO.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, EO.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, EO.jsx)(nM, {
                                  level: 2,
                                  text: DO.name,
                                  anchor: TO,
                                  className: "DocsCardTitle"
                                }), (0, EO.jsx)(wO, {
                                  text: SO(DO.name, aI(DO)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, EO.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, EO.jsxs)("div", {
                                  children: [(0, EO.jsx)("dt", {
                                    children: "Type"
                                  }), (0, EO.jsx)("dd", {
                                    children: (0, EO.jsx)(PM, {
                                      type: DO.type
                                    })
                                  })]
                                }), null !== DO.defaultValue && (0, EO.jsxs)("div", {
                                  children: [(0, EO.jsx)("dt", {
                                    children: "Default"
                                  }), (0, EO.jsx)("dd", {
                                    children: (0, EO.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [HO && (0, EO.jsx)(kM, {
                                        colour: HO
                                      }), DO.defaultValue]
                                    })
                                  })]
                                }), null !== DO.example && (0, EO.jsxs)("div", {
                                  children: [(0, EO.jsx)("dt", {
                                    children: "Example"
                                  }), (0, EO.jsx)("dd", {
                                    children: (0, EO.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: DO.example
                                    })
                                  })]
                                })]
                              }), DO.description.length > 0 && (0, EO.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, EO.jsx)(TT, {
                                  blocks: DO.description
                                })
                              }), (0, EO.jsx)(uI, {
                                pageId: MO,
                                anchor: TO
                              })]
                            })
                          }

                          function LI(OO) {
                            let {
                              section: DO
                            } = OO;
                            return (0, EO.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, EO.jsx)(nM, {
                                level: 2,
                                text: DO.heading.text,
                                anchor: DO.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, EO.jsx)("div", {
                                className: "DocsProse",
                                children: (0, EO.jsx)(TT, {
                                  blocks: DO.blocks
                                })
                              })]
                            })
                          }

                          function gI(OO) {
                            let {
                              section: DO
                            } = OO;
                            return (0, EO.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, EO.jsx)(nM, {
                                level: DO.heading.level,
                                text: DO.heading.text,
                                anchor: DO.heading.anchor
                              }), (0, EO.jsx)(TT, {
                                blocks: DO.blocks
                              })]
                            })
                          }
                          var zI = MO(2349);

                          function EI(OO) {
                            let {
                              action: DO,
                              detail: MO
                            } = OO;
                            return (0, EO.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [DO, (0, EO.jsx)("span", {
                                className: "DocsActionDetail",
                                children: MO
                              })]
                            })
                          }

                          function PI(OO) {
                            let {
                              label: DO,
                              fileName: MO,
                              detail: TO,
                              blob: SO
                            } = OO;
                            return (0, EO.jsx)(EI, {
                              action: (0, EO.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, zI.d)(SO(), MO)
                                },
                                "aria-label": `Download ${MO}`,
                                children: [(0, EO.jsx)(xO, {
                                  name: "layers"
                                }), (0, EO.jsx)("span", {
                                  children: DO
                                })]
                              }),
                              detail: (0, EO.jsxs)(EO.Fragment, {
                                children: [(0, EO.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: MO
                                }), TO && (0, EO.jsx)("span", {
                                  children: TO
                                })]
                              })
                            })
                          }

                          function xI(OO) {
                            let {
                              title: DO,
                              downloads: MO
                            } = OO;
                            return (0, EO.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, EO.jsx)(nM, {
                                level: 2,
                                text: DO,
                                anchor: (0, YO.s)(DO)
                              }), MO.map((OO => (0, EO.jsx)(PI, {
                                label: OO.name,
                                fileName: OO.fileName,
                                detail: OO.detail,
                                blob: OO.blob
                              }, OO.fileName)))]
                            })
                          }

                          function XI() {
                            const [OO, DO] = (0, TO.useState)(null), [SO, HO] = (0, TO.useState)(!1);
                            return (0, TO.useEffect)((() => {
                              let OO = !1;
                              return MO.e(173).then((() => MO(42729))).then((MO => {
                                const TO = MO.getShaderKitDownloads();
                                OO || DO(TO)
                              })).catch((DO => {
                                console.error("Could not load the shader pack downloads", DO), OO || HO(!0)
                              })), () => {
                                OO = !0
                              }
                            }), []), SO ? (0, EO.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : OO ? (0, EO.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, EO.jsx)(xI, {
                                title: "Packs",
                                downloads: OO.packs
                              }), (0, EO.jsx)(xI, {
                                title: "Presets",
                                downloads: OO.presets
                              }), (0, EO.jsx)(xI, {
                                title: "API files",
                                downloads: OO.apiFiles
                              })]
                            }) : (0, EO.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var pI = MO(7815);

                          function wI() {
                            return (0, EO.jsx)(EI, {
                              action: (0, EO.jsxs)(IO.d, {
                                className: "DocsActionButton",
                                to: pI.V,
                                children: [(0, EO.jsx)(xO, {
                                  name: "sparkle"
                                }), (0, EO.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function CI() {
                            const OO = mO(),
                              DO = (0, uS.b)(),
                              [MO, SO] = (0, TO.useState)(wS),
                              IO = (0, TO.useMemo)((() => OO.map((OO => OO.name))), [OO]),
                              {
                                filter: uO,
                                setFilter: kO,
                                targetName: aO
                              } = pS(IO, FO),
                              QO = uO.trim().toLowerCase(),
                              LO = (0, TO.useMemo)((() => QO ? OO.filter((OO => [OO.name, OO.file, OO.blocks].some((OO => OO.toLowerCase().includes(QO))))) : OO), [OO, QO]);
                            return (0, EO.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, EO.jsx)(PI, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([hO], {
                                  type: "text/markdown"
                                })
                              }), (0, EO.jsx)(aT, {
                                className: "DocsFilterBar",
                                value: uO,
                                placeholder: `Search ${OO.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: OO => {
                                  kO(OO), SO(wS)
                                },
                                count: QO ? {
                                  visible: LO.length,
                                  total: OO.length
                                } : null
                              }), (0, EO.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: LO.slice(0, MO).map((OO => {
                                  var MO;
                                  const TO = null !== (MO = null === DO || void 0 === DO ? void 0 : DO.getBlockTextureUrl(OO.file)) && void 0 !== MO ? MO : null;
                                  return (0, EO.jsxs)("div", {
                                    id: FO(OO.name),
                                    className: HO()("DocsCatalogueTile", {
                                      Linked: OO.name === aO
                                    }),
                                    children: [(0, EO.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: TO && (0, EO.jsx)(ZS, {
                                        src: TO
                                      })
                                    }), (0, EO.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: OO.name,
                                      children: [(0, EO.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: rO
                                      }), OO.name.slice(rO.length)]
                                    }), (0, EO.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [OO.file, OO.frames && ` (${OO.frames})`]
                                    }), OO.blocks && (0, EO.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: OO.blocks
                                    }), (0, EO.jsx)(wO, {
                                      text: OO.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, OO.name)
                                }))
                              }), LO.length > MO && (0, EO.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  SO(LO.length)
                                },
                                children: ["Show all ", LO.length]
                              }), 0 === LO.length && (0, EO.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function ZI(OO) {
                            let {
                              section: DO,
                              query: MO
                            } = OO;
                            const {
                              intro: TO
                            } = TD(DO);
                            return (0, EO.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, EO.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, EO.jsx)(nM, {
                                  level: DO.heading.level,
                                  text: DO.heading.text,
                                  anchor: DO.heading.anchor
                                }), (!MO || SD("", TO, MO)) && (0, EO.jsx)(TT, {
                                  blocks: TO
                                })]
                              }), HD(DO, MO).map((OO => (0, EO.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, EO.jsx)(nM, {
                                  level: 3,
                                  text: OO.heading.text,
                                  anchor: OO.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, EO.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, EO.jsx)(TT, {
                                    blocks: OO.blocks
                                  })
                                })]
                              }, OO.heading.anchor)))]
                            })
                          }
                          const KI = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function UI(OO) {
                            var DO, MO;
                            return null !== (DO = null === (MO = OO.cardKind) || void 0 === MO ? void 0 : MO.many) && void 0 !== DO ? DO : KI[OO.layout]
                          }

                          function sI(OO, DO, MO) {
                            return "wgsl" !== OO.layout ? DO.length : DO.reduce(((OO, DO) => OO + HD(DO, MO).length), 0)
                          }

                          function AI(OO) {
                            let {
                              page: DO,
                              section: MO,
                              query: TO
                            } = OO;
                            if ("wgsl" === DO.layout) return (0, EO.jsx)(ZI, {
                              section: MO,
                              query: TO
                            });
                            if ("methods" === DO.layout || "callbacks" === DO.layout) return (0, EO.jsx)(kI, {
                              method: zT(MO),
                              pageId: DO.id,
                              anchor: MO.heading.anchor,
                              isCallback: "callbacks" === DO.layout
                            });
                            if ("settings" === DO.layout) {
                              const OO = function(OO) {
                                const DO = {
                                  name: OO.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const TO of OO.blocks) {
                                  var MO;
                                  if (gT(TO)) continue;
                                  const OO = "paragraph" === TO.kind ? TO.text.match(ET) : null;
                                  if (!OO) {
                                    DO.description.push(TO);
                                    continue
                                  }
                                  const SO = null !== (MO = LT(OO[2])) && void 0 !== MO ? MO : OO[2];
                                  "Type" === OO[1] ? DO.type = SO : "Default" === OO[1] ? DO.defaultValue = SO : "" !== SO && (DO.example = SO)
                                }
                                return DO.type ? DO : null
                              }(MO);
                              if (OO) return (0, EO.jsx)(QI, {
                                setting: OO,
                                pageId: DO.id,
                                anchor: MO.heading.anchor,
                                setterSnippet: DO.setterSnippet
                              })
                            }
                            return "snippets" === DO.layout ? (0, EO.jsx)(LI, {
                              section: MO
                            }) : "changelog" === DO.layout ? (0, EO.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, EO.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, EO.jsx)(nM, {
                                  level: 2,
                                  text: MO.heading.text,
                                  anchor: MO.heading.anchor
                                })
                              }), (0, EO.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, EO.jsx)(TT, {
                                  blocks: PT(MO.blocks)
                                })
                              })]
                            }) : DO.gallery ? (0, EO.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, EO.jsx)(nM, {
                                level: MO.heading.level,
                                text: MO.heading.text,
                                anchor: MO.heading.anchor
                              }), (0, EO.jsx)(PS, {
                                kind: DO.gallery,
                                content: jD(DO),
                                blocks: MO.blocks
                              })]
                            }) : (0, EO.jsx)(gI, {
                              section: MO
                            })
                          }

                          function RI(OO) {
                            var DO, MO, SO;
                            let {
                              page: HO,
                              onTocChange: IO
                            } = OO;
                            const uO = jD(HO),
                              [kO, aO] = (0, TO.useState)(""),
                              QO = "article" !== HO.layout,
                              LO = IT(HO.gallery) ? HO.gallery : null,
                              gO = null !== LO,
                              zO = kO.trim().toLowerCase(),
                              PO = (0, TO.useRef)(null),
                              xO = (0, TO.useCallback)((OO => {
                                var DO;
                                null === (DO = PO.current) || void 0 === DO || DO.preview(OO)
                              }), []),
                              XO = (0, TO.useMemo)((() => {
                                if (!HO.hasParticlePlayground) return [];
                                const OO = wT(uO.intro).find((OO => "names" === OO.kind && !OO.names.some((OO => null !== eT(OO.name)))));
                                return "names" === (null === OO || void 0 === OO ? void 0 : OO.kind) ? OO.names.map((OO => OO.name)) : []
                              }), [HO, uO]),
                              pO = (0, TO.useMemo)((() => {
                                if (!HO.hasTextPlayground) return [];
                                const OO = uO.sections.flatMap((OO => OO.blocks.flatMap((OO => {
                                  var DO;
                                  return (null !== (DO = pT(OO)) && void 0 !== DO ? DO : []).flatMap((OO => eM(OO.name) ? [OO.name] : []))
                                }))));
                                return [...new Set(OO)]
                              }), [HO, uO]),
                              wO = (0, TO.useMemo)((() => zO ? uO.sections.filter((OO => SD(OO.heading.text, OO.blocks, zO))) : uO.sections), [uO, zO]),
                              CO = (0, TO.useMemo)((() => function(OO, DO) {
                                let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return OO.hasTextureCatalogue ? [] : "wgsl" === OO.layout ? DO.flatMap((OO => {
                                  const DO = HD(OO, MO).map((OO => ({
                                    anchor: OO.heading.anchor,
                                    text: OO.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: OO.heading.anchor,
                                    text: OO.heading.text,
                                    level: 2
                                  }, ...DO]
                                })) : "article" !== OO.layout ? DO.map((OO => ({
                                  anchor: OO.heading.anchor,
                                  text: OO.heading.text,
                                  level: 2
                                }))) : DO.flatMap((OO => {
                                  const DO = OO.blocks.flatMap((OO => "heading" === OO.kind && 3 === OO.level ? [{
                                    anchor: OO.anchor,
                                    text: OO.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: OO.heading.anchor,
                                    text: OO.heading.text,
                                    level: 2
                                  }, ...DO]
                                }))
                              }(HO, wO, zO)), [HO, wO, zO]),
                              ZO = sI(HO, uO.sections, ""),
                              KO = null !== (DO = HO.childPageIds) && void 0 !== DO ? DO : HO.cardPageIds;
                            return (0, TO.useEffect)((() => {
                              IO(CO)
                            }), [CO, IO]), (0, EO.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, EO.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, EO.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [uO.title || HO.title, HO.badge && (0, EO.jsx)(CM, {
                                    label: HO.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, EO.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (MO = null === (SO = HO.badge) || void 0 === SO ? void 0 : SO.note) && void 0 !== MO ? MO : HO.summary
                                }), (0, EO.jsx)(cS, {
                                  page: HO
                                }), QO && (0, EO.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, EO.jsxs)("span", {
                                    children: [(0, EO.jsx)("strong", {
                                      children: ZO
                                    }), " ", UI(HO)]
                                  })
                                })]
                              }), "" === HO.slug && (0, EO.jsx)(XS, {}), LO && (0, EO.jsx)(KS, {
                                kind: LO
                              }, LO), HO.hasParticlePlayground && (0, EO.jsx)(OH, {
                                ref: PO,
                                textures: XO
                              }), !gO && uO.intro.length > 0 && (0, EO.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: HO.gallery ? (0, EO.jsx)(kS.Provider, {
                                  value: HO.hasParticlePlayground ? xO : null,
                                  children: (0, EO.jsx)(PS, {
                                    kind: HO.gallery,
                                    content: uO,
                                    blocks: uO.intro
                                  })
                                }) : (0, EO.jsx)(TT, {
                                  blocks: PT(uO.intro)
                                })
                              }), HO.hasShaderPackBrowse && (0, EO.jsx)(wI, {}), HO.hasTextPlayground && (0, EO.jsx)(xH, {
                                fontAwesomeIcons: pO
                              }), HO.hasVoicePlayground && (0, EO.jsx)(BH, {}), KO && (0, EO.jsx)(XS, {
                                cards: KO.map((OO => ({
                                  pageId: OO
                                }))),
                                label: HO.title
                              }), HO.hasTextureCatalogue && (0, EO.jsx)(CI, {}), HO.hasShaderDownloads && (0, EO.jsx)(XI, {}), QO && (0, EO.jsx)(aT, {
                                className: "DocsFilterBar",
                                value: kO,
                                placeholder: `Filter ${ZO} ${UI(HO)}\u2026`,
                                label: `Filter ${UI(HO)}`,
                                onChange: aO,
                                count: zO ? {
                                  visible: sI(HO, wO, zO),
                                  total: ZO
                                } : null
                              }), !gO && !HO.hasTextureCatalogue && (0, EO.jsxs)("div", {
                                className: `DocsSections Layout-${HO.layout}`,
                                children: [wO.map((OO => (0, EO.jsx)(AI, {
                                  page: HO,
                                  section: OO,
                                  query: zO
                                }, OO.heading.anchor))), zO && 0 === wO.length && (0, EO.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", UI(HO), " match \u201c", kO, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const jI = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function eI(OO) {
                            let {
                              entry: DO,
                              isActive: MO,
                              onNavigate: TO,
                              label: SO,
                              children: IO
                            } = OO;
                            return (0, EO.jsx)("a", {
                              href: `#${DO.anchor}`,
                              "aria-label": SO,
                              className: HO()(`Level${DO.level}`, {
                                Active: MO
                              }),
                              "aria-current": MO ? "location" : void 0,
                              onClick: OO => {
                                OO.preventDefault(), TO(DO.anchor)
                              },
                              children: IO
                            })
                          }

                          function yI(OO) {
                            let {
                              toc: DO,
                              activeAnchor: MO,
                              onNavigate: SO
                            } = OO;
                            const IO = Math.max(0, DO.findIndex((OO => OO.anchor === MO))),
                              uO = (0, TO.useRef)(null),
                              kO = (0, TO.useRef)(!1);
                            (0, TO.useEffect)((() => {
                              var OO, MO;
                              const TO = null === (OO = uO.current) || void 0 === OO ? void 0 : OO.closest(".DocsToc"),
                                SO = null === (MO = uO.current) || void 0 === MO ? void 0 : MO.querySelector(".DocsTimelineNotch.Active");
                              if (!TO || !SO) return;
                              let HO = 0;
                              if (IO === DO.length - 1) HO = TO.scrollHeight;
                              else if (IO > 0) {
                                const OO = TO.getBoundingClientRect(),
                                  DO = SO.getBoundingClientRect();
                                HO = TO.scrollTop + DO.top + DO.height / 2 - (OO.top + TO.clientHeight / 2)
                              }
                              TO.scrollTo({
                                top: HO,
                                behavior: kO.current ? "smooth" : "auto"
                              }), kO.current = !0
                            }), [IO, DO.length]);
                            const aO = [];
                            return DO.forEach(((OO, DO) => {
                              var MO, TO, SO;
                              const HO = function(OO) {
                                  const DO = OO.trim().match(jI);
                                  return DO ? {
                                    day: DO[1],
                                    month: `${DO[2]} ${DO[3]}`
                                  } : null
                                }(OO.text),
                                IO = null !== (MO = null === HO || void 0 === HO ? void 0 : HO.month) && void 0 !== MO ? MO : null;
                              null !== IO && (null === (TO = aO.at(-1)) || void 0 === TO ? void 0 : TO.month) === IO || aO.push({
                                month: IO,
                                entries: []
                              }), aO.at(-1).entries.push({
                                entry: OO,
                                day: null !== (SO = null === HO || void 0 === HO ? void 0 : HO.day) && void 0 !== SO ? SO : null,
                                index: DO
                              })
                            })), (0, EO.jsx)("ol", {
                              ref: uO,
                              className: "DocsTimeline",
                              children: aO.map((OO => {
                                let {
                                  month: DO,
                                  entries: MO
                                } = OO;
                                return (0, EO.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [DO && (0, EO.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: DO
                                  }), (0, EO.jsx)("ol", {
                                    children: MO.map((OO => {
                                      let {
                                        entry: DO,
                                        day: MO,
                                        index: TO
                                      } = OO;
                                      return (0, EO.jsx)("li", {
                                        className: HO()("DocsTimelineNotch", {
                                          Passed: TO < IO,
                                          Active: TO === IO
                                        }),
                                        children: (0, EO.jsx)(eI, {
                                          entry: DO,
                                          isActive: TO === IO,
                                          onNavigate: SO,
                                          label: DO.text,
                                          children: (0, EO.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== MO && void 0 !== MO ? MO : DO.text
                                          })
                                        })
                                      }, DO.anchor)
                                    }))
                                  })]
                                }, MO[0].entry.anchor)
                              }))
                            })
                          }

                          function iI(OO) {
                            let {
                              isChangelog: DO,
                              toc: MO,
                              activeAnchor: TO,
                              onNavigate: SO
                            } = OO;
                            return 0 === MO.length ? null : (0, EO.jsxs)(EO.Fragment, {
                              children: [(0, EO.jsx)("div", {
                                className: "DocsTocTitle",
                                children: DO ? "Updates" : "On this page"
                              }), DO ? (0, EO.jsx)(yI, {
                                toc: MO,
                                activeAnchor: TO,
                                onNavigate: SO
                              }) : (0, EO.jsx)("ul", {
                                children: MO.map((OO => (0, EO.jsx)("li", {
                                  children: (0, EO.jsx)(eI, {
                                    entry: OO,
                                    isActive: OO.anchor === TO,
                                    onNavigate: SO,
                                    children: OO.text.replace(/`/g, "")
                                  })
                                }, OO.anchor)))
                              })]
                            })
                          }
                          const YI = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            WI = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            fI = 20,
                            NI = 10,
                            lI = 40,
                            dI = 120,
                            qI = new Map;

                          function hI(OO) {
                            if (OO.hasTextureCatalogue) return mO().map((DO => ({
                              page: OO,
                              anchor: FO(DO.name),
                              title: DO.name,
                              kind: "Texture",
                              text: DO.blocks,
                              listedUnder: OO.title
                            })));
                            const DO = OO.gallery;
                            if (!DO) return [];
                            if (IT(DO)) return function(OO) {
                              return kT(OO).entries.map((OO => OO.name))
                            }(DO).map((MO => ({
                              page: OO,
                              anchor: ZT(DO, MO),
                              title: MO,
                              kind: WI[DO],
                              text: "",
                              listedUnder: OO.title
                            })));
                            const MO = jD(OO);
                            return (0, YO.v)(MO).flatMap((TO => {
                              const SO = TO.heading ? `${OO.title} \u203a ${TO.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : OO.title;
                              return UT(DO, MO, TO.blocks).flatMap((MO => "names" !== MO.kind ? [] : MO.names.map((TO => {
                                const HO = MO.isSongs ? "Song" : WI[DO];
                                return {
                                  page: OO,
                                  anchor: TO.anchor,
                                  title: TO.name,
                                  kind: HO,
                                  text: "",
                                  listedUnder: SO
                                }
                              }))))
                            }))
                          }

                          function rI(OO) {
                            return OO.filter((OO => "paragraph" === OO.kind)).map(YO.i).join(" ").replace(/[`*]/g, "")
                          }

                          function cI(OO) {
                            return jD(OO).sections.flatMap((DO => TD(DO).cards.map((DO => {
                              var MO, TO;
                              return {
                                page: OO,
                                anchor: DO.heading.anchor,
                                title: DO.heading.text,
                                kind: null !== (MO = null === (TO = OO.cardKind) || void 0 === TO ? void 0 : TO.one) && void 0 !== MO ? MO : "Section",
                                text: rI(DO.blocks)
                              }
                            }))))
                          }

                          function JI(OO, DO, MO) {
                            const TO = OO.title.toLowerCase();
                            let SO = 0;
                            if (TO === DO) SO = 100;
                            else if (TO.startsWith(DO)) SO = 80;
                            else if (TO.includes(DO)) SO = 60;
                            else if (MO.every((OO => TO.includes(OO)))) SO = 45;
                            else {
                              if (!OO.text.toLowerCase().includes(DO)) return 0;
                              SO = 20
                            }
                            return SO - Math.min(TO.length / 10, 9) + ("Page" === OO.kind ? 8 : "Method" === OO.kind ? 3 : 0) - (OO.listedUnder ? fI : 0)
                          }

                          function BI(OO, DO) {
                            const MO = OO.toLowerCase().indexOf(DO),
                              TO = Math.max(0, MO - dI / 3);
                            return `${TO>0?"\u2026":""}${OO.slice(TO,TO+dI)}${TO+dI<OO.length?"\u2026":""}`
                          }

                          function mI(OO) {
                            let {
                              text: DO,
                              query: MO
                            } = OO;
                            const TO = MO ? DO.toLowerCase().indexOf(MO) : -1;
                            return -1 === TO ? (0, EO.jsx)(EO.Fragment, {
                              children: DO
                            }) : (0, EO.jsxs)(EO.Fragment, {
                              children: [DO.slice(0, TO), (0, EO.jsx)("mark", {
                                children: DO.slice(TO, TO + MO.length)
                              }), DO.slice(TO + MO.length)]
                            })
                          }

                          function FI(OO) {
                            let {
                              basePath: DO,
                              section: MO,
                              onClose: SO
                            } = OO;
                            const IO = (0, uO.t)(),
                              [kO, aO] = (0, TO.useState)(""),
                              [QO, LO] = (0, TO.useState)(0),
                              gO = (0, TO.useRef)(null),
                              zO = (0, TO.useRef)(null),
                              PO = kO.trim().toLowerCase(),
                              XO = (0, TO.useMemo)((() => {
                                const OO = function(OO) {
                                  let DO = qI.get(OO);
                                  DO || (DO = UD.filter((DO => DO.section === OO)).flatMap((OO => {
                                    const DO = jD(OO),
                                      MO = {
                                        page: OO,
                                        anchor: "",
                                        title: OO.title,
                                        kind: "Page",
                                        text: OO.summary
                                      };
                                    if (OO.hasTextureCatalogue) return [MO, ...hI(OO)];
                                    if ("wgsl" === OO.layout) return [MO, ...DO.sections.map((DO => ({
                                      page: OO,
                                      anchor: DO.heading.anchor,
                                      title: DO.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...cI(OO)];
                                    const TO = DO.sections.flatMap((DO => {
                                      const MO = {
                                          page: OO,
                                          anchor: DO.heading.anchor,
                                          title: DO.heading.text.replace(/`/g, ""),
                                          kind: YI[OO.layout],
                                          text: rI(DO.blocks)
                                        },
                                        TO = DO.blocks.flatMap((DO => "article" === OO.layout && "heading" === DO.kind && 3 === DO.level ? [{
                                          page: OO,
                                          anchor: DO.anchor,
                                          title: DO.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: MO.title
                                        }] : []));
                                      return [MO, ...TO]
                                    }));
                                    return [MO, ...TO, ...hI(OO)]
                                  })), qI.set(OO, DO));
                                  return DO
                                }(MO);
                                if (!PO) return OO.filter((OO => "Page" === OO.kind));
                                const DO = PO.split(/\s+/);
                                let TO = 0;
                                return OO.map((OO => ({
                                  entry: OO,
                                  score: JI(OO, PO, DO)
                                }))).filter((OO => OO.score > 0)).sort(((OO, DO) => DO.score - OO.score)).filter((OO => !OO.entry.listedUnder || (TO++, TO <= NI))).slice(0, lI).map((OO => OO.entry))
                              }), [PO, MO]);
                            (0, TO.useEffect)((() => {
                              LO(0)
                            }), [PO]), (0, TO.useEffect)((() => {
                              const OO = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === OO || void 0 === OO || OO.focus()
                              }
                            }), []), (0, TO.useEffect)((() => {
                              var OO, DO;
                              null === (OO = gO.current) || void 0 === OO || null === (DO = OO.querySelector(".Active")) || void 0 === DO || DO.scrollIntoView({
                                block: "nearest"
                              })
                            }), [QO]);
                            const pO = OO => {
                              IO(YD(DO, OO.page, OO.anchor)), SO()
                            };
                            return (0, EO.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: OO => {
                                OO.target === OO.currentTarget && SO()
                              },
                              children: (0, EO.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: OO => {
                                  OO.target !== zO.current && OO.preventDefault()
                                },
                                onKeyDown: OO => {
                                  if ("Escape" === OO.key) SO();
                                  else if ("Tab" === OO.key) {
                                    var DO;
                                    OO.preventDefault(), null === (DO = zO.current) || void 0 === DO || DO.focus()
                                  }
                                },
                                children: [(0, EO.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, EO.jsx)(xO, {
                                    name: "magnifying-glass"
                                  }), (0, EO.jsx)("input", {
                                    ref: zO,
                                    autoFocus: !0,
                                    value: kO,
                                    placeholder: dS[MO].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": XO.length > 0 ? `DocsSearchResult-${QO}` : void 0,
                                    onChange: OO => {
                                      aO(OO.target.value)
                                    },
                                    onKeyDown: OO => {
                                      if ("ArrowDown" === OO.key || "ArrowUp" === OO.key) {
                                        OO.preventDefault();
                                        const DO = "ArrowDown" === OO.key ? 1 : -1;
                                        LO((QO + DO + XO.length) % Math.max(XO.length, 1))
                                      } else "Enter" === OO.key && XO[QO] && pO(XO[QO])
                                    }
                                  }), (0, EO.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, EO.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: gO,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!PO && (0, EO.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), XO.map(((OO, DO) => {
                                    var MO;
                                    return (0, EO.jsxs)("li", {
                                      id: `DocsSearchResult-${DO}`,
                                      role: "option",
                                      "aria-selected": DO === QO,
                                      className: HO()("DocsSearchResult", {
                                        Active: DO === QO
                                      }),
                                      onMouseMove: () => {
                                        LO(DO)
                                      },
                                      onClick: () => {
                                        pO(OO)
                                      },
                                      children: [(0, EO.jsx)(xO, {
                                        name: OO.page.icon
                                      }), (0, EO.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, EO.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, EO.jsx)(mI, {
                                            text: OO.title,
                                            query: PO
                                          }), "Page" === OO.kind && OO.page.badge && (0, EO.jsx)(CM, {
                                            label: OO.page.badge.label
                                          })]
                                        }), OO.text && (0, EO.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, EO.jsx)(mI, {
                                            text: BI(OO.text, PO),
                                            query: PO
                                          })
                                        })]
                                      }), (0, EO.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === OO.kind ? "Page" : null !== (MO = OO.listedUnder) && void 0 !== MO ? MO : `${OO.kind} \xb7 ${OO.page.title}`
                                      })]
                                    }, `${OO.page.id}#${OO.anchor}`)
                                  })), PO && 0 === XO.length && (0, EO.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", kO, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function tI(OO, DO) {
                            if (DO < 10) return `${OO.toFixed(1)}s`;
                            const MO = Math.floor(OO);
                            return `${Math.floor(MO/60)}:${String(MO%60).padStart(2,"0")}`
                          }

                          function oI() {
                            const OO = OS((OO => OO.track)),
                              DO = OS((OO => OO.volume)),
                              [MO, SO] = (0, TO.useState)(0),
                              IO = (0, TO.useRef)(mT);
                            if ((0, TO.useEffect)((() => {
                                if (!OO) return;
                                if (SO(SS()), "playing" !== OO.status) return;
                                let DO = 0;
                                const MO = () => {
                                  SO(SS()), DO = requestAnimationFrame(MO)
                                };
                                return DO = requestAnimationFrame(MO), () => {
                                  cancelAnimationFrame(DO)
                                }
                              }), [OO]), !OO) return null;
                            const uO = "paused" !== OO.status,
                              kO = Math.min(MO, OO.duration);
                            return (0, EO.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, EO.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, EO.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": uO ? `Pause ${OO.name}` : `Play ${OO.name}`,
                                  onClick: TS,
                                  children: (0, EO.jsx)(xO, {
                                    name: uO ? "pause" : "play"
                                  })
                                }), (0, EO.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, EO.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, EO.jsx)("code", {
                                      children: OO.name
                                    }), (0, EO.jsx)("span", {
                                      children: OO.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, EO.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, EO.jsx)("span", {
                                      children: tI(kO, OO.duration)
                                    }), (0, EO.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: OO.duration || 1,
                                      step: .01,
                                      value: kO,
                                      disabled: 0 === OO.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${tI(kO,OO.duration)} of ${tI(OO.duration,OO.duration)}`,
                                      onChange: OO => {
                                        const DO = Number(OO.target.value);
                                        ! function(OO) {
                                          var DO;
                                          VT = OO, null === (DO = oT) || void 0 === DO || DO.seek(OO)
                                        }(DO), SO(DO)
                                      }
                                    }), (0, EO.jsx)("span", {
                                      children: OO.duration > 0 ? tI(OO.duration, OO.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, EO.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, EO.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === DO ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === DO ? HS(IO.current) : (IO.current = DO, HS(0))
                                    },
                                    children: (0, EO.jsx)(xO, {
                                      name: "volume",
                                      className: HO()({
                                        Muted: 0 === DO
                                      })
                                    })
                                  }), (0, EO.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: DO,
                                    "aria-label": "Volume",
                                    onChange: OO => {
                                      HS(Number(OO.target.value))
                                    }
                                  })]
                                }), (0, EO.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var DO;
                                    null === (DO = document.querySelector(`[data-docs-track="${CSS.escape(FT(OO.name,OO.isSong))}"]`)) || void 0 === DO || DO.focus(), IS()
                                  },
                                  children: (0, EO.jsx)(xO, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var vI = MO(27);
                          const VI = "docsTheme",
                            bI = window.matchMedia("(prefers-color-scheme: light)");

                          function GI(OO) {
                            let {
                              theme: DO,
                              onChange: MO
                            } = OO;
                            const TO = "dark" === DO ? "light" : "dark";
                            return (0, EO.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${TO} theme`,
                              title: `Switch to ${TO} theme`,
                              onClick: () => {
                                MO(TO)
                              },
                              children: (0, EO.jsx)(xO, {
                                name: "dark" === DO ? "moon" : "sun"
                              })
                            })
                          }
                          const nI = "https://github.com/Bloxdy/code-api",
                            Ou = "https://discord.gg/playbloxd",
                            Du = 180,
                            Mu = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function Tu(OO) {
                            let {
                              basePath: DO,
                              activePage: MO,
                              embedded: TO,
                              onNavigate: SO
                            } = OO;
                            return (0, EO.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: qS(MO.section, TO).map((OO => (0, EO.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, EO.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: OO.title
                                }), OO.links.map((OO => {
                                  var TO;
                                  let {
                                    pageId: uO,
                                    label: kO
                                  } = OO;
                                  const aO = AD(uO);
                                  return (0, EO.jsxs)(IO.d, {
                                    to: YD(DO, aO),
                                    className: HO()("DocsNavLink", {
                                      Active: aO.id === MO.id
                                    }),
                                    "aria-current": aO.id === MO.id ? "page" : void 0,
                                    onClick: SO,
                                    children: [(0, EO.jsx)(xO, {
                                      name: aO.icon
                                    }), (0, EO.jsxs)("span", {
                                      children: [null !== (TO = null !== kO && void 0 !== kO ? kO : aO.navTitle) && void 0 !== TO ? TO : aO.title, aO.badge && (0, EO.jsx)(CM, {
                                        label: aO.badge.label
                                      })]
                                    })]
                                  }, aO.id)
                                }))]
                              }, OO.key)))
                            })
                          }

                          function Su(OO) {
                            let {
                              basePath: DO,
                              page: MO
                            } = OO;
                            const TO = (SO = MO.section, sD.filter((OO => OO.section === SO)).flatMap((OO => OO.pageIds)));
                            var SO;
                            const HO = TO.indexOf(MO.id),
                              uO = HO > 0 ? AD(TO[HO - 1]) : null,
                              kO = HO < TO.length - 1 ? AD(TO[HO + 1]) : null;
                            return (0, EO.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [uO ? (0, EO.jsxs)(IO.d, {
                                className: "DocsPagerLink Previous",
                                to: YD(DO, uO),
                                children: [(0, EO.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, EO.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: uO.title
                                })]
                              }) : (0, EO.jsx)("span", {}), kO && (0, EO.jsxs)(IO.d, {
                                className: "DocsPagerLink Next",
                                to: YD(DO, kO),
                                children: [(0, EO.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, EO.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: kO.title
                                })]
                              })]
                            })
                          }

                          function Hu(OO) {
                            let {
                              basePath: DO,
                              embedded: MO = !1
                            } = OO;
                            const {
                              pageSlug: SO = "",
                              subPageSlug: aO
                            } = (0, uO.z)(), QO = (0, uO.s)(), LO = (0, uO.t)(), gO = (zO = aO ? `${SO}/${aO}` : SO, UD.find((OO => OO.slug === zO)));
                            var zO;
                            const [PO, XO] = function() {
                              const [OO, DO] = (0, TO.useState)((() => {
                                const OO = vI.g.getItem(VI);
                                return "dark" === OO || "light" === OO ? OO : null
                              })), [MO, SO] = (0, TO.useState)(bI.matches ? "light" : "dark");
                              return (0, TO.useEffect)((() => {
                                const OO = () => {
                                  SO(bI.matches ? "light" : "dark")
                                };
                                return bI.addEventListener("change", OO), () => {
                                  bI.removeEventListener("change", OO)
                                }
                              }), []), [null !== OO && void 0 !== OO ? OO : MO, OO => {
                                vI.g.setItem(VI, OO), DO(OO)
                              }]
                            }(), [pO, wO] = (0, TO.useState)(null), [CO, ZO] = (0, TO.useState)(!1), [KO, UO] = (0, TO.useState)(!1), [sO, AO] = (0, TO.useState)([]), RO = function(OO, DO) {
                              const [MO, SO] = (0, TO.useState)("");
                              return (0, TO.useEffect)((() => {
                                if (!DO) return;
                                let MO = 0;
                                const TO = () => {
                                    var TO, HO;
                                    MO = 0;
                                    const IO = DO.getBoundingClientRect().top + Du;
                                    let uO = null !== (TO = null === (HO = OO[0]) || void 0 === HO ? void 0 : HO.anchor) && void 0 !== TO ? TO : "";
                                    for (const DO of OO) {
                                      const OO = document.getElementById(DO.anchor);
                                      OO && OO.getBoundingClientRect().top <= IO && (uO = DO.anchor)
                                    }
                                    DO.scrollTop + DO.clientHeight >= DO.scrollHeight - 2 && DO.scrollTop > 0 && OO.length > 0 && (uO = OO[OO.length - 1].anchor), SO(uO)
                                  },
                                  HO = () => {
                                    MO || (MO = requestAnimationFrame(TO))
                                  };
                                return TO(), DO.addEventListener("scroll", HO, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(MO), DO.removeEventListener("scroll", HO)
                                }
                              }), [OO, DO]), MO
                            }(sO, pO), jO = "" === SO && QO.hash ? function(OO) {
                              const DO = (0, YO.r)(OO);
                              if (eD(AD("welcome"), DO)) return null;
                              const MO = Object.hasOwn(iD, DO) ? iD[DO] : null;
                              if (MO) return {
                                page: AD(MO.pageId),
                                anchor: MO.anchor
                              };
                              const TO = AD("readme");
                              return eD(TO, DO) ? {
                                page: TO,
                                anchor: DO
                              } : yD(`#${DO}`)
                            }(QO.hash) : null;
                            (0, TO.useEffect)((() => (kO.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              kO.e.set({
                                musicOnFromPage: !0
                              }), IS()
                            })), []), (0, TO.useEffect)((() => {
                              const OO = OO => {
                                const DO = OO.target;
                                if (DO.closest(".DocsTextDialog")) return;
                                const MO = DO.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(DO.tagName);
                                "k" === OO.key && (OO.metaKey || OO.ctrlKey) || "/" === OO.key && !MO ? (OO.preventDefault(), UO(!0)) : "Escape" === OO.key && ZO(!1)
                              };
                              return window.addEventListener("keydown", OO), () => {
                                window.removeEventListener("keydown", OO)
                              }
                            }), []);
                            const eO = (0, TO.useRef)(null);
                            (0, TO.useLayoutEffect)((() => {
                              var OO, DO;
                              if (!pO) return;
                              const MO = eO.current === QO.pathname;
                              eO.current = QO.pathname;
                              const TO = (0, YO.r)(QO.hash),
                                SO = TO ? document.getElementById(TO) : null;
                              if (null === (OO = pO.querySelector(".DocsTargeted")) || void 0 === OO || OO.classList.remove("DocsTargeted"), null === SO || void 0 === SO || null === (DO = SO.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === DO || DO.classList.add("DocsTargeted"), SO) {
                                var HO;
                                const OO = SO.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (HO = SO.closest(".DocsChangelogEntry")) && void 0 !== HO ? HO : SO).scrollIntoView({
                                  block: OO ? "center" : "start",
                                  behavior: MO ? "smooth" : "auto"
                                })
                              } else MO || pO.scrollTo({
                                top: 0
                              })
                            }), [pO, QO.pathname, QO.hash, QO.key]);
                            const yO = (0, TO.useCallback)((() => {
                                ZO(!1)
                              }), []),
                              iO = (0, TO.useCallback)((OO => {
                                LO({
                                  hash: OO
                                })
                              }), [LO]);
                            if (jO) return (0, EO.jsx)(uO.d, {
                              replace: !0,
                              to: YD(DO, jO.page, jO.anchor)
                            });
                            if (!gO) return (0, EO.jsx)(uO.d, {
                              replace: !0,
                              to: DO
                            });
                            const WO = MO ? "div" : "main",
                              fO = dS[gO.section];
                            return (0, EO.jsx)(MM.Provider, {
                              value: DO,
                              children: (0, EO.jsx)(SM.Provider, {
                                value: pO,
                                children: (0, EO.jsxs)("div", {
                                  ref: wO,
                                  className: HO()("DocsSite", {
                                    Embedded: MO,
                                    NavOpen: CO
                                  }),
                                  "data-theme": PO,
                                  children: [(0, EO.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, EO.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": CO ? "Close menu" : "Open menu",
                                      "aria-expanded": CO,
                                      onClick: () => {
                                        ZO(!CO)
                                      },
                                      children: (0, EO.jsx)(xO, {
                                        name: CO ? "cross" : "menu"
                                      })
                                    }), (0, EO.jsxs)(IO.d, {
                                      to: YD(DO, AD(fO.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, EO.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, EO.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, EO.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: fO.name
                                      })]
                                    }), (0, EO.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        UO(!0)
                                      },
                                      children: [(0, EO.jsx)(xO, {
                                        name: "magnifying-glass"
                                      }), (0, EO.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, EO.jsxs)("kbd", {
                                        children: [Mu ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, EO.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, EO.jsxs)("a", {
                                        href: Ou,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, EO.jsx)(xO, {
                                          name: "discord"
                                        }), (0, EO.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === gO.section && (0, EO.jsxs)("a", {
                                        href: nI,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, EO.jsx)(xO, {
                                          name: "external-link"
                                        }), (0, EO.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !MO && (0, EO.jsxs)(IO.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, EO.jsx)(xO, {
                                          name: "play"
                                        }), (0, EO.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, EO.jsx)(GI, {
                                        theme: PO,
                                        onChange: XO
                                      })]
                                    })]
                                  }), (0, EO.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, EO.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, EO.jsx)(Tu, {
                                        basePath: DO,
                                        activePage: gO,
                                        embedded: MO,
                                        onNavigate: yO
                                      })
                                    }), (0, EO.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: yO
                                    }), (0, EO.jsxs)(WO, {
                                      className: "DocsMain",
                                      children: [(0, EO.jsx)(TM.Provider, {
                                        value: gO.section,
                                        children: (0, EO.jsx)(RI, {
                                          page: gO,
                                          onTocChange: AO
                                        }, gO.id)
                                      }), (0, EO.jsx)(Su, {
                                        basePath: DO,
                                        page: gO
                                      })]
                                    }), (0, EO.jsx)("aside", {
                                      className: HO()("DocsToc", {
                                        Timeline: "changelog" === gO.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, EO.jsx)(iI, {
                                        isChangelog: "changelog" === gO.layout,
                                        toc: sO,
                                        activeAnchor: RO,
                                        onNavigate: iO
                                      })
                                    })]
                                  }), (0, EO.jsx)(oI, {}), KO && (0, EO.jsx)(FI, {
                                    basePath: DO,
                                    section: gO.section,
                                    onClose: () => {
                                      UO(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7815: (OO, DO, MO) => {
                          MO.d(DO, {
                            $: () => aO,
                            C: () => PO,
                            G: () => pO,
                            H: () => eO,
                            L: () => LO,
                            O: () => iO,
                            P: () => xO,
                            R: () => hO,
                            U: () => dO,
                            V: () => IO,
                            Y: () => qO,
                            ab: () => uO,
                            b: () => kO,
                            d: () => wO,
                            db: () => NO,
                            gb: () => lO,
                            h: () => RO,
                            kb: () => CO,
                            l: () => XO,
                            lb: () => yO,
                            m: () => zO,
                            n: () => gO,
                            p: () => YO,
                            t: () => EO,
                            v: () => WO,
                            y: () => rO
                          });
                          var TO = MO(7822),
                            SO = MO(662),
                            HO = MO(7012);
                          const IO = "/shader-packs",
                            uO = `${IO}/publish`,
                            kO = "/docs/shaders";

                          function aO(OO) {
                            return `${IO}/${encodeURIComponent(OO)}`
                          }
                          let QO = null;

                          function LO(OO) {
                            QO = OO
                          }

                          function gO() {
                            return QO
                          }

                          function zO() {
                            QO = null
                          }

                          function EO(OO) {
                            return OO.playerHasRank("developer") || OO.playerHasRank("admin")
                          }
                          const PO = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            xO = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function XO(OO, DO) {
                            return OO.withFeatures.includes(DO) ? "with" : OO.withoutFeatures.includes(DO) ? "without" : null
                          }

                          function pO(OO) {
                            return null === OO ? "with" : "with" === OO ? "without" : null
                          }

                          function wO(OO) {
                            return "with" === OO ? "only" : null === OO ? "include" : void 0
                          }

                          function CO(OO, DO) {
                            const MO = XO(OO, DO),
                              TO = OO => OO.filter((OO => OO !== DO));
                            return {
                              withFeatures: null === MO ? [...OO.withFeatures, DO] : TO(OO.withFeatures),
                              withoutFeatures: "with" === MO ? [...OO.withoutFeatures, DO] : TO(OO.withoutFeatures)
                            }
                          }
                          const ZO = "section",
                            KO = "sort",
                            UO = "filters",
                            sO = "q",
                            AO = "banned",
                            RO = "popular",
                            jO = "strict";

                          function eO(OO) {
                            var DO, MO, SO;
                            const IO = OO.get(ZO),
                              uO = (null !== (DO = OO.get(UO)) && void 0 !== DO ? DO : jO).split(","),
                              kO = OO.get(AO);
                            return {
                              section: "favourites" === IO || "mine" === IO ? IO : "explore",
                              sort: null !== (MO = TO.B.find((DO => DO === OO.get(KO)))) && void 0 !== MO ? MO : RO,
                              withFeatures: PO.filter((OO => uO.includes(OO) && !uO.includes(`-${OO}`))),
                              withoutFeatures: PO.filter((OO => uO.includes(`-${OO}`))),
                              searchQuery: (null === (SO = OO.get(sO)) || void 0 === SO ? void 0 : SO.slice(0, TO.L)) || null,
                              pageNumber: (0, HO.d)(OO.get(HO.b)),
                              banned: "only" === kO ? "with" : "include" === kO ? null : "without"
                            }
                          }

                          function yO(OO, DO) {
                            var MO;
                            const TO = fO(DO);
                            (0, HO.g)(OO, ZO, "explore" === DO.section ? null : DO.section), (0, HO.g)(OO, KO, DO.sort === RO ? null : DO.sort), (0, HO.g)(OO, UO, TO === jO ? null : TO), (0, HO.g)(OO, sO, DO.searchQuery), (0, HO.g)(OO, AO, null !== (MO = wO(DO.banned)) && void 0 !== MO ? MO : null), (0, HO.i)(OO, DO.pageNumber)
                          }

                          function iO(OO) {
                            const DO = new URLSearchParams;
                            return yO(DO, {
                              section: "explore",
                              sort: RO,
                              withFeatures: "strict" === OO ? [OO] : [OO, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${IO}?${DO.toString()}`
                          }

                          function YO(OO) {
                            return fO(OO) === jO
                          }

                          function WO(OO) {
                            return null !== OO.searchQuery || "with" === OO.banned || fO(OO) !== jO
                          }

                          function fO(OO) {
                            return PO.flatMap((DO => {
                              const MO = XO(OO, DO);
                              return "with" === MO ? [DO] : "without" === MO ? [`-${DO}`] : []
                            })).join(",")
                          }
                          const NO = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            lO = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function dO(OO) {
                            return Math.round(100 * Math.max(0, 1 - 1 / OO))
                          }

                          function qO(OO, DO, MO, SO) {
                            const HO = [];
                            OO.isBanned && HO.push({
                              tone: "warning",
                              text: SO("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: IO
                            } = OO;
                            if (null === OO.brokenError || IO && !IO.error || HO.push({
                                tone: "warning",
                                text: SO("shaderPackListing:ownerBroken"),
                                detail: OO.brokenError
                              }), null !== IO && void 0 !== IO && IO.error) HO.push({
                              tone: "warning",
                              text: SO(DO ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, TO.n)(IO.error) ? null : IO.error
                            });
                            else if (IO) {
                              const OO = null === IO.renderNotBefore ? 0 : IO.renderNotBefore - MO,
                                TO = String(Math.ceil(OO / 6e4)),
                                uO = SO(DO ? OO > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : OO > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: TO
                                });
                              HO.push({
                                tone: "info",
                                text: uO,
                                detail: null
                              })
                            }
                            return OO.listed || HO.push({
                              tone: "info",
                              text: SO("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), HO
                          }

                          function hO(OO) {
                            return Math.max(1, Math.round(OO / 1024))
                          }

                          function rO(OO, DO, MO) {
                            return OO instanceof SO.b && OO.errorMessageForUser ? OO.errorMessageForUser : DO(MO)
                          }
                        }, 7753: (OO, DO, MO) => {
                          MO.d(DO, {
                            b: () => HO
                          });
                          var TO = MO(63);
                          let SO = null;

                          function HO() {
                            const [OO, DO] = (0, TO.useState)(null);
                            return (0, TO.useEffect)((() => {
                              let OO = !1;
                              return SO ??= Promise.all([MO.e(104), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(178), MO.e(40), MO.e(181)]).then((() => MO(42724))), SO.then((MO => {
                                OO || DO(MO)
                              }), (OO => {
                                console.error("Could not load the default textures", OO), SO = null
                              })), () => {
                                OO = !0
                              }
                            }), []), OO
                          }
                        }, 7792: (OO, DO, MO) => {
                          MO.d(DO, {
                            b: () => QO,
                            c: () => LO
                          });
                          var TO = MO(7799),
                            SO = MO(13);
                          const HO = .25,
                            IO = .85,
                            uO = .02,
                            kO = .01;

                          function aO(OO, DO, MO, TO, SO, HO, uO) {
                            const {
                              waveform: kO,
                              pitchHz: aO,
                              attackMs: QO,
                              releaseMs: LO,
                              lowpassHz: gO
                            } = MO, zO = SO + TO.durationMs / 1e3, EO = aO * 2 ** (TO.semitones / 12), PO = OO.createOscillator();
                            PO.type = kO, PO.frequency.setValueAtTime(EO, SO), PO.frequency.exponentialRampToValueAtTime(EO * 2 ** (TO.glideSemitones / 12), zO);
                            const xO = SO + Math.min(QO, TO.durationMs) / 1e3,
                              XO = OO.createGain();
                            XO.gain.setValueAtTime(0, SO), XO.gain.linearRampToValueAtTime(HO, xO), XO.gain.linearRampToValueAtTime(HO * IO, Math.max(xO, zO - LO / 1e3)), XO.gain.linearRampToValueAtTime(0, zO);
                            const pO = [PO];
                            if (null !== gO) {
                              const DO = OO.createBiquadFilter();
                              DO.type = "lowpass", DO.frequency.value = gO, pO.push(DO)
                            }
                            pO.push(XO, DO);
                            for (let IO = 1; IO < pO.length; IO++) pO[IO - 1].connect(pO[IO]);
                            return PO.onended = () => {
                              for (const OO of pO.slice(0, -1)) OO.disconnect();
                              uO()
                            }, PO.start(SO), PO.stop(zO), PO
                          }

                          function QO(OO, DO, MO, TO, SO, IO) {
                            if (0 === TO.length) return IO(), () => {};
                            const QO = HO * MO.volume * SO,
                              LO = OO.createGain();
                            LO.connect(DO);
                            const gO = OO.currentTime + uO,
                              zO = new Set;
                            for (const HO of TO) {
                              const DO = aO(OO, LO, MO, HO, gO + HO.atMs / 1e3, QO * HO.level, (() => {
                                zO.delete(DO), 0 === zO.size && (LO.disconnect(), IO())
                              }));
                              zO.add(DO)
                            }
                            return () => {
                              const DO = OO.currentTime;
                              LO.gain.setTargetAtTime(0, DO, kO);
                              for (const OO of zO) try {
                                OO.stop(DO + 5 * kO)
                              } catch {}
                            }
                          }

                          function LO(OO, DO) {
                            var MO;
                            const HO = TO.Howler.ctx,
                              IO = TO.Howler.masterGain;
                            if (!HO || !IO || !SO.e.get("soundOnFromAd")) return () => {};
                            const uO = TO.Howler;
                            return null === (MO = uO._autoResume) || void 0 === MO || MO.call(uO), QO(HO, IO, OO, DO, SO.e.get("soundVolume"), (() => {
                              var OO;
                              null === (OO = uO._autoSuspend) || void 0 === OO || OO.call(uO)
                            }))
                          }
                        }, 7757: (OO, DO, MO) => {
                          MO.d(DO, {
                            d: () => uO,
                            f: () => SO,
                            g: () => kO,
                            i: () => IO,
                            l: () => HO
                          });
                          var TO = MO(2085);
                          const SO = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            HO = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            IO = `${TO.h} lists every page of the Bloxd Code API docs.`;

                          function uO(OO, DO) {
                            return `${OO.url}${encodeURIComponent(DO.toWellFormed())}`
                          }

                          function kO(OO) {
                            const DO = uO(SO, OO);
                            return DO.length <= 3e4 ? {
                              url: DO,
                              sendsPrompt: !0
                            } : {
                              url: new URL(SO.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7799: (OO, DO, MO) => {
                          MO.r(DO), MO.d(DO, {
                            Howl: () => SO.Howl,
                            Howler: () => SO.Howler,
                            howlerOutput: () => kO,
                            howlerResumed: () => UO,
                            musicOutput: () => CO,
                            readyAudioContext: () => AO,
                            resumeHowler: () => KO,
                            whenAudioOutput: () => xO
                          });
                          var TO, SO = MO(7805),
                            HO = MO(2136),
                            IO = MO(7203);
                          const uO = SO.Howler,
                            kO = uO;

                          function aO() {
                            var OO, DO;
                            if (uO.ctx || !uO.usingWebAudio || "undefined" === typeof AudioContext || !(0, IO.m)()) return;
                            const MO = navigator.audioSession;
                            let TO;
                            "auto" === (null === MO || void 0 === MO ? void 0 : MO.type) && (MO.type = "ambient");
                            try {
                              TO = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const SO = TO.createGain();
                            SO.gain.setValueAtTime(uO._muted ? 0 : null !== (OO = uO._volume) && void 0 !== OO ? OO : 1, TO.currentTime), SO.connect(TO.destination), uO.ctx = TO, uO.masterGain = SO, null === (DO = uO._setup) || void 0 === DO || DO.call(uO)
                          }
                          uO._mobileUnloaded = !0;
                          const QO = uO.volume.bind(SO.Howler);
                          uO.volume = function() {
                            return aO(), QO(...arguments)
                          };
                          const LO = uO.mute.bind(SO.Howler);
                          uO.mute = OO => (aO(), LO(OO));
                          const gO = SO.Howl.prototype,
                            zO = gO.init;
                          gO.init = function(OO) {
                            return aO(), zO.call(this, OO)
                          };
                          let EO = [];
                          const PO = uO._setup;

                          function xO(OO) {
                            uO.ctx && uO.masterGain ? OO() : EO.push(OO)
                          }

                          function XO() {
                            for (; uO._html5AudioPool.length < uO.html5PoolSize;) {
                              const OO = new Audio;
                              OO._unlocked = !0, uO._releaseHtml5Audio(OO)
                            }
                            for (const DO of uO._howls)
                              if (!DO._webAudio)
                                for (const MO of DO._getSoundIds()) {
                                  var OO;
                                  const TO = null === (OO = DO._soundById(MO)) || void 0 === OO ? void 0 : OO._node;
                                  TO && !TO._unlocked && (TO._unlocked = !0, TO.load())
                                }
                          }
                          uO._setup = function() {
                            if (null === PO || void 0 === PO || PO.call(this), uO.ctx && uO.masterGain && EO.length > 0) {
                              const DO = EO;
                              EO = [];
                              for (const MO of DO) try {
                                MO()
                              } catch (OO) {
                                console.error("Audio output waiter failed", OO)
                              }
                            }
                          }, (0, IO.m)() && (uO._unlockAudio = () => {
                            const OO = uO.ctx;
                            if (uO._audioUnlocked || !OO) return;
                            uO.autoUnlock = !1;
                            const DO = OO.createBuffer(1, 1, 22050);
                            uO._scratchBuffer = DO;
                            const MO = new AbortController;
                            let TO = "afterPaint";
                            const SO = () => {
                                var TO;
                                if (uO._audioUnlocked) return;
                                null === (TO = uO._autoResume) || void 0 === TO || TO.call(uO);
                                const SO = OO.createBufferSource();
                                SO.buffer = DO, SO.connect(OO.destination), SO.start(0), OO.resume().catch((() => {})), SO.onended = () => {
                                  SO.disconnect(0), uO._audioUnlocked = !0, MO.abort();
                                  for (const OO of uO._howls) OO._emit("unlock")
                                }
                              },
                              kO = () => {
                                XO(), SO()
                              },
                              aO = DO => {
                                if (XO(), "inTap" === TO) {
                                  if ("running" === OO.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), SO()
                                } else "afterPaint" === TO && (TO = "queued", (0, HO.c)(DO.timeStamp, (() => {
                                  TO = "inTap", SO()
                                })))
                              };
                            for (const HO of ["touchstart", "touchend"]) document.addEventListener(HO, kO, {
                              capture: !0,
                              signal: MO.signal
                            });
                            for (const HO of IO.e) document.addEventListener(HO, aO, {
                              capture: !0,
                              signal: MO.signal
                            })
                          });
                          let pO = 0;
                          const wO = null === (TO = uO._autoSuspend) || void 0 === TO ? void 0 : TO.bind(SO.Howler);

                          function CO() {
                            AO();
                            const {
                              ctx: OO,
                              masterGain: DO
                            } = uO;
                            return OO && DO ? {
                              ctx: OO,
                              destination: DO,
                              holdAwake: OO => {
                                var DO, MO;
                                (pO += OO ? 1 : -1, OO) ? null === (DO = uO._autoResume) || void 0 === DO || DO.call(uO): null === (MO = uO._autoSuspend) || void 0 === MO || MO.call(uO)
                              },
                              sleep: () => {
                                var DO;
                                if (pO > 0 || "suspending" === uO.state || "running" !== OO.state) return;
                                ZO(), null === (DO = uO._autoSuspend) || void 0 === DO || DO.call(uO);
                                const MO = uO._suspendTimer;
                                if (null === MO || void 0 === MO) return;
                                clearTimeout(MO), uO._suspendTimer = null, uO.state = "suspending";
                                const TO = () => {
                                  var OO, DO;
                                  (uO.state = "suspended", uO._resumeAfterSuspend) && (delete uO._resumeAfterSuspend, null === (OO = uO._autoResume) || void 0 === OO || OO.call(uO), null === (DO = uO._autoSuspend) || void 0 === DO || DO.call(uO))
                                };
                                OO.suspend().then(TO, TO)
                              },
                              wake: KO
                            } : null
                          }

                          function ZO() {
                            uO._suspendTimer && (clearTimeout(uO._suspendTimer), uO._suspendTimer = null)
                          }

                          function KO() {
                            const OO = uO.ctx;
                            if (OO && "running" !== OO.state) {
                              if ("suspending" === uO.state) return uO._resumeAfterSuspend = !0, void OO.resume().catch((() => {}));
                              ZO(), OO.resume().then(sO, (() => {}))
                            }
                          }

                          function UO() {
                            "suspending" !== uO.state ? sO() : uO._resumeAfterSuspend = !0
                          }

                          function sO() {
                            var OO;
                            uO.state = "running";
                            for (const DO of uO._howls) DO._emit("resume");
                            null === (OO = uO._autoSuspend) || void 0 === OO || OO.call(uO)
                          }

                          function AO() {
                            var OO;
                            (uO.volume(), uO.ctx && uO.autoUnlock) && (null === (OO = uO._unlockAudio) || void 0 === OO || OO.call(uO))
                          }
                          wO && (uO._autoSuspend = () => pO > 0 ? SO.Howler : wO()), Promise.all([MO.e(262), MO.e(261)]).then((() => MO(13250))).catch((OO => {
                            console.error("Button click sound failed to load", OO)
                          }))
                        }, 7725: (OO, DO, MO) => {
                          MO.d(DO, {
                            B: () => pO,
                            E: () => IO,
                            F: () => uO,
                            J: () => AO,
                            c: () => sO,
                            e: () => CO,
                            f: () => iO,
                            g: () => yO,
                            h: () => XO,
                            j: () => KO,
                            l: () => wO,
                            p: () => ZO,
                            r: () => RO,
                            v: () => jO,
                            z: () => eO
                          });
                          var TO = MO(7729);
                          const SO = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let HO = SO;

                          function IO(OO) {
                            HO = null !== OO && void 0 !== OO ? OO : SO
                          }

                          function uO() {
                            return HO
                          }
                          const kO = new Set,
                            aO = new Set;
                          let QO = -1;
                          const LO = new Set,
                            gO = new Set;
                          let zO = 0,
                            EO = 0;
                          const PO = new Set,
                            xO = new Set;

                          function XO(OO) {
                            return kO.add(OO), () => {
                              kO.delete(OO)
                            }
                          }

                          function pO(OO, DO) {
                            for (const TO of kO) try {
                              TO(OO)
                            } catch (MO) {
                              DO(MO)
                            }
                          }

                          function wO(OO) {
                            return aO.add(OO), () => {
                              aO.delete(OO)
                            }
                          }

                          function CO(OO, DO) {
                            const MO = QO < 0 ? 0 : OO - QO;
                            QO = OO;
                            for (const SO of aO) try {
                              SO(MO)
                            } catch (TO) {
                              DO(TO)
                            }
                          }

                          function ZO(OO) {
                            return LO.add(OO), () => {
                              LO.delete(OO)
                            }
                          }

                          function KO(OO) {
                            return gO.add(OO), () => {
                              gO.delete(OO)
                            }
                          }
                          let UO = 0;

                          function sO(OO) {
                            UO += OO
                          }

                          function AO() {
                            const OO = UO;
                            return UO = 0, OO
                          }

                          function RO(OO) {
                            return PO.add(OO), () => {
                              PO.delete(OO)
                            }
                          }

                          function jO(OO) {
                            return xO.add(OO), () => {
                              xO.delete(OO)
                            }
                          }

                          function eO() {
                            zO = 0, EO = 0, QO = -1
                          }

                          function yO(OO, DO) {
                            if ("paced" === OO) return EO += DO, null;
                            if ("drawn" !== OO && "skipped" !== OO) return null;
                            const MO = DO + EO;
                            return EO = 0, MO
                          }

                          function iO(OO, DO, MO, SO) {
                            const HO = (0, TO.h)(DO),
                              IO = OO > 0 ? performance.now() : 0;
                            for (let TO = 0; TO < OO; TO++)
                              for (const OO of PO) try {
                                OO()
                              } catch (uO) {
                                SO(uO)
                              }
                            if (OO > 0 && sO(performance.now() - IO), null !== MO) {
                              for (const OO of LO) try {
                                OO(MO)
                              } catch (uO) {
                                SO(uO)
                              }
                              zO += MO
                            }
                            if ("drawn" === DO) {
                              const OO = zO;
                              zO = 0;
                              for (const DO of gO) try {
                                DO(OO)
                              } catch (uO) {
                                SO(uO)
                              }
                            }
                            for (const TO of xO) try {
                              TO(OO, HO)
                            } catch (uO) {
                              SO(uO)
                            }
                          }
                        }, 7744: (OO, DO, MO) => {
                          MO.d(DO, {
                            b: () => kO,
                            e: () => HO,
                            g: () => uO
                          });
                          var TO = MO(4205),
                            SO = MO(7749);

                          function HO(OO) {
                            let {
                              action: DO,
                              flags: MO
                            } = OO;
                            return "mid-fire" === DO && 0 !== (MO & TO.d.AltLeftClick)
                          }
                          const IO = new Set;

                          function uO(OO) {
                            return IO.add(OO), () => {
                              IO.delete(OO)
                            }
                          }

                          function kO(OO) {
                            const DO = SO.e[255 & OO];
                            if (void 0 === DO) return;
                            const MO = OO >>> 8 & 255,
                              HO = {
                                action: DO,
                                down: 0 !== (MO & TO.d.Down),
                                flags: MO,
                                press: OO >>> 16
                              };
                            for (const TO of IO) TO(HO)
                          }
                        }, 7749: (OO, DO, MO) => {
                          MO.d(DO, {
                            e: () => SO,
                            f: () => HO,
                            g: () => IO,
                            i: () => TO,
                            l: () => uO
                          });
                          const TO = {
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
                            SO = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            HO = {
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
                            IO = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            uO = [16]
                        }, 7615: (OO, DO, MO) => {
                          MO.d(DO, {
                            d: () => uO,
                            h: () => IO,
                            k: () => aO
                          });
                          var TO = MO(4205),
                            SO = MO(4209);
                          const HO = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function IO(OO) {
                            return OO instanceof HTMLElement && (!!(OO.isContentEditable || OO instanceof HTMLTextAreaElement || OO instanceof HTMLSelectElement) || OO instanceof HTMLInputElement && !HO.has(OO.type))
                          }

                          function uO(OO) {
                            let DO = null;
                            const MO = MO => {
                                const SO = IO(MO);
                                SO !== DO && (DO = SO, OO(TO.i.UiCapture, TO.w.Keyboard, 0, 0, SO ? TO.w.Keyboard : 0))
                              },
                              SO = OO => {
                                MO(OO.target)
                              },
                              HO = OO => {
                                MO(OO.relatedTarget)
                              },
                              uO = () => {
                                MO(document.activeElement)
                              },
                              kO = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", SO, kO), document.addEventListener("focusout", HO, kO), document.addEventListener("keydown", uO, kO), MO(document.activeElement), () => {
                              document.removeEventListener("focusin", SO, kO), document.removeEventListener("focusout", HO, kO), document.removeEventListener("keydown", uO, kO)
                            }
                          }
                          const kO = new Map;

                          function aO(OO, DO) {
                            var MO;
                            let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            kO.set(TO, (null !== (MO = kO.get(TO)) && void 0 !== MO ? MO : 0) & ~OO | DO & OO);
                            let HO = 0;
                            for (const SO of kO.values()) HO |= SO;
                            return (0, SO.w)(OO, HO & OO)
                          }
                        }, 7812: (OO, DO, MO) => {
                          function TO(OO) {
                            return {
                              notAfter: OO
                            }
                          }
                          MO.d(DO, {
                            c: () => kO,
                            d: () => aO,
                            h: () => uO,
                            k: () => TO,
                            l: () => SO,
                            m: () => HO,
                            n: () => IO,
                            r: () => QO,
                            s: () => LO
                          });
                          const SO = TO("\\w$."),
                            HO = TO("\\w.,");

                          function IO(OO) {
                            return DO => kO(DO, OO)
                          }

                          function uO(OO) {
                            return DO => !OO.test(DO.input.slice(0, DO.index))
                          }

                          function kO(OO, DO) {
                            return OO.index > 0 && new RegExp(`[${DO}]`).test(OO.input[OO.index - 1])
                          }

                          function aO(OO, DO, MO) {
                            return function(OO) {
                              return void 0 !== OO && "function" !== typeof OO
                            }(MO) ? function(OO, DO, MO) {
                              const TO = DO.flags.replace(/[gy]/g, ""),
                                SO = new RegExp(`[^${MO}](?:${DO.source})`, `${TO}g`),
                                HO = [],
                                IO = MO => {
                                  const TO = MO.index + MO[0].length;
                                  return ("" === MO[0] ? gO(OO, DO, TO) : TO) - 1
                                },
                                uO = new RegExp(`(?:${DO.source})`, `${TO}y`).exec(OO);
                              if (uO) {
                                if (HO.push(uO), !DO.global) return HO;
                                SO.lastIndex = IO(uO)
                              }
                              for (let kO = SO.exec(OO); kO; kO = SO.exec(OO)) {
                                const MO = gO(OO, DO, kO.index) - kO.index;
                                if (kO[0] = kO[0].slice(MO), kO.index += MO, HO.push(kO), !DO.global) break;
                                SO.lastIndex = IO(kO)
                              }
                              return HO
                            }(OO, DO, MO.notAfter) : function(OO, DO, MO) {
                              const TO = new RegExp(DO.source, `${DO.flags.replace(/[gy]/g,"")}g`),
                                SO = [];
                              for (let HO = TO.exec(OO); HO; HO = TO.exec(OO))
                                if (!MO || MO(HO)) {
                                  if (SO.push(HO), !DO.global) break;
                                  "" === HO[0] && (TO.lastIndex = gO(OO, DO, TO.lastIndex))
                                } else TO.lastIndex = gO(OO, DO, HO.index);
                              return SO
                            }(OO, DO, MO)
                          }

                          function QO(OO, DO, MO, TO) {
                            let SO = "",
                              HO = 0;
                            for (const IO of aO(OO, DO, MO)) SO += OO.slice(HO, IO.index) + TO(IO), HO = IO.index + IO[0].length;
                            return SO + OO.slice(HO)
                          }

                          function LO(OO, DO, MO) {
                            const TO = [];
                            let SO = 0;
                            for (const HO of aO(OO, DO, MO)) TO.push(OO.slice(SO, HO.index)), SO = HO.index + HO[0].length;
                            return [...TO, OO.slice(SO)]
                          }

                          function gO(OO, DO, MO) {
                            var TO;
                            return MO + (DO.unicode && (null !== (TO = OO.codePointAt(MO)) && void 0 !== TO ? TO : 0) > 65535 ? 2 : 1)
                          }
                        }, 7822: (OO, DO, MO) => {
                          MO.d(DO, {
                            A: () => KO,
                            B: () => HO,
                            D: () => uO,
                            F: () => IO,
                            G: () => TO,
                            K: () => gO,
                            L: () => QO,
                            M: () => ZO,
                            N: () => LO,
                            O: () => aO,
                            e: () => PO,
                            i: () => XO,
                            j: () => xO,
                            l: () => zO,
                            n: () => CO,
                            p: () => EO,
                            s: () => UO,
                            w: () => kO,
                            y: () => SO
                          });
                          const TO = ["forest", "desert", "water", "night", "cave"];
                          const SO = {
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
                            HO = ["popular", "updated", "newest"],
                            IO = 3,
                            uO = 32,
                            kO = 300;

                          function aO(OO, DO) {
                            return OO.slice(0, DO).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const QO = 64,
                            LO = 512,
                            gO = 18e5;

                          function zO(OO) {
                            const DO = OO,
                              MO = null === DO || void 0 === DO ? void 0 : DO.files;
                            return "number" === typeof(null === DO || void 0 === DO ? void 0 : DO.apiVersion) && "string" === typeof DO.name && (null === DO.author || "string" === typeof DO.author) && (void 0 === DO.keepCircleShadows || "boolean" === typeof DO.keepCircleShadows) && "object" === typeof MO && null !== MO && Object.values(MO).every((OO => "string" === typeof OO))
                          }

                          function EO(OO, DO) {
                            return {
                              apiVersion: DO.apiVersion,
                              name: OO.name,
                              author: OO.ownerName,
                              description: OO.description || null,
                              keepCircleShadows: !0 === DO.keepCircleShadows
                            }
                          }
                          const PO = "Bloxdhub",
                            xO = "https://bloxdhub.com/shaders";

                          function XO(OO) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
                          }
                          const pO = "Screenshot generation failed.",
                            wO = "Its screenshots couldn't be generated:";

                          function CO(OO) {
                            var DO;
                            return OO === pO || null !== (DO = null === OO || void 0 === OO ? void 0 : OO.startsWith(wO)) && void 0 !== DO && DO
                          }

                          function ZO(OO, DO) {
                            return `shaderPacks/${OO}/${DO}.json`
                          }

                          function KO(OO, DO, MO, TO) {
                            return null === DO.renderId ? UO(OO, DO.baselineVersion, MO, TO) : `${OO}/${function(OO,DO,MO,TO){return`shaderPacks/${OO}/${DO}/${MO}-${TO}.webp`}(DO.packId,DO.renderId,MO,TO)}`
                          }

                          function UO(OO, DO, MO, TO) {
                            return `${OO}/${function(OO,DO,MO){return`shaderPacks/baseline/${OO}/${DO}-${MO}.webp`}(DO,MO,TO)}`
                          }
                        }, 7769: (OO, DO, MO) => {
                          MO.d(DO, {
                            d: () => TO
                          });
                          const TO = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 7675: OO => {
                          OO.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 7686: OO => {
                          OO.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 7682: OO => {
                          OO.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const OO in modules) Object.freeze(modules[OO]);