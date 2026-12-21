export const id = 114;
export const ids = [114, 134];
export const modules = {
    7714: (kk, Rk, jk) => {
        jk.r(Rk), jk.d(Rk, {
          default: () => TT
        });
        var rk = jk(76),
          Yk = jk(1383),
          Qk = jk.n(Yk),
          wk = jk(2038),
          Tk = jk(2044),
          ck = jk(21),
          yk = jk(94),
          Uk = jk(7720),
          Ak = jk(7725),
          Ck = jk(7727),
          Ek = jk(5378),
          Gk = jk(1413);
        const Lk = "/textures/docs/icons";

        function Dk(kk) {
          let {
            name: Rk,
            isTinted: jk,
            className: rk,
            style: Yk
          } = kk;
          const wk = `${Lk}/${Rk}.png`;
          return jk ? (0, Gk.jsxs)("span", {
            className: Qk()("DocsPixelIcon", "Tinted", rk),
            "aria-hidden": "true",
            style: Yk,
            children: [(0, Gk.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${wk}")`,
                WebkitMaskImage: `url("${wk}")`
              }
            }), (0, Gk.jsx)("img", {
              src: wk,
              alt: ""
            })]
          }) : (0, Gk.jsx)("img", {
            className: Qk()("DocsPixelIcon", rk),
            src: wk,
            alt: "",
            "aria-hidden": "true",
            style: Yk
          })
        }
        const bk = 1500;

        function Bk() {
          const [kk, Rk] = (0, rk.useState)(null);
          (0, rk.useEffect)((() => {
            if (null === kk) return;
            const jk = setTimeout((() => {
              Rk(null)
            }), bk);
            return () => {
              clearTimeout(jk)
            }
          }), [kk]);
          return [kk, kk => {
            (0, Ek.j)(kk).then((() => {
              Rk({
                text: kk,
                failed: !1
              })
            }), (jk => {
              console.error("Could not copy to the clipboard", jk), Rk({
                text: kk,
                failed: !0
              })
            }))
          }]
        }

        function Ik(kk) {
          let {
            text: Rk,
            label: jk,
            className: rk
          } = kk;
          const [Yk, wk] = Bk(), Tk = !1 === (null === Yk || void 0 === Yk ? void 0 : Yk.failed);
          return (0, Gk.jsxs)("button", {
            type: "button",
            className: Qk()("DocsCopyButton", rk, {
              Copied: Tk
            }),
            title: "Copy to clipboard",
            "aria-label": jk ? void 0 : `Copy ${Rk}`,
            onClick: kk => {
              kk.stopPropagation(), wk(Rk)
            },
            children: [(0, Gk.jsx)(Dk, {
              name: Tk ? "check" : "copy"
            }), jk && (0, Gk.jsx)("span", {
              children: Tk ? "Copied" : null !== Yk && void 0 !== Yk && Yk.failed ? "Copy failed" : jk
            })]
          })
        }
        const dk = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          lk = new RegExp(`(?:${dk}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function Sk(kk, Rk) {
          let jk = "",
            rk = 0;
          for (; rk < kk.length;) {
            var Yk;
            const Qk = null !== (Yk = kk[rk - 1]) && void 0 !== Yk ? Yk : " ",
              wk = !/[\w`#.]/.test(Qk) ? qk(kk, rk, Rk) : 0;
            wk > 0 ? (jk += `\`${kk.slice(rk,rk+wk)}\``, rk += wk) : (jk += kk[rk], rk++)
          }
          return jk
        }

        function qk(kk, Rk, jk) {
          var rk;
          const Yk = kk.slice(Rk),
            Qk = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(Yk);
          if (Qk) return Qk[0].length;
          const wk = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(Yk);
          if (wk) return wk[0].length;
          lk.lastIndex = 0;
          const Tk = lk.exec(Yk);
          if (Tk) return Tk[0].length + Kk(Yk, Tk[0].length);
          const ck = /^!?([A-Za-z_]\w*)/.exec(Yk);
          if (!ck) return 0;
          const yk = ck[1],
            Uk = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(yk);
          let Ak = ck[0].length;
          if ((Uk || /^[a-z]/.test(yk)) && "*" === Yk[Ak] && !/\w/.test(null !== (rk = Yk[Ak + 1]) && void 0 !== rk ? rk : "")) return Ak + 1;
          const Ck = /^<[\w<>, ]*>/.exec(Yk.slice(Ak)),
            Ek = Ak + (Ck && jk.has(yk) ? Ck[0].length : 0),
            Gk = Kk(Yk, Ek);
          if (Gk > 0 && (Uk || jk.has(yk))) Ak = Ek + Gk;
          else if (!Uk && ! function(kk, Rk) {
              return Rk.has(kk) && !nk.has(kk) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(kk)
            }(yk, jk)) return 0;
          const Lk = /^(?:\.[A-Za-z_]\w*)+/.exec(Yk.slice(Ak));
          return Ak + (Lk ? Lk[0].length : 0)
        }
        const nk = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function Kk(kk, Rk) {
          if ("(" !== kk[Rk]) return 0;
          let jk = 0;
          for (let rk = Rk; rk < kk.length; rk++)
            if ("(" === kk[rk]) jk++;
            else if (")" === kk[rk] && (jk--, 0 === jk)) return rk - Rk + 1;
          return 0
        }

        function ak(kk, Rk) {
          const jk = [];
          let rk = [],
            Yk = [],
            Qk = !1;
          const wk = () => {
              rk.length > 0 && (jk.push(Sk(rk.join(" "), Rk)), rk = [])
            },
            Tk = () => {
              Yk.length > 0 && (jk.push(Yk.map((kk => `- ${Sk(kk,Rk)}`)).join("\n")), Yk = []), Qk = !1
            };
          for (const ck of kk) {
            const kk = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(ck);
            "" === ck.trim() ? (wk(), Tk()) : ck.startsWith("- ") ? (wk(), Yk.push(ck.slice(2))) : kk ? (wk(), Yk.push(`**${kk[1]}**: ${kk[2]}`)) : /^\s/.test(ck) && Yk.length > 0 ? Yk[Yk.length - 1] += ` ${ck.trim()}` : Qk ? Yk.push(ck) : /^\w+:$/.test(ck) && 0 === rk.length ? (Tk(), rk.push(ck), wk(), Qk = !0) : (Tk(), rk.push(ck))
          }
          return wk(), Tk(), jk.join("\n\n")
        }
        Uk.c.registerLanguage("javascript", Ak.c), Uk.c.registerLanguage("typescript", Ck.b), Uk.c.registerLanguage("wgsl", (function(kk) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [kk.C_LINE_COMMENT_MODE, kk.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${dk}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const pk = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          zk = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          Fk = 24;

        function Hk(kk) {
          let {
            code: Rk,
            lang: jk,
            compact: Yk = !1
          } = kk;
          const wk = (0, rk.useMemo)((() => function(kk, Rk) {
              const jk = pk[Rk];
              return jk ? Uk.c.highlight(kk, {
                language: jk
              }).value : kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Rk, jk)), [Rk, jk]),
            Tk = Rk.split("\n").length,
            ck = !Yk && Tk > Fk + 6,
            [yk, Ak] = (0, rk.useState)(!1),
            Ck = pk[jk];
          return (0, Gk.jsxs)("div", {
            className: Qk()("DocsCodeBlock", {
              Compact: Yk,
              Collapsed: ck && !yk
            }),
            children: [!Yk && (0, Gk.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Gk.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: Ck ? zk[Ck] : "Text"
              }), (0, Gk.jsx)(Ik, {
                text: Rk,
                label: "Copy"
              })]
            }), (0, Gk.jsx)("pre", {
              children: (0, Gk.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: wk
                }
              })
            }), ck && (0, Gk.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": yk,
              onClick: () => {
                Ak(!yk)
              },
              children: [(0, Gk.jsx)(Dk, {
                name: yk ? "chevron-up" : "chevron-down"
              }), yk ? "Show less" : `Show all ${Tk} lines`]
            })]
          })
        }
        var Zk = jk(7765);
        var tk = jk(7733);
        const Xk = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function xk(kk) {
          const Rk = new Map;
          let jk, rk = [],
            Yk = !1;
          const Qk = () => {
            jk && Rk.set(jk.name, jk.lines.join("\n").trimEnd())
          };
          for (const wk of kk.split("\n")) {
            const kk = wk.match(Xk);
            Yk || wk.startsWith("/*") ? (Yk || (Qk(), jk = void 0), rk.push(wk), Yk = !wk.includes("*/")) : kk ? (Qk(), jk = {
              name: kk[1],
              lines: [...rk, wk]
            }, rk = []) : jk && (wk.startsWith(" ") || wk.startsWith("\t") || /^[}\])|]/.test(wk)) ? jk.lines.push(wk) : jk && "" !== wk.trim() && (Qk(), jk = void 0)
          }
          return Qk(), Rk
        }
        var Jk = jk(7748),
          Nk = jk(7756),
          vk = jk(7761);
        const fk = "# Block Textures\n\nThe 1018 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          ik = "bloxdTextureId",
          Vk = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let sk = null;

        function uk() {
          return sk ??= function(kk) {
            var Rk, jk;
            const rk = kk.replace(/\r\n/g, "\n").split("\n"),
              Yk = rk.findIndex((kk => kk.startsWith("|")));
            if (-1 === Yk) throw new Error("BLOCK_TEXTURES.md has no table");
            const Qk = rk.slice(0, Yk),
              wk = null === (Rk = /^# (.+)$/.exec(null !== (jk = Qk[0]) && void 0 !== jk ? jk : "")) || void 0 === Rk ? void 0 : Rk[1];
            if (!wk) throw new Error("BLOCK_TEXTURES.md has no title");
            const Tk = rk.slice(Yk + 2).filter((kk => kk.startsWith("|"))).map((kk => {
              var Rk;
              const jk = Vk.exec(kk);
              if (!jk) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${kk}`);
              return {
                name: jk[1],
                file: jk[2],
                frames: null !== (Rk = jk[3]) && void 0 !== Rk ? Rk : jk[4] ? `to ${jk[4]}` : null,
                blocks: jk[5]
              }
            }));
            return {
              title: wk,
              intro: Qk.slice(1).join("\n").trim(),
              textures: Tk
            }
          }(fk), sk
        }

        function Pk() {
          return uk().textures
        }

        function mk(kk) {
          return `texture-${kk.slice(ik.length)}`
        }
        const hk = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function gk(kk) {
          return /^fn\b/.test(kk) ? "dA" : /^struct\b/.test(kk) ? "struct" : "const"
        }
        const ek = /^fn (bloxd\w+)\(/;

        function Wk(kk) {
          return kk.replace(/^\/\/ ?/, "")
        }

        function Ok(kk) {
          const Rk = kk.replace(/\r\n/g, "\n").split("\n"),
            jk = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let rk = [],
            Yk = null,
            Qk = null,
            wk = -2,
            Tk = 0;
          const ck = (kk, Rk, Tk, ck, yk) => {
            const Uk = jk.declarations.at(-1);
            var Ak;
            "dA" !== kk || null !== Yk || 0 !== rk.length || "dA" !== (null === Uk || void 0 === Uk ? void 0 : Uk.kind) || !Uk.names.includes(Rk) && wk !== ck - 1 || Uk.condition !== Qk ? (jk.declarations.push({
              kind: kk,
              names: [Rk],
              doc: null !== (Ak = Yk) && void 0 !== Ak ? Ak : [],
              notes: rk,
              code: Tk,
              condition: Qk
            }), rk = []) : (Uk.code.push(...wk === ck - 1 ? [] : [""], ...Tk), Uk.names.includes(Rk) || Uk.names.push(Rk));
            Yk = null, wk = yk
          };
          for (; Tk < Rk.length;) {
            const kk = Rk[Tk];
            if (kk.startsWith("//")) {
              var yk;
              const kk = Tk,
                Qk = [];
              for (; Tk < Rk.length && Rk[Tk].startsWith("//");) Qk.push(Wk(Rk[Tk])), Tk++;
              if (Qk.every((kk => ek.test(kk)))) {
                Qk.forEach(((Rk, jk) => {
                  ck("hook", ek.exec(Rk)[1], [Rk], kk + jk, kk + jk)
                }));
                continue
              }
              const wk = null !== (yk = Rk[Tk]) && void 0 !== yk ? yk : "";
              "" === wk.trim() || wk.startsWith("#") ? 0 === jk.declarations.length && 0 === rk.length && "" === wk.trim() ? jk.intro.push(Qk) : rk.push(Qk) : Yk = Qk;
              continue
            }
            if ("" === kk.trim()) {
              Tk++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(kk)) {
              Qk = kk.trim(), Tk++;
              continue
            }
            if ("#endif" === kk.trim()) {
              Qk = null, Tk++;
              continue
            }
            const wk = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(kk);
            if (wk) {
              var Uk;
              Yk = wk[2] ? [wk[2]] : null !== (Uk = Yk) && void 0 !== Uk ? Uk : [], ck("define", wk[1], [`#define ${wk[1]}`], Tk, Tk), Tk++;
              continue
            }
            const Ak = hk.exec(kk);
            if (!Ak) throw new Error(`Unexpected line ${Tk+1} of a kit .wgsl file: ${kk}`);
            const Ck = Tk,
              Ek = [kk],
              Gk = !kk.endsWith("{");
            if (!Gk)
              do {
                if (Tk++, Tk >= Rk.length) throw new Error(`${Ak[1]}, from line ${Ck+1}, never closes`);
                Ek.push(Rk[Tk])
              } while ("}" !== Rk[Tk]);
            const Lk = Gk ? [kk.replace(/\s*\{ \.\.\. \}$/, "")] : Ek;
            ck(gk(kk), Ak[1], Lk, Ck, Tk), Tk++
          }
          return jk.endNotes = rk, jk
        }

        function Mk(kk) {
          const Rk = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? kk.doc.map((kk => `// ${kk}`)) : [], ...kk.code];
          return (kk.condition ? [kk.condition, ...Rk, "#endif"] : Rk).join("\n")
        }

        function kR(kk) {
          var Rk, jk, rk;
          const [Yk, ...Qk] = kk.split(/^(?=## )/m);
          return {
            title: null !== (Rk = null === (jk = /^# (.+)$/m.exec(Yk)) || void 0 === jk || null === (rk = jk[1]) || void 0 === rk ? void 0 : rk.trim()) && void 0 !== Rk ? Rk : "",
            intro: Yk.replace(/^# .+\n/m, "").trim(),
            groups: Qk.map((kk => {
              var Rk;
              const jk = kk.indexOf("\n"),
                rk = kk.slice(3, -1 === jk ? void 0 : jk).trim();
              let Yk = -1 === jk ? "" : kk.slice(jk + 1);
              const Qk = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(Yk);
              return Qk && (Yk = Yk.slice(Qk[0].length)), {
                heading: rk,
                from: Qk ? null !== (Rk = Qk[1]) && void 0 !== Rk ? Rk : "end" : null,
                prose: Yk.trim()
              }
            }))
          }
        }

        function RR(kk) {
          var Rk;
          const {
            guide: jk,
            declarations: rk,
            functionNames: Yk
          } = kk, Qk = kk => kk.map((kk => ak(kk, Yk))), wk = new Map;
          let Tk = -1;
          for (const Ck of jk.groups) {
            if (null === Ck.from || "end" === Ck.from) continue;
            const kk = rk.findIndex((kk => kk.names.includes(Ck.from)));
            if (-1 === kk) throw new Error(`"${jk.title}" starts its group "${Ck.heading}" at ${Ck.from}, which it doesn't show`);
            if (kk <= Tk) throw new Error(`"${jk.title}"'s group "${Ck.heading}" starts before the group above it`);
            wk.set(Ck.heading, kk), Tk = kk
          }
          if (rk.length > 0 && (0 === wk.size || 0 !== Math.min(...wk.values()))) throw new Error(`"${jk.title}" has no group for ${rk[0].names[0]}`);
          const ck = [...wk.values()].sort(((kk, Rk) => kk - Rk)),
            yk = [];
          for (const Ck of jk.groups) {
            const Rk = [`## ${Ck.heading}`];
            var Uk;
            if ("end" === Ck.from) Rk.push(...Qk(null !== (Uk = kk.endNotes) && void 0 !== Uk ? Uk : []));
            const jk = wk.get(Ck.heading),
              Yk = [];
            if (void 0 !== jk) {
              const wk = ck.find((kk => kk > jk));
              rk.slice(jk, wk).forEach(((jk, rk) => {
                var wk, Tk;
                0 === rk && Rk.push(...Qk(jk.notes), ...Qk(null !== (wk = null === (Tk = kk.groupNotes) || void 0 === Tk ? void 0 : Tk.call(kk, jk)) && void 0 !== wk ? wk : []));
                Yk.push(jR(jk, 0 === rk ? [] : jk.notes, kk))
              }))
            }
            Rk.push(Ck.prose, ...Yk), yk.push(Rk.filter(Boolean).join("\n\n"))
          }
          const Ak = [jk.intro, ...Qk(null !== (Rk = kk.intro) && void 0 !== Rk ? Rk : [])];
          return [`# ${jk.title}`, Ak.filter(Boolean).join("\n\n"), ...yk].join("\n\n") + "\n"
        }

        function jR(kk, Rk, jk) {
          var rk, Yk;
          const Qk = null !== (rk = null === (Yk = jk.source) || void 0 === Yk ? void 0 : Yk.call(jk, kk)) && void 0 !== rk ? rk : Mk(kk),
            wk = [kk.doc, ...Rk].filter((kk => kk.length > 0)).map((kk => ak(kk, jk.functionNames)));
          return [`### ${kk.names.join(", ")}`, `\`\`\`wgsl\n${Qk}\n\`\`\``, ...wk].join("\n\n")
        }
        const rR = new WeakMap;

        function YR(kk) {
          let Rk = rR.get(kk);
          if (!Rk) {
            Rk = {
              intro: [],
              cards: []
            };
            for (const jk of kk.blocks) "heading" === jk.kind && 3 === jk.level ? Rk.cards.push({
              heading: jk,
              blocks: []
            }) : Rk.cards.length > 0 ? Rk.cards[Rk.cards.length - 1].blocks.push(jk) : Rk.intro.push(jk);
            rR.set(kk, Rk)
          }
          return Rk
        }

        function QR(kk, Rk, jk) {
          return kk.toLowerCase().includes(jk) || Rk.some((kk => (0, Zk.n)(kk).toLowerCase().includes(jk)))
        }

        function wR(kk, Rk) {
          const {
            cards: jk
          } = YR(kk);
          return !Rk || kk.heading.text.toLowerCase().includes(Rk) ? jk : jk.filter((kk => QR(kk.heading.text, kk.blocks, Rk)))
        }
        const TR = "shaders",
          cR = "shaders";
        let yR = null;

        function UR() {
          return yR ??= {
            api: Ok(Jk),
            wgsl: Ok(Nk),
            defaultPack: Ok(vk)
          }, yR
        }

        function AR() {
          const {
            api: kk,
            wgsl: Rk
          } = UR();
          return new Set([...kk.declarations, ...Rk.declarations].filter((kk => "dA" === kk.kind || "hook" === kk.kind)).flatMap((kk => kk.names)))
        }
        const CR = {
            define: 0,
            const: 1,
            struct: 2
          },
          ER = [{
            id: TR,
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
            build: kk => {
              const {
                api: Rk,
                defaultPack: jk
              } = UR(), [rk, ...Yk] = Rk.declarations.filter((kk => "hook" === kk.kind)), Qk = new Map(jk.declarations.map((kk => [kk.names[0], kk])));
              return RR({
                guide: kR(kk),
                intro: rk.notes,
                declarations: [{
                  ...rk,
                  notes: []
                }, ...Yk],
                functionNames: AR(),
                source: kk => {
                  const Rk = Qk.get(kk.names[0]);
                  return Rk ? Mk(Rk, !0) : Mk(kk)
                },
                groupNotes: kk => {
                  const Rk = Qk.get(kk.names[0]);
                  return Rk && Rk.notes.length > 0 ? [Rk.notes[Rk.notes.length - 1]] : []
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
            build: kk => {
              const {
                api: Rk
              } = UR();
              return RR({
                guide: kR(kk),
                declarations: Rk.declarations.filter((kk => "dA" === kk.kind)),
                intro: Rk.intro,
                functionNames: AR()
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
            build: kk => {
              const {
                api: Rk
              } = UR(), jk = Rk.declarations.filter((kk => void 0 !== CR[kk.kind])).sort(((kk, Rk) => CR[kk.kind] - CR[Rk.kind]));
              return RR({
                guide: kR(kk),
                declarations: jk,
                functionNames: AR()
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
            build: kk => {
              const {
                wgsl: Rk
              } = UR();
              return RR({
                guide: kR(kk),
                declarations: Rk.declarations,
                intro: Rk.intro,
                endNotes: Rk.endNotes,
                functionNames: AR()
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
                title: kk,
                intro: Rk,
                textures: jk
              } = uk(), rk = new Map;
              for (const Qk of jk) {
                var Yk;
                const kk = Qk.name.charAt(ik.length).toUpperCase();
                rk.set(kk, [...null !== (Yk = rk.get(kk)) && void 0 !== Yk ? Yk : [], Qk])
              }
              return [`# ${kk}`, Rk, ...[...rk].map((kk => {
                let [Rk, jk] = kk;
                return [`## ${Rk}`, "| Name | File | Blocks |\n|---|---|---|\n" + jk.map((kk => {
                  const Rk = kk.frames ? ` (${kk.frames})` : "";
                  return `| \`${kk.name}\` | \`${kk.file}\`${Rk} | ${kk.blocks} |`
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
          GR = Object.fromEntries(ER.flatMap((kk => kk.file ? [
            [kk.file, kk.id]
          ] : []))),
          LR = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function DR(kk) {
          return "methods" === kk || "callbacks" === kk || "settings" === kk
        }
        const bR = {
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
              setterSnippet: (kk, Rk) => `api.setClientOption(playerId, "${kk}", ${Rk})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (kk, Rk) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${kk}", ${Rk})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (kk, Rk) => `api.setMobSetting(mobId, "${kk}", ${Rk})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (kk, Rk) => `api.setVehicleSetting(vehicleId, "${kk}", ${Rk})`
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
          BR = {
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

        function IR(kk) {
          return kk.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function dR(kk) {
          let Rk = !1;
          return kk.split("\n").map((kk => (kk.startsWith("```") && (Rk = !Rk), !Rk && /^#{3,} /.test(kk) ? kk.slice(1) : kk))).join("\n")
        }

        function lR(kk, Rk, jk) {
          const rk = jk.trimStart(),
            Yk = rk.search(/\n\s*\n/);
          if (-1 === Yk) throw new Error(`The "${kk}" How-To has a ${Rk} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: Rk,
            note: rk.slice(0, Yk).replace(/\s*\n\s*/g, " ")
          }, rk.slice(Yk).trimStart()]
        }

        function SR(kk) {
          return "readme" === kk ? "getting-started" : IR(kk)
        }
        const qR = "## Glossary of Referenced Types";
        const nR = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...tk.c.flatMap((kk => {
            const Rk = {
              id: kk.id,
              slug: SR(kk.id),
              section: "codeApi",
              title: kk.title,
              markdown: kk.content,
              ...bR[kk.id]
            };
            if ("readme" === kk.id) return function(kk) {
              const Rk = kk.markdown.indexOf(qR),
                jk = kk.markdown.indexOf("\n```", Rk),
                rk = kk.markdown.indexOf("\n```", jk + 1);
              if (-1 === Rk || -1 === jk || -1 === rk) throw new Error(`Getting started has no "${qR}" section with a code block`);
              const Yk = kk.markdown.slice(Rk + 31, jk).trim(),
                Qk = [...xk(kk.markdown.slice(kk.markdown.indexOf("\n", jk + 1) + 1, rk))].map((kk => {
                  let [Rk, jk] = kk;
                  return `## ${Rk}\n\n\`\`\`ts\n${jk}\n\`\`\`\n`
                })),
                wk = kk.markdown.slice(kk.markdown.indexOf("\n", rk + 1) + 1);
              return [{
                ...kk,
                markdown: `${kk.markdown.slice(0,Rk)}${wk}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Yk}\n\n${Qk.join("\n")}`
              }]
            }(Rk);
            if ("howTo" === kk.id) {
              const {
                parent: kk,
                guides: jk
              } = function(kk) {
                const [Rk, ...jk] = kk.markdown.split(/^(?=## )/m), rk = [Rk], Yk = [];
                for (const wk of jk) {
                  var Qk;
                  const Rk = wk.indexOf("\n"),
                    jk = wk.slice(3, Rk).trim(),
                    Tk = wk.slice(Rk + 1);
                  if (!Tk.includes("```")) {
                    rk.push(wk);
                    continue
                  }
                  const {
                    badge: ck,
                    ...yk
                  } = null !== (Qk = BR[jk]) && void 0 !== Qk ? Qk : {
                    icon: "lightbulb",
                    summary: `How to use ${jk.toLowerCase()} in World Code.`
                  }, [Uk, Ak] = ck ? lR(jk, ck, Tk) : [void 0, Tk];
                  Yk.push({
                    section: kk.section,
                    id: `${kk.id}${jk.split(/[^A-Za-z0-9]+/).map((kk=>kk.charAt(0).toUpperCase()+kk.slice(1))).join("")}`,
                    slug: `${kk.slug}-${IR(jk)}`,
                    title: jk,
                    layout: "article",
                    sourceAnchor: (0, Zk.x)(jk),
                    markdown: `# ${jk}\n\n${dR(Ak)}`,
                    badge: Uk,
                    ...yk
                  })
                }
                return {
                  parent: {
                    ...kk,
                    markdown: rk.join(""),
                    childPageIds: Yk.map((kk => kk.id))
                  },
                  guides: Yk
                }
              }(Rk);
              return [kk, ...jk]
            }
            return [Rk]
          })), ... function() {
            const kk = ER.map((kk => {
              var Rk, jk;
              let {
                id: rk,
                file: Yk,
                path: Qk,
                source: wk,
                build: Tk,
                ...ck
              } = kk;
              const yk = function(kk) {
                  return kk.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((kk, Rk, jk) => {
                    var rk;
                    const Yk = null !== (rk = GR[Rk]) && void 0 !== rk ? rk : LR[Rk];
                    if (!Yk) throw new Error(`A link to ${Rk}, which isn't a docs page`);
                    return `](#${Yk}${jk?`-${jk}`:""})`
                  }))
                }(null !== wk && void 0 !== wk ? wk : ""),
                Uk = function(kk) {
                  return kk.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${GR["BLOCK_TEXTURES.md"]})`)
                }(Tk ? Tk(yk) : yk),
                Ak = null === (Rk = /^# (.+)$/m.exec(Uk)) || void 0 === Rk || null === (jk = Rk[1]) || void 0 === jk ? void 0 : jk.trim();
              if (!Ak) throw new Error(`The shader docs page ${rk} has no # title`);
              return {
                id: rk,
                slug: Qk ? `${cR}/${Qk}` : cR,
                title: Ak,
                markdown: Uk,
                section: "shaders",
                ...ck
              }
            }));
            return kk[0].cardPageIds = kk.slice(1).map((kk => kk.id)), kk
          }()],
          KR = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...nR.filter((kk => void 0 !== kk.sourceAnchor)).map((kk => kk.id))]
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
            pageIds: nR.filter((kk => "shaders" === kk.section)).map((kk => kk.id))
          }];

        function aR(kk) {
          return nR.find((Rk => Rk.id === kk))
        }
        const pR = new Map;

        function zR(kk) {
          let Rk = pR.get(kk.id);
          return Rk || (Rk = (0, Zk.C)(kk.markdown, "changelog" === kk.layout ? 3 : 2), pR.set(kk.id, Rk)), Rk
        }

        function FR(kk, Rk) {
          return zR(kk).sections.some((kk => kk.heading.anchor === Rk || kk.blocks.some((kk => "heading" === kk.kind && kk.anchor === Rk))))
        }

        function HR(kk) {
          const [Rk, ...jk] = kk.replace(/^#/, "").split("-"), rk = nR.find((kk => kk.id === Rk));
          if (!rk) return null;
          const Yk = jk.length > 0 ? (0, Zk.x)(jk.join("-")) : "";
          for (const wk of null !== (Qk = rk.childPageIds) && void 0 !== Qk ? Qk : []) {
            var Qk;
            const kk = aR(wk);
            if (kk.sourceAnchor === Yk) return {
              page: kk,
              anchor: ""
            };
            if (FR(kk, Yk)) return {
              page: kk,
              anchor: Yk
            }
          }
          return {
            page: rk,
            anchor: Yk
          }
        }
        const ZR = {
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

        function oR(kk, Rk) {
          let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const rk = Rk.slug ? `${kk}/${Rk.slug}` : kk;
          return jk ? `${rk}#${jk}` : rk
        }
        var tR = jk(7769);
        const XR = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          xR = new Set(["GameApi", "Console", "_TypeOf"]),
          JR = 4;

        function NR(kk) {
          let Rk = kk.length;
          for (; Rk > 0 && "" === kk[Rk - 1].trim();) Rk--;
          return kk.slice(0, Rk)
        }

        function vR(kk) {
          var Rk;
          const jk = NR(kk);
          if (null === (Rk = jk.at(-1)) || void 0 === Rk || !Rk.trimEnd().endsWith("*/")) return {
            lines: jk,
            doc: ""
          };
          const rk = jk.findLastIndex((kk => kk.startsWith("/**")));
          return -1 === rk ? {
            lines: jk,
            doc: ""
          } : {
            lines: NR(jk.slice(0, rk)),
            doc: jk.slice(rk).join("\n")
          }
        }

        function fR(kk) {
          var Rk;
          const jk = kk.split("\n"),
            rk = jk.flatMap(((kk, Rk) => XR.test(kk) ? [Rk] : []));
          let Yk = vR(jk.slice(0, null !== (Rk = rk[0]) && void 0 !== Rk ? Rk : jk.length)).doc;
          return rk.map(((kk, Rk) => {
            var Qk;
            const wk = vR(jk.slice(kk, null !== (Qk = rk[Rk + 1]) && void 0 !== Qk ? Qk : jk.length)),
              Tk = {
                name: jk[kk].match(XR)[1],
                doc: Yk,
                lines: wk.lines
              };
            return Yk = wk.doc, Tk
          }))
        }

        function iR(kk) {
          var Rk;
          const jk = kk.match(/^readonly \[([\s\S]*)\]$/);
          return jk ? null !== (Rk = jk[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Rk ? Rk : [] : null
        }

        function VR(kk) {
          if (!kk.startsWith("{") || !kk.endsWith("}")) return null;
          const Rk = {
              keys: [],
              values: []
            },
            jk = kk => {
              const jk = kk.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              jk && (Rk.keys.push(jk[1].startsWith('"') ? jk[1] : `"${jk[1]}"`), Rk.values.push(jk[2].trim()))
            };
          let rk = 0,
            Yk = "";
          for (const Qk of kk.slice(1, -1)) "{[(".includes(Qk) ? rk++ : "}])".includes(Qk) && rk--, ";" === Qk && 0 === rk ? (jk(Yk), Yk = "") : Yk += Qk;
          return jk(Yk), Rk
        }

        function sR(kk) {
          return kk.length > JR ? `\n\t| ${kk.join("\n\t| ")}` : kk.join(" | ")
        }

        function uR(kk, Rk) {
          const jk = function(kk, Rk) {
            return kk.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((kk, jk) => {
              var rk;
              const Yk = null === (rk = Rk.get(jk)) || void 0 === rk ? void 0 : rk.object;
              return Yk ? sR(Yk.values) : kk
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((kk, jk) => {
              var rk, Yk;
              const Qk = null === (rk = Rk.get(jk)) || void 0 === rk || null === (Yk = rk.object) || void 0 === Yk ? void 0 : Yk.values.map(iR);
              return null !== Qk && void 0 !== Qk && Qk.every((kk => null !== kk)) ? sR([...new Set(Qk.flat())]) : kk
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((kk, jk) => {
              var rk;
              const Yk = null === (rk = Rk.get(jk)) || void 0 === rk ? void 0 : rk.members;
              return Yk ? sR(Yk) : kk
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((kk, jk) => {
              var rk;
              const Yk = null === (rk = Rk.get(jk)) || void 0 === rk ? void 0 : rk.object;
              return Yk ? sR(Yk.keys) : kk
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((kk, jk) => {
              var rk, Yk;
              return null !== (rk = null === (Yk = Rk.get(jk)) || void 0 === Yk ? void 0 : Yk.text) && void 0 !== rk ? rk : kk
            }))
          }(kk.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Rk);
          return [kk.doc, jk].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function PR(kk) {
          const Rk = fR(kk),
            jk = function(kk) {
              const Rk = new Map,
                jk = kk.find((kk => "_TypeOf" === kk.name));
              let rk = null;
              const Yk = () => {
                if (rk) {
                  const kk = rk.lines.join("\n");
                  Rk.set(rk.name, {
                    text: kk,
                    members: iR(kk),
                    object: VR(kk)
                  })
                }
              };
              for (const Qk of jk.lines.slice(1, -1)) {
                const kk = Qk.match(/^\t([\w$]+): (.+)$/);
                kk ? (Yk(), rk = {
                  name: kk[1],
                  lines: [kk[2]]
                }) : rk && rk.lines.push(Qk.replace(/^\t/, ""))
              }
              return Yk(), Rk
            }(Rk),
            rk = new Map;
          for (const Yk of Rk) xR.has(Yk.name) || rk.has(Yk.name) || rk.set(Yk.name, uR(Yk, jk));
          return rk
        }
        let mR, hR, gR;

        function eR() {
          return hR ??= function(kk) {
            const Rk = fR(kk).find((kk => "GameApi" === kk.name)),
              jk = new Map,
              rk = Rk.lines;
            for (let Qk = 0; Qk < rk.length; Qk++) {
              var Yk;
              if (!rk[Qk].trimStart().startsWith("/**")) continue;
              const kk = Qk;
              for (; Qk < rk.length && !rk[Qk].includes("*/");) Qk++;
              const Rk = null === (Yk = rk[Qk + 1]) || void 0 === Yk ? void 0 : Yk.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Rk) continue;
              let wk = null;
              const Tk = [];
              let ck = "description",
                yk = !1;
              for (const jk of rk.slice(kk, Qk + 1).join("\n").split("\n").map((kk => kk.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const kk = jk.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                kk ? (wk = kk[1].trim(), ck = "deprecation") : jk.startsWith("@") ? (ck = "otherTag", yk = !0) : "" === jk.trim() ? yk || (ck = "description", Tk.push(jk)) : "deprecation" !== ck || /^[A-Z]/.test(jk.trim()) ? "otherTag" !== ck && (ck = "description", Tk.push(jk)) : wk = `${wk} ${jk.trim()}`.trim()
              }
              jk.set(Rk[1], {
                deprecation: wk,
                description: Tk.join("\n").trim()
              })
            }
            return jk
          }(tR.default), hR
        }

        function WR() {
          if (!gR) {
            gR = new Map;
            for (const kk of nR) {
              const Rk = (0, Zk.y)(zR(kk)).flatMap((kk => kk.blocks));
              for (const kk of (0, Zk.o)(Rk))
                if ("ts" === kk.lang || "typescript" === kk.lang)
                  for (const [Rk, jk] of xk(kk.code)) gR.set(Rk, jk)
            }
            for (const [kk, Rk] of(mR ??= PR(tR.default), mR)) gR.has(kk) || gR.set(kk, Rk)
          }
          return gR
        }
        const OR = {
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
          MR = new Map;

        function kj() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            Rk = MR.get(kk);
          if (!Rk) {
            Rk = new Map;
            const jk = (kk, jk) => {
              Rk.has(kk) || Rk.set(kk, jk)
            };
            for (const Rk of nR)
              if (Rk.section === kk)
                for (const kk of zR(Rk).sections)
                  if (DR(Rk.layout)) jk(kk.heading.text, {
                    pageId: Rk.id,
                    anchor: kk.heading.anchor
                  });
                  else if ("wgsl" === Rk.layout)
              for (const rk of YR(kk).cards)
                for (const kk of rk.heading.text.split(", ")) jk(kk, {
                  pageId: Rk.id,
                  anchor: rk.heading.anchor
                });
            MR.set(kk, Rk)
          }
          return Rk
        }

        function Rj(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const jk = "shaders" === Rk ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            rk = kk.trim().match(jk);
          return rk ? kj(Rk).get(rk[1]) : void 0
        }
        var jj = jk(1634);
        const rj = (0, rk.createContext)("/docs"),
          Yj = (0, rk.createContext)("codeApi"),
          Qj = (0, rk.createContext)(null),
          wj = (0, rk.createContext)(!1),
          Tj = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function cj(kk) {
          const Rk = kk.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Rk ? Rk[1] : null
        }

        function yj(kk) {
          let {
            colour: Rk
          } = kk;
          return (0, Gk.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Rk
            },
            "aria-hidden": "true"
          })
        }

        function Uj(kk) {
          const Rk = [];
          let jk = 0;
          for (const rk of kk.matchAll(Tj)) Rk.push(kk.slice(jk, rk.index), (0, Gk.jsx)(yj, {
            colour: rk[0]
          }), rk[0]), jk = rk.index + rk[0].length;
          return Rk.push(kk.slice(jk)), Rk
        }

        function Aj(kk) {
          let {
            href: Rk,
            children: jk
          } = kk;
          const Yk = (0, rk.useContext)(rj);
          if (Rk.startsWith("#")) {
            const kk = HR(Rk);
            if (kk) return (0, Gk.jsx)(wk.e, {
              to: oR(Yk, kk.page, kk.anchor),
              children: (0, Gk.jsx)(wj.Provider, {
                value: !0,
                children: jk
              })
            })
          }
          return (0, Gk.jsx)("a", {
            href: Rk,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Gk.jsx)(wj.Provider, {
              value: !0,
              children: jk
            })
          })
        }

        function Cj(kk) {
          let {
            code: Rk
          } = kk;
          const jk = (0, rk.useContext)(rj),
            Yk = (0, rk.useContext)(Yj);
          if ((0, rk.useContext)(wj)) return (0, Gk.jsx)("code", {
            className: "DocsInlineCode",
            children: Rk
          });
          if ("codeApi" === Yk && WR().has(Rk)) return (0, Gk.jsx)(Dj, {
            type: Rk
          });
          const Qk = Rj(Rk, Yk);
          if (Qk) return (0, Gk.jsx)(wk.e, {
            className: "DocsInlineCode DocsSymbolLink",
            to: oR(jk, aR(Qk.pageId), Qk.anchor),
            children: Rk
          });
          const Tk = cj(Rk);
          return (0, Gk.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Tk && (0, Gk.jsx)(yj, {
              colour: Tk
            }), Rk]
          })
        }

        function Ej(kk) {
          let {
            text: Rk
          } = kk;
          const jk = [];
          let Yk = 0;
          for (const rk of Rk.matchAll(Zk.k)) {
            rk.index > Yk && jk.push(...Uj(Rk.slice(Yk, rk.index)));
            const [, kk, Qk, wk, Tk, ck] = rk;
            kk ? jk.push((0, Gk.jsx)(Cj, {
              code: (0, Zk.r)(kk, Qk)
            })) : wk ? jk.push((0, Gk.jsx)("strong", {
              children: (0, Gk.jsx)(Ej, {
                text: wk
              })
            })) : jk.push((0, Gk.jsx)(Aj, {
              href: ck,
              children: (0, Gk.jsx)(Ej, {
                text: Tk
              })
            })), Yk = rk.index + rk[0].length
          }
          return Yk < Rk.length && jk.push(...Uj(Rk.slice(Yk))), (0, Gk.jsx)(Gk.Fragment, {
            children: jk.map(((kk, Rk) => (0, Gk.jsx)(rk.Fragment, {
              children: kk
            }, Rk)))
          })
        }
        const Gj = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Lj = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Dj(kk) {
          let {
            type: Rk
          } = kk;
          const jk = WR(),
            Yk = [];
          for (const rk of Rk.trim().matchAll(Gj)) {
            const [kk, Rk, Qk, wk, Tk] = rk;
            Rk ? Yk.push((0, Gk.jsx)("span", {
              className: "DocsTypeString",
              children: kk
            })) : Qk && jk.has(Qk) ? Yk.push((0, Gk.jsx)(dj, {
              name: Qk,
              definition: jk.get(Qk)
            })) : Qk ? Yk.push((0, Gk.jsx)("span", {
              className: Lj.has(Qk) ? "DocsTypeKeyword" : "DocsTypeName",
              children: kk
            })) : wk ? Yk.push((0, Gk.jsx)("span", {
              className: "DocsTypeNumber",
              children: kk
            })) : Tk ? Yk.push(" ") : Yk.push((0, Gk.jsx)("span", {
              className: "DocsTypePunctuation",
              children: kk
            }))
          }
          return (0, Gk.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Yk.map(((kk, Rk) => (0, Gk.jsx)(rk.Fragment, {
              children: kk
            }, Rk)))
          })
        }
        const bj = 480,
          Bj = 6;
        let Ij = 0;

        function dj(kk) {
          let {
            name: Rk,
            definition: jk
          } = kk;
          const Yk = (0, rk.useContext)(rj),
            Qk = OR[Rk],
            Tk = (0, rk.useRef)(null),
            ck = (0, rk.useRef)(null),
            Uk = (0, rk.useRef)(null),
            [Ak, Ck] = (0, rk.useState)(!1),
            [Ek, Lk] = (0, rk.useState)(null),
            bk = (0, rk.useRef)(),
            Bk = (0, rk.useContext)(Qj),
            [Ik] = (0, rk.useState)((() => "DocsTypePopover-" + Ij++)),
            dk = () => {
              clearTimeout(bk.current), Ck(!0)
            },
            lk = () => {
              clearTimeout(bk.current), bk.current = setTimeout((() => {
                Ck(!1)
              }), 120)
            };
          return (0, rk.useEffect)((() => {
            if (!Ak) return;
            const kk = kk => {
              if ("Escape" === kk.key) {
                var Rk, jk;
                if (null !== (Rk = ck.current) && void 0 !== Rk && Rk.contains(document.activeElement)) null === (jk = Tk.current) || void 0 === jk || jk.focus();
                Ck(!1)
              }
            };
            return document.addEventListener("keydown", kk), () => {
              document.removeEventListener("keydown", kk)
            }
          }), [Ak]), (0, rk.useEffect)((() => () => {
            clearTimeout(bk.current)
          }), []), (0, rk.useLayoutEffect)((() => {
            if (!Ak || !Tk.current || !ck.current) return void Lk(null);
            const kk = Tk.current.getBoundingClientRect(),
              Rk = ck.current.offsetHeight,
              jk = Math.min(bj, window.innerWidth - 32),
              rk = Math.min(Math.max(16, kk.left), window.innerWidth - jk - 16),
              Yk = kk.bottom + Bj + Rk < window.innerHeight;
            Lk({
              left: rk,
              top: Yk ? kk.bottom + Bj : Math.max(16, kk.top - Bj - Rk)
            })
          }), [Ak]), (0, Gk.jsxs)(Gk.Fragment, {
            children: [(0, Gk.jsx)("button", {
              type: "button",
              ref: Tk,
              className: "DocsTypeLink",
              "aria-expanded": Ak,
              "aria-describedby": Ak ? Ik : void 0,
              onMouseEnter: dk,
              onMouseLeave: lk,
              onFocus: dk,
              onBlur: lk,
              onKeyDown: kk => {
                "Tab" === kk.key && !kk.shiftKey && Uk.current && (kk.preventDefault(), Uk.current.focus())
              },
              onClick: dk,
              children: Rk
            }), Ak && (0, yk.createPortal)((0, Gk.jsxs)("span", {
              ref: ck,
              id: Ik,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Ek ? {
                left: Ek.left,
                top: Ek.top,
                maxWidth: bj
              } : {
                visibility: "hidden"
              },
              onMouseEnter: dk,
              onMouseLeave: lk,
              onFocus: dk,
              onBlur: lk,
              children: [(0, Gk.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Gk.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Rk
                }), Qk && (0, Gk.jsxs)(wk.e, {
                  ref: Uk,
                  className: "DocsTypePopoverLink",
                  to: oR(Yk, aR(Qk)),
                  onClick: () => {
                    Ck(!1)
                  },
                  onKeyDown: kk => {
                    if ("Tab" === kk.key) {
                      var Rk;
                      if (kk.preventDefault(), kk.shiftKey || !Tk.current || ! function(kk, Rk) {
                          const jk = [...document.querySelectorAll(jj.e)],
                            rk = jk.slice(jk.indexOf(kk) + 1).find((kk => kk.getClientRects().length > 0 && !(null !== Rk && void 0 !== Rk && Rk.contains(kk))));
                          return null === rk || void 0 === rk || rk.focus(), void 0 !== rk
                        }(Tk.current, ck.current)) null === (Rk = Tk.current) || void 0 === Rk || Rk.focus();
                      kk.shiftKey || Ck(!1)
                    }
                  },
                  children: [aR(Qk).title, (0, Gk.jsx)(Dk, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Gk.jsx)(Hk, {
                lang: "ts",
                code: jk,
                compact: !0
              })]
            }), null !== Bk && void 0 !== Bk ? Bk : document.body)]
          })
        }

        function lj(kk) {
          let {
            label: Rk,
            isTitle: jk = !1
          } = kk;
          return (0, Gk.jsx)("span", {
            className: Qk()("DocsBadge", {
              Title: jk
            }),
            children: Rk
          })
        }
        var Sj = jk(933),
          qj = jk(7774),
          nj = jk(7779),
          Kj = jk(7784);
        const aj = {
          progressBar: {
            QQ: 30,
            wQ: .075,
            TQ: 5,
            cQ: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            yQ: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            AQ: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            CQ: !0,
            scale: 3,
            rotation: 15,
            EQ: !1
          },
          gravityBar: {
            QQ: 30,
            LQ: .25,
            DQ: 3,
            bQ: .8,
            gravity: 1,
            BQ: 1.5,
            IQ: 8,
            dQ: 4,
            cQ: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            SQ: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            nQ: 5,
            KQ: 1200,
            aQ: .15,
            pQ: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var pj = jk(460),
          zj = jk(2588);

        function Fj(kk) {
          return kk.startsWith("fa-")
        }
        const Hj = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          Zj = {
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

        function oj(kk) {
          return "string" === typeof kk ? "text" : "entityName" in kk || "translationKey" in kk ? "other" : (0, pj.Ib)(kk) ? "progressBar" : (0, pj.Gb)(kk) ? "keyBinding" : "icon" in kk ? "icon" : "str" in kk && "string" === typeof kk.str ? "text" : "other"
        }
        const tj = [{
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
          Xj = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...tj],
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
                options: zj.l
              },
              isRequired: !0
            }, ...tj],
            other: []
          };

        function xj(kk) {
          return "string" === typeof kk ? {
            str: kk
          } : kk
        }

        function Jj(kk, Rk) {
          let jk = xj(kk);
          for (const rk of Rk) jk = jk && "object" === typeof jk ? jk[rk] : void 0;
          return jk
        }

        function Nj(kk, Rk, jk) {
          const rk = (kk, Yk) => {
            var Qk;
            const wk = Rk[Yk],
              Tk = {
                ...kk
              };
            if (Yk === Rk.length - 1) return void 0 === jk ? delete Tk[wk] : Tk[wk] = jk, Tk;
            const ck = rk(null !== (Qk = kk[wk]) && void 0 !== Qk ? Qk : {}, Yk + 1);
            return 0 === Object.keys(ck).length ? delete Tk[wk] : Tk[wk] = ck, Tk
          };
          return function(kk) {
            const Rk = Object.keys(kk);
            return "string" === typeof kk.str && 1 === Rk.length ? kk.str : kk
          }(rk(xj(kk), 0))
        }

        function vj(kk, Rk) {
          const jk = oj(kk),
            rk = Xj[jk].find((kk => kk.path.join(".") === Rk.join("."))),
            Yk = null !== rk && void 0 !== rk && rk.isRequired && "other" !== jk ? Jj(Zj[jk], Rk) : void 0;
          return Nj(kk, Rk, Yk)
        }

        function fj(kk) {
          switch (oj(kk)) {
            case "text":
              return String(Jj(kk, ["str"]));
            case "icon":
              return String(Jj(kk, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(Jj(kk,["progress"])))}%`;
            case "keyBinding":
              return String(Jj(kk, ["action"]));
            case "other":
              return JSON.stringify(kk)
          }
        }
        const ij = /^[A-Za-z_$][\w$]*$/;

        function Vj(kk) {
          if (Array.isArray(kk)) return `[${kk.map(Vj).join(", ")}]`;
          if (kk && "object" === typeof kk) {
            const Rk = Object.entries(kk).map((kk => {
              let [Rk, jk] = kk;
              return `${ij.test(Rk)?Rk:JSON.stringify(Rk)}: ${Vj(jk)}`
            }));
            return 0 === Rk.length ? "{}" : `{ ${Rk.join(", ")} }`
          }
          return JSON.stringify(kk)
        }

        function sj(kk) {
          const Rk = kk.map(Vj),
            jk = `[${Rk.join(", ")}]`;
          return jk.length <= 60 ? jk : `[\n${Rk.map((kk=>`    ${kk},`)).join("\n")}\n]`
        }
        const uj = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Pj(kk) {
          let Rk = "";
          for (let Yk = 0; Yk < kk.length; Yk++) {
            const Qk = kk[Yk];
            if ("\\" === Qk) {
              var jk;
              const rk = null !== (jk = kk[Yk + 1]) && void 0 !== jk ? jk : "";
              Rk += "'" === rk ? "'" : Qk + rk, Yk++
            } else if ('"' === Qk) Rk += '\\"';
            else {
              var rk;
              Rk += null !== (rk = uj[Qk]) && void 0 !== rk ? rk : Qk
            }
          }
          return `"${Rk}"`
        }

        function mj(kk) {
          if ("string" === typeof kk) return !0;
          if (!kk || "object" !== typeof kk || Array.isArray(kk)) return !1;
          const Rk = kk;
          return "ProgressBar" === Rk.type ? "number" === typeof Rk.progress : "StyledKeyBinding" === Rk.type ? zj.l.includes(Rk.action) : "string" === typeof Rk.icon || "string" === typeof Rk.str || "string" === typeof Rk.entityName || "string" === typeof Rk.translationKey
        }

        function hj(kk) {
          let Rk;
          try {
            Rk = function(kk) {
              let Rk = "",
                jk = "",
                rk = 0;
              const Yk = () => {
                Rk += jk.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), jk = ""
              };
              for (; rk < kk.length;) {
                const Qk = kk.slice(rk).search(/["'`]|\/\//);
                if (-1 === Qk) {
                  jk += kk.slice(rk);
                  break
                }
                jk += kk.slice(rk, rk + Qk);
                const wk = rk + Qk,
                  Tk = kk[wk];
                if ("/" === Tk) {
                  const Rk = kk.indexOf("\n", wk);
                  rk = -1 === Rk ? kk.length : Rk;
                  continue
                }
                if (Yk(), "`" === Tk) throw new Error("Use quotes rather than template strings.");
                let ck = wk + 1;
                for (; ck < kk.length && kk[ck] !== Tk;) ck += "\\" === kk[ck] ? 2 : 1;
                if (ck >= kk.length) throw new Error("A string is missing its closing quote.");
                const yk = kk.slice(wk + 1, ck);
                Rk += Pj(yk), rk = ck + 1
              }
              return Yk(), JSON.parse(Rk)
            }(kk.trim())
          } catch (rk) {
            return {
              parts: null,
              error: rk instanceof SyntaxError ? "This isn't a valid array yet." : rk.message
            }
          }
          if (!Array.isArray(Rk)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const jk = Rk.findIndex((kk => !mj(kk)));
          return -1 !== jk ? {
            parts: null,
            error: `Part ${jk+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Rk,
            error: null
          }
        }
        const gj = 1 / Sj.e.clientTicksPerSecond,
          ej = 700,
          Wj = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          Oj = {
            progressBar: aj.progressBar.yQ,
            timedClick: aj.timedClick.icon,
            gravityBar: aj.gravityBar.icon,
            precisionBar: aj.precisionBar.icon,
            rhythmClick: aj.rhythmClick.icon
          };

        function Mj(kk) {
          let {
            type: Rk
          } = kk;
          const [jk, Yk] = (0, rk.useState)("ready"), [wk, Tk] = (0, rk.useState)(1), [ck, yk] = (0, rk.useState)(!0), Uk = (0, rk.useRef)(null), Ak = (0, rk.useRef)(null), Ck = (0, rk.useRef)(null), Ek = (0, rk.useRef)(new Set), Lk = (0, rk.useRef)(!1), bk = Oj[Rk], Bk = (0, rk.useMemo)((() => ({
            getState: () => {
              var kk, Rk;
              return null !== (kk = null === (Rk = Ck.current) || void 0 === Rk ? void 0 : Rk.getState()) && void 0 !== kk ? kk : Wj
            },
            onFrame: kk => (Ek.current.add(kk), () => {
              Ek.current.delete(kk)
            })
          })), []);
          (0, rk.useEffect)((() => {
            const kk = Uk.current,
              Rk = Ak.current;
            if (!kk || !Rk) return;
            const jk = new ResizeObserver((() => {
              Tk(kk.clientWidth / Math.max(1, Rk.offsetWidth))
            }));
            return jk.observe(kk), () => {
              jk.disconnect()
            }
          }), []), (0, rk.useEffect)((() => {
            var kk;
            if ("playing" !== jk) return;
            let rk = !1;
            const Qk = new Kj.h[Rk](aj[Rk], (kk => {
              rk = !0, yk(!1), Yk(kk ? "succeeded" : "failed")
            }), (() => {}));
            Ck.current = Qk;
            let wk = 0,
              Tk = performance.now(),
              ck = requestAnimationFrame((function kk(Rk) {
                for (wk += Math.min(.25, (Rk - Tk) / 1e3), Tk = Rk; wk >= gj && !rk;) wk -= gj, Qk.handleTick(gj);
                for (const jk of Ek.current) jk();
                rk || (ck = requestAnimationFrame(kk))
              }));
            return null === (kk = Uk.current) || void 0 === kk || kk.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(ck), Qk.tearDown(), Ck.current = null, Lk.current = !1
            }
          }), [jk, Rk]), (0, rk.useEffect)((() => {
            if (ck) return;
            const kk = setTimeout((() => {
              yk(!0)
            }), ej);
            return () => {
              clearTimeout(kk)
            }
          }), [ck]);
          const Ik = kk => {
            var Rk;
            "playing" === jk && Lk.current !== kk && (Lk.current = kk, null === (Rk = Ck.current) || void 0 === Rk || Rk.handleMouseInput(kk))
          };
          return (0, Gk.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Gk.jsxs)("div", {
              ref: Uk,
              className: Qk()("DocsQteStage", {
                Playing: "playing" === jk
              }),
              tabIndex: "playing" === jk ? 0 : -1,
              role: "playing" === jk ? "button" : void 0,
              "aria-label": "playing" === jk ? `${Rk} quick time event: click or press Space` : void 0,
              onPointerDown: kk => {
                0 === kk.button && Ik(!0)
              },
              onPointerUp: () => {
                Ik(!1)
              },
              onPointerLeave: () => {
                Ik(!1)
              },
              onPointerCancel: () => {
                Ik(!1)
              },
              onKeyDown: kk => {
                "playing" !== jk || " " !== kk.key && "Enter" !== kk.key || (kk.preventDefault(), Ik(!0))
              },
              onKeyUp: kk => {
                "playing" !== jk || " " !== kk.key && "Enter" !== kk.key || Ik(!1)
              },
              children: [(0, Gk.jsx)("div", {
                ref: Ak,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${wk})`
                },
                children: "playing" === jk && (0, Gk.jsx)(nj.c.Provider, {
                  value: Bk,
                  children: (0, Gk.jsx)(qj.b, {
                    qte: {
                      type: Rk,
                      parameters: aj[Rk]
                    }
                  })
                })
              }), "playing" !== jk && (0, Gk.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== jk && (0, Gk.jsxs)("div", {
                  className: Qk()("DocsQteResult", "succeeded" === jk ? "Succeeded" : "Failed"),
                  children: [(0, Gk.jsx)(Dk, {
                    name: "succeeded" === jk ? "check" : "cross",
                    isTinted: !0
                  }), (0, Gk.jsx)("span", {
                    children: "succeeded" === jk ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Gk.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !ck,
                  onClick: () => {
                    Yk("playing")
                  },
                  children: [(0, Gk.jsx)(Dk, {
                    name: "ready" === jk ? "play" : "replay"
                  }), (0, Gk.jsx)("span", {
                    children: "ready" === jk ? `Try ${Rk}` : "Play again"
                  })]
                })]
              })]
            }), bk && !Fj(bk) && (0, Gk.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Gk.jsx)("code", {
                children: bk
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function kr(kk) {
          let {
            level: Rk,
            text: jk,
            anchor: rk,
            className: Yk
          } = kk;
          const wk = `h${Math.min(Rk,6)}`;
          return (0, Gk.jsxs)(wk, {
                id: rk,
                className: Qk()("DocsHeading", Yk),
                children: [(0, Gk.jsx)(Ej, {
                      text: jk
                    }), (0, Gk.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${rk}`,
                        "aria-label": `Link to ${jk.replace(/`/g,"")}`,children:"#"})]})}function Rr(kk){let{items:Rk,ordered:jk}=kk;const rk=jk?"ol":"ul";return(0,Gk.jsx)(rk,{className:"DocsList",children:Rk.map(((kk,Rk)=>(0,Gk.jsxs)("li",{children:[(0,Gk.jsx)(Ej,{text:kk.text}),kk.children.length>0&&(0,Gk.jsx)(Rr,{items:kk.children,ordered:jk})]},Rk)))})}function jr(kk){const Rk=kk[0],jk="paragraph"===(null===Rk||void 0===Rk?void 0:Rk.kind)?Rk.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(jk)?"warning":/^\*\*(tip|prefer)/.test(jk)?"tip":"note"}function rr(kk){let{block:Rk}=kk;switch(Rk.kind){case"heading":return(0,Gk.jsx)(kr,{level:Rk.level,text:Rk.text,anchor:Rk.anchor});case"paragraph":return(0,Gk.jsx)("p",{children:(0,Gk.jsx)(Ej,{text:Rk.text})});case"code":{const kk="ts"===Rk.lang?function(kk){const Rk=kk.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Rk&&Object.hasOwn(aj,Rk[1])?Rk[1]:null}(Rk.code):null;return(0,Gk.jsxs)(Gk.Fragment,{children:[(0,Gk.jsx)(Hk,{code:Rk.code,lang:Rk.lang}),kk&&(0,Gk.jsx)(Mj,{type:kk})]})}case"table":return(0,Gk.jsx)("div",{className:"DocsTableScroll",children:(0,Gk.jsxs)("table",{className:"DocsTable",children:[(0,Gk.jsx)("thead",{children:(0,Gk.jsx)("tr",{children:Rk.header.map(((kk,Rk)=>(0,Gk.jsx)("th",{children:(0,Gk.jsx)(Ej,{text:kk})},Rk)))})}),(0,Gk.jsx)("tbody",{children:Rk.rows.map(((kk,Rk)=>(0,Gk.jsx)("tr",{children:kk.map(((kk,Rk)=>(0,Gk.jsx)("td",{children:(0,Gk.jsx)(Ej,{text:kk})},Rk)))},Rk)))})]})});case"list":return(0,Gk.jsx)(Rr,{items:Rk.items,ordered:Rk.ordered});case"quote":return(0,Gk.jsx)("aside",{className:Qk()("DocsCallout",jr(Rk.blocks)),children:(0,Gk.jsx)(Yr,{blocks:Rk.blocks})});case"image":return(0,Gk.jsx)("img",{className:"DocsImage",src:Rk.src,alt:Rk.alt,loading:"lazy"});case"rule":return(0,Gk.jsx)("hr",{className:"DocsRule"})}}function Yr(kk){let{blocks:Rk}=kk;return(0,Gk.jsx)(Gk.Fragment,{children:Rk.map(((kk,Rk)=>(0,Gk.jsx)(rr,{block:kk},Rk)))})}var Qr=jk(7737),wr=jk(7741);function Tr(kk){return"blocks"===kk||"items"===kk}const cr=new Map;function yr(kk){let Rk=cr.get(kk);return Rk||(Rk=function(kk){const Rk={entries:[],legend:[],notes:[],examples:[]};let jk=!1;for(const Qk of kk.split(/\r?\n/).slice(1)){if(Qk.startsWith("#")){const kk=Qk.replace(/^# ?/,""),rk=kk.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);rk?Rk.legend.push({code:rk[1],meaning:rk[2],usage:rk[3].trim()}):/^Examples:/.test(kk.trim())?jk=!0:jk&&kk.trim()?Rk.examples.push(kk.trim()):kk.trim()&&!/^\s/.test(kk)&&Rk.notes.push(kk.trim());continue}const kk=Qk.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var rk,Yk;kk&&Rk.entries.push({name:kk[1],variants:null!==(rk=null===(Yk=kk[2])||void 0===Yk?void 0:Yk.split(","))&&void 0!==rk?rk:[]})}return Rk}("blocks"===kk?Qr:wr),cr.set(kk,Rk)),Rk}function Ur(kk){let{className:Rk,value:jk,placeholder:rk,label:Yk,onChange:Qk,count:wk,children:Tk}=kk;return(0,Gk.jsxs)("div",{className:Rk,children:[(0,Gk.jsx)(Dk,{name:"magnifying-glass"}),(0,Gk.jsx)("input",{type:"search",value:jk,placeholder:rk,"aria-label":Yk,onChange:kk=>{Qk(kk.target.value)}}),Tk,wk&&(0,Gk.jsxs)("span",{className:"DocsFilterCount",children:[wk.visible," of ",wk.total]})]})}var Ar=jk(1867);function Cr(kk){const Rk=kk.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Rk?Rk[2]:null}function Er(kk){return"paragraph"===kk.kind&&""===kk.text.trim()}function Gr(kk){const Rk={name:kk.heading.text,description:[],params:[],returns:null};let jk="description";for(const Yk of kk.blocks)if(!Er(Yk))if("heading"===Yk.kind&&/^Parameters:?$/.test(Yk.text))jk="params";else if("heading"===Yk.kind&&/^Returns:?$/.test(Yk.text))jk="returns",Rk.returns={type:"",description:[]};else if("params"!==jk||"table"!==Yk.kind){if("returns"===jk&&"paragraph"===Yk.kind&&""===Rk.returns.type){const kk=Cr(Yk.text);if(null!==kk){Rk.returns.type=kk.replaceAll("\\|","|");continue}}"returns"===jk?Rk.returns.description.push(Yk):Rk.description.push(Yk)}else for(const[kk,jk,Qk]of Yk.rows){var rk;Rk.params.push({name:kk,type:null!==(rk=Cr(jk))&&void 0!==rk?rk:jk,description:null!==Qk&&void 0!==Qk?Qk:""})}return Rk}const Lr=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Dr(kk){return kk.filter((kk=>!Er(kk)))}const br=/^[\w][\w .'&!:()-]*$/,Br=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Ir(kk){var Rk;if("code"===kk.kind&&"text"===kk.lang){const Rk=kk.code.split("\n").map((kk=>kk.trim())).filter(Boolean);return Rk.length>0&&Rk.every((kk=>br.test(kk)))?Rk.map((kk=>({name:kk}))):null}return"paragraph"===kk.kind&&Br.test(kk.text.trim())?[...kk.text.matchAll(/`([ ^ `]+)` / g)].flatMap((kk => kk[1].split(/,\s*/).map((kk => ({
                              name: kk.trim()
                            }))))): "table" === kk.kind && null !== (Rk = kk.header[0]) && void 0 !== Rk && Rk.startsWith("Song") ? kk.rows.map((kk => {
                              let [Rk, jk] = kk;
                              return {
                                name: Rk.replace(/`/g, ""),
                                caption: jk
                              }
                            })) : null
                          }

                          function dr(kk) {
                            const Rk = [];
                            for (const jk of kk) {
                              const kk = Ir(jk),
                                rk = Rk.at(-1),
                                Yk = "table" === jk.kind;
                              kk ? "names" === (null === rk || void 0 === rk ? void 0 : rk.kind) && rk.isSongs === Yk ? rk.names.push(...kk) : Rk.push({
                                kind: "names",
                                names: kk,
                                isSongs: Yk
                              }) : Rk.push({
                                kind: "block",
                                block: jk
                              })
                            }
                            return Rk
                          }
                          const lr = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Sr(kk, Rk) {
                            return `${lr[kk]}-${(0,Zk.x)(Rk)}`
                          }
                          const qr = new WeakMap;

                          function nr(kk, Rk, jk) {
                            let rk = qr.get(Rk);
                            if (!rk) {
                              rk = new Map;
                              const jk = new Set;
                              for (const Yk of (0, Zk.y)(Rk)) {
                                const Rk = dr(Dr(Yk.blocks)).map((Rk => {
                                  if ("block" === Rk.kind) return Rk;
                                  return {
                                    kind: "names",
                                    names: Rk.names.map((Rk => {
                                      var rk, Qk;
                                      const wk = Sr(kk, Rk.name);
                                      let Tk = wk;
                                      for (let kk = 2; jk.has(Tk); kk++) Tk = `${wk}-${kk}`;
                                      return jk.add(Tk), {
                                        ...Rk,
                                        anchor: Tk,
                                        heading: null !== (rk = null === (Qk = Yk.heading) || void 0 === Qk ? void 0 : Qk.text) && void 0 !== rk ? rk : ""
                                      }
                                    })),
                                    isSongs: Rk.isSongs
                                  }
                                }));
                                rk.set(Yk.blocks, Rk)
                              }
                              qr.set(Rk, rk)
                            }
                            const Yk = rk.get(jk);
                            if (!Yk) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Yk
                          }
                          const Kr = "/textures/docs/skinPreviews",
                            ar = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var pr = jk(3978),
                            zr = jk(3992);

                          function Fr(kk) {
                            return Object.hasOwn(pr.h, kk) ? pr.h[kk] : null
                          }
                          const Hr = {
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
                            blendMode: zr.g.Standard
                          };

                          function Zr(kk, Rk, jk) {
                            return Rk + (jk - Rk) * kk()
                          }

                          function or(kk, Rk, jk) {
                            return kk + (Rk - kk) * jk
                          }

                          function tr(kk) {
                            return kk.length > 0 && "timeFraction" in kk[0]
                          }

                          function Xr(kk, Rk) {
                            if (0 === kk.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!tr(kk.colorGradients)) {
                              const jk = kk.colorGradients,
                                {
                                  color: rk
                                } = jk[Math.floor(Rk() * jk.length) % jk.length];
                              return [{
                                at: 0,
                                colour: [rk[0] / 255, rk[1] / 255, rk[2] / 255, 1]
                              }]
                            }
                            return [...kk.colorGradients].sort(((kk, Rk) => kk.timeFraction - Rk.timeFraction)).map((kk => {
                              var jk, rk, Yk;
                              const Qk = kk.minColor,
                                wk = null !== (jk = kk.maxColor) && void 0 !== jk ? jk : Qk,
                                Tk = Rk(),
                                ck = [or(Qk[0], wk[0], Tk) / 255, or(Qk[1], wk[1], Tk) / 255, or(Qk[2], wk[2], Tk) / 255, or(null !== (rk = Qk[3]) && void 0 !== rk ? rk : 1, null !== (Yk = wk[3]) && void 0 !== Yk ? Yk : 1, Tk)];
                              return {
                                at: kk.timeFraction,
                                colour: ck
                              }
                            }))
                          }

                          function xr(kk, Rk, jk, rk) {
                            const Yk = Zr(rk, kk.minEmitPower, kk.maxEmitPower),
                              Qk = Rk => Zr(rk, Math.min(kk.dir1[Rk], kk.dir2[Rk]), Math.max(kk.dir1[Rk], kk.dir2[Rk])) * Yk,
                              wk = [...kk.velocityGradients].sort(((kk, Rk) => kk.timeFraction - Rk.timeFraction)).map((kk => ({
                                at: kk.timeFraction,
                                factor: Zr(rk, kk.factor, kk.factor2)
                              })));
                            return {
                              pos: [Zr(rk, Rk[0], jk[0]), Zr(rk, Rk[1], jk[1]), Zr(rk, Rk[2], jk[2])],
                              dir: [Qk(0), Qk(1), Qk(2)],
                              age: 0,
                              life: Zr(rk, kk.minLifeTime, kk.maxLifeTime),
                              size: Zr(rk, kk.minSize, kk.maxSize),
                              colours: Xr(kk, rk),
                              velocityFactors: wk
                            }
                          }

                          function Jr(kk, Rk, jk, rk) {
                            if (Rk < kk[0].at) return jk(Math.min(1, kk.length - 1));
                            for (let Yk = 0; Yk < kk.length - 1; Yk++)
                              if (Rk <= kk[Yk + 1].at) {
                                const Qk = kk[Yk + 1].at - kk[Yk].at;
                                return rk(jk(Yk), jk(Yk + 1), Qk > 0 ? (Rk - kk[Yk].at) / Qk : 1)
                              } return jk(kk.length - 1)
                          }

                          function Nr(kk) {
                            return Jr(kk.colours, kk.age / kk.life, (Rk => kk.colours[Rk].colour), ((kk, Rk, jk) => [or(kk[0], Rk[0], jk), or(kk[1], Rk[1], jk), or(kk[2], Rk[2], jk), or(kk[3], Rk[3], jk)]))
                          }

                          function vr(kk, Rk, jk) {
                            if (kk.age += jk, kk.age >= kk.life) return !1;
                            const rk = function(kk) {
                              return 0 === kk.velocityFactors.length ? 1 : Jr(kk.velocityFactors, kk.age / kk.life, (Rk => kk.velocityFactors[Rk].factor), or)
                            }(kk) * jk;
                            for (let Qk = 0; Qk < 3; Qk++) {
                              var Yk;
                              kk.pos[Qk] += kk.dir[Qk] * rk, kk.dir[Qk] += (null !== (Yk = Rk[Qk]) && void 0 !== Yk ? Yk : 0) * jk
                            }
                            return !0
                          }

                          function fr(kk) {
                            return String(Math.round(1e6 * kk) / 1e6)
                          }

                          function ir(kk) {
                            return `[${kk.map(fr).join(", ")}]`
                          }

                          function Vr(kk, Rk) {
                            const jk = `${Rk}    `;
                            return `[\n${(tr(kk)?kk.map((kk=>{const Rk=[`${jk}    timeFraction: ${fr(kk.timeFraction)},`,`${jk}    minColor: ${ir(kk.minColor)},`];return kk.maxColor&&Rk.push(`${jk}    maxColor: ${ir(kk.maxColor)},`),`${jk}{\n${Rk.join("\n")}\n${jk}},`})):kk.map((kk=>`
                            $ {
                              jk
                            } {
                              color: $ {
                                ir(kk.color)
                              }
                            }, `))).join("\n")}\n${Rk}]`
                          }
                          const sr = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            ur = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Pr = .6;

                          function mr(kk, Rk) {
                            return `${Rk?"song":"sound"}:${kk}`
                          }
                          let hr = {
                              track: null,
                              volume: Pr
                            },
                            gr = null,
                            er = 0,
                            Wr = 0;
                          const Or = new Set;

                          function Mr(kk) {
                            hr = {
                              ...hr,
                              ...kk
                            }, Or.forEach((kk => {
                              kk()
                            }))
                          }

                          function kY(kk) {
                            hr.track && Mr({
                              track: {
                                ...hr.track,
                                ...kk
                              }
                            })
                          }

                          function RY(kk) {
                            const [Rk, jk] = (0, rk.useState)((() => kk(hr))), Yk = (0, rk.useRef)(kk);
                            return Yk.current = kk, (0, rk.useEffect)((() => {
                              const kk = () => {
                                jk((() => Yk.current(hr)))
                              };
                              return Or.add(kk), kk(), () => {
                                Or.delete(kk)
                              }
                            }), []), Rk
                          }

                          function jY() {
                            er++;
                            const kk = gr;
                            gr = null, null === kk || void 0 === kk || kk.stop()
                          }

                          function rY(kk, Rk) {
                            let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            jY();
                            const Yk = er,
                              {
                                track: Qk
                              } = hr,
                              wk = Qk && Qk.name === kk && Qk.isSong === Rk ? Qk.duration : 0;
                            Wr = rk, Mr({
                              track: {
                                name: kk,
                                isSong: Rk,
                                status: "loading",
                                duration: wk
                              }
                            }), Promise.all([jk.e(260), jk.e(339)]).then((() => jk(42899))).then((jk => {
                              let {
                                playDocsSound: Qk
                              } = jk;
                              Yk === er && (gr = Qk(kk, Rk, hr.volume, rk, {
                                onPlay: kk => {
                                  Yk === er && kY({
                                    status: "playing",
                                    duration: kk
                                  })
                                },
                                onEnd: kk => {
                                  var Rk, jk;
                                  Yk === er && (gr = null, kk ? Mr({
                                    track: null
                                  }) : (Wr = null !== (Rk = null === (jk = hr.track) || void 0 === jk ? void 0 : jk.duration) && void 0 !== Rk ? Rk : 0, kY({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Rk => {
                              console.error(`Could not play docs sound ${kk}`, Rk), Yk === er && Mr({
                                track: null
                              })
                            }))
                          }

                          function YY() {
                            const {
                              track: kk
                            } = hr;
                            if (!kk) return;
                            if ("playing" === kk.status && gr) return Wr = gr.kS(), gr.pause(), void kY({
                              status: "paused"
                            });
                            if ("loading" === kk.status) return jY(), void kY({
                              status: "paused"
                            });
                            if (gr) return void gr.resume();
                            const Rk = kk.duration > 0 && Wr >= kk.duration - .05;
                            rY(kk.name, kk.isSong, Rk ? 0 : Wr)
                          }

                          function QY() {
                            var kk;
                            return gr && "playing" === (null === (kk = hr.track) || void 0 === kk ? void 0 : kk.status) ? gr.kS() : Wr
                          }

                          function wY(kk) {
                            var Rk;
                            null === (Rk = gr) || void 0 === Rk || Rk.setVolume(kk), Mr({
                              volume: kk
                            })
                          }

                          function TY() {
                            jY(), Wr = 0, Mr({
                              track: null
                            })
                          }
                          var cY = jk(7819);
                          const yY = (0, rk.createContext)(null),
                            UY = 24,
                            AY = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function CY(kk, Rk) {
                            const jk = "skins" === kk ? function(kk, Rk) {
                              const jk = ar.find((Rk => kk.startsWith(Rk.heading)));
                              return jk ? function(kk, Rk) {
                                return `${kk}-${Rk}`
                              }(jk.prefix, Rk) : null
                            }(Rk.heading, Rk.name) : null;
                            return null === jk ? null : `${Kr}/${jk}.webp`
                          }

                          function EY(kk) {
                            let {
                              kind: Rk,
                              entry: jk,
                              assets: Yk,
                              renderedUrl: wk
                            } = kk;
                            const {
                              name: Tk
                            } = jk, [ck, yk] = (0, rk.useState)(!1);
                            if ("icons" === Rk && Fj(Tk)) return (0, Gk.jsx)(Ar.e, {
                              className: "DocsTileIcon",
                              name: Tk
                            });
                            let Uk = null;
                            var Ak;
                            if ("icons" === Rk) Uk = null !== (Ak = null === Yk || void 0 === Yk ? void 0 : Yk.getIngameIconUrl(Tk)) && void 0 !== Ak ? Ak : null;
                            else if ("particles" === Rk) {
                              var Ck, Ek, Lk;
                              Uk = null !== (Ck = null === Yk || void 0 === Yk ? void 0 : Yk.getParticleTextureUrl(null !== (Ek = null === (Lk = Fr(Tk)) || void 0 === Lk ? void 0 : Lk.texture) && void 0 !== Ek ? Ek : Tk)) && void 0 !== Ck ? Ck : null
                            } else "skins" === Rk && (Uk = null !== wk && void 0 !== wk ? wk : AY.test(Tk) ? `/textures/charSkins/previews/${Tk}_preview.png` : null);
                            return !Uk || ck ? (0, Gk.jsx)(Dk, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Rk ? "person" : "image"
                            }) : (0, Gk.jsx)("img", {
                              className: Qk()("DocsTileImage", {
                                Pixelated: "skins" !== Rk
                              }),
                              src: Uk,
                              srcSet: Uk === wk ? `${Uk} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Uk}`), yk(!0)
                              }
                            })
                          }

                          function GY(kk) {
                            let {
                              entry: Rk,
                              isSong: jk
                            } = kk;
                            const rk = RY((kk => {
                                let {
                                  track: rk
                                } = kk;
                                return (null === rk || void 0 === rk ? void 0 : rk.name) === Rk.name && rk.isSong === jk ? rk.status : null
                              })),
                              Yk = null !== rk && "paused" !== rk;
                            return (0, Gk.jsxs)("button", {
                              type: "button",
                              id: Rk.anchor,
                              className: Qk()("DocsSoundTile", {
                                Playing: Yk
                              }),
                              "data-docs-track": mr(Rk.name, jk),
                              "aria-label": Yk ? `Pause ${Rk.name}` : `Play ${Rk.name}`,
                              onClick: () => {
                                null !== rk ? YY() : rY(Rk.name, jk)
                              },
                              children: [(0, Gk.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Gk.jsx)(Dk, {
                                  name: Yk ? "pause" : "play"
                                })
                              }), (0, Gk.jsx)("code", {
                                className: "DocsSoundName",
                                children: Rk.name
                              }), Rk.caption && (0, Gk.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Rk.caption
                              })]
                            })
                          }

                          function LY(kk) {
                            let {
                              kind: Rk,
                              names: jk,
                              isSongs: Yk
                            } = kk;
                            const wk = (0, cY.d)(),
                              [Tk, ck] = Bk(),
                              yk = !1 === (null === Tk || void 0 === Tk ? void 0 : Tk.failed) ? Tk.text : null,
                              Uk = (0, rk.useContext)(yY),
                              [Ak, Ck] = (0, rk.useState)(""),
                              Ek = Ak.trim().toLowerCase(),
                              Lk = Ek ? jk.filter((kk => kk.name.toLowerCase().includes(Ek))) : jk;
                            return (0, Gk.jsxs)("div", {
                              className: "DocsGallery",
                              children: [jk.length > UY && (0, Gk.jsx)(Ur, {
                                className: "DocsGalleryFilter",
                                value: Ak,
                                placeholder: `Filter ${jk.length} names\u2026`,
                                label: "Filter names",
                                onChange: Ck,
                                count: Ek ? {
                                  visible: Lk.length,
                                  total: jk.length
                                } : null
                              }), (0, Gk.jsx)("div", {
                                className: Qk()("DocsGalleryGrid", `Kind-${Rk}`, {
                                  Songs: Yk
                                }),
                                children: Lk.map((kk => {
                                  if ("sounds" === Rk) return (0, Gk.jsx)(GY, {
                                    entry: kk,
                                    isSong: Yk
                                  }, kk.anchor);
                                  if (Uk && "particles" === Rk && Fr(kk.name)) return (0, Gk.jsxs)("button", {
                                    type: "button",
                                    id: kk.anchor,
                                    className: Qk()("DocsTile Previewable", {
                                      Copied: yk === kk.name
                                    }),
                                    title: `Play "${kk.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Uk(kk.name), ck(kk.name)
                                    },
                                    children: [(0, Gk.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Gk.jsx)(EY, {
                                        kind: Rk,
                                        entry: kk,
                                        assets: wk,
                                        renderedUrl: null
                                      }), (0, Gk.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Gk.jsx)(Dk, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Gk.jsx)("span", {
                                      className: "DocsTileName",
                                      children: yk === kk.name ? "Copied!" : kk.name
                                    })]
                                  }, kk.anchor);
                                  const jk = CY(Rk, kk);
                                  return (0, Gk.jsxs)("button", {
                                    type: "button",
                                    id: kk.anchor,
                                    className: Qk()("DocsTile", {
                                      Copied: yk === kk.name
                                    }),
                                    title: `Copy "${kk.name}"`,
                                    onClick: () => {
                                      ck(kk.name)
                                    },
                                    children: [(0, Gk.jsx)("span", {
                                      className: Qk()("DocsTilePreview", {
                                        Rendered: null !== jk
                                      }),
                                      children: (0, Gk.jsx)(EY, {
                                        kind: Rk,
                                        entry: kk,
                                        assets: wk,
                                        renderedUrl: jk
                                      })
                                    }), (0, Gk.jsx)("span", {
                                      className: "DocsTileName",
                                      children: yk === kk.name ? "Copied!" : kk.name
                                    })]
                                  }, kk.anchor)
                                }))
                              })]
                            })
                          }

                          function DY(kk) {
                            let {
                              kind: Rk,
                              content: jk,
                              blocks: rk
                            } = kk;
                            return (0, Gk.jsx)(Gk.Fragment, {
                              children: nr(Rk, jk, rk).map(((kk, jk) => "block" === kk.kind ? (0, Gk.jsx)(rr, {
                                block: kk.block
                              }, jk) : (0, Gk.jsx)(LY, {
                                kind: Rk,
                                names: kk.names,
                                isSongs: kk.isSongs
                              }, jk)))
                            })
                          }
                          const bY = [{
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

                          function BY(kk) {
                            let {
                              cards: Rk = bY,
                              label: jk = "Start here"
                            } = kk;
                            const Yk = (0, rk.useContext)(rj);
                            return (0, Gk.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": jk,
                              children: Rk.map((kk => {
                                let {
                                  pageId: Rk,
                                  countNoun: jk
                                } = kk;
                                const rk = aR(Rk);
                                return (0, Gk.jsxs)(wk.e, {
                                  to: oR(Yk, rk),
                                  className: "DocsLandingCard",
                                  children: [(0, Gk.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Gk.jsx)(Dk, {
                                      name: rk.icon
                                    })
                                  }), (0, Gk.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [rk.title, rk.badge && (0, Gk.jsx)(lj, {
                                      label: rk.badge.label
                                    })]
                                  }), (0, Gk.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: rk.summary
                                  }), jk && (0, Gk.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [zR(rk).sections.length, " ", jk]
                                  })]
                                }, Rk)
                              }))
                            })
                          }

                          function IY(kk, Rk, jk) {
                            const Yk = (0, Tk.v)(),
                              [Qk, wk] = (0, rk.useState)(""),
                              [ck, yk] = (0, rk.useState)(null),
                              Uk = (0, rk.useRef)(null);
                            return (0, rk.useEffect)((() => {
                              const rk = (0, Zk.u)(Yk.hash),
                                Qk = kk.find((kk => Rk(kk) === rk));
                              if (void 0 !== Qk) Uk.current = Qk, wk(Qk), null === jk || void 0 === jk || jk(), yk(Qk);
                              else if (null !== Uk.current) {
                                const kk = Uk.current;
                                Uk.current = null, wk((Rk => Rk === kk ? "" : Rk)), yk(null)
                              }
                            }), [kk, Rk, jk, Yk.hash, Yk.key]), (0, rk.useEffect)((() => {
                              var kk;
                              null !== ck && (null === (kk = document.getElementById(Rk(ck))) || void 0 === kk || kk.scrollIntoView({
                                block: "center"
                              }))
                            }), [Rk, ck]), {
                              filter: Qk,
                              setFilter: wk,
                              targetName: ck
                            }
                          }
                          const dY = 240;

                          function lY(kk) {
                            let {
                              faces: Rk
                            } = kk;
                            return (0, Gk.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Gk.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Rk.top}")`
                                }
                              }), (0, Gk.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Rk.left}")`
                                }
                              }), (0, Gk.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Rk.right}")`
                                }
                              })]
                            })
                          }

                          function SY(kk) {
                            let {
                              src: Rk
                            } = kk;
                            const [jk, Yk] = (0, rk.useState)(!1);
                            return jk ? null : (0, Gk.jsx)("img", {
                              src: Rk,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Rk}`), Yk(!0)
                              }
                            })
                          }

                          function qY(kk) {
                            let {
                              kind: Rk
                            } = kk;
                            const jk = yr(Rk),
                              Yk = (0, cY.d)(),
                              [wk, Tk] = (0, rk.useState)(null),
                              [ck, yk] = (0, rk.useState)(dY),
                              Uk = (0, rk.useMemo)((() => jk.entries.map((kk => kk.name))), [jk]),
                              Ak = (0, rk.useCallback)((kk => Sr(Rk, kk)), [Rk]),
                              Ck = (0, rk.useCallback)((() => {
                                Tk(null)
                              }), []),
                              {
                                filter: Ek,
                                setFilter: Lk,
                                targetName: bk
                              } = IY(Uk, Ak, Ck),
                              Bk = Ek.trim().toLowerCase(),
                              dk = jk.entries.filter((kk => (!Bk || kk.name.toLowerCase().includes(Bk)) && (!wk || kk.variants.includes(wk))));
                            return (0, Gk.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [jk.notes.length > 0 && (0, Gk.jsx)("div", {
                                className: "DocsProse",
                                children: jk.notes.map((kk => (0, Gk.jsx)("p", {
                                  children: kk
                                }, kk)))
                              }), jk.legend.length > 0 && (0, Gk.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Gk.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Gk.jsx)("thead", {
                                    children: (0, Gk.jsxs)("tr", {
                                      children: [(0, Gk.jsx)("th", {
                                        children: "Code"
                                      }), (0, Gk.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Gk.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Gk.jsx)("tbody", {
                                    children: jk.legend.map((kk => (0, Gk.jsxs)("tr", {
                                      children: [(0, Gk.jsx)("td", {
                                        children: (0, Gk.jsx)("button", {
                                          type: "button",
                                          className: Qk()("DocsVariantChip", {
                                            Active: wk === kk.code
                                          }),
                                          "aria-pressed": wk === kk.code,
                                          title: `Show only ${Rk} with ${kk.meaning} variants`,
                                          onClick: () => {
                                            Tk(wk === kk.code ? null : kk.code)
                                          },
                                          children: kk.code
                                        })
                                      }), (0, Gk.jsx)("td", {
                                        children: kk.meaning
                                      }), (0, Gk.jsx)("td", {
                                        children: (0, Gk.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: kk.usage
                                        })
                                      })]
                                    }, kk.code)))
                                  })]
                                })
                              }), jk.examples.length > 0 && (0, Gk.jsx)(Hk, {
                                lang: "text",
                                code: jk.examples.join("\n")
                              }), (0, Gk.jsx)(Ur, {
                                className: "DocsFilterBar",
                                value: Ek,
                                placeholder: `Search ${jk.entries.length} ${Rk}\u2026`,
                                label: `Search ${Rk}`,
                                onChange: kk => {
                                  Lk(kk), yk(dY)
                                },
                                count: Bk || wk ? {
                                  visible: dk.length,
                                  total: jk.entries.length
                                } : null,
                                children: wk && (0, Gk.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Tk(null)
                                  },
                                  children: [wk, " ", (0, Gk.jsx)(Dk, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Gk.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: dk.slice(0, ck).map((kk => {
                                  const jk = "blocks" === Rk ? null === Yk || void 0 === Yk ? void 0 : Yk.getBlockFaces(kk.name) : null,
                                    rk = Yk && !jk ? Yk.getItemTextureUrl(kk.name) : null;
                                  return (0, Gk.jsxs)("div", {
                                    id: Sr(Rk, kk.name),
                                    className: Qk()("DocsCatalogueTile", {
                                      Linked: kk.name === bk
                                    }),
                                    children: [(0, Gk.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [jk && (0, Gk.jsx)(lY, {
                                        faces: jk
                                      }), rk && (0, Gk.jsx)(SY, {
                                        src: rk
                                      })]
                                    }), (0, Gk.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: kk.name
                                    }), kk.variants.length > 0 && (0, Gk.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: kk.variants.map((kk => (0, Gk.jsx)("span", {
                                        children: kk
                                      }, kk)))
                                    }), (0, Gk.jsx)(Ik, {
                                      text: kk.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, kk.name)
                                }))
                              }), dk.length > ck && (0, Gk.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  yk(dk.length)
                                },
                                children: ["Show all ", dk.length]
                              }), 0 === dk.length && (0, Gk.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Rk, " match."]
                              })]
                            })
                          }
                          var nY = jk(2113),
                            KY = jk(794);
                          const aY = .95 * nY.d;

                          function pY(kk) {
                            return /^\s*```/.test(kk)
                          }

                          function zY(kk, Rk) {
                            const jk = [
                              []
                            ];
                            let rk = !1;
                            for (const Yk of kk.split("\n")) !rk && Rk(Yk) && jk.at(-1).length > 0 && jk.push([]), pY(Yk) && (rk = !rk), jk.at(-1).push(Yk);
                            return jk.map((kk => kk.join("\n").trim())).filter(Boolean)
                          }

                          function FY(kk, Rk) {
                            const jk = `${"#".repeat(Rk)} `,
                              rk = [];
                            let Yk = !1;
                            for (const Qk of kk.split("\n")) pY(Qk) ? Yk = !Yk : !Yk && Qk.startsWith(jk) && rk.push(Qk.slice(jk.length).trim());
                            return rk
                          }

                          function HY(kk) {
                            const Rk = kk.markdown.replace(/^\s*# .*\n/, "").trim();
                            return kk.badge ? `${kk.badge.note}\n\n${Rk}` : Rk
                          }

                          function ZY(kk) {
                            return kk.badge ? `${kk.title} (${kk.badge.label})` : kk.title
                          }
                          class oY {
                            constructor(kk, Rk) {
                              this.origin = Rk, this.pages = void 0, this.partPaths = new Map;
                              const jk = kk.map((kk => {
                                const Rk = Rk => this.resolveLinks(kk, Rk).length,
                                  jk = function(kk, Rk) {
                                    const jk = kk.map((kk => Rk(kk.markdown) + 2)),
                                      rk = jk.reduce(((kk, Rk) => kk + Rk), 0),
                                      Yk = rk / Math.ceil(rk / aY),
                                      Qk = [];
                                    let wk = 0;
                                    return kk.forEach(((kk, Rk) => {
                                      const rk = jk[Rk];
                                      (0 === Qk.length || wk + rk > aY || wk + rk / 2 > Yk) && (Qk.push([]), wk = 0), Qk.at(-1).push(kk), wk += rk
                                    })), Qk
                                  }(function(kk, Rk) {
                                    return zY(kk, (kk => kk.startsWith("## "))).flatMap((kk => {
                                      var jk;
                                      const rk = null !== (jk = FY(kk, 2)[0]) && void 0 !== jk ? jk : "";
                                      if (Rk(kk) <= aY) return [{
                                        markdown: kk,
                                        section: rk
                                      }];
                                      let Yk = !1,
                                        Qk = "";
                                      return zY(kk, (kk => {
                                        const Rk = Yk && "" !== kk.trim();
                                        return Yk = "" === kk.trim(), Rk
                                      })).map((kk => {
                                        var Rk;
                                        const jk = FY(kk, 3),
                                          Yk = kk.startsWith("### ") ? jk[0] : Qk;
                                        return Qk = null !== (Rk = jk.at(-1)) && void 0 !== Rk ? Rk : Qk, {
                                          markdown: kk,
                                          section: rk || Yk
                                        }
                                      }))
                                    }))
                                  }(HY(kk), Rk), Rk);
                                return {
                                  page: kk,
                                  groups: jk.length > 1 ? jk : []
                                }
                              }));
                              for (const {
                                  page: rk,
                                  groups: Yk
                                }
                                of jk) Yk.forEach(((kk, Rk) => {
                                const jk = (0, nY.y)(rk.slug, Rk);
                                for (const Yk of kk.flatMap((kk => [...FY(kk.markdown, 2), ...FY(kk.markdown, 3)]))) {
                                  const kk = `${rk.id}#${(0,Zk.x)(Yk)}`;
                                  this.partPaths.has(kk) || this.partPaths.set(kk, jk)
                                }
                              }));
                              this.pages = jk.map((kk => {
                                let {
                                  page: Rk,
                                  groups: jk
                                } = kk;
                                return {
                                  page: Rk,
                                  path: (0, nY.w)(Rk.slug),
                                  markdown: `# ${ZY(Rk)}\n\n${this.resolveLinks(Rk,HY(Rk))}\n`,
                                  parts: jk.map(((kk, rk) => this.renderPart(Rk, kk, rk, jk.length)))
                                }
                              }))
                            }
                            url(kk) {
                              return `${this.origin}${kk}`
                            }
                            getPage(kk) {
                              return this.pages.find((Rk => Rk.page.id === kk))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((kk => (kk.parts.length > 0 ? kk.parts : [{
                                path: kk.path,
                                label: "",
                                markdown: kk.markdown
                              }]).filter((kk => kk.markdown.length > nY.d))))
                            }
                            markdownUrl(kk, Rk) {
                              const jk = Rk && this.partPaths.get(`${kk.id}#${Rk}`) || (0, nY.w)(kk.slug);
                              return this.url(Rk ? `${jk}#${Rk}` : jk)
                            }
                            resolveLinks(kk, Rk) {
                              return Rk.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((Rk, jk) => {
                                var rk;
                                if (jk.startsWith("/")) return `](${this.url(jk)})`;
                                const Yk = null !== (rk = HR(jk)) && void 0 !== rk ? rk : this.samePageTarget(kk, jk);
                                return Yk ? `](${this.markdownUrl(Yk.page,Yk.anchor)})` : Rk
                              }))
                            }
                            samePageTarget(kk, Rk) {
                              const jk = (0, Zk.x)(Rk.slice(1));
                              return FR(kk, jk) ? {
                                page: kk,
                                anchor: jk
                              } : null
                            }
                            renderPart(kk, Rk, jk, rk) {
                              const Yk = function(kk) {
                                  const Rk = kk.map((kk => kk.section)).filter(Boolean);
                                  if (0 === Rk.length) return "";
                                  const jk = Rk[0],
                                    rk = Rk.at(-1);
                                  return jk === rk ? jk : `${jk} to ${rk}`
                                }(Rk),
                                Qk = Rk.map((kk => kk.markdown)).join("\n\n"),
                                wk = Yk ? `It covers ${Yk}. ` : "",
                                Tk = `Part ${jk+1} of ${rk} of [${ZY(kk)}](${this.url((0,nY.w)(kk.slug))}). ${wk}[llms.txt](${this.url(nY.i)}) lists every part.`;
                              return {
                                path: (0, nY.y)(kk.slug, jk),
                                label: Yk,
                                markdown: `# ${ZY(kk)}, part ${jk+1} of ${rk}\n\n${Tk}\n\n${this.resolveLinks(kk,Qk)}\n`
                              }
                            }
                            llmsTxt(kk) {
                              const Rk = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${tY(nY.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const jk of KR) {
                                Rk.push("", `## ${jk.title}`, "");
                                for (const kk of jk.pageIds) {
                                  const jk = this.getPage(kk),
                                    {
                                      page: rk,
                                      parts: Yk
                                    } = jk,
                                    Qk = `About ${tY(jk.markdown.length)} tokens${Yk.length>0?`, in ${Yk.length} parts:`:"."}`;
                                  Rk.push(`- [${ZY(rk)}](${this.url(jk.path)}): ${rk.summary} ${Qk}`), Yk.forEach(((kk, jk) => {
                                    Rk.push(`  - [Part ${jk+1}${kk.label?`: ${kk.label}`:""}](${this.url(kk.path)})`)
                                  }))
                                }
                              }
                              return Rk.push("", "## Optional", "", `- [Every page in one file](${this.url(nY.g)}): About ${tY(kk.length)} tokens, for a model with a large context window.`, ""), Rk.join("\n")
                            }
                            llmsFullTxt() {
                              return KR.flatMap((kk => kk.pageIds.map((kk => this.getPage(kk).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const kk = this.llmsFullTxt(),
                                Rk = this.llmsTxt(kk),
                                jk = new Map([
                                  [nY.r, Rk],
                                  [nY.i, Rk],
                                  [nY.g, kk]
                                ]);
                              for (const rk of this.pages) {
                                jk.set(rk.path, rk.markdown);
                                for (const kk of rk.parts) jk.set(kk.path, kk.markdown)
                              }
                              return jk
                            }
                          }

                          function tY(kk) {
                            return `${Math.max(1,Math.round(kk/4e3))}K`
                          }
                          let XY = null;

                          function xY() {
                            return XY ??= new oY(nR, KY.e), XY
                          }
                          var JY = jk(7827);
                          const NY = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: JY.h
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: TR,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${nY.m} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function vY(kk, Rk) {
                            const jk = new Set;
                            return KR.flatMap((rk => {
                              if (rk.section === kk) return [{
                                key: rk.title,
                                title: rk.title,
                                links: rk.pageIds.map((kk => ({
                                  pageId: kk
                                })))
                              }];
                              const Yk = NY[rk.section];
                              return jk.has(rk.section) || Rk && !Yk.inStudio ? [] : (jk.add(rk.section), [{
                                key: rk.section,
                                title: Yk.groupTitle,
                                links: [{
                                  pageId: Yk.landingPageId,
                                  label: Yk.linkTitle
                                }]
                              }])
                            }))
                          }
                          const fY = [JY.e, JY.l];

                          function iY(kk) {
                            return xY().getPage(kk.id).parts.length > 0 ? `Read ${nY.m}, then the parts of ${NY[kk.section].promptOwner} ${kk.title} page it lists, so I can ask questions about it.` : `Read ${KY.e}${(0,nY.w)(kk.slug)} so I can ask questions about it. ${NY[kk.section].promptIndex}`
                          }

                          function VY(kk) {
                            let {
                              page: Rk
                            } = kk;
                            const [jk, rk] = Bk();
                            return (0, Gk.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Gk.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  rk(xY().getPage(Rk.id).markdown)
                                },
                                children: [(0, Gk.jsx)(Dk, {
                                  name: !1 === (null === jk || void 0 === jk ? void 0 : jk.failed) ? "check" : "copy"
                                }), (0, Gk.jsx)("span", {
                                  children: jk ? jk.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), fY.map((kk => (0, Gk.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, JY.d)(kk, iY(Rk)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Gk.jsx)(Dk, {
                                  name: "external-link"
                                }), (0, Gk.jsxs)("span", {
                                  children: ["Open in ", kk.name]
                                })]
                              }, kk.name)))]
                            })
                          }
                          var sY = jk(7836);

                          function uY(kk) {
                            let {
                              label: Rk,
                              min: jk,
                              max: rk,
                              step: Yk,
                              low: Qk,
                              high: wk,
                              onChange: Tk
                            } = kk;
                            return (0, Gk.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Gk.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Gk.jsx)("span", {
                                  children: Rk
                                }), (0, Gk.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Qk === wk ? Qk : `${Qk}\u2013${wk}`
                                })]
                              }), (0, Gk.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Gk.jsx)("input", {
                                  type: "range",
                                  min: jk,
                                  max: rk,
                                  step: Yk,
                                  value: Math.min(rk, Qk),
                                  "aria-label": `Minimum ${Rk.toLowerCase()}`,
                                  onChange: kk => {
                                    const Rk = Number(kk.target.value);
                                    Tk(Rk, Math.max(Rk, wk))
                                  }
                                }), (0, Gk.jsx)("input", {
                                  type: "range",
                                  min: jk,
                                  max: rk,
                                  step: Yk,
                                  value: Math.min(rk, wk),
                                  "aria-label": `Maximum ${Rk.toLowerCase()}`,
                                  onChange: kk => {
                                    const Rk = Number(kk.target.value);
                                    Tk(Math.min(Rk, Qk), Rk)
                                  }
                                })]
                              })]
                            })
                          }

                          function PY(kk) {
                            let {
                              label: Rk,
                              min: jk,
                              max: rk,
                              step: Yk,
                              value: Qk,
                              onChange: wk,
                              format: Tk = String
                            } = kk;
                            return (0, Gk.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Gk.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Gk.jsx)("span", {
                                  children: Rk
                                }), (0, Gk.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Tk(Qk)
                                })]
                              }), (0, Gk.jsx)("input", {
                                type: "range",
                                min: jk,
                                max: rk,
                                step: Yk,
                                value: Math.min(rk, Math.max(jk, Qk)),
                                "aria-label": Rk,
                                onChange: kk => {
                                  wk(Number(kk.target.value))
                                }
                              })]
                            })
                          }

                          function mY(kk) {
                            let {
                              opts: Rk,
                              onChange: jk
                            } = kk;
                            const rk = Rk.colorGradients;
                            if (!tr(rk)) return (0, Gk.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Gk.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Gk.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Gk.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: rk.map(((kk, Rk) => (0, Gk.jsx)("input", {
                                  type: "color",
                                  value: (0, sY.e)(kk.color),
                                  "aria-label": `Colour ${Rk+1}`,
                                  onChange: kk => {
                                    const Yk = [...rk];
                                    Yk[Rk] = {
                                      color: (0, sY.b)(kk.target.value)
                                    }, jk(Yk)
                                  }
                                }, Rk)))
                              })]
                            });
                            const Yk = (kk, Rk) => {
                              const Yk = [...rk];
                              Yk[kk] = Rk, jk(Yk)
                            };
                            return (0, Gk.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Gk.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Gk.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Gk.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), rk.map(((kk, Rk) => {
                                var jk;
                                const rk = null !== (jk = kk.maxColor) && void 0 !== jk ? jk : kk.minColor;
                                return (0, Gk.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Gk.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * kk.timeFraction), "%"]
                                  }), (0, Gk.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,sY.e)(kk.minColor)}, ${(0,sY.e)(rk)})`
                                    }
                                  }), (0, Gk.jsx)("input", {
                                    type: "color",
                                    value: (0, sY.e)(kk.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*kk.timeFraction)}%`,
                                    onChange: jk => {
                                      Yk(Rk, {
                                        ...kk,
                                        minColor: [...(0, sY.b)(jk.target.value), kk.minColor[3]]
                                      })
                                    }
                                  }), (0, Gk.jsx)("input", {
                                    type: "color",
                                    value: (0, sY.e)(rk),
                                    "aria-label": `Maximum colour at ${Math.round(100*kk.timeFraction)}%`,
                                    onChange: jk => {
                                      Yk(Rk, {
                                        ...kk,
                                        maxColor: [...(0, sY.b)(jk.target.value), rk[3]]
                                      })
                                    }
                                  })]
                                }, Rk)
                              }))]
                            })
                          }
                          const hY = [-.5, -.5, -.5],
                            gY = [.5, .5, .5],
                            eY = [0, 1, 2, 3, 4, 5, 6, 7].map((kk => [1 & kk ? gY[0] : hY[0], 2 & kk ? gY[1] : hY[1], 4 & kk ? gY[2] : hY[2]]));class WY {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(kk, Rk, jk, rk) {
                              const Yk = Math.round(31 * Rk),
                                Qk = Math.round(31 * jk),
                                wk = Math.round(31 * rk),
                                Tk = `${Yk}|${Qk}|${wk}`;
                              let ck = this.tints.get(kk);
                              (!ck || ck.size > 2e3) && (ck = new Map, this.tints.set(kk, ck));
                              let yk = ck.get(Tk);
                              if (yk) return yk;
                              yk = document.createElement("canvas"), yk.width = kk.naturalWidth || 16, yk.height = kk.naturalHeight || 16;
                              const Uk = yk.getContext("2d");
                              return Uk ? (Uk.imageSmoothingEnabled = !1, Uk.drawImage(kk, 0, 0, yk.width, yk.height), Uk.globalCompositeOperation = "multiply", Uk.fillStyle = `rgb(${Yk/31*255}, ${Qk/31*255}, ${wk/31*255})`, Uk.fillRect(0, 0, yk.width, yk.height), Uk.globalCompositeOperation = "destination-in", Uk.drawImage(kk, 0, 0, yk.width, yk.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), ck.set(Tk, yk), yk
                            }
                          }

                          function OY(kk) {
                            let {
                              opts: Rk,
                              textureUrl: jk,
                              burst: Yk,
                              paused: Qk
                            } = kk;
                            const wk = (0, rk.useRef)(null),
                              Tk = (0, rk.useRef)(Rk);
                            Tk.current = Rk;
                            const ck = (0, rk.useRef)(Qk);
                            ck.current = Qk;
                            const yk = (0, rk.useRef)(null),
                              Uk = (0, rk.useRef)(null),
                              Ak = (0, rk.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(kk) {
                                let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const jk = [-.5, -.5, -.5],
                                  rk = [.5, .5, .5];
                                let Yk = .5;
                                for (let Qk = 0; Qk < 40; Qk++) {
                                  const Qk = xr(kk, jk, rk, Rk),
                                    wk = Math.max(Qk.life / 30, .001);
                                  for (; vr(Qk, kk.gravity, wk);) Yk = Math.max(Yk, Math.hypot(Qk.pos[0], Qk.pos[1], Qk.pos[2]) + Qk.size / 2)
                                }
                                return Yk
                              }(Rk)))), [Rk]),
                              Ck = (0, rk.useRef)(Ak);
                            return Ck.current = Ak, (0, rk.useEffect)((() => {
                              if (yk.current = null, !jk) return;
                              const kk = new Image;
                              let Rk = !1;
                              return kk.onload = () => {
                                Rk || (yk.current = kk)
                              }, kk.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${jk}`)
                              }, kk.src = jk, () => {
                                Rk = !0
                              }
                            }), [jk]), (0, rk.useEffect)((() => {
                              var kk;
                              null === (kk = Uk.current) || void 0 === kk || kk.call(Uk)
                            }), [Rk, Yk]), (0, rk.useEffect)((() => {
                              const kk = wk.current,
                                Rk = null === kk || void 0 === kk ? void 0 : kk.getContext("2d");
                              if (!kk || !Rk) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const jk = new WY;
                              let rk = [],
                                Yk = 0,
                                Qk = -.7,
                                Ak = Ck.current,
                                Ek = performance.now(),
                                Gk = 0,
                                Lk = !0,
                                Dk = null;
                              const bk = () => {
                                const kk = Tk.current,
                                  Rk = Math.min(400, Math.max(0, Math.ceil(kk.manualEmitCount)));
                                rk = [];
                                for (let jk = 0; jk < Rk; jk++) rk.push(xr(kk, hY, gY, Math.random));
                                Yk = 0
                              };
                              Uk.current = bk, bk();
                              const Bk = wk => {
                                Gk = requestAnimationFrame(Bk);
                                const Uk = Math.min(.05, (wk - Ek) / 1e3);
                                if (Ek = wk, !Lk) return;
                                const Ik = window.devicePixelRatio || 1,
                                  dk = Math.round(kk.clientWidth * Ik),
                                  lk = Math.round(kk.clientHeight * Ik);
                                if (0 === dk || 0 === lk) return;
                                kk.width === dk && kk.height === lk || (kk.width = dk, kk.height = lk);
                                const Sk = Tk.current;
                                null === Dk && (Qk += .18 * Uk), Ak += (Ck.current - Ak) * Math.min(1, 4 * Uk);
                                const qk = .6 * Uk;
                                rk = rk.filter((kk => vr(kk, Sk.gravity, qk))), 0 !== rk.length || ck.current || (Yk += Uk, Yk > .6 && bk());
                                const nk = function(kk, Rk, jk, rk) {
                                  const Yk = 3.2 * rk,
                                    Qk = .44 * Math.min(kk, Rk) * Yk / rk,
                                    wk = Math.cos(jk),
                                    Tk = Math.sin(jk),
                                    ck = Math.cos(.42),
                                    yk = Math.sin(.42);
                                  return (jk, rk, Uk) => {
                                    const Ak = jk * Tk + Uk * wk,
                                      Ck = Yk - (rk * yk + Ak * ck);
                                    if (Ck < .05) return null;
                                    const Ek = Qk / Ck;
                                    return {
                                      x: kk / 2 + (jk * wk - Uk * Tk) * Ek,
                                      y: Rk / 2 - (rk * ck - Ak * yk) * Ek,
                                      scale: Ek,
                                      depth: Ck
                                    }
                                  }
                                }(dk, lk, Qk, Ak);
                                ! function(kk, Rk, jk, rk, Yk) {
                                  const Qk = kk.createLinearGradient(0, 0, 0, jk);
                                  Qk.addColorStop(0, "#23262d"), Qk.addColorStop(1, "#16181c"), kk.globalCompositeOperation = "source-over", kk.globalAlpha = 1, kk.fillStyle = Qk, kk.fillRect(0, 0, Rk, jk);
                                  const wk = (Rk, jk) => {
                                      const Yk = rk(Rk[0], Rk[1], Rk[2]),
                                        Qk = rk(jk[0], jk[1], jk[2]);
                                      Yk && Qk && (kk.beginPath(), kk.moveTo(Yk.x, Yk.y), kk.lineTo(Qk.x, Qk.y), kk.stroke())
                                    },
                                    Tk = Math.ceil(Yk) + 1,
                                    ck = hY[1];
                                  kk.lineWidth = 1, kk.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let yk = -Tk; yk <= Tk; yk++) wk([yk + .5, ck, .5 - Tk], [yk + .5, ck, Tk + .5]), wk([.5 - Tk, ck, yk + .5], [Tk + .5, ck, yk + .5]);
                                  kk.strokeStyle = "rgba(255, 255, 255, 0.28)", kk.setLineDash([4, 4]);
                                  for (const yk of eY)
                                    for (const kk of eY) {
                                      const Rk = [0, 1, 2].filter((Rk => yk[Rk] !== kk[Rk]));
                                      1 === Rk.length && yk[Rk[0]] < kk[Rk[0]] && wk(yk, kk)
                                    }
                                  kk.setLineDash([])
                                }(Rk, dk, lk, nk, Ak);
                                const Kk = yk.current,
                                  ak = rk.map((kk => ({
                                    particle: kk,
                                    at: nk(kk.pos[0], kk.pos[1], kk.pos[2])
                                  }))).filter((kk => null !== kk.at)).sort(((kk, Rk) => Rk.at.depth - kk.at.depth));
                                Rk.imageSmoothingEnabled = !1;
                                for (const kk of function(kk) {
                                    switch (kk) {
                                      case zr.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case zr.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case zr.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case zr.g.MultiplyAdd:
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
                                  }(Sk.blendMode)) {
                                  Rk.globalCompositeOperation = kk.operation;
                                  for (const {
                                      particle: rk,
                                      at: Yk
                                    }
                                    of ak) {
                                    const [Qk, wk, Tk, ck] = Nr(rk), yk = Math.max(1, rk.size * Yk.scale);
                                    Rk.globalAlpha = kk.usesAlpha ? Math.min(1, Math.max(0, ck)) : 1, Kk ? Rk.drawImage(jk.get(Kk, Qk, wk, Tk), Yk.x - yk / 2, Yk.y - yk / 2, yk, yk) : (Rk.fillStyle = `rgb(${255*Qk}, ${255*wk}, ${255*Tk})`, Rk.fillRect(Yk.x - yk / 2, Yk.y - yk / 2, yk, yk))
                                  }
                                }
                                Rk.globalCompositeOperation = "source-over", Rk.globalAlpha = 1
                              };
                              Gk = requestAnimationFrame(Bk);
                              const Ik = new IntersectionObserver((kk => {
                                let [Rk] = kk;
                                Lk = Rk.isIntersecting
                              }));
                              Ik.observe(kk);
                              const dk = Rk => {
                                  Dk = Rk.clientX, kk.setPointerCapture(Rk.pointerId)
                                },
                                lk = kk => {
                                  null !== Dk && (Qk += .01 * (kk.clientX - Dk), Dk = kk.clientX)
                                },
                                Sk = () => {
                                  Dk = null
                                };
                              return kk.addEventListener("pointerdown", dk), kk.addEventListener("pointermove", lk), kk.addEventListener("pointerup", Sk), kk.addEventListener("pointercancel", Sk), () => {
                                cancelAnimationFrame(Gk), Ik.disconnect(), Uk.current = null, kk.removeEventListener("pointerdown", dk), kk.removeEventListener("pointermove", lk), kk.removeEventListener("pointerup", Sk), kk.removeEventListener("pointercancel", Sk)
                              }
                            }), []), (0, Gk.jsx)("canvas", {
                              ref: wk,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Rk.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const MY = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            kQ = [{
                              mode: zr.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: zr.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: zr.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: zr.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: zr.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            RQ = (0, rk.forwardRef)((function(kk, Rk) {
                              var jk, Yk;
                              let {
                                textures: wk
                              } = kk;
                              const Tk = (0, cY.d)(),
                                ck = (0, rk.useRef)(null),
                                [yk, Uk] = (0, rk.useState)(Hr),
                                [Ak, Ck] = (0, rk.useState)("example"),
                                [Ek, Lk] = (0, rk.useState)(0),
                                [bk, Bk] = (0, rk.useState)(!1),
                                dk = kk => {
                                  const Rk = "example" === kk ? Hr : Fr(kk);
                                  Rk && (Uk(Rk), Ck(kk))
                                };
                              (0, rk.useImperativeHandle)(Rk, (() => ({
                                preview: kk => {
                                  var Rk;
                                  dk(kk), null === (Rk = ck.current) || void 0 === Rk || Rk.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const lk = kk => {
                                  Uk({
                                    ...yk,
                                    ...kk
                                  }), Ck(null)
                                },
                                Sk = function(kk, Rk) {
                                  if (null !== Rk) return `${sr}    presetId: "${Rk}",\n${ur}\n})`;
                                  const jk = kk.velocityGradients.map((kk => `        {\n            timeFraction: ${fr(kk.timeFraction)},\n            factor: ${fr(kk.factor)},\n            factor2: ${fr(kk.factor2)},\n        },`)),
                                    rk = [`    dir1: ${ir(kk.dir1)},`, `    dir2: ${ir(kk.dir2)},`, ur, `    texture: "${kk.texture}",`, `    minLifeTime: ${fr(kk.minLifeTime)},`, `    maxLifeTime: ${fr(kk.maxLifeTime)},`, `    minEmitPower: ${fr(kk.minEmitPower)},`, `    maxEmitPower: ${fr(kk.maxEmitPower)},`, `    minSize: ${fr(kk.minSize)},`, `    maxSize: ${fr(kk.maxSize)},`, `    manualEmitCount: ${fr(kk.manualEmitCount)},`, `    gravity: ${ir(kk.gravity)},`, `    colorGradients: ${Vr(kk.colorGradients,"    ")},`, `    velocityGradients: ${jk.length>0?`[\n${jk.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${fr(kk.blendMode)},`];
                                  return void 0 !== kk.hideDist && rk.push(`    hideDist: ${fr(kk.hideDist)},`), `${sr}${rk.join("\n")}\n})`
                                }(yk, null === Ak || "example" === Ak ? null : Ak),
                                qk = wk.includes(yk.texture) ? wk : [...wk, yk.texture];
                              return (0, Gk.jsxs)("section", {
                                ref: ck,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Gk.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Gk.jsxs)("div", {
                                    children: [(0, Gk.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Gk.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Gk.jsx)(Ik, {
                                    text: Sk,
                                    label: "Copy code"
                                  })]
                                }), (0, Gk.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Gk.jsx)("button", {
                                    type: "button",
                                    className: Qk()("DocsVariantChip", {
                                      Active: "example" === Ak
                                    }),
                                    onClick: () => {
                                      dk("example")
                                    },
                                    children: "Example"
                                  }), MY.filter((kk => null !== Fr(kk))).map((kk => (0, Gk.jsx)("button", {
                                    type: "button",
                                    className: Qk()("DocsVariantChip", {
                                      Active: Ak === kk
                                    }),
                                    onClick: () => {
                                      dk(kk)
                                    },
                                    children: kk
                                  }, kk))), (0, Gk.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== Ak && void 0 !== Ak ? Ak : "custom",
                                    "aria-label": "Preset",
                                    onChange: kk => {
                                      dk(kk.target.value)
                                    },
                                    children: [(0, Gk.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === Ak && (0, Gk.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), pr.e.map((kk => (0, Gk.jsx)("option", {
                                      value: kk,
                                      children: kk
                                    }, kk)))]
                                  })]
                                }), (0, Gk.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Gk.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Gk.jsx)(OY, {
                                      opts: yk,
                                      textureUrl: null !== (jk = null === Tk || void 0 === Tk ? void 0 : Tk.getParticleTextureUrl(yk.texture)) && void 0 !== jk ? jk : null,
                                      burst: Ek,
                                      paused: bk
                                    }), (0, Gk.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Gk.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Lk(Ek + 1)
                                        },
                                        children: [(0, Gk.jsx)(Dk, {
                                          name: "replay"
                                        }), (0, Gk.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Gk.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": bk,
                                        onClick: () => {
                                          Bk(!bk)
                                        },
                                        children: [(0, Gk.jsx)(Dk, {
                                          name: bk ? "play" : "pause"
                                        }), (0, Gk.jsx)("span", {
                                          children: bk ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Gk.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Gk.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Gk.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Gk.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Gk.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: yk.texture
                                        })]
                                      }), (0, Gk.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: qk.map((kk => {
                                          var Rk;
                                          const jk = null !== (Rk = null === Tk || void 0 === Tk ? void 0 : Tk.getParticleTextureUrl(kk)) && void 0 !== Rk ? Rk : null;
                                          return (0, Gk.jsx)("button", {
                                            type: "button",
                                            className: Qk()("DocsParticleTexture", {
                                              Active: yk.texture === kk
                                            }),
                                            title: kk,
                                            "aria-label": kk,
                                            "aria-pressed": yk.texture === kk,
                                            onClick: () => {
                                              lk({
                                                texture: kk
                                              })
                                            },
                                            children: jk ? (0, Gk.jsx)("img", {
                                              src: jk,
                                              alt: ""
                                            }) : (0, Gk.jsx)(Dk, {
                                              name: "image"
                                            })
                                          }, kk)
                                        }))
                                      })]
                                    }), (0, Gk.jsx)(PY, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: yk.manualEmitCount,
                                      onChange: kk => {
                                        lk({
                                          manualEmitCount: kk
                                        })
                                      }
                                    }), (0, Gk.jsx)(uY, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: yk.minLifeTime,
                                      high: yk.maxLifeTime,
                                      onChange: (kk, Rk) => {
                                        lk({
                                          minLifeTime: kk,
                                          maxLifeTime: Rk
                                        })
                                      }
                                    }), (0, Gk.jsx)(uY, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: yk.minEmitPower,
                                      high: yk.maxEmitPower,
                                      onChange: (kk, Rk) => {
                                        lk({
                                          minEmitPower: kk,
                                          maxEmitPower: Rk
                                        })
                                      }
                                    }), (0, Gk.jsx)(uY, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: yk.minSize,
                                      high: yk.maxSize,
                                      onChange: (kk, Rk) => {
                                        lk({
                                          minSize: kk,
                                          maxSize: Rk
                                        })
                                      }
                                    }), (0, Gk.jsx)(PY, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Yk = yk.gravity[1]) && void 0 !== Yk ? Yk : 0,
                                      onChange: kk => {
                                        var Rk, jk;
                                        lk({
                                          gravity: [null !== (Rk = yk.gravity[0]) && void 0 !== Rk ? Rk : 0, kk, null !== (jk = yk.gravity[2]) && void 0 !== jk ? jk : 0]
                                        })
                                      }
                                    }), (0, Gk.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Gk.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Gk.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Gk.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: yk.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: kk => {
                                          lk({
                                            blendMode: Number(kk.target.value)
                                          })
                                        },
                                        children: kQ.map((kk => {
                                          let {
                                            mode: Rk,
                                            label: jk
                                          } = kk;
                                          return (0, Gk.jsx)("option", {
                                            value: Rk,
                                            children: jk
                                          }, Rk)
                                        }))
                                      })]
                                    }), (0, Gk.jsx)(mY, {
                                      opts: yk,
                                      onChange: kk => {
                                        lk({
                                          colorGradients: kk
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Gk.jsx)(Hk, {
                                  code: Sk,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var jQ = jk(7841),
                            rQ = jk(2571);

                          function YQ(kk, Rk) {
                            return kk ? jQ.b.includes(Rk) ? kk.getIngameIconUrl(Rk) : kk.getItemIconUrl(Rk) : null
                          }

                          function QQ(kk) {
                            var Rk, jk, rk;
                            let {
                              part: Yk,
                              assets: wk
                            } = kk;
                            const Tk = YQ(wk, Yk.icon),
                              ck = null !== (Rk = null === (jk = Yk.style) || void 0 === jk ? void 0 : jk.fontSize) && void 0 !== Rk ? Rk : "1.8em",
                              yk = (0, pj.mc)(Yk.style);
                            return (0, Gk.jsxs)("span", {
                              className: Qk()("DocsBloxdTextIcon", {
                                Missing: !Tk
                              }),
                              style: {
                                width: ck,
                                height: ck,
                                opacity: null === (rk = Yk.style) || void 0 === rk ? void 0 : rk.opacity
                              },
                              title: Tk ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Tk && yk && (0, Gk.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: yk,
                                  maskImage: `url("${Tk}")`,
                                  WebkitMaskImage: `url("${Tk}")`
                                }
                              }), Tk ? (0, Gk.jsx)("img", {
                                src: Tk,
                                alt: "",
                                className: Qk()({
                                  Tinted: yk
                                })
                              }) : (0, Gk.jsx)(Dk, {
                                name: "image"
                              })]
                            })
                          }

                          function wQ(kk) {
                            let {
                              parts: Rk,
                              className: jk
                            } = kk;
                            const rk = (0, cY.d)(),
                              Yk = [];
                            let wk = [];
                            const Tk = kk => {
                              wk.length > 0 && (Yk.push((0, Gk.jsx)(rQ.e, {
                                text: wk
                              }, `run-${kk}`)), wk = [])
                            };
                            return Rk.forEach(((kk, Rk) => {
                              "icon" !== oj(kk) || Fj(kk.icon) ? wk.push(kk) : (Tk(Rk), Yk.push((0, Gk.jsx)(QQ, {
                                part: kk,
                                assets: rk
                              }, `icon-${Rk}`)))
                            })), Tk(Rk.length), (0, Gk.jsx)("div", {
                              className: Qk()("DocsStyledTextPreview", jk),
                              children: Yk
                            })
                          }
                          const TQ = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let cQ = null;

                          function yQ(kk) {
                            if (cQ ??= document.createElement("canvas").getContext("2d"), !cQ) return "#000000";
                            cQ.fillStyle = "#000000", cQ.fillStyle = kk;
                            const Rk = cQ.fillStyle;
                            return Rk.startsWith("#") ? Rk : "#000000"
                          }

                          function UQ(kk) {
                            let {
                              value: Rk,
                              label: jk,
                              onChange: rk
                            } = kk;
                            return (0, Gk.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Gk.jsx)("input", {
                                type: "color",
                                value: yQ(Rk),
                                "aria-label": `${jk} picker`,
                                onChange: kk => {
                                  rk(kk.target.value)
                                }
                              }), (0, Gk.jsx)("input", {
                                type: "text",
                                value: Rk,
                                placeholder: "#ffb914 or gold",
                                "aria-label": jk,
                                spellCheck: !1,
                                onChange: kk => {
                                  rk(kk.target.value)
                                }
                              })]
                            })
                          }

                          function AQ(kk) {
                            let {
                              value: Rk,
                              fontAwesomeIcons: jk,
                              onChange: Yk
                            } = kk;
                            const wk = (0, cY.d)(),
                              [Tk, ck] = (0, rk.useState)(Fj(Rk) ? "fontAwesome" : "bloxd"),
                              [yk, Uk] = (0, rk.useState)(""),
                              Ak = yk.trim().toLowerCase(),
                              Ck = "bloxd" === Tk ? jQ.b : jk,
                              Ek = Ak ? Ck.filter((kk => kk.toLowerCase().includes(Ak))) : Ck;
                            return (0, Gk.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Gk.jsx)("input", {
                                type: "text",
                                value: Rk,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: kk => {
                                  Yk(kk.target.value)
                                }
                              }), (0, Gk.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Gk.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((kk => (0, Gk.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Tk === kk,
                                    className: Qk()("DocsVariantChip", {
                                      Active: Tk === kk
                                    }),
                                    onClick: () => {
                                      ck(kk)
                                    },
                                    children: "bloxd" === kk ? `Bloxd icons (${jQ.b.length})` : `Font Awesome (${jk.length})`
                                  }, kk))), (0, Gk.jsx)("input", {
                                    type: "search",
                                    value: yk,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: kk => {
                                      Uk(kk.target.value)
                                    }
                                  })
                                ]
                              }), (0, Gk.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Ek.map((kk => {
                                  const jk = "bloxd" === Tk ? YQ(wk, kk) : null;
                                  return (0, Gk.jsx)("button", {
                                    type: "button",
                                    title: kk,
                                    "aria-label": kk,
                                    "aria-pressed": kk === Rk,
                                    className: Qk()("DocsIconPickerOption", {
                                      Active: kk === Rk
                                    }),
                                    onClick: () => {
                                      Yk(kk)
                                    },
                                    children: "fontAwesome" === Tk ? (0, Gk.jsx)(Ar.e, {
                                      name: kk
                                    }) : jk ? (0, Gk.jsx)("img", {
                                      src: jk,
                                      alt: ""
                                    }) : (0, Gk.jsx)(Dk, {
                                      name: "image"
                                    })
                                  }, kk)
                                })), 0 === Ek.length && (0, Gk.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", yk, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function CQ(kk) {
                            let {
                              property: Rk,
                              value: jk,
                              fontAwesomeIcons: rk,
                              onChange: Yk
                            } = kk;
                            const {
                              field: Qk,
                              label: wk
                            } = Rk, Tk = kk => "" !== kk || Rk.isRequired ? kk : void 0;
                            switch (Qk.kind) {
                              case "text":
                                return Qk.multiline ? (0, Gk.jsx)("textarea", {
                                  value: String(null !== jk && void 0 !== jk ? jk : ""),
                                  rows: 2,
                                  "aria-label": wk,
                                  onChange: kk => {
                                    Yk(kk.target.value)
                                  }
                                }) : (0, Gk.jsx)("input", {
                                  type: "text",
                                  value: String(null !== jk && void 0 !== jk ? jk : ""),
                                  "aria-label": wk,
                                  onChange: kk => {
                                    Yk(Tk(kk.target.value))
                                  }
                                });
                              case "size":
                                return (0, Gk.jsx)("input", {
                                  type: "text",
                                  value: String(null !== jk && void 0 !== jk ? jk : ""),
                                  placeholder: Rk.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": wk,
                                  spellCheck: !1,
                                  onChange: kk => {
                                    Yk(Tk(kk.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Gk.jsx)(UQ, {
                                  value: String(null !== jk && void 0 !== jk ? jk : ""),
                                  label: wk,
                                  onChange: kk => {
                                    Yk(Tk(kk))
                                  }
                                });
                              case "colours": {
                                const kk = Array.isArray(jk) ? jk : [],
                                  Rk = kk => {
                                    Yk(kk.length > 0 ? kk : void 0)
                                  };
                                return (0, Gk.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [kk.map(((jk, rk) => (0, Gk.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Gk.jsx)(UQ, {
                                      value: jk,
                                      label: `${wk} ${rk+1}`,
                                      onChange: jk => {
                                        Rk(kk.map(((kk, Rk) => Rk === rk ? jk : kk)))
                                      }
                                    }), (0, Gk.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${rk+1}`,
                                      onClick: () => {
                                        Rk(kk.filter(((kk, Rk) => Rk !== rk)))
                                      },
                                      children: (0, Gk.jsx)(Dk, {
                                        name: "cross"
                                      })
                                    })]
                                  }, rk))), (0, Gk.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var jk;
                                      Rk([...kk, null !== (jk = kk.at(-1)) && void 0 !== jk ? jk : "#ffffff"])
                                    },
                                    children: [(0, Gk.jsx)(Dk, {
                                      name: "plus"
                                    }), 0 === kk.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var ck;
                                const kk = "number" === typeof jk ? jk : Number(null !== (ck = Rk.defaultText) && void 0 !== ck ? ck : 0);
                                return (0, Gk.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Gk.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: kk,
                                    "aria-label": wk,
                                    onChange: kk => {
                                      Yk(Number(kk.target.value))
                                    }
                                  }), (0, Gk.jsx)("output", {
                                    children: kk.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Gk.jsxs)("select", {
                                  value: String(null !== jk && void 0 !== jk ? jk : ""),
                                  "aria-label": wk,
                                  onChange: kk => {
                                    Yk(Tk(kk.target.value))
                                  },
                                  children: [!Rk.isRequired && (0, Gk.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Rk.defaultText, ")"]
                                  }), Qk.options.map((kk => (0, Gk.jsx)("option", {
                                    value: kk,
                                    children: kk
                                  }, kk)))]
                                });
                              case "icon":
                                return (0, Gk.jsx)(AQ, {
                                  value: String(null !== jk && void 0 !== jk ? jk : ""),
                                  fontAwesomeIcons: rk,
                                  onChange: Yk
                                })
                            }
                          }

                          function EQ(kk) {
                            let Rk;
                            try {
                              Rk = JSON.parse(kk)
                            } catch (jk) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${jk.message}`
                              }
                            }
                            return mj(Rk) ? {
                              part: Rk,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function GQ(kk) {
                            let {
                              parts: Rk,
                              index: jk,
                              fontAwesomeIcons: Yk,
                              onChange: Qk,
                              vx: wk,
                              onClose: Tk
                            } = kk;
                            const ck = (0, rk.useContext)(Qj),
                              Uk = (0, rk.useRef)(null),
                              Ak = Rk[jk],
                              Ck = oj(Ak),
                              [Ek, Lk] = (0, rk.useState)((() => JSON.stringify(Ak, null, 2))),
                              bk = (0, rk.useMemo)((() => "other" === Ck ? EQ(Ek).error : null), [Ck, Ek]);
                            (0, rk.useEffect)((() => {
                              var kk;
                              null === (kk = Uk.current) || void 0 === kk || kk.focus()
                            }), []);
                            const Bk = (0, Gk.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: kk => {
                                kk.target === kk.currentTarget && Tk()
                              },
                              children: (0, Gk.jsxs)("div", {
                                ref: Uk,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${jk+1}: ${Hj[Ck]}`,
                                tabIndex: -1,
                                onKeyDown: kk => {
                                  "Escape" === kk.key ? (kk.stopPropagation(), Tk()) : "Tab" === kk.key && Uk.current && function(kk, Rk) {
                                    const jk = Array.from(kk.querySelectorAll(jj.e)),
                                      rk = jk[0],
                                      Yk = jk.at(-1);
                                    if (!rk || !Yk) return;
                                    const Qk = document.activeElement;
                                    !Rk.shiftKey || Qk !== rk && Qk !== kk ? Rk.shiftKey || Qk !== Yk || (Rk.preventDefault(), rk.focus()) : (Rk.preventDefault(), Yk.focus())
                                  }(Uk.current, kk)
                                },
                                children: [(0, Gk.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Gk.jsxs)("div", {
                                    children: [(0, Gk.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", jk + 1]
                                    }), (0, Gk.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Hj[Ck]
                                    })]
                                  }), (0, Gk.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Tk,
                                    children: (0, Gk.jsx)(Dk, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Gk.jsx)(wQ, {
                                  parts: Rk,
                                  className: "DocsTextDialogPreview"
                                }), (0, Gk.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === Ck ? (0, Gk.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Gk.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Gk.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Ek,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: kk => {
                                        Lk(kk.target.value);
                                        const Rk = EQ(kk.target.value);
                                        null !== Rk.part && Qk(Rk.part)
                                      }
                                    }), bk && (0, Gk.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: bk
                                    })]
                                  }) : Xj[Ck].map((kk => {
                                    const Rk = Jj(Ak, kk.path),
                                      jk = kk.isRequired ? JSON.stringify(vj(Ak, kk.path)) === JSON.stringify(Ak) : void 0 === Rk;
                                    return (0, Gk.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Gk.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Gk.jsx)("span", {
                                          children: kk.label
                                        }), (0, Gk.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: jk,
                                          "aria-label": `Reset ${kk.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Qk(vj(Ak, kk.path))
                                          },
                                          children: [(0, Gk.jsx)(Dk, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Gk.jsx)(CQ, {
                                        property: kk,
                                        value: Rk,
                                        fontAwesomeIcons: Yk,
                                        onChange: Rk => {
                                          Qk(Nj(Ak, kk.path, Rk))
                                        }
                                      }), !kk.isRequired && (0, Gk.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", kk.defaultText]
                                      })]
                                    }, kk.path.join("."))
                                  }))
                                }), (0, Gk.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Gk.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: wk,
                                    children: [(0, Gk.jsx)(Dk, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Gk.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Tk,
                                    children: "Done"
                                  })]
                                }), (0, Gk.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: TQ.map((kk => (0, Gk.jsx)("option", {
                                    value: kk
                                  }, kk)))
                                })]
                              })
                            });
                            return ck ? (0, yk.createPortal)(Bk, ck) : Bk
                          }
                          const LQ = [{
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
                            DQ = Object.keys(Zj);

                          function bQ(kk) {
                            let {
                              fontAwesomeIcons: Rk
                            } = kk;
                            const [jk, Yk] = (0, rk.useState)(LQ[0].parts), [wk, Tk] = (0, rk.useState)((() => sj(LQ[0].parts))), [ck, yk] = (0, rk.useState)(null), [Uk, Ak] = (0, rk.useState)(!1), [Ck, Ek] = (0, rk.useState)(null), [Lk, bk] = (0, rk.useState)(!1), [Bk, Ik] = (0, rk.useState)(null), dk = (0, rk.useRef)(null), lk = sj(jk);
                            (0, rk.useLayoutEffect)((() => {
                              var kk;
                              if (!Bk) return;
                              const Rk = kk => {
                                  var Rk;
                                  return null === (Rk = dk.current) || void 0 === Rk ? void 0 : Rk.querySelector(`[data-focus-key="${kk}"]`)
                                },
                                jk = Rk(Bk.key);
                              null === (kk = jk && !jk.disabled ? jk : Rk(Bk.fallback)) || void 0 === kk || kk.focus(), Ik(null)
                            }), [Bk]);
                            const Sk = kk => {
                                Yk(kk), Tk(sj(kk)), yk(null)
                              },
                              qk = kk => {
                                Sk(jk.filter(((Rk, jk) => jk !== kk))), Ik({
                                  key: `edit-${Math.min(kk,jk.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              nk = (kk, Rk) => {
                                const rk = [...jk],
                                  [Yk] = rk.splice(kk, 1);
                                rk.splice(kk + Rk, 0, Yk), Sk(rk);
                                Ik({
                                  key: `${Rk<0?"up":"down"}-${kk+Rk}`,
                                  fallback: `edit-${kk+Rk}`
                                })
                              };
                            return (0, Gk.jsxs)("section", {
                              ref: dk,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Gk.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Gk.jsxs)("div", {
                                  children: [(0, Gk.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Gk.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Gk.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: LQ.map((kk => (0, Gk.jsx)("button", {
                                  type: "button",
                                  className: Qk()("DocsVariantChip", {
                                    Active: lk === sj(kk.parts)
                                  }),
                                  onClick: () => {
                                    Sk(kk.parts)
                                  },
                                  children: kk.label
                                }, kk.label)))
                              }), (0, Gk.jsx)(wQ, {
                                parts: jk,
                                className: "DocsTextEditorPreview"
                              }), (0, Gk.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Gk.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Gk.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Gk.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [jk.map(((kk, Rk) => {
                                      const rk = oj(kk);
                                      return (0, Gk.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Gk.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Rk}`,
                                          "aria-label": `Edit part ${Rk+1}, ${Hj[rk]}`,
                                          onClick: () => {
                                            Ek(Rk)
                                          },
                                          children: [(0, Gk.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Hj[rk]
                                          }), (0, Gk.jsx)(wQ, {
                                            parts: [kk],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== rk && (0, Gk.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: fj(kk)
                                          })]
                                        }), (0, Gk.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Gk.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Rk+1} up`,
                                            "data-focus-key": `up-${Rk}`,
                                            disabled: 0 === Rk,
                                            onClick: () => {
                                              nk(Rk, -1)
                                            },
                                            children: (0, Gk.jsx)(Dk, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Gk.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Rk+1} down`,
                                            "data-focus-key": `down-${Rk}`,
                                            disabled: Rk === jk.length - 1,
                                            onClick: () => {
                                              nk(Rk, 1)
                                            },
                                            children: (0, Gk.jsx)(Dk, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Gk.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Rk+1}`,
                                            onClick: () => {
                                              qk(Rk)
                                            },
                                            children: (0, Gk.jsx)(Dk, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Rk)
                                    })), 0 === jk.length && (0, Gk.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Gk.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: kk => {
                                      "Escape" === kk.key && Lk && (kk.stopPropagation(), bk(!1), Ik({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Gk.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Lk,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        bk(!Lk)
                                      },
                                      children: [(0, Gk.jsx)(Dk, {
                                        name: "plus"
                                      }), "Add a part", (0, Gk.jsx)(Dk, {
                                        name: Lk ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Lk && (0, Gk.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: DQ.map((kk => (0, Gk.jsx)("li", {
                                        children: (0, Gk.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (kk => {
                                              Sk([...jk, Zj[kk]]), bk(!1), Ek(jk.length)
                                            })(kk)
                                          },
                                          children: Hj[kk]
                                        })
                                      }, kk)))
                                    })]
                                  })]
                                }), (0, Gk.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Gk.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Gk.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Uk,
                                      onClick: () => {
                                        Ak(!Uk)
                                      },
                                      children: [(0, Gk.jsx)(Dk, {
                                        name: Uk ? "check" : "pencil"
                                      }), Uk ? "Done" : "Edit"]
                                    })]
                                  }), Uk ? (0, Gk.jsxs)(Gk.Fragment, {
                                    children: [(0, Gk.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: wk,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: kk => {
                                        Tk(kk.target.value);
                                        const Rk = hj(kk.target.value);
                                        yk(Rk.error), Rk.parts && Yk(Rk.parts)
                                      }
                                    }), ck && (0, Gk.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: ck
                                    })]
                                  }) : (0, Gk.jsx)(Hk, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${lk})`
                                  })]
                                })]
                              }), null !== Ck && Ck < jk.length && (0, Gk.jsx)(GQ, {
                                parts: jk,
                                index: Ck,
                                fontAwesomeIcons: Rk,
                                onChange: kk => {
                                  ((kk, Rk) => {
                                    Sk(jk.map(((jk, rk) => rk === kk ? Rk : jk)))
                                  })(Ck, kk)
                                },
                                vx: () => {
                                  qk(Ck), Ek(null)
                                },
                                onClose: () => {
                                  Ek(null), Ik({
                                    key: `edit-${Ck}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var BQ = jk(7862),
                            IQ = jk(7847),
                            dQ = jk(7853),
                            lQ = jk(7864),
                            SQ = jk(6816);
                          const qQ = 40,
                            nQ = 800,
                            KQ = 150,
                            aQ = 8e3,
                            pQ = 2e3;

                          function zQ(kk, Rk) {
                            return 12 * Math.log2(Rk / kk)
                          }

                          function FQ(kk, Rk) {
                            return Math.round(kk * 2 ** (Rk / 12) * 10) / 10
                          }

                          function HQ(kk) {
                            return `${kk} ms`
                          }

                          function ZQ(kk) {
                            return `${kk} st`
                          }
                          const oQ = [{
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

                          function tQ(kk) {
                            let {
                              synth: Rk,
                              onChange: jk
                            } = kk;
                            const rk = (0, BQ.j)(Rk);
                            return (0, Gk.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Gk.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Gk.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Gk.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Gk.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Gk.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Gk.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: BQ.f.map((kk => (0, Gk.jsx)("button", {
                                      type: "button",
                                      className: Qk()("DocsVariantChip", {
                                        Active: Rk.waveform === kk
                                      }),
                                      "aria-pressed": Rk.waveform === kk,
                                      onClick: () => {
                                        jk({
                                          waveform: kk
                                        })
                                      },
                                      children: kk
                                    }, kk)))
                                  })]
                                }), (0, Gk.jsx)(PY, {
                                  label: "Pitch",
                                  min: 0,
                                  max: zQ(qQ, nQ),
                                  step: .1,
                                  value: zQ(qQ, Rk.pitchHz),
                                  format: () => `${Rk.pitchHz} Hz`,
                                  onChange: kk => {
                                    jk({
                                      pitchHz: FQ(qQ, kk)
                                    })
                                  }
                                }), (0, Gk.jsx)(PY, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Rk.syllableMs,
                                  format: HQ,
                                  onChange: kk => {
                                    jk({
                                      syllableMs: kk
                                    })
                                  }
                                }), (0, Gk.jsx)(PY, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Rk.volume,
                                  onChange: kk => {
                                    jk({
                                      volume: kk
                                    })
                                  }
                                })]
                              }), (0, Gk.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Gk.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Gk.jsx)(PY, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Rk.durationMs,
                                  format: HQ,
                                  onChange: kk => {
                                    jk({
                                      durationMs: kk
                                    })
                                  }
                                }), (0, Gk.jsx)(PY, {
                                  label: "Fade in",
                                  min: 0,
                                  max: rk.durationMs,
                                  step: 1,
                                  value: rk.attackMs,
                                  format: HQ,
                                  onChange: kk => {
                                    jk({
                                      attackMs: kk
                                    })
                                  }
                                }), (0, Gk.jsx)(PY, {
                                  label: "Fade out",
                                  min: 0,
                                  max: rk.durationMs - rk.attackMs,
                                  step: 1,
                                  value: rk.releaseMs,
                                  format: HQ,
                                  onChange: kk => {
                                    jk({
                                      releaseMs: kk
                                    })
                                  }
                                }), (0, Gk.jsx)(PY, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Rk.glideSemitones,
                                  format: ZQ,
                                  onChange: kk => {
                                    jk({
                                      glideSemitones: kk
                                    })
                                  }
                                }), (0, Gk.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Gk.jsx)(SQ.c, {
                                    checked: null !== Rk.lowpassHz,
                                    onChange: kk => {
                                      jk({
                                        lowpassHz: kk.target.checked ? pQ : null
                                      })
                                    }
                                  }), (0, Gk.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Rk.lowpassHz && (0, Gk.jsx)(PY, {
                                  label: "Filter",
                                  min: 0,
                                  max: zQ(KQ, aQ),
                                  step: .1,
                                  value: zQ(KQ, Rk.lowpassHz),
                                  format: () => `${Rk.lowpassHz} Hz`,
                                  onChange: kk => {
                                    jk({
                                      lowpassHz: FQ(KQ, kk)
                                    })
                                  }
                                })]
                              }), (0, Gk.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Gk.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), oQ.map((kk => {
                                  let {
                                    key: rk,
                                    label: Yk,
                                    max: Qk
                                  } = kk;
                                  return (0, Gk.jsx)(PY, {
                                    label: Yk,
                                    min: 0,
                                    max: Qk,
                                    step: .1,
                                    value: Rk.intonation[rk],
                                    format: ZQ,
                                    onChange: kk => {
                                      jk({
                                        intonation: {
                                          ...Rk.intonation,
                                          [rk]: kk
                                        }
                                      })
                                    }
                                  }, rk)
                                }))]
                              })]
                            })
                          }
                          const XQ = Object.keys(BQ.i),
                            xQ = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function JQ(kk) {
                            var Rk;
                            const jk = JSON.stringify((0, BQ.j)(kk));
                            return null !== (Rk = XQ.find((kk => JSON.stringify((0, BQ.j)(BQ.i[kk])) === jk))) && void 0 !== Rk ? Rk : null
                          }

                          function NQ(kk) {
                            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof kk || null === kk) return JSON.stringify(kk);
                            return `{\n${Object.entries(kk).map((kk=>{let[jk,rk]=kk;return`${Rk}    ${jk}: ${NQ(rk,`${Rk}    `)},`})).join("\n")}\n${Rk}}`
                          }

                          function vQ(kk, Rk, jk) {
                            const rk = JQ(kk),
                              Yk = [`    line: ${JSON.stringify(Rk)},`];
                            return jk && Yk.push(`    speakerName: ${JSON.stringify(jk)},`), Yk.push("    voice,"), `const voice = ${rk?JSON.stringify(rk):NQ((0,BQ.j)(kk))}\n\napi.setClientOption(playerId, "dialogue", {\n${Yk.join("\n")}\n})`
                          }
                          const fQ = 400,
                            iQ = 90;
                          let VQ = null;

                          function sQ(kk, Rk, jk) {
                            return VQ ??= new AudioContext, VQ.resume(), (0, lQ.e)(VQ, VQ.destination, kk, Rk, jk, (() => {}))
                          }

                          function uQ() {
                            const [kk, Rk] = (0, rk.useState)(BQ.i.regular), [jk, Yk] = (0, rk.useState)(xQ[0]), [wk, Tk] = (0, rk.useState)("Innkeeper"), [ck, yk] = (0, rk.useState)(0), Uk = RY((kk => kk.volume)), Ak = (0, rk.useRef)(null), Ck = (0, rk.useRef)(0), Ek = (0, rk.useRef)(0), Lk = () => {
                              var kk;
                              null === (kk = Ak.current) || void 0 === kk || kk.call(Ak), Ak.current = null
                            };
                            (0, rk.useEffect)((() => () => {
                              var kk;
                              null === (kk = Ak.current) || void 0 === kk || kk.call(Ak), window.clearTimeout(Ck.current)
                            }), []);
                            const bk = (0, rk.useMemo)((() => ({
                                line: jk,
                                speakerName: wk || void 0,
                                voice: kk
                              })), [jk, wk, kk]),
                              Bk = (0, rk.useRef)(bk);
                            Bk.current = bk;
                            const dk = JQ(kk),
                              lk = kk => {
                                window.clearTimeout(Ck.current), Lk();
                                const {
                                  plan: Rk,
                                  synth: jk
                                } = (0, dQ.e)(kk);
                                jk && (Ak.current = sQ(jk, Rk.blips, Uk)), yk((kk => kk + 1))
                              },
                              Sk = vQ(kk, jk, wk);
                            return (0, Gk.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Gk.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Gk.jsxs)("div", {
                                  children: [(0, Gk.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Gk.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Gk.jsx)(Ik, {
                                  text: Sk,
                                  label: "Copy code"
                                })]
                              }), (0, Gk.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [XQ.map((kk => (0, Gk.jsx)("button", {
                                  type: "button",
                                  className: Qk()("DocsVariantChip", {
                                    Active: dk === kk
                                  }),
                                  "aria-pressed": dk === kk,
                                  onClick: () => {
                                    (kk => {
                                      const jk = BQ.i[kk];
                                      Rk(jk), lk({
                                        ...bk,
                                        voice: jk
                                      })
                                    })(kk)
                                  },
                                  children: kk
                                }, kk))), !dk && (0, Gk.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Gk.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Gk.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Gk.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Gk.jsx)(IQ.c, {
                                      display: bk
                                    }, ck)
                                  }), (0, Gk.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: kk => {
                                      kk.preventDefault(), lk(bk)
                                    },
                                    children: [(0, Gk.jsx)("input", {
                                      value: jk,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: kk => {
                                        Yk(kk.target.value)
                                      }
                                    }), (0, Gk.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Gk.jsx)(Dk, {
                                        name: "play"
                                      }), (0, Gk.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Gk.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: xQ.map((kk => (0, Gk.jsx)("button", {
                                      type: "button",
                                      className: Qk()("DocsVariantChip", {
                                        Active: jk === kk
                                      }),
                                      onClick: () => {
                                        var Rk;
                                        Yk(Rk = kk), lk({
                                          ...bk,
                                          line: Rk
                                        })
                                      },
                                      children: kk
                                    }, kk)))
                                  }), (0, Gk.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Gk.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Gk.jsx)("input", {
                                      value: wk,
                                      placeholder: "No name",
                                      onChange: kk => {
                                        Tk(kk.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Gk.jsx)(tQ, {
                                  synth: kk,
                                  onChange: jk => {
                                    const rk = {
                                      ...kk,
                                      ...jk
                                    };
                                    Rk(rk);
                                    const Yk = {
                                        ...bk,
                                        voice: rk
                                      },
                                      Qk = performance.now();
                                    if (Qk - Ek.current >= iQ) {
                                      Ek.current = Qk, Lk();
                                      const kk = (0, dQ.e)(Yk).plan.blips[0];
                                      kk && (Ak.current = sQ((0, BQ.j)(rk), [{
                                        ...kk,
                                        atMs: 0
                                      }], Uk))
                                    }
                                    window.clearTimeout(Ck.current), Ck.current = window.setTimeout((() => {
                                      lk(Bk.current)
                                    }), fQ)
                                  }
                                })]
                              }), (0, Gk.jsx)(Hk, {
                                code: Sk,
                                lang: "ts"
                              })]
                            })
                          }
                          var PQ = jk(7881);
                          const mQ = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            hQ = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            gQ = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${hQ}`, "g"), PQ.k],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, PQ.k]
                            ];

                          function eQ(kk) {
                            return `${kk.pageId}#${kk.anchor}`
                          }
                          let WQ, OQ, MQ;

                          function kw(kk) {
                            const Rk = (0, Zk.n)(kk),
                              jk = new Set;
                            for (const [, , rk] of Rk.matchAll(Zk.g)) {
                              const kk = rk.startsWith("#") ? HR(rk) : null,
                                Rk = kk ? eQ({
                                  pageId: kk.page.id,
                                  anchor: kk.anchor
                                }) : null;
                              null !== Rk && (WQ || (WQ = new Set(nR.flatMap((kk => DR(kk.layout) ? zR(kk).sections.map((Rk => eQ({
                                pageId: kk.id,
                                anchor: Rk.heading.anchor
                              }))) : [])))), WQ).has(Rk) && jk.add(Rk)
                            }
                            for (const [, , rk] of Rk.matchAll(mQ)) {
                              const kk = Rj(rk);
                              kk && jk.add(eQ(kk))
                            }
                            return jk
                          }

                          function Rw(kk, Rk) {
                            const jk = new Set,
                              rk = function(kk) {
                                return kk.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(kk);
                            for (const [, Yk] of rk.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) jk.add(Yk);
                            for (const [Yk, Qk] of gQ)
                              for (const [, kk] of(0, PQ.e)(rk, Yk, Qk)) Rk.has(kk) && jk.add(kk);
                            return jk
                          }

                          function jw(kk, Rk, jk, rk) {
                            const Yk = kk.get(Rk);
                            Yk ? !rk && Yk.some((kk => kk.pageId === jk.pageId)) || Yk.push(jk) : kk.set(Rk, [jk])
                          }
                          const rw = /^[A-Za-z_$][\w$]*$/;

                          function Yw(kk) {
                            return rw.test(kk.name) ? kk.name : "options"
                          }

                          function Qw(kk, Rk) {
                            const jk = kk.params.map(Yw).join(", ");
                            return Rk ? `${kk.name} = (${jk}) => {\n\t\n}` : `api.${kk.name}(${jk})`
                          }

                          function ww(kk) {
                            let {
                              method: Rk,
                              isCallback: jk
                            } = kk;
                            return (0, Gk.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Gk.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [jk ? (0, Gk.jsxs)(Gk.Fragment, {
                                  children: [(0, Gk.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Rk.name
                                  }), (0, Gk.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Gk.jsxs)(Gk.Fragment, {
                                  children: [(0, Gk.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Gk.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Rk.name
                                  }), (0, Gk.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Rk.params.map(((kk, jk) => (0, Gk.jsxs)(rk.Fragment, {
                                  children: [jk > 0 && (0, Gk.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Gk.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Rk.name}-${Yw(kk)}`,
                                    children: kk.name
                                  })]
                                }, kk.name))), (0, Gk.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: jk ? ") => " : ")"
                                }), jk && !Rk.returns && (0, Gk.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Rk.returns && Rk.returns.type && (0, Gk.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!jk && (0, Gk.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Gk.jsx)(Dj, {
                                  type: Rk.returns.type
                                })]
                              })]
                            })
                          }

                          function Tw(kk) {
                            let {
                              title: Rk,
                              references: jk
                            } = kk;
                            const Yk = (0, rk.useContext)(rj);
                            return (0, Gk.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Gk.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Rk
                              }), jk.map((kk => (0, Gk.jsx)(wk.e, {
                                to: oR(Yk, aR(kk.pageId), kk.anchor),
                                children: kk.label
                              }, `${kk.pageId}#${kk.anchor}`)))]
                            })
                          }

                          function yw(kk) {
                            var Rk, jk;
                            let {
                              pageId: rk,
                              anchor: Yk
                            } = kk;
                            const Qk = eQ({
                                pageId: rk,
                                anchor: Yk
                              }),
                              wk = null !== (Rk = function() {
                                if (!MQ) {
                                  MQ = new Map;
                                  const rk = new Set(nR.filter((kk => "callbacks" === kk.layout)).flatMap((kk => zR(kk).sections.map((kk => kk.heading.text)))));
                                  for (const Yk of nR)
                                    if (("article" === Yk.layout || "snippets" === Yk.layout) && "codeApi" === Yk.section)
                                      for (const Qk of (0, Zk.y)(zR(Yk)))
                                        for (const {
                                            code: wk
                                          }
                                          of(0, Zk.o)(Qk.blocks))
                                          for (const Tk of Rw(wk, rk)) {
                                            const rk = kj().get(Tk);
                                            if (rk) {
                                              var kk, Rk, jk;
                                              const wk = {
                                                pageId: Yk.id,
                                                anchor: null !== (kk = null === (Rk = Qk.heading) || void 0 === Rk ? void 0 : Rk.anchor) && void 0 !== kk ? kk : "",
                                                label: null !== (jk = Yk.navTitle) && void 0 !== jk ? jk : Yk.title
                                              };
                                              jw(MQ, eQ(rk), wk, !1)
                                            }
                                          }
                                }
                                return MQ
                              }().get(Qk)) && void 0 !== Rk ? Rk : [],
                              Tk = null !== (jk = function() {
                                if (!OQ) {
                                  OQ = new Map;
                                  const kk = aR("changelog");
                                  for (const Rk of zR(kk).sections) {
                                    const jk = new Set(Rk.blocks.flatMap((kk => [...kw(kk)])));
                                    for (const rk of jk) {
                                      const jk = {
                                        pageId: kk.id,
                                        anchor: Rk.heading.anchor,
                                        label: Rk.heading.text
                                      };
                                      jw(OQ, rk, jk, !0)
                                    }
                                  }
                                }
                                return OQ
                              }().get(Qk)) && void 0 !== jk ? jk : [];
                            return 0 === wk.length && 0 === Tk.length ? null : (0, Gk.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [wk.length > 0 && (0, Gk.jsx)(Tw, {
                                title: "Used in",
                                references: wk
                              }), Tk.length > 0 && (0, Gk.jsx)(Tw, {
                                title: "Changelog",
                                references: Tk
                              })]
                            })
                          }

                          function Uw(kk) {
                            let {
                              method: Rk,
                              pageId: jk,
                              anchor: rk,
                              isCallback: Yk
                            } = kk;
                            const Qk = Yk ? void 0 : eR().get(Rk.name),
                              wk = Rk.description.length > 0 || null === Qk || void 0 === Qk || !Qk.description ? Rk.description : (0, Zk.E)(Qk.description);
                            return (0, Gk.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Gk.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Gk.jsx)(kr, {
                                  level: 2,
                                  text: Rk.name,
                                  anchor: rk,
                                  className: "DocsCardTitle"
                                }), (0, Gk.jsx)(Ik, {
                                  text: Qw(Rk, Yk),
                                  label: Yk ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Gk.jsx)(ww, {
                                method: Rk,
                                isCallback: Yk
                              }), Qk && null !== Qk.deprecation && (0, Gk.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Gk.jsx)("strong", {
                                  children: "Deprecated"
                                }), Qk.deprecation && (0, Gk.jsxs)(Gk.Fragment, {
                                  children: [": ", (0, Gk.jsx)(Ej, {
                                    text: (Tk = Qk.deprecation, (0, PQ.s)(Tk, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, PQ.i)("`\\w"), (kk => {
                                      let [Rk] = kk;
                                      return kj().has(Rk) ? `\`${Rk}\`` : Rk
                                    })))
                                  })]
                                })]
                              }), wk.length > 0 && (0, Gk.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Gk.jsx)(Yr, {
                                  blocks: wk
                                })
                              }), Rk.params.length > 0 && (0, Gk.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Gk.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Gk.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Rk.params.map((kk => (0, Gk.jsxs)("div", {
                                    id: `${Rk.name}-${Yw(kk)}`,
                                    className: "DocsParam",
                                    children: [(0, Gk.jsxs)("dt", {
                                      children: [(0, Gk.jsx)("code", {
                                        className: "DocsParamName",
                                        children: kk.name
                                      }), (0, Gk.jsx)(Dj, {
                                        type: kk.type
                                      })]
                                    }), kk.description && (0, Gk.jsx)("dd", {
                                      children: (0, Gk.jsx)(Ej, {
                                        text: kk.description
                                      })
                                    })]
                                  }, kk.name)))
                                })]
                              }), Rk.returns && (Rk.returns.type || Rk.returns.description.length > 0) && (0, Gk.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Gk.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Gk.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Rk.returns.type && (0, Gk.jsx)(Dj, {
                                    type: Rk.returns.type
                                  }), Rk.returns.description.length > 0 && (0, Gk.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Gk.jsx)(Yr, {
                                      blocks: Rk.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Gk.jsx)(yw, {
                                pageId: jk,
                                anchor: rk
                              })]
                            });
                            var Tk
                          }

                          function Aw(kk) {
                            var Rk;
                            return null !== kk.defaultValue && "undefined" !== kk.defaultValue ? kk.defaultValue : null !== (Rk = kk.example) && void 0 !== Rk ? Rk : "value"
                          }

                          function Cw(kk) {
                            let {
                              setting: Rk,
                              pageId: jk,
                              anchor: rk,
                              setterSnippet: Yk
                            } = kk;
                            const Qk = null === Rk.defaultValue ? null : cj(Rk.defaultValue);
                            return (0, Gk.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Gk.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Gk.jsx)(kr, {
                                  level: 2,
                                  text: Rk.name,
                                  anchor: rk,
                                  className: "DocsCardTitle"
                                }), (0, Gk.jsx)(Ik, {
                                  text: Yk(Rk.name, Aw(Rk)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Gk.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Gk.jsxs)("div", {
                                  children: [(0, Gk.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Gk.jsx)("dd", {
                                    children: (0, Gk.jsx)(Dj, {
                                      type: Rk.type
                                    })
                                  })]
                                }), null !== Rk.defaultValue && (0, Gk.jsxs)("div", {
                                  children: [(0, Gk.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Gk.jsx)("dd", {
                                    children: (0, Gk.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Qk && (0, Gk.jsx)(yj, {
                                        colour: Qk
                                      }), Rk.defaultValue]
                                    })
                                  })]
                                }), null !== Rk.example && (0, Gk.jsxs)("div", {
                                  children: [(0, Gk.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Gk.jsx)("dd", {
                                    children: (0, Gk.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Rk.example
                                    })
                                  })]
                                })]
                              }), Rk.description.length > 0 && (0, Gk.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Gk.jsx)(Yr, {
                                  blocks: Rk.description
                                })
                              }), (0, Gk.jsx)(yw, {
                                pageId: jk,
                                anchor: rk
                              })]
                            })
                          }

                          function Ew(kk) {
                            let {
                              section: Rk
                            } = kk;
                            return (0, Gk.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Gk.jsx)(kr, {
                                level: 2,
                                text: Rk.heading.text,
                                anchor: Rk.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Gk.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Gk.jsx)(Yr, {
                                  blocks: Rk.blocks
                                })
                              })]
                            })
                          }

                          function Gw(kk) {
                            let {
                              section: Rk
                            } = kk;
                            return (0, Gk.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Gk.jsx)(kr, {
                                level: Rk.heading.level,
                                text: Rk.heading.text,
                                anchor: Rk.heading.anchor
                              }), (0, Gk.jsx)(Yr, {
                                blocks: Rk.blocks
                              })]
                            })
                          }
                          var Lw = jk(2385);

                          function Dw(kk) {
                            let {
                              action: Rk,
                              detail: jk
                            } = kk;
                            return (0, Gk.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [Rk, (0, Gk.jsx)("span", {
                                className: "DocsActionDetail",
                                children: jk
                              })]
                            })
                          }

                          function bw(kk) {
                            let {
                              label: Rk,
                              fileName: jk,
                              detail: rk,
                              blob: Yk
                            } = kk;
                            return (0, Gk.jsx)(Dw, {
                              action: (0, Gk.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, Lw.c)(Yk(), jk)
                                },
                                "aria-label": `Download ${jk}`,
                                children: [(0, Gk.jsx)(Dk, {
                                  name: "layers"
                                }), (0, Gk.jsx)("span", {
                                  children: Rk
                                })]
                              }),
                              detail: (0, Gk.jsxs)(Gk.Fragment, {
                                children: [(0, Gk.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: jk
                                }), rk && (0, Gk.jsx)("span", {
                                  children: rk
                                })]
                              })
                            })
                          }

                          function Bw(kk) {
                            let {
                              title: Rk,
                              downloads: jk
                            } = kk;
                            return (0, Gk.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Gk.jsx)(kr, {
                                level: 2,
                                text: Rk,
                                anchor: (0, Zk.x)(Rk)
                              }), jk.map((kk => (0, Gk.jsx)(bw, {
                                label: kk.name,
                                fileName: kk.fileName,
                                detail: kk.detail,
                                blob: kk.blob
                              }, kk.fileName)))]
                            })
                          }

                          function Iw() {
                            const [kk, Rk] = (0, rk.useState)(null), [Yk, Qk] = (0, rk.useState)(!1);
                            return (0, rk.useEffect)((() => {
                              let kk = !1;
                              return jk.e(173).then((() => jk(42904))).then((jk => {
                                const rk = jk.getShaderKitDownloads();
                                kk || Rk(rk)
                              })).catch((Rk => {
                                console.error("Could not load the shader pack downloads", Rk), kk || Qk(!0)
                              })), () => {
                                kk = !0
                              }
                            }), []), Yk ? (0, Gk.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : kk ? (0, Gk.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, Gk.jsx)(Bw, {
                                title: "Packs",
                                downloads: kk.packs
                              }), (0, Gk.jsx)(Bw, {
                                title: "Presets",
                                downloads: kk.presets
                              }), (0, Gk.jsx)(Bw, {
                                title: "API files",
                                downloads: kk.apiFiles
                              })]
                            }) : (0, Gk.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var dw = jk(7887);

                          function lw() {
                            return (0, Gk.jsx)(Dw, {
                              action: (0, Gk.jsxs)(wk.e, {
                                className: "DocsActionButton",
                                to: dw.X,
                                children: [(0, Gk.jsx)(Dk, {
                                  name: "sparkle"
                                }), (0, Gk.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function Sw() {
                            const kk = Pk(),
                              Rk = (0, cY.d)(),
                              [jk, Yk] = (0, rk.useState)(dY),
                              wk = (0, rk.useMemo)((() => kk.map((kk => kk.name))), [kk]),
                              {
                                filter: Tk,
                                setFilter: ck,
                                targetName: yk
                              } = IY(wk, mk),
                              Uk = Tk.trim().toLowerCase(),
                              Ak = (0, rk.useMemo)((() => Uk ? kk.filter((kk => [kk.name, kk.file, kk.blocks].some((kk => kk.toLowerCase().includes(Uk))))) : kk), [kk, Uk]);
                            return (0, Gk.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, Gk.jsx)(bw, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([fk], {
                                  type: "text/markdown"
                                })
                              }), (0, Gk.jsx)(Ur, {
                                className: "DocsFilterBar",
                                value: Tk,
                                placeholder: `Search ${kk.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: kk => {
                                  ck(kk), Yk(dY)
                                },
                                count: Uk ? {
                                  visible: Ak.length,
                                  total: kk.length
                                } : null
                              }), (0, Gk.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: Ak.slice(0, jk).map((kk => {
                                  var jk;
                                  const rk = null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.getBlockTextureUrl(kk.file)) && void 0 !== jk ? jk : null;
                                  return (0, Gk.jsxs)("div", {
                                    id: mk(kk.name),
                                    className: Qk()("DocsCatalogueTile", {
                                      Linked: kk.name === yk
                                    }),
                                    children: [(0, Gk.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: rk && (0, Gk.jsx)(SY, {
                                        src: rk
                                      })
                                    }), (0, Gk.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: kk.name,
                                      children: [(0, Gk.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: ik
                                      }), kk.name.slice(ik.length)]
                                    }), (0, Gk.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [kk.file, kk.frames && ` (${kk.frames})`]
                                    }), kk.blocks && (0, Gk.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: kk.blocks
                                    }), (0, Gk.jsx)(Ik, {
                                      text: kk.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, kk.name)
                                }))
                              }), Ak.length > jk && (0, Gk.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Yk(Ak.length)
                                },
                                children: ["Show all ", Ak.length]
                              }), 0 === Ak.length && (0, Gk.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function qw(kk) {
                            let {
                              section: Rk,
                              query: jk
                            } = kk;
                            const {
                              intro: rk
                            } = YR(Rk);
                            return (0, Gk.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, Gk.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, Gk.jsx)(kr, {
                                  level: Rk.heading.level,
                                  text: Rk.heading.text,
                                  anchor: Rk.heading.anchor
                                }), (!jk || QR("", rk, jk)) && (0, Gk.jsx)(Yr, {
                                  blocks: rk
                                })]
                              }), wR(Rk, jk).map((kk => (0, Gk.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, Gk.jsx)(kr, {
                                  level: 3,
                                  text: kk.heading.text,
                                  anchor: kk.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, Gk.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, Gk.jsx)(Yr, {
                                    blocks: kk.blocks
                                  })
                                })]
                              }, kk.heading.anchor)))]
                            })
                          }
                          const nw = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function Kw(kk) {
                            var Rk, jk;
                            return null !== (Rk = null === (jk = kk.cardKind) || void 0 === jk ? void 0 : jk.many) && void 0 !== Rk ? Rk : nw[kk.layout]
                          }

                          function aw(kk, Rk, jk) {
                            return "wgsl" !== kk.layout ? Rk.length : Rk.reduce(((kk, Rk) => kk + wR(Rk, jk).length), 0)
                          }

                          function pw(kk) {
                            let {
                              page: Rk,
                              section: jk,
                              query: rk
                            } = kk;
                            if ("wgsl" === Rk.layout) return (0, Gk.jsx)(qw, {
                              section: jk,
                              query: rk
                            });
                            if ("methods" === Rk.layout || "callbacks" === Rk.layout) return (0, Gk.jsx)(Uw, {
                              method: Gr(jk),
                              pageId: Rk.id,
                              anchor: jk.heading.anchor,
                              isCallback: "callbacks" === Rk.layout
                            });
                            if ("settings" === Rk.layout) {
                              const kk = function(kk) {
                                const Rk = {
                                  name: kk.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const rk of kk.blocks) {
                                  var jk;
                                  if (Er(rk)) continue;
                                  const kk = "paragraph" === rk.kind ? rk.text.match(Lr) : null;
                                  if (!kk) {
                                    Rk.description.push(rk);
                                    continue
                                  }
                                  const Yk = null !== (jk = Cr(kk[2])) && void 0 !== jk ? jk : kk[2];
                                  "Type" === kk[1] ? Rk.type = Yk : "Default" === kk[1] ? Rk.defaultValue = Yk : "" !== Yk && (Rk.example = Yk)
                                }
                                return Rk.type ? Rk : null
                              }(jk);
                              if (kk) return (0, Gk.jsx)(Cw, {
                                setting: kk,
                                pageId: Rk.id,
                                anchor: jk.heading.anchor,
                                setterSnippet: Rk.setterSnippet
                              })
                            }
                            return "snippets" === Rk.layout ? (0, Gk.jsx)(Ew, {
                              section: jk
                            }) : "changelog" === Rk.layout ? (0, Gk.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Gk.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Gk.jsx)(kr, {
                                  level: 2,
                                  text: jk.heading.text,
                                  anchor: jk.heading.anchor
                                })
                              }), (0, Gk.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Gk.jsx)(Yr, {
                                  blocks: Dr(jk.blocks)
                                })
                              })]
                            }) : Rk.gallery ? (0, Gk.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Gk.jsx)(kr, {
                                level: jk.heading.level,
                                text: jk.heading.text,
                                anchor: jk.heading.anchor
                              }), (0, Gk.jsx)(DY, {
                                kind: Rk.gallery,
                                content: zR(Rk),
                                blocks: jk.blocks
                              })]
                            }) : (0, Gk.jsx)(Gw, {
                              section: jk
                            })
                          }

                          function zw(kk) {
                            var Rk, jk, Yk;
                            let {
                              page: Qk,
                              onTocChange: wk
                            } = kk;
                            const Tk = zR(Qk),
                              [ck, yk] = (0, rk.useState)(""),
                              Uk = "article" !== Qk.layout,
                              Ak = Tr(Qk.gallery) ? Qk.gallery : null,
                              Ck = null !== Ak,
                              Ek = ck.trim().toLowerCase(),
                              Lk = (0, rk.useRef)(null),
                              Dk = (0, rk.useCallback)((kk => {
                                var Rk;
                                null === (Rk = Lk.current) || void 0 === Rk || Rk.preview(kk)
                              }), []),
                              bk = (0, rk.useMemo)((() => {
                                if (!Qk.hasParticlePlayground) return [];
                                const kk = dr(Tk.intro).find((kk => "names" === kk.kind && !kk.names.some((kk => null !== Fr(kk.name)))));
                                return "names" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? kk.names.map((kk => kk.name)) : []
                              }), [Qk, Tk]),
                              Bk = (0, rk.useMemo)((() => {
                                if (!Qk.hasTextPlayground) return [];
                                const kk = Tk.sections.flatMap((kk => kk.blocks.flatMap((kk => {
                                  var Rk;
                                  return (null !== (Rk = Ir(kk)) && void 0 !== Rk ? Rk : []).flatMap((kk => Fj(kk.name) ? [kk.name] : []))
                                }))));
                                return [...new Set(kk)]
                              }), [Qk, Tk]),
                              Ik = (0, rk.useMemo)((() => Ek ? Tk.sections.filter((kk => QR(kk.heading.text, kk.blocks, Ek))) : Tk.sections), [Tk, Ek]),
                              dk = (0, rk.useMemo)((() => function(kk, Rk) {
                                let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return kk.hasTextureCatalogue ? [] : "wgsl" === kk.layout ? Rk.flatMap((kk => {
                                  const Rk = wR(kk, jk).map((kk => ({
                                    anchor: kk.heading.anchor,
                                    text: kk.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: kk.heading.anchor,
                                    text: kk.heading.text,
                                    level: 2
                                  }, ...Rk]
                                })) : "article" !== kk.layout ? Rk.map((kk => ({
                                  anchor: kk.heading.anchor,
                                  text: kk.heading.text,
                                  level: 2
                                }))) : Rk.flatMap((kk => {
                                  const Rk = kk.blocks.flatMap((kk => "heading" === kk.kind && 3 === kk.level ? [{
                                    anchor: kk.anchor,
                                    text: kk.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: kk.heading.anchor,
                                    text: kk.heading.text,
                                    level: 2
                                  }, ...Rk]
                                }))
                              }(Qk, Ik, Ek)), [Qk, Ik, Ek]),
                              lk = aw(Qk, Tk.sections, ""),
                              Sk = null !== (Rk = Qk.childPageIds) && void 0 !== Rk ? Rk : Qk.cardPageIds;
                            return (0, rk.useEffect)((() => {
                              wk(dk)
                            }), [dk, wk]), (0, Gk.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Gk.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Gk.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [Tk.title || Qk.title, Qk.badge && (0, Gk.jsx)(lj, {
                                    label: Qk.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, Gk.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (jk = null === (Yk = Qk.badge) || void 0 === Yk ? void 0 : Yk.note) && void 0 !== jk ? jk : Qk.summary
                                }), (0, Gk.jsx)(VY, {
                                  page: Qk
                                }), Uk && (0, Gk.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Gk.jsxs)("span", {
                                    children: [(0, Gk.jsx)("strong", {
                                      children: lk
                                    }), " ", Kw(Qk)]
                                  })
                                })]
                              }), "" === Qk.slug && (0, Gk.jsx)(BY, {}), Ak && (0, Gk.jsx)(qY, {
                                kind: Ak
                              }, Ak), Qk.hasParticlePlayground && (0, Gk.jsx)(RQ, {
                                ref: Lk,
                                textures: bk
                              }), !Ck && Tk.intro.length > 0 && (0, Gk.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Qk.gallery ? (0, Gk.jsx)(yY.Provider, {
                                  value: Qk.hasParticlePlayground ? Dk : null,
                                  children: (0, Gk.jsx)(DY, {
                                    kind: Qk.gallery,
                                    content: Tk,
                                    blocks: Tk.intro
                                  })
                                }) : (0, Gk.jsx)(Yr, {
                                  blocks: Dr(Tk.intro)
                                })
                              }), Qk.hasShaderPackBrowse && (0, Gk.jsx)(lw, {}), Qk.hasTextPlayground && (0, Gk.jsx)(bQ, {
                                fontAwesomeIcons: Bk
                              }), Qk.hasVoicePlayground && (0, Gk.jsx)(uQ, {}), Sk && (0, Gk.jsx)(BY, {
                                cards: Sk.map((kk => ({
                                  pageId: kk
                                }))),
                                label: Qk.title
                              }), Qk.hasTextureCatalogue && (0, Gk.jsx)(Sw, {}), Qk.hasShaderDownloads && (0, Gk.jsx)(Iw, {}), Uk && (0, Gk.jsx)(Ur, {
                                className: "DocsFilterBar",
                                value: ck,
                                placeholder: `Filter ${lk} ${Kw(Qk)}\u2026`,
                                label: `Filter ${Kw(Qk)}`,
                                onChange: yk,
                                count: Ek ? {
                                  visible: aw(Qk, Ik, Ek),
                                  total: lk
                                } : null
                              }), !Ck && !Qk.hasTextureCatalogue && (0, Gk.jsxs)("div", {
                                className: `DocsSections Layout-${Qk.layout}`,
                                children: [Ik.map((kk => (0, Gk.jsx)(pw, {
                                  page: Qk,
                                  section: kk,
                                  query: Ek
                                }, kk.heading.anchor))), Ek && 0 === Ik.length && (0, Gk.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", Kw(Qk), " match \u201c", ck, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const Fw = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function Hw(kk) {
                            let {
                              entry: Rk,
                              isActive: jk,
                              onNavigate: rk,
                              label: Yk,
                              children: wk
                            } = kk;
                            return (0, Gk.jsx)("a", {
                              href: `#${Rk.anchor}`,
                              "aria-label": Yk,
                              className: Qk()(`Level${Rk.level}`, {
                                Active: jk
                              }),
                              "aria-current": jk ? "location" : void 0,
                              onClick: kk => {
                                kk.preventDefault(), rk(Rk.anchor)
                              },
                              children: wk
                            })
                          }

                          function Zw(kk) {
                            let {
                              toc: Rk,
                              activeAnchor: jk,
                              onNavigate: Yk
                            } = kk;
                            const wk = Math.max(0, Rk.findIndex((kk => kk.anchor === jk))),
                              Tk = (0, rk.useRef)(null),
                              ck = (0, rk.useRef)(!1);
                            (0, rk.useEffect)((() => {
                              var kk, jk;
                              const rk = null === (kk = Tk.current) || void 0 === kk ? void 0 : kk.closest(".DocsToc"),
                                Yk = null === (jk = Tk.current) || void 0 === jk ? void 0 : jk.querySelector(".DocsTimelineNotch.Active");
                              if (!rk || !Yk) return;
                              let Qk = 0;
                              if (wk === Rk.length - 1) Qk = rk.scrollHeight;
                              else if (wk > 0) {
                                const kk = rk.getBoundingClientRect(),
                                  Rk = Yk.getBoundingClientRect();
                                Qk = rk.scrollTop + Rk.top + Rk.height / 2 - (kk.top + rk.clientHeight / 2)
                              }
                              rk.scrollTo({
                                top: Qk,
                                behavior: ck.current ? "smooth" : "auto"
                              }), ck.current = !0
                            }), [wk, Rk.length]);
                            const yk = [];
                            return Rk.forEach(((kk, Rk) => {
                              var jk, rk, Yk;
                              const Qk = function(kk) {
                                  const Rk = kk.trim().match(Fw);
                                  return Rk ? {
                                    day: Rk[1],
                                    month: `${Rk[2]} ${Rk[3]}`
                                  } : null
                                }(kk.text),
                                wk = null !== (jk = null === Qk || void 0 === Qk ? void 0 : Qk.month) && void 0 !== jk ? jk : null;
                              null !== wk && (null === (rk = yk.at(-1)) || void 0 === rk ? void 0 : rk.month) === wk || yk.push({
                                month: wk,
                                entries: []
                              }), yk.at(-1).entries.push({
                                entry: kk,
                                day: null !== (Yk = null === Qk || void 0 === Qk ? void 0 : Qk.day) && void 0 !== Yk ? Yk : null,
                                index: Rk
                              })
                            })), (0, Gk.jsx)("ol", {
                              ref: Tk,
                              className: "DocsTimeline",
                              children: yk.map((kk => {
                                let {
                                  month: Rk,
                                  entries: jk
                                } = kk;
                                return (0, Gk.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Rk && (0, Gk.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Rk
                                  }), (0, Gk.jsx)("ol", {
                                    children: jk.map((kk => {
                                      let {
                                        entry: Rk,
                                        day: jk,
                                        index: rk
                                      } = kk;
                                      return (0, Gk.jsx)("li", {
                                        className: Qk()("DocsTimelineNotch", {
                                          Passed: rk < wk,
                                          Active: rk === wk
                                        }),
                                        children: (0, Gk.jsx)(Hw, {
                                          entry: Rk,
                                          isActive: rk === wk,
                                          onNavigate: Yk,
                                          label: Rk.text,
                                          children: (0, Gk.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== jk && void 0 !== jk ? jk : Rk.text
                                          })
                                        })
                                      }, Rk.anchor)
                                    }))
                                  })]
                                }, jk[0].entry.anchor)
                              }))
                            })
                          }

                          function ow(kk) {
                            let {
                              isChangelog: Rk,
                              toc: jk,
                              activeAnchor: rk,
                              onNavigate: Yk
                            } = kk;
                            return 0 === jk.length ? null : (0, Gk.jsxs)(Gk.Fragment, {
                              children: [(0, Gk.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Rk ? "Updates" : "On this page"
                              }), Rk ? (0, Gk.jsx)(Zw, {
                                toc: jk,
                                activeAnchor: rk,
                                onNavigate: Yk
                              }) : (0, Gk.jsx)("ul", {
                                children: jk.map((kk => (0, Gk.jsx)("li", {
                                  children: (0, Gk.jsx)(Hw, {
                                    entry: kk,
                                    isActive: kk.anchor === rk,
                                    onNavigate: Yk,
                                    children: kk.text.replace(/`/g, "")
                                  })
                                }, kk.anchor)))
                              })]
                            })
                          }
                          const tw = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            Xw = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            xw = 20,
                            Jw = 10,
                            Nw = 40,
                            vw = 120,
                            fw = new Map;

                          function iw(kk) {
                            if (kk.hasTextureCatalogue) return Pk().map((Rk => ({
                              page: kk,
                              anchor: mk(Rk.name),
                              title: Rk.name,
                              kind: "Texture",
                              text: Rk.blocks,
                              listedUnder: kk.title
                            })));
                            const Rk = kk.gallery;
                            if (!Rk) return [];
                            if (Tr(Rk)) return function(kk) {
                              return yr(kk).entries.map((kk => kk.name))
                            }(Rk).map((jk => ({
                              page: kk,
                              anchor: Sr(Rk, jk),
                              title: jk,
                              kind: Xw[Rk],
                              text: "",
                              listedUnder: kk.title
                            })));
                            const jk = zR(kk);
                            return (0, Zk.y)(jk).flatMap((rk => {
                              const Yk = rk.heading ? `${kk.title} \u203a ${rk.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : kk.title;
                              return nr(Rk, jk, rk.blocks).flatMap((jk => "names" !== jk.kind ? [] : jk.names.map((rk => {
                                const Qk = jk.isSongs ? "Song" : Xw[Rk];
                                return {
                                  page: kk,
                                  anchor: rk.anchor,
                                  title: rk.name,
                                  kind: Qk,
                                  text: "",
                                  listedUnder: Yk
                                }
                              }))))
                            }))
                          }

                          function Vw(kk) {
                            return kk.filter((kk => "paragraph" === kk.kind)).map(Zk.n).join(" ").replace(/[`*]/g, "")
                          }

                          function sw(kk) {
                            return zR(kk).sections.flatMap((Rk => YR(Rk).cards.map((Rk => {
                              var jk, rk;
                              return {
                                page: kk,
                                anchor: Rk.heading.anchor,
                                title: Rk.heading.text,
                                kind: null !== (jk = null === (rk = kk.cardKind) || void 0 === rk ? void 0 : rk.one) && void 0 !== jk ? jk : "Section",
                                text: Vw(Rk.blocks)
                              }
                            }))))
                          }

                          function uw(kk, Rk, jk) {
                            const rk = kk.title.toLowerCase();
                            let Yk = 0;
                            if (rk === Rk) Yk = 100;
                            else if (rk.startsWith(Rk)) Yk = 80;
                            else if (rk.includes(Rk)) Yk = 60;
                            else if (jk.every((kk => rk.includes(kk)))) Yk = 45;
                            else {
                              if (!kk.text.toLowerCase().includes(Rk)) return 0;
                              Yk = 20
                            }
                            return Yk - Math.min(rk.length / 10, 9) + ("Page" === kk.kind ? 8 : "Method" === kk.kind ? 3 : 0) - (kk.listedUnder ? xw : 0)
                          }

                          function Pw(kk, Rk) {
                            const jk = kk.toLowerCase().indexOf(Rk),
                              rk = Math.max(0, jk - vw / 3);
                            return `${rk>0?"\u2026":""}${kk.slice(rk,rk+vw)}${rk+vw<kk.length?"\u2026":""}`
                          }

                          function mw(kk) {
                            let {
                              text: Rk,
                              query: jk
                            } = kk;
                            const rk = jk ? Rk.toLowerCase().indexOf(jk) : -1;
                            return -1 === rk ? (0, Gk.jsx)(Gk.Fragment, {
                              children: Rk
                            }) : (0, Gk.jsxs)(Gk.Fragment, {
                              children: [Rk.slice(0, rk), (0, Gk.jsx)("mark", {
                                children: Rk.slice(rk, rk + jk.length)
                              }), Rk.slice(rk + jk.length)]
                            })
                          }

                          function hw(kk) {
                            let {
                              basePath: Rk,
                              section: jk,
                              onClose: Yk
                            } = kk;
                            const wk = (0, Tk.z)(),
                              [ck, yk] = (0, rk.useState)(""),
                              [Uk, Ak] = (0, rk.useState)(0),
                              Ck = (0, rk.useRef)(null),
                              Ek = (0, rk.useRef)(null),
                              Lk = ck.trim().toLowerCase(),
                              bk = (0, rk.useMemo)((() => {
                                const kk = function(kk) {
                                  let Rk = fw.get(kk);
                                  Rk || (Rk = nR.filter((Rk => Rk.section === kk)).flatMap((kk => {
                                    const Rk = zR(kk),
                                      jk = {
                                        page: kk,
                                        anchor: "",
                                        title: kk.title,
                                        kind: "Page",
                                        text: kk.summary
                                      };
                                    if (kk.hasTextureCatalogue) return [jk, ...iw(kk)];
                                    if ("wgsl" === kk.layout) return [jk, ...Rk.sections.map((Rk => ({
                                      page: kk,
                                      anchor: Rk.heading.anchor,
                                      title: Rk.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...sw(kk)];
                                    const rk = Rk.sections.flatMap((Rk => {
                                      const jk = {
                                          page: kk,
                                          anchor: Rk.heading.anchor,
                                          title: Rk.heading.text.replace(/`/g, ""),
                                          kind: tw[kk.layout],
                                          text: Vw(Rk.blocks)
                                        },
                                        rk = Rk.blocks.flatMap((Rk => "article" === kk.layout && "heading" === Rk.kind && 3 === Rk.level ? [{
                                          page: kk,
                                          anchor: Rk.anchor,
                                          title: Rk.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: jk.title
                                        }] : []));
                                      return [jk, ...rk]
                                    }));
                                    return [jk, ...rk, ...iw(kk)]
                                  })), fw.set(kk, Rk));
                                  return Rk
                                }(jk);
                                if (!Lk) return kk.filter((kk => "Page" === kk.kind));
                                const Rk = Lk.split(/\s+/);
                                let rk = 0;
                                return kk.map((kk => ({
                                  entry: kk,
                                  score: uw(kk, Lk, Rk)
                                }))).filter((kk => kk.score > 0)).sort(((kk, Rk) => Rk.score - kk.score)).filter((kk => !kk.entry.listedUnder || (rk++, rk <= Jw))).slice(0, Nw).map((kk => kk.entry))
                              }), [Lk, jk]);
                            (0, rk.useEffect)((() => {
                              Ak(0)
                            }), [Lk]), (0, rk.useEffect)((() => {
                              const kk = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === kk || void 0 === kk || kk.focus()
                              }
                            }), []), (0, rk.useEffect)((() => {
                              var kk, Rk;
                              null === (kk = Ck.current) || void 0 === kk || null === (Rk = kk.querySelector(".Active")) || void 0 === Rk || Rk.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Uk]);
                            const Bk = kk => {
                              wk(oR(Rk, kk.page, kk.anchor)), Yk()
                            };
                            return (0, Gk.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: kk => {
                                kk.target === kk.currentTarget && Yk()
                              },
                              children: (0, Gk.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: kk => {
                                  kk.target !== Ek.current && kk.preventDefault()
                                },
                                onKeyDown: kk => {
                                  if ("Escape" === kk.key) Yk();
                                  else if ("Tab" === kk.key) {
                                    var Rk;
                                    kk.preventDefault(), null === (Rk = Ek.current) || void 0 === Rk || Rk.focus()
                                  }
                                },
                                children: [(0, Gk.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Gk.jsx)(Dk, {
                                    name: "magnifying-glass"
                                  }), (0, Gk.jsx)("input", {
                                    ref: Ek,
                                    autoFocus: !0,
                                    value: ck,
                                    placeholder: NY[jk].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": bk.length > 0 ? `DocsSearchResult-${Uk}` : void 0,
                                    onChange: kk => {
                                      yk(kk.target.value)
                                    },
                                    onKeyDown: kk => {
                                      if ("ArrowDown" === kk.key || "ArrowUp" === kk.key) {
                                        kk.preventDefault();
                                        const Rk = "ArrowDown" === kk.key ? 1 : -1;
                                        Ak((Uk + Rk + bk.length) % Math.max(bk.length, 1))
                                      } else "Enter" === kk.key && bk[Uk] && Bk(bk[Uk])
                                    }
                                  }), (0, Gk.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Gk.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Ck,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Lk && (0, Gk.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), bk.map(((kk, Rk) => {
                                    var jk;
                                    return (0, Gk.jsxs)("li", {
                                      id: `DocsSearchResult-${Rk}`,
                                      role: "option",
                                      "aria-selected": Rk === Uk,
                                      className: Qk()("DocsSearchResult", {
                                        Active: Rk === Uk
                                      }),
                                      onMouseMove: () => {
                                        Ak(Rk)
                                      },
                                      onClick: () => {
                                        Bk(kk)
                                      },
                                      children: [(0, Gk.jsx)(Dk, {
                                        name: kk.page.icon
                                      }), (0, Gk.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Gk.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, Gk.jsx)(mw, {
                                            text: kk.title,
                                            query: Lk
                                          }), "Page" === kk.kind && kk.page.badge && (0, Gk.jsx)(lj, {
                                            label: kk.page.badge.label
                                          })]
                                        }), kk.text && (0, Gk.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Gk.jsx)(mw, {
                                            text: Pw(kk.text, Lk),
                                            query: Lk
                                          })
                                        })]
                                      }), (0, Gk.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === kk.kind ? "Page" : null !== (jk = kk.listedUnder) && void 0 !== jk ? jk : `${kk.kind} \xb7 ${kk.page.title}`
                                      })]
                                    }, `${kk.page.id}#${kk.anchor}`)
                                  })), Lk && 0 === bk.length && (0, Gk.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", ck, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function gw(kk, Rk) {
                            if (Rk < 10) return `${kk.toFixed(1)}s`;
                            const jk = Math.floor(kk);
                            return `${Math.floor(jk/60)}:${String(jk%60).padStart(2,"0")}`
                          }

                          function ew() {
                            const kk = RY((kk => kk.track)),
                              Rk = RY((kk => kk.volume)),
                              [jk, Yk] = (0, rk.useState)(0),
                              wk = (0, rk.useRef)(Pr);
                            if ((0, rk.useEffect)((() => {
                                if (!kk) return;
                                if (Yk(QY()), "playing" !== kk.status) return;
                                let Rk = 0;
                                const jk = () => {
                                  Yk(QY()), Rk = requestAnimationFrame(jk)
                                };
                                return Rk = requestAnimationFrame(jk), () => {
                                  cancelAnimationFrame(Rk)
                                }
                              }), [kk]), !kk) return null;
                            const Tk = "paused" !== kk.status,
                              ck = Math.min(jk, kk.duration);
                            return (0, Gk.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Gk.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Gk.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Tk ? `Pause ${kk.name}` : `Play ${kk.name}`,
                                  onClick: YY,
                                  children: (0, Gk.jsx)(Dk, {
                                    name: Tk ? "pause" : "play"
                                  })
                                }), (0, Gk.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Gk.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Gk.jsx)("code", {
                                      children: kk.name
                                    }), (0, Gk.jsx)("span", {
                                      children: kk.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Gk.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Gk.jsx)("span", {
                                      children: gw(ck, kk.duration)
                                    }), (0, Gk.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: kk.duration || 1,
                                      step: .01,
                                      value: ck,
                                      disabled: 0 === kk.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${gw(ck,kk.duration)} of ${gw(kk.duration,kk.duration)}`,
                                      onChange: kk => {
                                        const Rk = Number(kk.target.value);
                                        ! function(kk) {
                                          var Rk;
                                          Wr = kk, null === (Rk = gr) || void 0 === Rk || Rk.seek(kk)
                                        }(Rk), Yk(Rk)
                                      }
                                    }), (0, Gk.jsx)("span", {
                                      children: kk.duration > 0 ? gw(kk.duration, kk.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Gk.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Gk.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Rk ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Rk ? wY(wk.current) : (wk.current = Rk, wY(0))
                                    },
                                    children: (0, Gk.jsx)(Dk, {
                                      name: "volume",
                                      className: Qk()({
                                        Muted: 0 === Rk
                                      })
                                    })
                                  }), (0, Gk.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Rk,
                                    "aria-label": "Volume",
                                    onChange: kk => {
                                      wY(Number(kk.target.value))
                                    }
                                  })]
                                }), (0, Gk.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Rk;
                                    null === (Rk = document.querySelector(`[data-docs-track="${CSS.escape(mr(kk.name,kk.isSong))}"]`)) || void 0 === Rk || Rk.focus(), TY()
                                  },
                                  children: (0, Gk.jsx)(Dk, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Ww = jk(39);
                          const Ow = "docsTheme",
                            Mw = window.matchMedia("(prefers-color-scheme: light)");

                          function kT(kk) {
                            let {
                              theme: Rk,
                              onChange: jk
                            } = kk;
                            const rk = "dark" === Rk ? "light" : "dark";
                            return (0, Gk.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${rk} theme`,
                              title: `Switch to ${rk} theme`,
                              onClick: () => {
                                jk(rk)
                              },
                              children: (0, Gk.jsx)(Dk, {
                                name: "dark" === Rk ? "moon" : "sun"
                              })
                            })
                          }
                          const RT = "https://github.com/Bloxdy/code-api",
                            jT = "https://discord.gg/playbloxd",
                            rT = 180,
                            YT = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function QT(kk) {
                            let {
                              basePath: Rk,
                              activePage: jk,
                              embedded: rk,
                              onNavigate: Yk
                            } = kk;
                            return (0, Gk.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: vY(jk.section, rk).map((kk => (0, Gk.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Gk.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: kk.title
                                }), kk.links.map((kk => {
                                  var rk;
                                  let {
                                    pageId: Tk,
                                    label: ck
                                  } = kk;
                                  const yk = aR(Tk);
                                  return (0, Gk.jsxs)(wk.e, {
                                    to: oR(Rk, yk),
                                    className: Qk()("DocsNavLink", {
                                      Active: yk.id === jk.id
                                    }),
                                    "aria-current": yk.id === jk.id ? "page" : void 0,
                                    onClick: Yk,
                                    children: [(0, Gk.jsx)(Dk, {
                                      name: yk.icon
                                    }), (0, Gk.jsxs)("span", {
                                      children: [null !== (rk = null !== ck && void 0 !== ck ? ck : yk.navTitle) && void 0 !== rk ? rk : yk.title, yk.badge && (0, Gk.jsx)(lj, {
                                        label: yk.badge.label
                                      })]
                                    })]
                                  }, yk.id)
                                }))]
                              }, kk.key)))
                            })
                          }

                          function wT(kk) {
                            let {
                              basePath: Rk,
                              page: jk
                            } = kk;
                            const rk = (Yk = jk.section, KR.filter((kk => kk.section === Yk)).flatMap((kk => kk.pageIds)));
                            var Yk;
                            const Qk = rk.indexOf(jk.id),
                              Tk = Qk > 0 ? aR(rk[Qk - 1]) : null,
                              ck = Qk < rk.length - 1 ? aR(rk[Qk + 1]) : null;
                            return (0, Gk.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Tk ? (0, Gk.jsxs)(wk.e, {
                                className: "DocsPagerLink Previous",
                                to: oR(Rk, Tk),
                                children: [(0, Gk.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Gk.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Tk.title
                                })]
                              }) : (0, Gk.jsx)("span", {}), ck && (0, Gk.jsxs)(wk.e, {
                                className: "DocsPagerLink Next",
                                to: oR(Rk, ck),
                                children: [(0, Gk.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Gk.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: ck.title
                                })]
                              })]
                            })
                          }

                          function TT(kk) {
                            let {
                              basePath: Rk,
                              embedded: jk = !1
                            } = kk;
                            const {
                              pageSlug: Yk = "",
                              subPageSlug: yk
                            } = (0, Tk.E)(), Uk = (0, Tk.v)(), Ak = (0, Tk.z)(), Ck = (Ek = yk ? `${Yk}/${yk}` : Yk, nR.find((kk => kk.slug === Ek)));
                            var Ek;
                            const [Lk, bk] = function() {
                              const [kk, Rk] = (0, rk.useState)((() => {
                                const kk = Ww.k.getItem(Ow);
                                return "dark" === kk || "light" === kk ? kk : null
                              })), [jk, Yk] = (0, rk.useState)(Mw.matches ? "light" : "dark");
                              return (0, rk.useEffect)((() => {
                                const kk = () => {
                                  Yk(Mw.matches ? "light" : "dark")
                                };
                                return Mw.addEventListener("change", kk), () => {
                                  Mw.removeEventListener("change", kk)
                                }
                              }), []), [null !== kk && void 0 !== kk ? kk : jk, kk => {
                                Ww.k.setItem(Ow, kk), Rk(kk)
                              }]
                            }(), [Bk, Ik] = (0, rk.useState)(null), [dk, lk] = (0, rk.useState)(!1), [Sk, qk] = (0, rk.useState)(!1), [nk, Kk] = (0, rk.useState)([]), ak = function(kk, Rk) {
                              const [jk, Yk] = (0, rk.useState)("");
                              return (0, rk.useEffect)((() => {
                                if (!Rk) return;
                                let jk = 0;
                                const rk = () => {
                                    var rk, Qk;
                                    jk = 0;
                                    const wk = Rk.getBoundingClientRect().top + rT;
                                    let Tk = null !== (rk = null === (Qk = kk[0]) || void 0 === Qk ? void 0 : Qk.anchor) && void 0 !== rk ? rk : "";
                                    for (const Rk of kk) {
                                      const kk = document.getElementById(Rk.anchor);
                                      kk && kk.getBoundingClientRect().top <= wk && (Tk = Rk.anchor)
                                    }
                                    Rk.scrollTop + Rk.clientHeight >= Rk.scrollHeight - 2 && Rk.scrollTop > 0 && kk.length > 0 && (Tk = kk[kk.length - 1].anchor), Yk(Tk)
                                  },
                                  Qk = () => {
                                    jk || (jk = requestAnimationFrame(rk))
                                  };
                                return rk(), Rk.addEventListener("scroll", Qk, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(jk), Rk.removeEventListener("scroll", Qk)
                                }
                              }), [kk, Rk]), jk
                            }(nk, Bk), pk = "" === Yk && Uk.hash ? function(kk) {
                              const Rk = (0, Zk.u)(kk);
                              if (FR(aR("welcome"), Rk)) return null;
                              const jk = Object.hasOwn(ZR, Rk) ? ZR[Rk] : null;
                              if (jk) return {
                                page: aR(jk.pageId),
                                anchor: jk.anchor
                              };
                              const rk = aR("readme");
                              return FR(rk, Rk) ? {
                                page: rk,
                                anchor: Rk
                              } : HR(`#${Rk}`)
                            }(Uk.hash) : null;
                            (0, rk.useEffect)((() => (ck.c.set({
                              musicOnFromPage: !1
                            }), () => {
                              ck.c.set({
                                musicOnFromPage: !0
                              }), TY()
                            })), []), (0, rk.useEffect)((() => {
                              const kk = kk => {
                                const Rk = kk.target;
                                if (Rk.closest(".DocsTextDialog")) return;
                                const jk = Rk.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Rk.tagName);
                                "k" === kk.key && (kk.metaKey || kk.ctrlKey) || "/" === kk.key && !jk ? (kk.preventDefault(), qk(!0)) : "Escape" === kk.key && lk(!1)
                              };
                              return window.addEventListener("keydown", kk), () => {
                                window.removeEventListener("keydown", kk)
                              }
                            }), []);
                            const zk = (0, rk.useRef)(null);
                            (0, rk.useLayoutEffect)((() => {
                              var kk, Rk;
                              if (!Bk) return;
                              const jk = zk.current === Uk.pathname;
                              zk.current = Uk.pathname;
                              const rk = (0, Zk.u)(Uk.hash),
                                Yk = rk ? document.getElementById(rk) : null;
                              if (null === (kk = Bk.querySelector(".DocsTargeted")) || void 0 === kk || kk.classList.remove("DocsTargeted"), null === Yk || void 0 === Yk || null === (Rk = Yk.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Rk || Rk.classList.add("DocsTargeted"), Yk) {
                                var Qk;
                                const kk = Yk.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Qk = Yk.closest(".DocsChangelogEntry")) && void 0 !== Qk ? Qk : Yk).scrollIntoView({
                                  block: kk ? "center" : "start",
                                  behavior: jk ? "smooth" : "auto"
                                })
                              } else jk || Bk.scrollTo({
                                top: 0
                              })
                            }), [Bk, Uk.pathname, Uk.hash, Uk.key]);
                            const Fk = (0, rk.useCallback)((() => {
                                lk(!1)
                              }), []),
                              Hk = (0, rk.useCallback)((kk => {
                                Ak({
                                  hash: kk
                                })
                              }), [Ak]);
                            if (pk) return (0, Gk.jsx)(Tk.c, {
                              replace: !0,
                              to: oR(Rk, pk.page, pk.anchor)
                            });
                            if (!Ck) return (0, Gk.jsx)(Tk.c, {
                              replace: !0,
                              to: Rk
                            });
                            const tk = jk ? "div" : "main",
                              Xk = NY[Ck.section];
                            return (0, Gk.jsx)(rj.Provider, {
                              value: Rk,
                              children: (0, Gk.jsx)(Qj.Provider, {
                                value: Bk,
                                children: (0, Gk.jsxs)("div", {
                                  ref: Ik,
                                  className: Qk()("DocsSite", {
                                    Embedded: jk,
                                    NavOpen: dk
                                  }),
                                  "data-theme": Lk,
                                  children: [(0, Gk.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Gk.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": dk ? "Close menu" : "Open menu",
                                      "aria-expanded": dk,
                                      onClick: () => {
                                        lk(!dk)
                                      },
                                      children: (0, Gk.jsx)(Dk, {
                                        name: dk ? "cross" : "menu"
                                      })
                                    }), (0, Gk.jsxs)(wk.e, {
                                      to: oR(Rk, aR(Xk.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, Gk.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Gk.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Gk.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: Xk.name
                                      })]
                                    }), (0, Gk.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        qk(!0)
                                      },
                                      children: [(0, Gk.jsx)(Dk, {
                                        name: "magnifying-glass"
                                      }), (0, Gk.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Gk.jsxs)("kbd", {
                                        children: [YT ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Gk.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Gk.jsxs)("a", {
                                        href: jT,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Gk.jsx)(Dk, {
                                          name: "discord"
                                        }), (0, Gk.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === Ck.section && (0, Gk.jsxs)("a", {
                                        href: RT,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Gk.jsx)(Dk, {
                                          name: "external-link"
                                        }), (0, Gk.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !jk && (0, Gk.jsxs)(wk.e, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Gk.jsx)(Dk, {
                                          name: "play"
                                        }), (0, Gk.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Gk.jsx)(kT, {
                                        theme: Lk,
                                        onChange: bk
                                      })]
                                    })]
                                  }), (0, Gk.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Gk.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Gk.jsx)(QT, {
                                        basePath: Rk,
                                        activePage: Ck,
                                        embedded: jk,
                                        onNavigate: Fk
                                      })
                                    }), (0, Gk.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: Fk
                                    }), (0, Gk.jsxs)(tk, {
                                      className: "DocsMain",
                                      children: [(0, Gk.jsx)(Yj.Provider, {
                                        value: Ck.section,
                                        children: (0, Gk.jsx)(zw, {
                                          page: Ck,
                                          onTocChange: Kk
                                        }, Ck.id)
                                      }), (0, Gk.jsx)(wT, {
                                        basePath: Rk,
                                        page: Ck
                                      })]
                                    }), (0, Gk.jsx)("aside", {
                                      className: Qk()("DocsToc", {
                                        Timeline: "changelog" === Ck.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Gk.jsx)(ow, {
                                        isChangelog: "changelog" === Ck.layout,
                                        toc: nk,
                                        activeAnchor: ak,
                                        onNavigate: Hk
                                      })
                                    })]
                                  }), (0, Gk.jsx)(ew, {}), Sk && (0, Gk.jsx)(hw, {
                                    basePath: Rk,
                                    section: Ck.section,
                                    onClose: () => {
                                      qk(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7887: (kk, Rk, jk) => {
                          jk.d(Rk, {
                            $: () => yk,
                            A: () => Gk,
                            C: () => tk,
                            D: () => ik,
                            E: () => Lk,
                            F: () => Bk,
                            H: () => zk,
                            K: () => Ak,
                            N: () => Hk,
                            R: () => Dk,
                            U: () => fk,
                            W: () => Nk,
                            X: () => wk,
                            _: () => vk,
                            ab: () => Tk,
                            cb: () => xk,
                            e: () => ck,
                            eb: () => Jk,
                            fb: () => dk,
                            g: () => Ik,
                            jb: () => Fk,
                            k: () => ak,
                            m: () => bk,
                            q: () => Ek,
                            t: () => Ck,
                            x: () => Zk
                          });
                          var rk = jk(7891),
                            Yk = jk(761),
                            Qk = jk(7029);
                          const wk = "/shader-packs",
                            Tk = `${wk}/publish`,
                            ck = "/docs/shaders";

                          function yk(kk) {
                            return `${wk}/${encodeURIComponent(kk)}`
                          }
                          let Uk = null;

                          function Ak(kk) {
                            Uk = kk
                          }

                          function Ck() {
                            return Uk
                          }

                          function Ek() {
                            Uk = null
                          }

                          function Gk(kk) {
                            return kk.playerHasRank("developer") || kk.playerHasRank("admin")
                          }
                          const Lk = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            Dk = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function bk(kk, Rk) {
                            return kk.withFeatures.includes(Rk) ? "with" : kk.withoutFeatures.includes(Rk) ? "without" : null
                          }

                          function Bk(kk) {
                            return null === kk ? "with" : "with" === kk ? "without" : null
                          }

                          function Ik(kk) {
                            return "with" === kk ? "only" : null === kk ? "include" : void 0
                          }

                          function dk(kk, Rk) {
                            const jk = bk(kk, Rk),
                              rk = kk => kk.filter((kk => kk !== Rk));
                            return {
                              withFeatures: null === jk ? [...kk.withFeatures, Rk] : rk(kk.withFeatures),
                              withoutFeatures: "with" === jk ? [...kk.withoutFeatures, Rk] : rk(kk.withoutFeatures)
                            }
                          }
                          const lk = "section",
                            Sk = "sort",
                            qk = "filters",
                            nk = "q",
                            Kk = "banned",
                            ak = "popular",
                            pk = "strict";

                          function zk(kk) {
                            var Rk, jk, Yk;
                            const wk = kk.get(lk),
                              Tk = (null !== (Rk = kk.get(qk)) && void 0 !== Rk ? Rk : pk).split(","),
                              ck = kk.get(Kk);
                            return {
                              section: "favourites" === wk || "mine" === wk ? wk : "explore",
                              sort: null !== (jk = rk.E.find((Rk => Rk === kk.get(Sk)))) && void 0 !== jk ? jk : ak,
                              withFeatures: Lk.filter((kk => Tk.includes(kk) && !Tk.includes(`-${kk}`))),
                              withoutFeatures: Lk.filter((kk => Tk.includes(`-${kk}`))),
                              searchQuery: (null === (Yk = kk.get(nk)) || void 0 === Yk ? void 0 : Yk.slice(0, rk.T)) || null,
                              pageNumber: (0, Qk.f)(kk.get(Qk.c)),
                              banned: "only" === ck ? "with" : "include" === ck ? null : "without"
                            }
                          }

                          function Fk(kk, Rk) {
                            var jk;
                            const rk = Xk(Rk);
                            (0, Qk.j)(kk, lk, "explore" === Rk.section ? null : Rk.section), (0, Qk.j)(kk, Sk, Rk.sort === ak ? null : Rk.sort), (0, Qk.j)(kk, qk, rk === pk ? null : rk), (0, Qk.j)(kk, nk, Rk.searchQuery), (0, Qk.j)(kk, Kk, null !== (jk = Ik(Rk.banned)) && void 0 !== jk ? jk : null), (0, Qk.l)(kk, Rk.pageNumber)
                          }

                          function Hk(kk) {
                            const Rk = new URLSearchParams;
                            return Fk(Rk, {
                              section: "explore",
                              sort: ak,
                              withFeatures: "strict" === kk ? [kk] : [kk, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${wk}?${Rk.toString()}`
                          }

                          function Zk(kk) {
                            return Xk(kk) === pk
                          }

                          function tk(kk) {
                            return null !== kk.searchQuery || "with" === kk.banned || Xk(kk) !== pk
                          }

                          function Xk(kk) {
                            return Lk.flatMap((Rk => {
                              const jk = bk(kk, Rk);
                              return "with" === jk ? [Rk] : "without" === jk ? [`-${Rk}`] : []
                            })).join(",")
                          }
                          const xk = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            Jk = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function Nk(kk) {
                            return Math.round(100 * Math.max(0, 1 - 1 / kk))
                          }

                          function vk(kk, Rk, jk, Yk) {
                            const Qk = [];
                            kk.isBanned && Qk.push({
                              tone: "warning",
                              text: Yk("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: wk
                            } = kk;
                            if (null === kk.brokenError || wk && !wk.error || Qk.push({
                                tone: "warning",
                                text: Yk("shaderPackListing:ownerBroken"),
                                detail: kk.brokenError
                              }), null !== wk && void 0 !== wk && wk.error) Qk.push({
                              tone: "warning",
                              text: Yk(Rk ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, rk.n)(wk.error) ? null : wk.error
                            });
                            else if (wk) {
                              const kk = null === wk.renderNotBefore ? 0 : wk.renderNotBefore - jk,
                                rk = String(Math.ceil(kk / 6e4)),
                                Tk = Yk(Rk ? kk > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : kk > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: rk
                                });
                              Qk.push({
                                tone: "info",
                                text: Tk,
                                detail: null
                              })
                            }
                            return kk.listed || Qk.push({
                              tone: "info",
                              text: Yk("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), Qk
                          }

                          function fk(kk) {
                            return Math.max(1, Math.round(kk / 1024))
                          }

                          function ik(kk, Rk, jk) {
                            return kk instanceof Yk.d && kk.errorMessageForUser ? kk.errorMessageForUser : Rk(jk)
                          }
                        }, 7819: (kk, Rk, jk) => {
                          jk.d(Rk, {
                            d: () => Qk
                          });
                          var rk = jk(76);
                          let Yk = null;

                          function Qk() {
                            const [kk, Rk] = (0, rk.useState)(null);
                            return (0, rk.useEffect)((() => {
                              let kk = !1;
                              return Yk ??= Promise.all([jk.e(104), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(178), jk.e(40), jk.e(181)]).then((() => jk(42902))), Yk.then((jk => {
                                kk || Rk(jk)
                              }), (kk => {
                                console.error("Could not load the default textures", kk), Yk = null
                              })), () => {
                                kk = !0
                              }
                            }), []), kk
                          }
                        }, 7864: (kk, Rk, jk) => {
                          jk.d(Rk, {
                            e: () => Uk,
                            i: () => Ak
                          });
                          var rk = jk(7872),
                            Yk = jk(21);
                          const Qk = .25,
                            wk = .85,
                            Tk = .02,
                            ck = .01;

                          function yk(kk, Rk, jk, rk, Yk, Qk, Tk) {
                            const {
                              waveform: ck,
                              pitchHz: yk,
                              attackMs: Uk,
                              releaseMs: Ak,
                              lowpassHz: Ck
                            } = jk, Ek = Yk + rk.durationMs / 1e3, Gk = yk * 2 ** (rk.semitones / 12), Lk = kk.createOscillator();
                            Lk.type = ck, Lk.frequency.setValueAtTime(Gk, Yk), Lk.frequency.exponentialRampToValueAtTime(Gk * 2 ** (rk.glideSemitones / 12), Ek);
                            const Dk = Yk + Math.min(Uk, rk.durationMs) / 1e3,
                              bk = kk.createGain();
                            bk.gain.setValueAtTime(0, Yk), bk.gain.linearRampToValueAtTime(Qk, Dk), bk.gain.linearRampToValueAtTime(Qk * wk, Math.max(Dk, Ek - Ak / 1e3)), bk.gain.linearRampToValueAtTime(0, Ek);
                            const Bk = [Lk];
                            if (null !== Ck) {
                              const Rk = kk.createBiquadFilter();
                              Rk.type = "lowpass", Rk.frequency.value = Ck, Bk.push(Rk)
                            }
                            Bk.push(bk, Rk);
                            for (let wk = 1; wk < Bk.length; wk++) Bk[wk - 1].connect(Bk[wk]);
                            return Lk.onended = () => {
                              for (const kk of Bk.slice(0, -1)) kk.disconnect();
                              Tk()
                            }, Lk.start(Yk), Lk.stop(Ek), Lk
                          }

                          function Uk(kk, Rk, jk, rk, Yk, wk) {
                            if (0 === rk.length) return wk(), () => {};
                            const Uk = Qk * jk.volume * Yk,
                              Ak = kk.createGain();
                            Ak.connect(Rk);
                            const Ck = kk.currentTime + Tk,
                              Ek = new Set;
                            for (const Qk of rk) {
                              const Rk = yk(kk, Ak, jk, Qk, Ck + Qk.atMs / 1e3, Uk * Qk.level, (() => {
                                Ek.delete(Rk), 0 === Ek.size && (Ak.disconnect(), wk())
                              }));
                              Ek.add(Rk)
                            }
                            return () => {
                              const Rk = kk.currentTime;
                              Ak.gain.setTargetAtTime(0, Rk, ck);
                              for (const kk of Ek) try {
                                kk.stop(Rk + 5 * ck)
                              } catch {}
                            }
                          }

                          function Ak(kk, Rk) {
                            var jk;
                            const Qk = rk.Howler.ctx,
                              wk = rk.Howler.masterGain;
                            if (!Qk || !wk || !Yk.c.get("soundOnFromAd")) return () => {};
                            const Tk = rk.Howler;
                            return null === (jk = Tk._autoResume) || void 0 === jk || jk.call(Tk), Uk(Qk, wk, kk, Rk, Yk.c.get("soundVolume"), (() => {
                              var kk;
                              null === (kk = Tk._autoSuspend) || void 0 === kk || kk.call(Tk)
                            }))
                          }
                        }, 7827: (kk, Rk, jk) => {
                          jk.d(Rk, {
                            d: () => Tk,
                            e: () => Yk,
                            f: () => ck,
                            h: () => wk,
                            l: () => Qk
                          });
                          var rk = jk(2113);
                          const Yk = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Qk = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            wk = `${rk.m} lists every page of the Bloxd Code API docs.`;

                          function Tk(kk, Rk) {
                            return `${kk.url}${encodeURIComponent(Rk.toWellFormed())}`
                          }

                          function ck(kk) {
                            const Rk = Tk(Yk, kk);
                            return Rk.length <= 3e4 ? {
                              url: Rk,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Yk.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7872: (kk, Rk, jk) => {
                          jk.r(Rk), jk.d(Rk, {
                            Howl: () => Yk.Howl,
                            Howler: () => Yk.Howler,
                            howlerOutput: () => ck,
                            howlerResumed: () => qk,
                            musicOutput: () => dk,
                            readyAudioContext: () => Kk,
                            resumeHowler: () => Sk,
                            whenAudioOutput: () => Dk
                          });
                          var rk, Yk = jk(7877),
                            Qk = jk(2177),
                            wk = jk(7252);
                          const Tk = Yk.Howler,
                            ck = Tk;

                          function yk() {
                            var kk, Rk;
                            if (Tk.ctx || !Tk.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.m)()) return;
                            const jk = navigator.audioSession;
                            let rk;
                            "auto" === (null === jk || void 0 === jk ? void 0 : jk.type) && (jk.type = "ambient");
                            try {
                              rk = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Yk = rk.createGain();
                            Yk.gain.setValueAtTime(Tk._muted ? 0 : null !== (kk = Tk._volume) && void 0 !== kk ? kk : 1, rk.currentTime), Yk.connect(rk.destination), Tk.ctx = rk, Tk.masterGain = Yk, null === (Rk = Tk._setup) || void 0 === Rk || Rk.call(Tk)
                          }
                          Tk._mobileUnloaded = !0;
                          const Uk = Tk.volume.bind(Yk.Howler);
                          Tk.volume = function() {
                            return yk(), Uk(...arguments)
                          };
                          const Ak = Tk.mute.bind(Yk.Howler);
                          Tk.mute = kk => (yk(), Ak(kk));
                          const Ck = Yk.Howl.prototype,
                            Ek = Ck.init;
                          Ck.init = function(kk) {
                            return yk(), Ek.call(this, kk)
                          };
                          let Gk = [];
                          const Lk = Tk._setup;

                          function Dk(kk) {
                            Tk.ctx && Tk.masterGain ? kk() : Gk.push(kk)
                          }

                          function bk() {
                            for (; Tk._html5AudioPool.length < Tk.html5PoolSize;) {
                              const kk = new Audio;
                              kk._unlocked = !0, Tk._releaseHtml5Audio(kk)
                            }
                            for (const Rk of Tk._howls)
                              if (!Rk._webAudio)
                                for (const jk of Rk._getSoundIds()) {
                                  var kk;
                                  const rk = null === (kk = Rk._soundById(jk)) || void 0 === kk ? void 0 : kk._node;
                                  rk && !rk._unlocked && (rk._unlocked = !0, rk.load())
                                }
                          }
                          Tk._setup = function() {
                            if (null === Lk || void 0 === Lk || Lk.call(this), Tk.ctx && Tk.masterGain && Gk.length > 0) {
                              const Rk = Gk;
                              Gk = [];
                              for (const jk of Rk) try {
                                jk()
                              } catch (kk) {
                                console.error("Audio output waiter failed", kk)
                              }
                            }
                          }, (0, wk.m)() && (Tk._unlockAudio = () => {
                            const kk = Tk.ctx;
                            if (Tk._audioUnlocked || !kk) return;
                            Tk.autoUnlock = !1;
                            const Rk = kk.createBuffer(1, 1, 22050);
                            Tk._scratchBuffer = Rk;
                            const jk = new AbortController;
                            let rk = "afterPaint";
                            const Yk = () => {
                                var rk;
                                if (Tk._audioUnlocked) return;
                                null === (rk = Tk._autoResume) || void 0 === rk || rk.call(Tk);
                                const Yk = kk.createBufferSource();
                                Yk.buffer = Rk, Yk.connect(kk.destination), Yk.start(0), kk.resume().catch((() => {})), Yk.onended = () => {
                                  Yk.disconnect(0), Tk._audioUnlocked = !0, jk.abort();
                                  for (const kk of Tk._howls) kk._emit("unlock")
                                }
                              },
                              ck = () => {
                                bk(), Yk()
                              },
                              yk = Rk => {
                                if (bk(), "inTap" === rk) {
                                  if ("running" === kk.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Yk()
                                } else "afterPaint" === rk && (rk = "queued", (0, Qk.e)(Rk.timeStamp, (() => {
                                  rk = "inTap", Yk()
                                })))
                              };
                            for (const Qk of ["touchstart", "touchend"]) document.addEventListener(Qk, ck, {
                              capture: !0,
                              signal: jk.signal
                            });
                            for (const Qk of wk.c) document.addEventListener(Qk, yk, {
                              capture: !0,
                              signal: jk.signal
                            })
                          });
                          let Bk = 0;
                          const Ik = null === (rk = Tk._autoSuspend) || void 0 === rk ? void 0 : rk.bind(Yk.Howler);

                          function dk() {
                            Kk();
                            const {
                              ctx: kk,
                              masterGain: Rk
                            } = Tk;
                            return kk && Rk ? {
                              ctx: kk,
                              destination: Rk,
                              holdAwake: kk => {
                                var Rk, jk;
                                (Bk += kk ? 1 : -1, kk) ? null === (Rk = Tk._autoResume) || void 0 === Rk || Rk.call(Tk): null === (jk = Tk._autoSuspend) || void 0 === jk || jk.call(Tk)
                              },
                              sleep: () => {
                                var Rk;
                                if (Bk > 0 || "suspending" === Tk.state || "running" !== kk.state) return;
                                lk(), null === (Rk = Tk._autoSuspend) || void 0 === Rk || Rk.call(Tk);
                                const jk = Tk._suspendTimer;
                                if (null === jk || void 0 === jk) return;
                                clearTimeout(jk), Tk._suspendTimer = null, Tk.state = "suspending";
                                const rk = () => {
                                  var kk, Rk;
                                  (Tk.state = "suspended", Tk._resumeAfterSuspend) && (delete Tk._resumeAfterSuspend, null === (kk = Tk._autoResume) || void 0 === kk || kk.call(Tk), null === (Rk = Tk._autoSuspend) || void 0 === Rk || Rk.call(Tk))
                                };
                                kk.suspend().then(rk, rk)
                              },
                              wake: Sk
                            } : null
                          }

                          function lk() {
                            Tk._suspendTimer && (clearTimeout(Tk._suspendTimer), Tk._suspendTimer = null)
                          }

                          function Sk() {
                            const kk = Tk.ctx;
                            if (kk && "running" !== kk.state) {
                              if ("suspending" === Tk.state) return Tk._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
                              lk(), kk.resume().then(nk, (() => {}))
                            }
                          }

                          function qk() {
                            "suspending" !== Tk.state ? nk() : Tk._resumeAfterSuspend = !0
                          }

                          function nk() {
                            var kk;
                            Tk.state = "running";
                            for (const Rk of Tk._howls) Rk._emit("resume");
                            null === (kk = Tk._autoSuspend) || void 0 === kk || kk.call(Tk)
                          }

                          function Kk() {
                            var kk;
                            (Tk.volume(), Tk.ctx && Tk.autoUnlock) && (null === (kk = Tk._unlockAudio) || void 0 === kk || kk.call(Tk))
                          }
                          Ik && (Tk._autoSuspend = () => Bk > 0 ? Yk.Howler : Ik()), Promise.all([jk.e(260), jk.e(259)]).then((() => jk(13230))).catch((kk => {
                            console.error("Button click sound failed to load", kk)
                          }))
                        }, 7786: (kk, Rk, jk) => {
                          jk.d(Rk, {
                            A: () => zk,
                            E: () => Bk,
                            H: () => wk,
                            L: () => Tk,
                            M: () => Kk,
                            c: () => nk,
                            f: () => dk,
                            g: () => Hk,
                            k: () => Fk,
                            n: () => bk,
                            r: () => Sk,
                            s: () => Ik,
                            t: () => lk,
                            v: () => ak,
                            x: () => pk
                          });
                          var rk = jk(7795);
                          const Yk = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let Qk = Yk;

                          function wk(kk) {
                            Qk = null !== kk && void 0 !== kk ? kk : Yk
                          }

                          function Tk() {
                            return Qk
                          }
                          const ck = new Set,
                            yk = new Set;
                          let Uk = -1;
                          const Ak = new Set,
                            Ck = new Set;
                          let Ek = 0,
                            Gk = 0;
                          const Lk = new Set,
                            Dk = new Set;

                          function bk(kk) {
                            return ck.add(kk), () => {
                              ck.delete(kk)
                            }
                          }

                          function Bk(kk, Rk) {
                            for (const rk of ck) try {
                              rk(kk)
                            } catch (jk) {
                              Rk(jk)
                            }
                          }

                          function Ik(kk) {
                            return yk.add(kk), () => {
                              yk.delete(kk)
                            }
                          }

                          function dk(kk, Rk) {
                            const jk = Uk < 0 ? 0 : kk - Uk;
                            Uk = kk;
                            for (const Yk of yk) try {
                              Yk(jk)
                            } catch (rk) {
                              Rk(rk)
                            }
                          }

                          function lk(kk) {
                            return Ak.add(kk), () => {
                              Ak.delete(kk)
                            }
                          }

                          function Sk(kk) {
                            return Ck.add(kk), () => {
                              Ck.delete(kk)
                            }
                          }
                          let qk = 0;

                          function nk(kk) {
                            qk += kk
                          }

                          function Kk() {
                            const kk = qk;
                            return qk = 0, kk
                          }

                          function ak(kk) {
                            return Lk.add(kk), () => {
                              Lk.delete(kk)
                            }
                          }

                          function pk(kk) {
                            return Dk.add(kk), () => {
                              Dk.delete(kk)
                            }
                          }

                          function zk() {
                            Ek = 0, Gk = 0, Uk = -1
                          }

                          function Fk(kk, Rk) {
                            if ("paced" === kk) return Gk += Rk, null;
                            if ("drawn" !== kk && "skipped" !== kk) return null;
                            const jk = Rk + Gk;
                            return Gk = 0, jk
                          }

                          function Hk(kk, Rk, jk, Yk) {
                            const Qk = (0, rk.d)(Rk),
                              wk = kk > 0 ? performance.now() : 0;
                            for (let rk = 0; rk < kk; rk++)
                              for (const kk of Lk) try {
                                kk()
                              } catch (Tk) {
                                Yk(Tk)
                              }
                            if (kk > 0 && nk(performance.now() - wk), null !== jk) {
                              for (const kk of Ak) try {
                                kk(jk)
                              } catch (Tk) {
                                Yk(Tk)
                              }
                              Ek += jk
                            }
                            if ("drawn" === Rk) {
                              const kk = Ek;
                              Ek = 0;
                              for (const Rk of Ck) try {
                                Rk(kk)
                              } catch (Tk) {
                                Yk(Tk)
                              }
                            }
                            for (const rk of Dk) try {
                              rk(kk, Qk)
                            } catch (Tk) {
                              Yk(Tk)
                            }
                          }
                        }, 7809: (kk, Rk, jk) => {
                          jk.d(Rk, {
                            d: () => ck,
                            f: () => Qk,
                            j: () => Tk
                          });
                          var rk = jk(4281),
                            Yk = jk(7813);

                          function Qk(kk) {
                            let {
                              action: Rk,
                              flags: jk
                            } = kk;
                            return "mid-fire" === Rk && 0 !== (jk & rk.d.AltLeftClick)
                          }
                          const wk = new Set;

                          function Tk(kk) {
                            return wk.add(kk), () => {
                              wk.delete(kk)
                            }
                          }

                          function ck(kk) {
                            const Rk = Yk.b[255 & kk];
                            if (void 0 === Rk) return;
                            const jk = kk >>> 8 & 255,
                              Qk = {
                                action: Rk,
                                down: 0 !== (jk & rk.d.Down),
                                flags: jk,
                                press: kk >>> 16
                              };
                            for (const rk of wk) rk(Qk)
                          }
                        }, 7813: (kk, Rk, jk) => {
                          jk.d(Rk, {
                            b: () => Yk,
                            c: () => Qk,
                            d: () => wk,
                            e: () => rk,
                            i: () => Tk
                          });
                          const rk = {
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
                            Yk = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            Qk = {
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
                            wk = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            Tk = [16]
                        }, 7683: (kk, Rk, jk) => {
                          jk.d(Rk, {
                            b: () => Tk,
                            d: () => wk,
                            e: () => yk
                          });
                          var rk = jk(4281),
                            Yk = jk(4290);
                          const Qk = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function wk(kk) {
                            return kk instanceof HTMLElement && (!!(kk.isContentEditable || kk instanceof HTMLTextAreaElement || kk instanceof HTMLSelectElement) || kk instanceof HTMLInputElement && !Qk.has(kk.type))
                          }

                          function Tk(kk) {
                            let Rk = null;
                            const jk = jk => {
                                const Yk = wk(jk);
                                Yk !== Rk && (Rk = Yk, kk(rk.j.UiCapture, rk.w.Keyboard, 0, 0, Yk ? rk.w.Keyboard : 0))
                              },
                              Yk = kk => {
                                jk(kk.target)
                              },
                              Qk = kk => {
                                jk(kk.relatedTarget)
                              },
                              Tk = () => {
                                jk(document.activeElement)
                              },
                              ck = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", Yk, ck), document.addEventListener("focusout", Qk, ck), document.addEventListener("keydown", Tk, ck), jk(document.activeElement), () => {
                              document.removeEventListener("focusin", Yk, ck), document.removeEventListener("focusout", Qk, ck), document.removeEventListener("keydown", Tk, ck)
                            }
                          }
                          const ck = new Map;

                          function yk(kk, Rk) {
                            var jk;
                            let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            ck.set(rk, (null !== (jk = ck.get(rk)) && void 0 !== jk ? jk : 0) & ~kk | Rk & kk);
                            let Qk = 0;
                            for (const Yk of ck.values()) Qk |= Yk;
                            return (0, Yk.z)(kk, Qk & kk)
                          }
                        }, 7881: (kk, Rk, jk) => {
                          function rk(kk) {
                            return {
                              notAfter: kk
                            }
                          }
                          jk.d(Rk, {
                            d: () => ck,
                            e: () => yk,
                            g: () => Tk,
                            i: () => rk,
                            k: () => Yk,
                            n: () => Qk,
                            q: () => wk,
                            s: () => Uk,
                            v: () => Ak
                          });
                          const Yk = rk("\\w$."),
                            Qk = rk("\\w.,");

                          function wk(kk) {
                            return Rk => ck(Rk, kk)
                          }

                          function Tk(kk) {
                            return Rk => !kk.test(Rk.input.slice(0, Rk.index))
                          }

                          function ck(kk, Rk) {
                            return kk.index > 0 && new RegExp(`[${Rk}]`).test(kk.input[kk.index - 1])
                          }

                          function yk(kk, Rk, jk) {
                            return function(kk) {
                              return void 0 !== kk && "function" !== typeof kk
                            }(jk) ? function(kk, Rk, jk) {
                              const rk = Rk.flags.replace(/[gy]/g, ""),
                                Yk = new RegExp(`[^${jk}](?:${Rk.source})`, `${rk}g`),
                                Qk = [],
                                wk = jk => {
                                  const rk = jk.index + jk[0].length;
                                  return ("" === jk[0] ? Ck(kk, Rk, rk) : rk) - 1
                                },
                                Tk = new RegExp(`(?:${Rk.source})`, `${rk}y`).exec(kk);
                              if (Tk) {
                                if (Qk.push(Tk), !Rk.global) return Qk;
                                Yk.lastIndex = wk(Tk)
                              }
                              for (let ck = Yk.exec(kk); ck; ck = Yk.exec(kk)) {
                                const jk = Ck(kk, Rk, ck.index) - ck.index;
                                if (ck[0] = ck[0].slice(jk), ck.index += jk, Qk.push(ck), !Rk.global) break;
                                Yk.lastIndex = wk(ck)
                              }
                              return Qk
                            }(kk, Rk, jk.notAfter) : function(kk, Rk, jk) {
                              const rk = new RegExp(Rk.source, `${Rk.flags.replace(/[gy]/g,"")}g`),
                                Yk = [];
                              for (let Qk = rk.exec(kk); Qk; Qk = rk.exec(kk))
                                if (!jk || jk(Qk)) {
                                  if (Yk.push(Qk), !Rk.global) break;
                                  "" === Qk[0] && (rk.lastIndex = Ck(kk, Rk, rk.lastIndex))
                                } else rk.lastIndex = Ck(kk, Rk, Qk.index);
                              return Yk
                            }(kk, Rk, jk)
                          }

                          function Uk(kk, Rk, jk, rk) {
                            let Yk = "",
                              Qk = 0;
                            for (const wk of yk(kk, Rk, jk)) Yk += kk.slice(Qk, wk.index) + rk(wk), Qk = wk.index + wk[0].length;
                            return Yk + kk.slice(Qk)
                          }

                          function Ak(kk, Rk, jk) {
                            const rk = [];
                            let Yk = 0;
                            for (const Qk of yk(kk, Rk, jk)) rk.push(kk.slice(Yk, Qk.index)), Yk = Qk.index + Qk[0].length;
                            return [...rk, kk.slice(Yk)]
                          }

                          function Ck(kk, Rk, jk) {
                            var rk;
                            return jk + (Rk.unicode && (null !== (rk = kk.codePointAt(jk)) && void 0 !== rk ? rk : 0) > 65535 ? 2 : 1)
                          }
                        }, 7891: (kk, Rk, jk) => {
                          jk.d(Rk, {
                            C: () => Sk,
                            E: () => Qk,
                            F: () => Tk,
                            I: () => wk,
                            L: () => rk,
                            P: () => Ck,
                            T: () => Uk,
                            X: () => lk,
                            Y: () => Ak,
                            ab: () => yk,
                            c: () => Lk,
                            g: () => bk,
                            i: () => Dk,
                            m: () => Ek,
                            n: () => dk,
                            q: () => Gk,
                            t: () => qk,
                            x: () => ck,
                            y: () => Yk
                          });
                          const rk = ["forest", "desert", "water", "night", "cave"];
                          const Yk = {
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
                            Qk = ["popular", "updated", "newest"],
                            wk = 3,
                            Tk = 32,
                            ck = 300;

                          function yk(kk, Rk) {
                            return kk.slice(0, Rk).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const Uk = 64,
                            Ak = 512,
                            Ck = 18e5;

                          function Ek(kk) {
                            const Rk = kk,
                              jk = null === Rk || void 0 === Rk ? void 0 : Rk.files;
                            return "number" === typeof(null === Rk || void 0 === Rk ? void 0 : Rk.apiVersion) && "string" === typeof Rk.name && (null === Rk.author || "string" === typeof Rk.author) && (void 0 === Rk.keepCircleShadows || "boolean" === typeof Rk.keepCircleShadows) && "object" === typeof jk && null !== jk && Object.values(jk).every((kk => "string" === typeof kk))
                          }

                          function Gk(kk, Rk) {
                            return {
                              apiVersion: Rk.apiVersion,
                              name: kk.name,
                              author: kk.ownerName,
                              description: kk.description || null,
                              keepCircleShadows: !0 === Rk.keepCircleShadows
                            }
                          }
                          const Lk = "Bloxdhub",
                            Dk = "https://bloxdhub.com/shaders";

                          function bk(kk) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
                          }
                          const Bk = "Screenshot generation failed.",
                            Ik = "Its screenshots couldn't be generated:";

                          function dk(kk) {
                            var Rk;
                            return kk === Bk || null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.startsWith(Ik)) && void 0 !== Rk && Rk
                          }

                          function lk(kk, Rk) {
                            return `shaderPacks/${kk}/${Rk}.json`
                          }

                          function Sk(kk, Rk, jk, rk) {
                            return null === Rk.renderId ? qk(kk, Rk.baselineVersion, jk, rk) : `${kk}/${function(kk,Rk,jk,rk){return`shaderPacks/${kk}/${Rk}/${jk}-${rk}.webp`}(Rk.packId,Rk.renderId,jk,rk)}`
                          }

                          function qk(kk, Rk, jk, rk) {
                            return `${kk}/${function(kk,Rk,jk){return`shaderPacks/baseline/${kk}/${Rk}-${jk}.webp`}(Rk,jk,rk)}`
                          }
                        }, 7841: (kk, Rk, jk) => {
                          jk.d(Rk, {
                            b: () => rk
                          });
                          const rk = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 7748: kk => {
                          kk.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 7761: kk => {
                          kk.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 7756: kk => {
                          kk.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const kk in modules) Object.freeze(modules[kk]);